import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { createStripeClient, verifyWebhook } from "@/lib/stripe.server";
import { CREDIT_PACKAGES, type PackageCode } from "@/lib/pricing";
import type { Database } from "@/integrations/supabase/types";

let _supabase: ReturnType<typeof createClient<Database>> | null = null;
function getSupabase() {
  if (!_supabase) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      throw new Error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
    }
    _supabase = createClient<Database>(url, key);
  }
  return _supabase;
}

type CheckoutSession = {
  id: string;
  payment_intent?: string | null;
  metadata?: Record<string, string | undefined> | null;
};

type PurchaseRow = { id: string; status: string; paid_at: string | null };

async function handleCheckoutCompleted(session: CheckoutSession) {
  const userId = session.metadata?.userId;
  const packageCode = session.metadata?.packageCode;

  if (!userId || !packageCode) {
    console.error("Missing metadata in checkout session", session.id);
    return;
  }
  if (!Object.hasOwn(CREDIT_PACKAGES, packageCode)) {
    console.error("Unknown package in checkout session", session.id, packageCode);
    return;
  }

  // Package data comes from the server-side price table, not from metadata.
  const packageKey = packageCode as PackageCode;
  const pkg = CREDIT_PACKAGES[packageKey];
  const credits = pkg.credits;
  const expiryDays = pkg.expiryDays;
  const amountJpy = pkg.amountJpy;

  // Verify the amount charged against the real Stripe price on the session
  // (not against our local table), and check the price belongs to the package.
  const stripe = createStripeClient();
  const realSession = await stripe.checkout.sessions.retrieve(session.id, {
    expand: ["line_items.data.price"],
  });
  const lineItems = realSession.line_items?.data ?? [];
  const price = lineItems.length === 1 ? lineItems[0].price : null;
  const quantity = lineItems.length === 1 ? (lineItems[0].quantity ?? 1) : 0;
  if (!price || typeof price === "string" || price.unit_amount == null) {
    throw new Error(`Unexpected line items for session ${session.id}`);
  }
  if (price.lookup_key !== pkg.lookupKey) {
    throw new Error(
      `Price mismatch for session ${session.id}: got ${price.lookup_key ?? price.id}, expected ${pkg.lookupKey}`,
    );
  }
  if ((realSession.currency ?? "").toLowerCase() !== "jpy" || price.currency.toLowerCase() !== "jpy") {
    console.error(
      "Unexpected currency for session",
      session.id,
      realSession.amount_subtotal,
      realSession.currency,
    );
    throw new Error(`Unexpected currency for session ${session.id}: ${realSession.currency}`);
  }
  const subtotal = realSession.amount_subtotal;
  if (subtotal !== amountJpy * quantity) {
    console.error(
      "Amount mismatch for session",
      session.id,
      subtotal,
      realSession.currency,
    );
    throw new Error(
      `Amount mismatch for session ${session.id}: got ${subtotal} ${realSession.currency}, expected ${amountJpy * quantity}`,
    );
  }
  if (realSession.payment_status !== "paid") {
    console.log("Skipping session not paid on Stripe", session.id, realSession.payment_status);
    return;
  }

  const supabase = getSupabase();

  const { data: existing, error: findErr } = await supabase
    .from("credit_purchases")
    .select("id, status, paid_at")
    .eq("stripe_session_id", session.id)
    .maybeSingle();
  if (findErr) {
    console.error("Failed to load purchase", findErr);
    throw new Error(`Failed to load purchase: ${findErr.message}`);
  }

  let purchaseId: string;
  let paidAt: string;
  if (existing) {
    const row = existing as PurchaseRow;
    purchaseId = row.id;
    paidAt = row.paid_at ?? new Date().toISOString();
    if (row.status !== "paid") {
      const { error: updErr } = await supabase
        .from("credit_purchases")
        .update({
          status: "paid",
          paid_at: paidAt,
          stripe_payment_intent: session.payment_intent ?? null,
        })
        .eq("id", purchaseId);
      if (updErr) {
        console.error("Failed to update purchase", updErr);
        throw new Error(`Failed to update purchase: ${updErr.message}`);
      }
    }
  } else {
    const now = new Date().toISOString();
    const { data: created, error } = await supabase
      .from("credit_purchases")
      .insert({
        user_id: userId,
        package_code: packageKey,
        credits,
        amount_jpy: amountJpy,
        expiry_days: expiryDays,
        status: "paid",
        stripe_session_id: session.id,
        stripe_payment_intent: session.payment_intent ?? null,
        paid_at: now,
      })
      .select("id, paid_at")
      .single();
    if (error) {
      if (error.code === "23505") {
        // Another delivery created the purchase first. Load it and ensure it is paid.
        const { data: conflictRow, error: conflictErr } = await supabase
          .from("credit_purchases")
          .select("id, status, paid_at")
          .eq("stripe_session_id", session.id)
          .maybeSingle();
        if (conflictErr) {
          throw new Error(`Failed to load conflicting purchase: ${conflictErr.message}`);
        }
        if (!conflictRow) {
          throw new Error("Purchase conflict but no existing purchase found");
        }
        const row = conflictRow as PurchaseRow;
        purchaseId = row.id;
        paidAt = row.paid_at ?? now;
        if (row.status !== "paid") {
          const { error: updErr } = await supabase
            .from("credit_purchases")
            .update({
              status: "paid",
              paid_at: paidAt,
              stripe_payment_intent: session.payment_intent ?? null,
            })
            .eq("id", purchaseId);
          if (updErr) {
            console.error("Failed to update purchase", updErr);
            throw new Error(`Failed to update purchase: ${updErr.message}`);
          }
        }
      } else {
        console.error("Failed to insert purchase", error);
        throw new Error(`Failed to insert purchase: ${error.message}`);
      }
    } else {
      if (!created) throw new Error("Failed to insert purchase");
      const row = created as PurchaseRow;
      purchaseId = row.id;
      paidAt = row.paid_at ?? now;
    }
  }

  // RPC is not in the generated database types yet.
  const { error: rpcErr } = await (supabase as any).rpc("deliver_credit_purchase", {
    p_purchase_id: purchaseId,
    p_note: `Stripe ${session.id}`,
  });
  if (rpcErr) {
    console.error("Failed to deliver credit purchase", rpcErr.code ?? "unknown");
    throw new Error("Failed to deliver credit purchase");
  }
}

export const Route = createFileRoute("/api/public/payments/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let event: { type: string; data: { object: unknown } };
        try {
          event = await verifyWebhook(request);
        } catch (e) {
          console.error("Webhook signature error:", e);
          return new Response("Invalid signature", { status: 400 });
        }
        try {
          switch (event.type) {
            case "checkout.session.completed":
            case "checkout.session.async_payment_succeeded":
              await handleCheckoutCompleted(event.data.object as CheckoutSession);
              break;
            default:
              console.log("Unhandled event:", event.type);
          }
          return Response.json({ received: true });
        } catch (e) {
          console.error("Webhook error:", e);
          return new Response("Webhook error", { status: 500 });
        }
      },
    },
  },
});
