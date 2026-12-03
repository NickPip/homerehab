import type { ReactNode } from "react";
import { Storefront } from "./Storefront";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return <Storefront>{children}</Storefront>;
}
