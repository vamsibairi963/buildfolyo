export const cashfreeMode = process.env.NEXT_PUBLIC_CASHFREE_ENVIRONMENT?.trim().toLowerCase() === "sandbox"
  ? "sandbox" : "production";
