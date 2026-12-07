/**
 * Checkout adapter stub. Checkout is NOT live. The only active state is
 * "disabled". Provider adapters are env-guarded and return "not configured".
 *
 * TODO_REAL_DATA: implement a real provider (Shopify / Stripe / Razorpay)
 * and remove the disabled state only when payments, tax and legal pages
 * are ready.
 */

export type CheckoutState = "disabled";
export const checkoutState: CheckoutState = "disabled";

export type CheckoutProvider = "shopify" | "stripe" | "razorpay";

export type CheckoutItem = { slug: string; quantity: number };

export type CheckoutResult = {
  status: "not_configured";
  message: string;
};

export interface CheckoutAdapter {
  provider: CheckoutProvider;
  isConfigured(): boolean;
  createCheckout(items: CheckoutItem[]): Promise<CheckoutResult>;
}

const notConfigured: CheckoutResult = {
  status: "not_configured",
  message: "Checkout is not configured.",
};

function makeStub(provider: CheckoutProvider, envKey: string): CheckoutAdapter {
  return {
    provider,
    isConfigured: () => Boolean(process.env[envKey]),
    // Even when a key is present, this stub never creates an order.
    createCheckout: async () => notConfigured,
  };
}

const adapters: Record<CheckoutProvider, CheckoutAdapter> = {
  shopify: makeStub("shopify", "SHOPIFY_STOREFRONT_TOKEN"),
  stripe: makeStub("stripe", "STRIPE_SECRET_KEY"),
  razorpay: makeStub("razorpay", "RAZORPAY_KEY_SECRET"),
};

export function getCheckoutAdapter(): CheckoutAdapter | null {
  const name = process.env.CHECKOUT_PROVIDER as CheckoutProvider | undefined;
  return name && adapters[name] ? adapters[name] : null;
}

export async function startCheckout(items: CheckoutItem[]): Promise<CheckoutResult> {
  const adapter = getCheckoutAdapter();
  if (!adapter || !adapter.isConfigured()) return notConfigured;
  return adapter.createCheckout(items);
}
