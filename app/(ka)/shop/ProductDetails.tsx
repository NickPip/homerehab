"use client";

import Image from "next/image";
import Link from "next/link";
import { Banknote, ChevronRight, ShoppingBag, Truck } from "lucide-react";
import { useState } from "react";
import { ProductCard } from "./Shop";
import { Quantity, useCart } from "./Storefront";
import { deliveryFee, formatPrice, products, type Product } from "./catalog";
import styles from "./store.module.css";

export function ProductDetails({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { items, ready, changeQuantity, openCart } = useCart();
  const inCart = items.find((item) => item.product.id === product.id)?.quantity ?? 0;
  const related = products.filter((item) => item.id !== product.id && item.category === product.category);

  return (
    <main className={`${styles.shell} ${styles.innerPage}`}>
      <nav className={styles.breadcrumb} aria-label="გვერდის მდებარეობა">
        <Link href="/shop#catalog">კატალოგი</Link><ChevronRight size={15} aria-hidden="true" />
        <span aria-current="page">{product.name}</span>
      </nav>
      <section className={styles.productDetail}>
        <div className={styles.detailImage}>
          <Image src={`/shop/${product.id}.webp`} fill priority sizes="(max-width: 767px) 100vw, 50vw" alt={product.name} />
        </div>
        <div className={styles.detailInfo}>
          <p className={styles.categoryLabel}>{product.category}</p>
          <h1>{product.name}</h1>
          <p className={styles.detailPrice}>{formatPrice(product.price)}</p>
          <p className={styles.description}>{product.description}</p>
          <div className={styles.purchase}>
            <Quantity value={quantity} label={product.name} onChange={setQuantity} />
            <button type="button" className={styles.primary} disabled={!ready || inCart + quantity > 99} onClick={() => {
              changeQuantity(product.id, inCart + quantity);
              openCart();
            }}><ShoppingBag size={19} aria-hidden="true" /> კალათაში დამატება</button>
          </div>
          <div className={styles.deliveryInfo}>
            <p><Truck size={19} aria-hidden="true" /> მიწოდება თბილისში · {formatPrice(deliveryFee)}</p>
            <p><Banknote size={19} aria-hidden="true" /> გადახდა მიღებისას</p>
          </div>
          <p className={styles.demoNote}>საცდელი პროდუქტი · ფასი საილუსტრაციოა</p>
        </div>
      </section>
      {related.length > 0 && (
        <section className={styles.related}>
          <h2>მსგავსი ნივთები</h2>
          <div className={styles.productGrid}>{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
        </section>
      )}
    </main>
  );
}
