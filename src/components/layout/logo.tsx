/** Drawn as masks so that the logo takes the surrounding text colour. */
export function Logo({ className }: { className: string }) {
  return (
    <div
      role="img"
      aria-label="RAÉ by Zhiwaling"
      className={`relative aspect-[216/72.809] ${className}`}
    >
      <div className="absolute inset-[0_0_33.93%_0.25%] bg-current mask-[url(/icons/logo-letters.svg)] mask-size-[100%_100%]" />
      <div className="absolute inset-[82.43%_0_0.01%_0] bg-current mask-[url(/icons/logo-tagline.svg)] mask-size-[100%_100%]" />
    </div>
  );
}
