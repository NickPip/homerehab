"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronRight, Dumbbell, Grid2X2, Hand, Plus, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import { categories, formatPrice, products, type Product } from "./catalog";
import { useCart } from "./Storefront";
import styles from "./store.module.css";

const filters = ["ყველა", ...categories] as const;
const filterIcons = { ყველა: Grid2X2, ვარჯიში: Dumbbell, მასაჟი: Sparkles, მობილობა: Hand };

export default function Shop() {
  const [category, setCategory] = useState<(typeof filters)[number]>("ყველა");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const search = query.trim().toLocaleLowerCase("ka");
  const visible = products.filter((product) =>
    (category === "ყველა" || product.category === category) &&
    `${product.name} ${product.description}`.toLocaleLowerCase("ka").includes(search),
  );
  if (sort !== "featured") {
    visible.sort((a, b) => sort === "price-up" ? a.price - b.price : b.price - a.price);
  }

  return (
    <main className={styles.shell}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <h1>სარეაბილიტაციო ნივთები სახლისთვის</h1>
          <p>სავარჯიშო, მასაჟისა და მოძრაობის აღჭურვილობა სახლში გამოსაყენებლად.</p>
          <a href="#catalog" className={styles.heroAction}>კატალოგის ნახვა <ArrowDown size={18} aria-hidden="true" /></a>
        </div>
        <div className={styles.heroImage}>
          <Image src="/shop/hero.webp" fill priority sizes="(max-width: 767px) 100vw, 55vw" alt="სავარჯიშო ხალიჩა, რეზინის ლენტი და მასაჟის ბურთი" />
        </div>
      </section>

      <section id="catalog" className={styles.catalog}>
        <div className={styles.catalogHeading}>
          <div>
            <h2>კატალოგი</h2>
            <p aria-live="polite">{visible.length} ნივთი</p>
          </div>
          <div className={styles.searchTools}>
            <label className={styles.search}>
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">ნივთის ძიება</span>
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="მოძებნე ნივთი" />
            </label>
            <select aria-label="დალაგება" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">დალაგება</option>
              <option value="price-up">ფასი ზრდადობით</option>
              <option value="price-down">ფასი კლებადობით</option>
            </select>
          </div>
        </div>
        <div className={styles.catalogBody}>
          <div className={styles.filters} aria-label="კატეგორიები">
            <h3>კატეგორიები</h3>
            {filters.map((filter) => {
              const Icon = filterIcons[filter];
              return (
                <button key={filter} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)}>
                  <Icon size={17} aria-hidden="true" /><span>{filter}</span>
                  <ChevronRight className={styles.filterArrow} size={15} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          {visible.length ? (
            <div className={styles.productGrid}>{visible.map((product) => <ProductCard key={product.id} product={product} />)}</div>
          ) : (
            <div className={styles.empty}>
              <Search size={28} aria-hidden="true" />
              <p>ნივთი ვერ მოიძებნა</p>
              <button type="button" className={styles.secondary} onClick={() => { setQuery(""); setCategory("ყველა"); }}>
                ფილტრების გასუფთავება
              </button>
            </div>
          )}
        </div>
        <p className={styles.demoNote}>საცდელი კატალოგი · პროდუქტები და ფასები საილუსტრაციოა</p>
      </section>
    </main>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { items, ready, changeQuantity, openCart } = useCart();
  const quantity = items.find((item) => item.product.id === product.id)?.quantity ?? 0;
  const href = `/shop/products/${product.id}`;

  return (
    <article className={styles.card}>
      <Link href={href} aria-label={`${product.name} — დეტალები`} className={styles.cardImage}>
        <Image src={`/shop/${product.id}.webp`} sizes="(max-width: 599px) 50vw, (max-width: 1000px) 45vw, 26vw" alt="" fill />
        <span><ArrowRight size={18} aria-hidden="true" /></span>
      </Link>
      <div className={styles.cardBody}>
        <p className={styles.categoryLabel}>{product.category}</p>
        <h3><Link href={href}>{product.name}</Link></h3>
        <div className={styles.cardAction}>
          <p>{formatPrice(product.price)}</p>
          <button type="button" disabled={!ready || quantity >= 99} aria-label={`${product.name} — კალათაში დამატება`} onClick={() => {
            changeQuantity(product.id, quantity + 1);
            openCart();
          }}><Plus size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </article>
  );
}
