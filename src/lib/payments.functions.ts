import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  type StripeEnv,
  createStripeClient,
  getStripeErrorMessage,
} from "@/lib/stripe.server";
import { CREDIT_PACKAGES } from "@/lib/pricing";

type CheckoutResult = { clientSecret: string } | { error: string };

async function resolveOrCreateCustomer(
  stripe: ReturnType<typeof createStripeClient>,
  options: { email?: string; userId: string },
): Promise<string> {
  if (!/^[a-zA-Z0-9_-]+$/.test(options.userId)) throw new Error("Invalid userId");

  const found = await stripe.customers.search({
    query: `metadata['userId']:'${options.userId}'`,
    limit: 1,
  });
  if (found.data.length) return found.data[0].id;

  if (options.email) {
    const existing = await stripe.customers.list({ email: options.email, limit: 1 });
    if (existing.data.length) {
      const customer = existing.data[0];
      if (customer.metadata?.userId !== options.userId) {
        await stripe.customers.update(customer.id, {
          metadata: { ...customer.metadata, userId: options.userId },
        });
      }
      return customer.id;
    }
  }

  const created = await stripe.customers.create({
    ...(options.email && { email: options.email }),
    metadata: { userId: options.userId },
  });
  return created.id;
}

const ALLOWED_RETURN_ORIGINS = [
  "https://www.speaksquad.co",
  "https://speaksquad.co",
  "https://speaksquad.vercel.app",
];

function isAllowedReturnUrl(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  const originOk =
    ALLOWED_RETURN_ORIGINS.includes(url.origin) ||
    (process.env.NODE_ENV !== "production" &&
      url.protocol === "http:" &&
      url.hostname === "localhost");
  if (!originOk) return false;
  return url.pathname.startsWith("/checkout/return") || url.pathname.startsWith("/ptbr/checkout/return");
}

export const createCheckoutSession = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: {
    packageCode: "single" | "pack5" | "pack10";
    returnUrl: string;
    environment?: StripeEnv;
  }) => {
    if (!data || typeof data.packageCode !== "string" || !Object.hasOwn(CREDIT_PACKAGES, data.packageCode)) {
      throw new Error("Invalid package");
    }
    if (data.environment !== undefined && data.environment !== "sandbox" && data.environment !== "live") {
      throw new Error("Invalid environment");
    }
    if (typeof data.returnUrl !== "string" || !isAllowedReturnUrl(data.returnUrl)) {
      throw new Error("Invalid returnUrl");
    }
    return data;
  })
  .handler(async ({ data, context }): Promise<CheckoutResult> => {
    try {
      const stripe = createStripeClient(data.environment);
      const pkg = CREDIT_PACKAGES[data.packageCode];

      const prices = await stripe.prices.list({ lookup_keys: [pkg.lookupKey] });
      if (!prices.data.length) throw new Error(`Price not found: ${pkg.lookupKey}`);
      const stripePrice = prices.data[0];

      const { userId, supabase } = context;
      const { data: userData } = await supabase.auth.getUser();
      const email = userData?.user?.email ?? undefined;

      const customerId = await resolveOrCreateCustomer(stripe, { email, userId });

      const productId = typeof stripePrice.product === "string"
        ? stripePrice.product
        : stripePrice.product.id;
      const product = await stripe.products.retrieve(productId);

      const session = await stripe.checkout.sessions.create({
        line_items: [{ price: stripePrice.id, quantity: 1 }],
        mode: "payment",
        ui_mode: "embedded_page",
        return_url: data.returnUrl,
        customer: customerId,
        payment_intent_data: { description: product.name },
        metadata: {
          userId,
          packageCode: data.packageCode,
          credits: String(pkg.credits),
          expiryDays: String(pkg.expiryDays),
          amountJpy: String(pkg.amountJpy),
        },
      });

      return { clientSecret: session.client_secret ?? "" };
    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });