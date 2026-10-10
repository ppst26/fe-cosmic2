import Image from "next/image";
import Link from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";

/** โลโก้หลักแบรนด์ — public/cosmic-dark.png */
export const COSMIC_LOGO_SRC = "/cosmic-dark.png";

const SIZE_CLASS = {
  sm: "h-7 w-auto",
  md: "h-8 w-auto",
  lg: "h-10 w-auto",
  header: "h-5 w-auto min-[360px]:h-7 min-[390px]:h-8 sm:h-10",
  hero: "h-11 w-auto sm:h-12",
} as const;

type CosmicLogoSize = keyof typeof SIZE_CLASS;

type CosmicLogoProps = {
  size?: CosmicLogoSize;
  priority?: boolean;
  className?: string;
};

/** รูปโลโก้ cosmic (wordmark) */
export function CosmicLogo({ size = "md", priority = false, className }: CosmicLogoProps) {
  return (
    <Image
      src={COSMIC_LOGO_SRC}
      alt="cosmic"
      width={160}
      height={48}
      priority={priority}
      className={cn("max-w-[9.5rem] object-contain object-left", SIZE_CLASS[size], className)}
    />
  );
}

type CosmicLogoLinkProps = CosmicLogoProps & {
  href?: string;
  onClick?: () => void;
};

/** โลโก้ลิงก์ไปหน้าแรก */
export function CosmicLogoLink({
  href = "/",
  onClick,
  size = "md",
  priority = false,
  className,
}: CosmicLogoLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn("inline-flex shrink-0 cursor-pointer", className)}
      aria-label="cosmic — หน้าแรก"
    >
      <CosmicLogo size={size} priority={priority} />
    </Link>
  );
}
