import Image from "next/image";

/** Fills its positioned parent, optionally with a different photo on mobile. */
export function Photo({
  src,
  alt,
  mobileSrc,
  mobileAlt = alt,
  sizes,
}: {
  src: string;
  alt: string;
  mobileSrc?: string;
  mobileAlt?: string;
  sizes: string;
}) {
  return (
    <>
      {mobileSrc && (
        <Image
          src={mobileSrc}
          alt={mobileAlt}
          fill
          sizes={sizes}
          className="object-cover lg:hidden"
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={`object-cover ${mobileSrc ? "max-lg:hidden" : ""}`}
      />
    </>
  );
}
