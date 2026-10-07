import Image from "next/image";

const DIAMOND_SRC = "/assets/gems/diamond.avif";
const WEEK_BONUS_SRC = "/assets/check-in/diamonds.avif";

/** ไอคอนเพชรในการ์ดเช็คอินรายวัน — อ้างอิงร้านค้า (diamond.avif) */
export function CheckInGemIcon({
  className = "relative h-9 w-9 sm:h-10 sm:w-10",
  variant = "single",
}: {
  className?: string;
  variant?: "single" | "bundle";
}) {
  const src = variant === "bundle" ? WEEK_BONUS_SRC : DIAMOND_SRC;
  return (
    <span className={className} aria-hidden="true">
      <Image src={src} alt="" fill sizes="40px" className="object-contain drop-shadow-[0_4px_12px_rgba(168,85,247,0.35)]" />
    </span>
  );
}

/** ภาพประกอบหัวหน้าเช็คอิน */
export function CheckInHeroArt({ className = "relative h-[4.5rem] w-[4.5rem] sm:h-20 sm:w-20" }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <Image
        src="/assets/3d/checkin.avif"
        alt=""
        fill
        sizes="80px"
        className="object-contain object-bottom drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)]"
      />
    </span>
  );
}
