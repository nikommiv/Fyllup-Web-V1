import Image from "next/image";

type LogoSize = "md" | "lg" | "xl";

/** ~2× previous scale: mobile stays readable; md+ matches ~doubled desktop height (see headers h-20). */
const sizeClass: Record<LogoSize, string> = {
  md: "h-10 w-auto md:h-16",
  lg: "h-12 w-auto md:h-16",
  xl: "h-12 w-auto sm:h-16 md:h-20 lg:h-24",
};

/**
 * Global Fyllup wordmark — keep aspect via `w-auto`; bump size for header/footer legibility.
 */
export function FyllupLogo({
  className = "",
  inverted = false,
  priority,
  size = "lg",
}: {
  className?: string;
  /** White logo on dark backgrounds (SVG tuned for light UI). */
  inverted?: boolean;
  priority?: boolean;
  size?: LogoSize;
}) {
  return (
    <Image
      src="/logo.svg"
      alt="Fyllup"
      width={320}
      height={104}
      className={`object-contain ${sizeClass[size]} ${inverted ? "brightness-0 invert" : ""} ${className}`}
      priority={priority}
    />
  );
}
