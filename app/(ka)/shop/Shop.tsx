"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowLeft, ArrowUpRight, Banknote, Check, Minus, Plus, Search, ShoppingBag, Truck, X,
} from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { categories, deliveryFee, formatPrice, products, type Product } from "./catalog";

const storageKey = "homerehab-shop-cart";
const primaryButton = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#227243] px-5 py-2.5 font-semibold text-white transition hover:bg-[#185933] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#227243]";

type Cart = Record<string, number>;
type DialogView = "cart" | "checkout" | "complete" | "product";
type Sort = "featured" | "price-up" | "price-down";

export default function Shop() {
  const [category, setCategory] = useState("ყველა");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const [cart, setCart] = useState<Cart>({});
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState("");
  const [view, setView] = useState<DialogView>("cart");
  const [selected, setSelected] = useState<Product | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
      if (stored && typeof stored === "object") {
        const items: Cart = {};
        for (const { id } of products) {
          const quantity = (stored as Record<string, unknown>)[id];
          if (typeof quantity === "number" && Number.isInteger(quantity) && quantity > 0 && quantity <= 99) {
            items[id] = quantity;
          }
        }
        setCart(items);
      }
    } catch {
      // The current session can still use the cart when storage is unavailable.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch {
      // Keep the cart available in memory.
    }
  }, [cart, loaded]);

  const items = products.filter(({ id }) => cart[id] > 0);
  const count = items.reduce((sum, { id }) => sum + cart[id], 0);
  const subtotal = items.reduce((sum, { id, price }) => sum + price * cart[id], 0);
  const search = query.trim().toLocaleLowerCase("ka");
  const visible = products.filter((product) =>
    (category === "ყველა" || product.category === category) &&
    `${product.name} ${product.description}`.toLocaleLowerCase("ka").includes(search),
  );

  if (sort !== "featured") {
    visible.sort((a, b) => sort === "price-up" ? a.price - b.price : b.price - a.price);
  }

  function changeQuantity(product: Product, delta: number) {
    setCart((previous) => ({
      ...previous,
      [product.id]: Math.max(0, Math.min(99, (previous[product.id] ?? 0) + delta)),
    }));
    setNotice(delta > 0 ? `კალათაში დაემატა — ${product.name}` : `რაოდენობა შემცირდა — ${product.name}`);
  }

  function openDialog(next: DialogView, product?: Product) {
    if (product) setSelected(product);
    setView(next);
    dialog.current?.showModal();
  }

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!count) return;
    setCart({});
    setView("complete");
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] text-[#18343c]">
      <header className="sticky top-0 z-30 border-b border-[#e5eae8] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <Link href="/shop" aria-label="HomeRehab მაღაზია" className="inline-flex items-center gap-3">
            <Image src="/logo.png" alt="HomeRehab" width={101} height={43} className="h-9 w-auto sm:h-10" />
            <span className="hidden border-l border-slate-200 pl-3 text-sm font-semibold sm:inline">მაღაზია</span>
          </Link>
          <nav aria-label="მაღაზიის ნავიგაცია" className="flex items-center gap-3 sm:gap-6">
            <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-[#2C6B8E] hover:underline sm:text-sm">
              <ArrowLeft size={15} aria-hidden="true" /> HomeRehab
            </Link>
            <button type="button" onClick={() => openDialog("cart")} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#dbe7e2] bg-[#f3f8f5] px-3 text-sm font-semibold text-[#195939] hover:bg-[#e8f3eb] sm:px-4" aria-label={`კალათა, ${count} ნივთი`}>
              <ShoppingBag size={18} aria-hidden="true" /><span className="hidden sm:inline">კალათა</span>
              <span className="rounded-full bg-[#227243] px-2 py-0.5 text-xs text-white">{count}</span>
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-8 sm:pt-9">
          <div className="grid overflow-hidden rounded-3xl bg-[#e8f2ef] md:grid-cols-[1.05fr_1fr]">
            <div className="flex flex-col items-start justify-center px-6 py-8 sm:px-12 sm:py-14">
              <h1 className="max-w-xl text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.16] tracking-tight text-[#18343c]">სარეაბილიტაციო ნივთები სახლისთვის</h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#455e60] sm:text-lg">სავარჯიშო, მასაჟისა და მოძრაობის აღჭურვილობა ერთ კატალოგში.</p>
              <a href="#catalog" className={`${primaryButton} mt-6`}>კატალოგის ნახვა <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
            <div className="relative min-h-[220px] md:min-h-[350px]">
              <Image src="/shop/hero.webp" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" alt="სავარჯიშო ხალიჩა, რეზინის ლენტი და მასაჟის ბურთი" />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-[#e1eae6] bg-white px-4 py-3 text-sm sm:px-6">
            <span className="inline-flex items-center gap-2"><Truck size={18} className="text-[#227243]" aria-hidden="true" /> მიწოდება თბილისში</span>
            <span className="inline-flex items-center gap-2"><Banknote size={18} className="text-[#227243]" aria-hidden="true" /> გადახდა მიღებისას</span>
            <span className="text-[#506467] sm:ml-auto">საცდელი კატალოგი · ფასები საილუსტრაციოა</span>
          </div>
        </section>

        <section id="catalog" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-8 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><h2 className="text-2xl font-bold sm:text-3xl">კატალოგი</h2><p className="mt-1 text-sm text-[#506467]" aria-live="polite">{visible.length} ნივთი</p></div>
            <div className="flex w-full flex-wrap gap-2 sm:w-auto">
              <label className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-xl border border-[#dce7e3] bg-white px-3 focus-within:ring-2 focus-within:ring-[#2C6B8E] sm:flex-none">
                <Search size={18} className="shrink-0 text-[#506467]" aria-hidden="true" />
                <span className="sr-only">ნივთის ძიება</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ნივთის ძიება" className="w-full min-w-0 bg-transparent text-sm outline-none sm:w-40" />
              </label>
              <select aria-label="დალაგება" value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="min-h-11 rounded-xl border border-[#dce7e3] bg-white px-3 text-sm">
                <option value="featured">ნაგულისხმევი</option>
                <option value="price-up">ფასი ზრდადობით</option>
                <option value="price-down">ფასი კლებადობით</option>
              </select>
            </div>
          </div>
          <div aria-label="კატეგორიები" className="my-5 flex flex-wrap gap-2">
            {["ყველა", ...categories].map((item) => (
              <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}
                className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${category === item ? "border-[#2C6B8E] bg-[#2C6B8E] text-white" : "border-[#dce7e3] bg-white hover:border-[#2C6B8E]"}`}>
                {item}
              </button>
            ))}
          </div>
          {visible.length === 0 && <p className="rounded-2xl border border-[#e1eae6] bg-white p-8 text-center">ნივთი ვერ მოიძებნა.</p>}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-2xl border border-[#e1eae6] bg-white">
                <button type="button" onClick={() => openDialog("product", product)} aria-label={`${product.name} — დეტალები`} className="relative block aspect-[5/4] w-full overflow-hidden bg-[#f0f3f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2C6B8E]">
                  <Image src={`/shop/${product.id}.webp`} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" alt="" className="object-cover transition duration-300 hover:scale-105" />
                </button>
                <div className="p-4 sm:p-5">
                  <p className="text-xs font-semibold text-[#226448]">{product.category}</p>
                  <h3 className="mt-1 font-bold leading-snug">{product.name}</h3>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <p className="font-bold tabular-nums">{formatPrice(product.price)}</p>
                    <button type="button" disabled={(cart[product.id] ?? 0) >= 99} onClick={() => changeQuantity(product, 1)}
                      aria-label={`${product.name} — კალათაში დამატება`} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[#ecf5ef] px-3 text-sm font-semibold text-[#195939] hover:bg-[#dceee3] disabled:opacity-50">
                      <Plus size={17} aria-hidden="true" /> {cart[product.id] ? `კალათაში · ${cart[product.id]}` : "დამატება"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p role="status" className="sr-only">{notice}</p>
        </section>
      </main>

      <footer className="border-t border-[#e1eae6] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm sm:px-8">
          <span className="font-bold">HomeRehab</span>
          <Link href="/" className="inline-flex items-center gap-1.5 font-semibold text-[#2C6B8E] hover:underline">რეაბილიტაციის სერვისები <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </footer>

      <dialog ref={dialog} aria-labelledby="shop-dialog-title" onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }} className="m-0 ml-auto h-dvh max-h-none w-full max-w-md overscroll-contain bg-white p-0 text-[#18343c] shadow-xl backdrop:bg-slate-900/40">
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#e1eae6] bg-white px-5 py-4">
            <h2 id="shop-dialog-title" className="text-lg font-bold">
              {view === "product" ? selected?.name : view === "checkout" ? "შეკვეთის გაფორმება" : view === "complete" ? "საცდელი შეკვეთა" : "შენი კალათა"}
            </h2>
            <button type="button" aria-label="დახურვა" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-slate-100"><X size={21} aria-hidden="true" /></button>
          </div>

          {view === "product" && selected && (
            <div className="space-y-5 p-5">
              <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-[#f0f3f1]">
                <Image src={`/shop/${selected.id}.webp`} fill sizes="448px" alt={selected.name} className="object-cover" />
              </div>
              <p className="leading-relaxed text-[#455e60]">{selected.description}</p>
              <p className="text-lg font-bold">{formatPrice(selected.price)}</p>
              <button type="button" disabled={(cart[selected.id] ?? 0) >= 99} onClick={() => {
                changeQuantity(selected, 1);
                setView("cart");
              }} className={`${primaryButton} w-full disabled:opacity-50`}>კალათაში დამატება</button>
            </div>
          )}

          {view === "cart" && (
            <div className="p-5">
              {items.length ? (
                <>
                  <ul className="divide-y divide-[#e1eae6]">
                    {items.map((product) => (
                      <li key={product.id} className="flex gap-3 py-4">
                        <Image src={`/shop/${product.id}.webp`} width={72} height={72} alt="" className="size-[72px] rounded-lg bg-[#f0f3f1] object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold">{product.name}</p>
                          <p className="mt-1 text-sm tabular-nums">{formatPrice(product.price * cart[product.id])}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <button type="button" onClick={() => changeQuantity(product, -1)} aria-label={`${product.name} — რაოდენობის შემცირება`} className="grid size-9 place-items-center rounded-lg border"><Minus size={16} aria-hidden="true" /></button>
                            <span className="min-w-5 text-center tabular-nums">{cart[product.id]}</span>
                            <button type="button" disabled={cart[product.id] >= 99} onClick={() => changeQuantity(product, 1)} aria-label={`${product.name} — რაოდენობის გაზრდა`} className="grid size-9 place-items-center rounded-lg border disabled:opacity-50"><Plus size={16} aria-hidden="true" /></button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <OrderTotal subtotal={subtotal} />
                  <button type="button" onClick={() => setView("checkout")} className={`${primaryButton} mt-5 w-full`}>შეკვეთის გაფორმება</button>
                </>
              ) : (
                <div className="py-10 text-center">
                  <ShoppingBag className="mx-auto mb-4 text-[#227243]" size={32} aria-hidden="true" />
                  <p className="font-semibold">კალათა ცარიელია</p>
                  <button type="button" onClick={() => dialog.current?.close()} className={`${primaryButton} mt-5`}>კატალოგზე დაბრუნება</button>
                </div>
              )}
            </div>
          )}

          {view === "checkout" && (
            <form onSubmit={submitOrder} className="space-y-4 p-5">
              <button type="button" onClick={() => setView("cart")} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#2C6B8E]"><ArrowLeft size={17} aria-hidden="true" /> დაბრუნება კალათაში</button>
              <p className="rounded-xl bg-[#eef5f2] p-3 text-sm">ეს საცდელი შეკვეთაა. შეიყვანე გამოგონილი მონაცემები.</p>
              <label className="block text-sm font-semibold">სახელი და გვარი<input required name="customer" maxLength={100} className="mt-1 block min-h-11 w-full rounded-lg border border-slate-300 px-3 font-normal" /></label>
              <label className="block text-sm font-semibold">ტელეფონი<input required name="phone" type="tel" maxLength={32} pattern={String.raw`\+?[0-9][0-9 ]{7,}`} className="mt-1 block min-h-11 w-full rounded-lg border border-slate-300 px-3 font-normal" /></label>
              <label className="block text-sm font-semibold">მიწოდების მისამართი თბილისში<input required name="address" maxLength={240} className="mt-1 block min-h-11 w-full rounded-lg border border-slate-300 px-3 font-normal" /></label>
              <p className="flex items-center gap-2 rounded-xl border border-[#dce7e3] p-3 text-sm font-semibold"><Banknote size={19} className="text-[#227243]" aria-hidden="true" /> გადახდა მიღებისას</p>
              <OrderTotal subtotal={subtotal} />
              <button type="submit" className={`${primaryButton} w-full`}>საცდელი შეკვეთის დასრულება</button>
            </form>
          )}

          {view === "complete" && (
            <div className="space-y-4 p-5 pt-9 text-center">
              <Check size={36} className="mx-auto rounded-full bg-[#e8f3eb] p-2 text-[#227243]" aria-hidden="true" />
              <p className="font-bold" role="status">საცდელი შეკვეთა დასრულდა</p>
              <p className="text-sm text-[#506467]">მონაცემები არ გაგზავნილა და თანხა არ ჩამოგეჭრა.</p>
              <button type="button" onClick={() => dialog.current?.close()} className={primaryButton}>კატალოგზე დაბრუნება</button>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}

function OrderTotal({ subtotal }: { subtotal: number }) {
  return (
    <dl className="space-y-2 rounded-xl bg-[#f3f7f5] p-4 text-sm">
      <div className="flex justify-between gap-2"><dt>ნივთების ჯამი</dt><dd>{formatPrice(subtotal)}</dd></div>
      <div className="flex justify-between gap-2"><dt>მიწოდება</dt><dd>{formatPrice(deliveryFee)}</dd></div>
      <div className="flex justify-between gap-2 border-t border-[#dce7e3] pt-2 font-bold"><dt>სულ გადასახდელი</dt><dd>{formatPrice(subtotal + deliveryFee)}</dd></div>
    </dl>
  );
}
