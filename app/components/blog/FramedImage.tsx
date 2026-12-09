import Image from "next/image";

/**
 * A photo in a fixed-shape frame. Portrait photos (common from phones) sit centered on a blurred,
 * enlarged copy of themselves instead of being cropped or towering over the text — the approach
 * news and health sites use for mixed-orientation photography.
 */
export default function FramedImage({
  src,
  alt,
  sizes,
  priority = false,
  aspect = "aspect-[16/10]",
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  aspect?: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-slate-100 ${aspect} ${className}`}>
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        fill
        sizes="64px"
        className="scale-125 object-cover opacity-70 blur-2xl"
      />
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-contain" />
    </div>
  );
}
