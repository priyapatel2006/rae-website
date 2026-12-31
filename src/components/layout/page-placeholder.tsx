import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Stands in for a page until its design is built. */
export function PagePlaceholder({ title }: { title: string }) {
  return (
    <>
      <main>
        <section className="relative flex h-[420px] items-center justify-center bg-foreground px-6 text-center text-background lg:h-[560px] lg:pt-20">
          <SiteHeader />
          <h1 className="text-[23px] uppercase lg:text-[32px]">{title}</h1>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
