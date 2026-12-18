import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { verifyWebhook } from "@/lib/stripe.server";
import type { Database } from "@/integrations/supabase/types";

let _supabase: ReturnType<typeof createClient<Database>> | null = null;
function getSupabase() {
  if (!_supabase) {
    _supabase = createClient<Database>(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
    );
  }
  return _supabase;
}

async function handleCheckoutCompleted(session: any) {
  const userId = session.metadata?.userId;
  const packageCode = session.metadata?.packageCode;
  const credits = Number(session.metadata?.credits);
  const expiryDays = Number(session.metadata?.expiryDays);
  const amountJpy = Number(session.metadata?.amountJpy);

  if (!userId || !packageCode || !credits || !expiryDays) {
    console.error("Missing metadata in checkout session", session.id);
    return;
  }
  if (session.payment_status !== "paid") {
    console.log("Skipping unpaid session", session.id, session.payment_status);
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
    purchaseId = (existing as any).id;
    if ((existing as any).status === "paid") {
      paidAt = (existing as any).paid_at ?? new Date().toISOString();
      console.log("Purchase already paid, ensuring credits", session.id);
    } else {
      paidAt = (existing as any).paid_at ?? new Date().toISOString();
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
        package_code: packageCode,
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
        console.log("Purchase insert conflict, another delivery is processing", session.id);
        return;
      }
      console.error("Failed to insert purchase", error);
      throw new Error(`Failed to insert purchase: ${error.message}`);
    }
    if (!created) throw new Error("Failed to insert purchase");
    purchaseId = (created as any).id;
    paidAt = (created as any).paid_at ?? now;
  }

  const { count, error: countErr } = await supabase
    .from("credit_lots")
    .select("id", { count: "exact", head: true })
    .eq("purchase_id", purchaseId);
  if (countErr) {
    console.error("Failed to count credit lots", countErr);
    throw new Error(`Failed to count credit lots: ${countErr.message}`);
  }

  const missing = Math.max(0, credits - (count ?? 0));
  if (missing > 0) {
    const expiresAt = new Date(new Date(paidAt).getTime() + expiryDays * 24 * 60 * 60 * 1000).toISOString();
    const lots = Array.from({ length: missing }, () => ({
      user_id: userId,
      purchase_id: purchaseId,
      expires_at: expiresAt,
      source: "purchase",
    }));
    const { error: lotErr } = await supabase.from("credit_lots").insert(lots);
    if (lotErr) {
      console.error("Failed to insert lots", lotErr);
      throw new Error(`Failed to insert lots: ${lotErr.message}`);
    }
  }

  const note = `Stripe ${session.id}`;
  const { data: existingTx, error: txFindErr } = await supabase
    .from("credit_transactions")
    .select("id")
    .eq("user_id", userId)
    .eq("type", "purchase")
    .eq("note", note)
    .maybeSingle();
  if (txFindErr) {
    console.error("Failed to load credit transaction", txFindErr);
    throw new Error(`Failed to load credit transaction: ${txFindErr.message}`);
  }
  if (!existingTx) {
    const { error: txErr } = await supabase.from("credit_transactions").insert({
      user_id: userId,
      type: "purchase",
      amount: credits,
      note,
    });
    if (txErr) {
      console.error("Failed to insert credit transaction", txErr);
      throw new Error(`Failed to insert credit transaction: ${txErr.message}`);
    }
  }
}

export const Route = createFileRoute("/api/public/payments/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let event: { type: string; data: { object: any } };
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
              await handleCheckoutCompleted(event.data.object);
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