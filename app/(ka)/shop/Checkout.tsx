"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Banknote, Check, ShoppingBag } from "lucide-react";
import { type FormEvent, useState } from "react";
import { formatPrice } from "./catalog";
import { OrderTotal, useCart } from "./Storefront";
import styles from "./store.module.css";

export function Checkout() {
  const { items, subtotal, ready, reset, openCart } = useCart();
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!items.length) return;
    const data = new FormData(event.currentTarget);
    const fields = ["customer", "address"];
    if (fields.some((field) => !String(data.get(field) ?? "").trim())) {
      setError("შეავსე სახელი და მიწოდების მისამართი.");
      return;
    }
    setComplete(true);
    reset();
  }

  return (
    <main className={`${styles.shell} ${styles.innerPage} ${styles.checkoutPage}`}>
      <Link href="/shop#catalog" className={styles.backLink}><ArrowLeft size={17} aria-hidden="true" /> კატალოგი</Link>
      <h1>{complete ? "საცდელი შეკვეთა დასრულდა" : "შეკვეთის გაფორმება"}</h1>
      {complete ? (
        <div className={styles.empty} role="status">
          <Check size={30} aria-hidden="true" />
          <p>შეკვეთის მონაცემები არ გაგზავნილა.</p>
          <Link href="/shop#catalog" className={styles.primary}>კატალოგზე დაბრუნება</Link>
        </div>
      ) : !ready ? <p role="status">კალათა იტვირთება…</p> : items.length === 0 ? (
        <div className={styles.empty}>
          <ShoppingBag size={30} aria-hidden="true" />
          <p>კალათა ცარიელია</p>
          <Link href="/shop#catalog" className={styles.primary}>კატალოგის ნახვა</Link>
        </div>
      ) : (
        <form className={styles.checkoutGrid} onSubmit={submit}>
          <div className={styles.checkoutFields}>
            <section className={styles.checkoutPanel}>
              <h2>საკონტაქტო მონაცემები</h2>
              <p className={styles.demoNote}>საცდელი შეკვეთისთვის გამოიყენე გამოგონილი მონაცემები.</p>
              <div className={styles.fieldGrid}>
                <label>სახელი და გვარი<input name="customer" required maxLength={100} /></label>
                <label>ტელეფონი<input name="phone" type="tel" required maxLength={32} pattern={String.raw`\+?[0-9][0-9 ]{7,}`} /></label>
              </div>
            </section>
            <section className={styles.checkoutPanel}>
              <h2>მიწოდება თბილისში</h2>
              <label>მისამართი<input name="address" required maxLength={240} /></label>
            </section>
            <section className={styles.checkoutPanel}>
              <h2>გადახდა</h2>
              <p className={styles.payment}><Banknote size={20} aria-hidden="true" /> გადახდა მიღებისას</p>
            </section>
          </div>
          <section className={`${styles.checkoutPanel} ${styles.checkoutSummary}`}>
            <div className={styles.summaryHeading}>
              <h2>შეკვეთის ჯამი</h2>
              <button type="button" onClick={openCart}>კალათის შეცვლა</button>
            </div>
            <ul className={styles.summaryItems}>
              {items.map(({ product, quantity }) => (
                <li key={product.id}>
                  <Image src={`/shop/${product.id}.webp`} width={48} height={48} alt="" />
                  <span>{product.name} <small>× {quantity}</small></span>
                  <strong>{formatPrice(product.price * quantity)}</strong>
                </li>
              ))}
            </ul>
            <OrderTotal subtotal={subtotal} />
            {error && <p role="alert" className={styles.fieldError}>{error}</p>}
            <button type="submit" className={styles.primary}>საცდელი შეკვეთის დასრულება</button>
          </section>
        </form>
      )}
    </main>
  );
}
