"use client";

import { useCosmicDesign } from "@/lib/theme";
import Link from "@/lib/i18n/navigation";
import { useLocale } from "@/lib/i18n/navigation";
import { useAuth } from "@/app/components/auth/AuthProvider";
import { useDeposit } from "@/context/DepositContext";
import { useMemberWallet } from "@/app/hooks/api/memberWallet";
import { useNotifications } from "@/app/components/notifications/NotificationProvider";
import { useNotificationFeed } from "@/app/hooks/api/account";
import { NotificationBellButton } from "@/app/components/notifications/NotificationBellButton";
import { CosmicLogoLink } from "@/components/brand/CosmicLogo";
import { ArrowLeft, UserRound } from "lucide-react";

type PageSubHeaderProps = {
  title: string;
  backHref?: string;
  className?: string;
};

/**
 * แถบหัวหน้าย่อย — ปุ่มย้อนกลับวงกลม + ชื่อหน้ากึ่งกลาง (หน้าตาเดียวกับ glass: StandaloneSubHeader)
 * ใช้กับหน้าที่ไม่ใช่หน้าเกม เช่น โปรไฟล์ · แนะนำเพื่อน · VIP · ธุรกรรม
 */
export function PageSubHeader({ title, backHref = "/", className = "" }: PageSubHeaderProps) {
  const { isAuthenticated } = useAuth();
  const cosmicDesign = useCosmicDesign();
  if (cosmicDesign) return <h1 className="sr-only md:hidden">{title}</h1>;
  return (
    <header className={`page-sub-header min-w-0 ${className}`}>
      <div className="relative mx-auto flex min-h-14 w-full max-w-[var(--content-max,1240px)] items-center justify-between px-4 py-2.5 sm:px-5">
        <Link href={backHref} className="cosmic-back-btn relative z-10" aria-label="back">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        {isAuthenticated && <MemberHeaderActions />}
        <h1 className={isAuthenticated ? "sr-only md:not-sr-only" : "page-sub-header__title pointer-events-none absolute left-1/2 max-w-[70%] -translate-x-1/2 select-none truncate text-center text-white"}>
          {title}
        </h1>
        {!isAuthenticated && <div className="h-8 w-8 shrink-0" aria-hidden="true" />}
      </div>
    </header>
  );
}

function MemberHeaderActions() {
  const en = useLocale() === "en";
  const { openDeposit } = useDeposit();
  const { data } = useMemberWallet();
  const { openNotifications } = useNotifications();
  const unread = useNotificationFeed().data?.unreadCount ?? 0;
  return <div className="ml-1 flex min-w-0 flex-1 items-center gap-1 md:hidden">
    <CosmicLogoLink size="header" className="mr-auto min-w-0 shrink [&_img]:!max-w-full [&_img]:!h-6" />
    <button onClick={openDeposit} className="shrink-0 rounded-full bg-[var(--bg-surface-2)] px-2 py-2 text-xs font-bold tabular-nums">
      ฿ {data?.amount.toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2}) ?? "—"} +
    </button>
    <NotificationBellButton size="sm" unreadCount={unread} onClick={openNotifications} />
    <Link href="/profile/account" className="cosmic-back-btn" aria-label={en ? "Profile" : "โปรไฟล์"}><UserRound size={19} /></Link>
  </div>;
}
