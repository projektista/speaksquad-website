import { useState } from "react";
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from "@stripe/react-stripe-js";
import { getStripe, getStripeEnvironment, type PackageCode } from "@/lib/stripe";
import { createCheckoutSession } from "@/lib/payments.functions";
import type { Lang } from "@/lib/i18n";

const checkoutErrorMessage: Record<Lang, string> = {
  pt: "Não foi possível abrir o pagamento agora. Tente de novo em alguns minutos. Se continuar, fale com a gente em contact@speaksquad.co.",
  jp: "お支払い画面を開けませんでした。しばらくしてからもう一度お試しください。解決しない場合は contact@speaksquad.co までご連絡ください。",
};

interface Props {
  packageCode: PackageCode;
  returnUrl: string;
  lang: Lang;
}

export function StripeEmbeddedCheckout({ packageCode, returnUrl, lang }: Props) {
  const [error, setError] = useState(false);

  const fetchClientSecret = async (): Promise<string> => {
    setError(false);
    let result: Awaited<ReturnType<typeof createCheckoutSession>>;
    try {
      result = await createCheckoutSession({
        data: { packageCode, returnUrl, environment: getStripeEnvironment() },
      });
    } catch (e) {
      console.error("Checkout error:", e);
      setError(true);
      throw e;
    }
    if ("error" in result) {
      console.error("Checkout error:", result.error);
      setError(true);
      throw new Error(result.error);
    }
    if (!result.clientSecret) {
      console.error("Checkout error: Stripe did not return a client secret");
      setError(true);
      throw new Error("Stripe did not return a client secret");
    }
    return result.clientSecret;
  };

  return (
    <div id="checkout">
      {error && (
        <div className="mb-3 rounded border border-red-400/60 bg-red-500/10 p-3 text-xs text-red-300">
          {checkoutErrorMessage[lang]}
        </div>
      )}
      <EmbeddedCheckoutProvider stripe={getStripe()} options={{ fetchClientSecret }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}
