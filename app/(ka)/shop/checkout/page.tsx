import type { Metadata } from "next";
import { Checkout } from "../Checkout";

export const metadata: Metadata = {
  title: "შეკვეთის გაფორმება",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function CheckoutPage() {
  return <Checkout />;
}
