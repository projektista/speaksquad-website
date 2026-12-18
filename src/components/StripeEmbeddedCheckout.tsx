import { useState } from "react";
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from "@stripe/react-stripe-js";
import { getStripe, getStripeEnvironment, type PackageCode } from "@/lib/stripe";
import { createCheckoutSession } from "@/lib/payments.functions";

interface Props {
  packageCode: PackageCode;
  returnUrl: string;
}

export function StripeEmbeddedCheckout({ packageCode, returnUrl }: Props) {
  const [error, setError] = useState<string | null>(null);

  const fetchClientSecret = async (): Promise<string> => {
    setError(null);
    let result: Awaited<ReturnType<typeof createCheckoutSession>>;
    try {
      result = await createCheckoutSession({
        data: { packageCode, returnUrl, environment: getStripeEnvironment() },
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      console.error("Checkout error:", e);
      setError(message);
      throw e;
    }
    if ("error" in result) {
      console.error("Checkout error:", result.error);
      setError(result.error);
      throw new Error(result.error);
    }
    if (!result.clientSecret) {
      setError("Stripe did not return a client secret");
      throw new Error("Stripe did not return a client secret");
    }
    return result.clientSecret;
  };

  return (
    <div id="checkout">
      {error && (
        <div className="mb-3 rounded border border-red-400/60 bg-red-500/10 p-3 text-xs text-red-300">
          Erro no checkout: {error}
        </div>
      )}
      <EmbeddedCheckoutProvider stripe={getStripe()} options={{ fetchClientSecret }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}
