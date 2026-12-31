import { withBase } from "./with-base";

/**
 * Points next/image at the WebP copies made by scripts/optimize-images.mjs,
 * since a static site has no server to resize photos on request.
 */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  return withBase(src.replace(/\.jpg$/, `-${width}.webp`));
}
