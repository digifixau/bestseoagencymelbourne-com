import Image from "next/image";

/**
 * Endorsed-product lockup (brand guide slide 26): the Best SEO Melbourne mark,
 * then the product name. The DigiFix logo itself appears only in the footer
 * endorsement.
 */
export function SiteLogo() {
  return (
    <span className="flex items-center gap-3">
      <Image
        src="/images/logo.png"
        alt=""
        width={512}
        height={512}
        sizes="44px"
        priority
        className="h-11 w-11 shrink-0"
      />
      <span className="font-display text-lg leading-none font-bold tracking-[-0.01em] text-midnight">
        Best SEO Melbourne
      </span>
    </span>
  );
}
