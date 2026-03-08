declare module "@cashfreepayments/cashfree-js" {
  type CashfreeMode = "sandbox" | "production";

  interface LoadOptions {
    mode: CashfreeMode;
  }

  interface CheckoutOptions {
    paymentSessionId: string;
    redirectTarget?: "_self" | "_blank" | "_modal";
  }

  interface CashfreeInstance {
    checkout(options: CheckoutOptions): Promise<unknown> | void;
  }

  export function load(options: LoadOptions): Promise<CashfreeInstance | null>;
}
