"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Banknote, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from "react";
import { deliveryFee, formatPrice, products, type Product } from "./catalog";
import styles from "./store.module.css";

type Cart = Record<string, number>;
type CartEntry = { product: Product; quantity: number };
type CartContext = {
  items: CartEntry[];
  count: number;
  subtotal: number;
  ready: boolean;
  changeQuantity: (id: string, quantity: number) => void;
  reset: () => void;
  openCart: () => void;
};

const StoreCart = createContext<CartContext | null>(null);
const storageKey = "homerehab-shop-cart";

export function useCart() {
  const value = useContext(StoreCart);
  if (!value) throw new Error("Shop components require Storefront");
  return value;
}

export function Storefront({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({});
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
      if (saved && typeof saved === "object") {
        const recovered: Cart = {};
        for (const { id } of products) {
          const quantity = (saved as Record<string, unknown>)[id];
          if (typeof quantity === "number" && Number.isInteger(quantity) && quantity > 0 && quantity <= 99) {
            recovered[id] = quantity;
          }
        }
        setCart(recovered);
      }
    } catch {
      // Keep the cart available for the current session.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch {
      // Storage can be unavailable in private browsing.
    }
  }, [cart, ready]);

  const items = products.filter(({ id }) => cart[id] > 0).map((product) => ({
    product, quantity: cart[product.id],
  }));
  const count = items.reduce((sum, { quantity }) => sum + quantity, 0);
  const subtotal = items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);

  function changeQuantity(id: string, quantity: number) {
    setCart((previous) => ({ ...previous, [id]: Math.min(99, Math.max(0, quantity)) }));
    setNotice(quantity > 0 ? "კალათა განახლდა" : "ნივთი ამოღებულია კალათიდან");
  }

  function openCart() {
    if (!dialog.current?.open) dialog.current?.showModal();
  }

  return (
    <StoreCart.Provider value={{ items, count, subtotal, ready, changeQuantity, reset: () => setCart({}), openCart }}>
      <div className={styles.store}>
        <div className={styles.utility}>
          <div className={styles.shell}>
            <span><Truck size={15} aria-hidden="true" /> მიწოდება თბილისში</span>
            <span><Banknote size={16} aria-hidden="true" /> გადახდა მიღებისას</span>
          </div>
        </div>
        <header className={styles.header}>
          <div className={styles.shell}>
            <Link href="/shop" className={styles.brand} aria-label="HomeRehab მაღაზია">
              <Image src="/logo.png" width={105} height={45} alt="HomeRehab" />
              <span>მაღაზია</span>
            </Link>
            <nav className={styles.navigation} aria-label="მაღაზიის მთავარი ნავიგაცია">
              <Link href="/shop#catalog" className={styles.navCatalog}>კატალოგი</Link>
              <Link href="/" className={styles.siteLink}><ArrowLeft size={15} aria-hidden="true" /> სერვისები</Link>
              <button type="button" onClick={openCart} className={styles.cartButton} aria-label={`კალათა, ${count} ნივთი`}>
                <ShoppingBag size={19} aria-hidden="true" /><span className={styles.cartLabel}>კალათა</span>
                <span className={styles.cartCount}>{count}</span>
              </button>
            </nav>
          </div>
        </header>

        {children}

        <footer className={styles.footer}>
          <div className={styles.shell}>
            <Link href="/shop" aria-label="HomeRehab მაღაზია"><Image src="/logo.png" width={105} height={45} alt="HomeRehab" /></Link>
            <nav aria-label="ფუთერის ნავიგაცია">
              <Link href="/shop#catalog">კატალოგი</Link><Link href="/">რეაბილიტაციის სერვისები</Link>
            </nav>
            <p>საცდელი მაღაზია · ფასები საილუსტრაციოა</p>
          </div>
        </footer>

        <p className="sr-only" role="status">{notice}</p>

        <dialog ref={dialog} aria-labelledby="cart-title" className={styles.drawer} onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}>
          <div className={styles.drawerInner}>
            <div className={styles.drawerHeader}>
              <div>
                <h2 id="cart-title">კალათა</h2>
                <p>{count} ნივთი</p>
              </div>
              <button type="button" className={styles.iconButton} aria-label="დახურვა" onClick={() => dialog.current?.close()}>
                <X size={21} aria-hidden="true" />
              </button>
            </div>
            {items.length > 0 ? (
              <>
                <ul className={styles.cartItems}>
                  {items.map(({ product, quantity }) => (
                    <li className={styles.cartItem} key={product.id}>
                      <Image src={`/shop/${product.id}.webp`} width={76} height={76} alt="" />
                      <div className={styles.cartItemInfo}>
                        <Link href={`/shop/products/${product.id}`} onClick={() => dialog.current?.close()}>{product.name}</Link>
                        <p>{formatPrice(product.price * quantity)}</p>
                        <Quantity value={quantity} label={product.name} onChange={(value) => changeQuantity(product.id, value)} />
                      </div>
                      <button type="button" className={styles.iconButton} aria-label={`${product.name} — ამოღება`} onClick={() => changeQuantity(product.id, 0)}>
                        <Trash2 size={18} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className={styles.drawerTotal}>
                  <OrderTotal subtotal={subtotal} />
                  <Link href="/shop/checkout" onClick={() => dialog.current?.close()} className={styles.primary}>
                    შეკვეთის გაფორმება <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </>
            ) : (
              <div className={styles.empty}>
                <ShoppingBag aria-hidden="true" size={30} />
                <p>კალათა ცარიელია</p>
                <Link href="/shop#catalog" onClick={() => dialog.current?.close()} className={styles.secondary}>კატალოგის ნახვა</Link>
              </div>
            )}
          </div>
        </dialog>
      </div>
    </StoreCart.Provider>
  );
}

export function Quantity({ value, label, minimum = 1, onChange }: {
  value: number; label: string; minimum?: number; onChange: (value: number) => void;
}) {
  return (
    <div className={styles.quantity}>
      <button type="button" disabled={value <= minimum} aria-label={`${label} — რაოდენობის შემცირება`} onClick={() => onChange(value - 1)}><Minus size={16} aria-hidden="true" /></button>
      <span aria-live="polite">{value}</span>
      <button type="button" disabled={value >= 99} aria-label={`${label} — რაოდენობის გაზრდა`} onClick={() => onChange(value + 1)}><Plus size={16} aria-hidden="true" /></button>
    </div>
  );
}

export function OrderTotal({ subtotal }: { subtotal: number }) {
  return (
    <dl className={styles.totals}>
      <div><dt>ნივთების ჯამი</dt><dd>{formatPrice(subtotal)}</dd></div>
      <div><dt>მიწოდება</dt><dd>{formatPrice(deliveryFee)}</dd></div>
      <div><dt>სულ გადასახდელი</dt><dd>{formatPrice(subtotal + deliveryFee)}</dd></div>
    </dl>
  );
}
