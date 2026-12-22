"use client";

import Image from "next/image";
import { HubNavLink } from "@/app/components/hub/HubNavLink";
import { FOOTER_PAYMENT_BANKS } from "@/app/data/footerPaymentBanks";
import { useLocale } from "@/lib/i18n/navigation";
import { CosmicLogoLink } from "@/components/brand/CosmicLogo";

const groups = [
  ["หมวดหมู่เกม","Games",[
    ["สล็อต","Slots","/slots"],["คาสิโนสด","Live casino","/casino"],
    ["กีฬา","Sports","/sport"],["เกมโต๊ะ","Table games","/cards"],
    ["ยิงปลา","Fishing","/fishing"],["หวย","Lottery","/lottery"],
  ]],
  ["บัญชีของฉัน","My account",[
    ["โปรไฟล์","Profile","/profile/account"],["ธุรกรรม","Transactions","/transactions"],
    ["โพยหวย","Lottery slips","/lottery/slips"],["คลับ VIP","VIP club","/vip"],
    ["ชวนเพื่อน","Invite friends","/referral"],
  ]],
  ["สิทธิประโยชน์","Rewards",[
    ["โปรโมชั่น","Promotions","/promotions"],["คืนยอด","Cashback","/cashback"],
    ["เช็คอินรายวัน","Daily check-in","/missions/check-in"],["ร้านค้าเพชร","Gems store","/gems-store"],
    ["วงล้อนำโชค","Lucky wheel","/wheel"],
  ]],
] as const;

export function MemberFooter() {
  const en = useLocale() === "en";
  return (
    <footer className="site-footer member-footer w-full text-xs text-[var(--text-secondary)]">
      <div className="mx-auto max-w-[var(--lobby-content-max)] px-4 pt-7 lg:px-6">
        <div className="grid grid-cols-3 items-start gap-x-3 gap-y-6 pb-6 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="col-span-full flex justify-center md:col-span-1 md:justify-start">
            <CosmicLogoLink size="lg"/>
          </div>
          {groups.map(([thai, english, items]) => (
            <section key={english}>
              <h3 className="mb-2 text-sm font-bold text-[var(--text-primary)]">{en ? english : thai}</h3>
              <ul>
                {items.map(([th, name, href]) => (
                  <li key={href}><HubNavLink href={href} className="inline-block py-1.5 hover:text-[var(--accent-primary)]">{en ? name : th}</HubNavLink></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <section className="px-3 py-4 text-center">
          <h3 className="mb-3 text-sm font-bold text-[var(--text-primary)]">{en ? "Payment methods" : "วิธีการชำระเงิน"}</h3>
          <ul className="mx-auto grid max-w-sm grid-cols-8 justify-items-center gap-2 md:flex md:max-w-none md:justify-center md:gap-3">
            {FOOTER_PAYMENT_BANKS.map(bank => <li key={bank.id}>
              <Image src={bank.logoSrc} alt={bank.name} title={bank.name} width={32} height={32} className="aspect-square w-full max-w-8 rounded-full object-contain"/>
            </li>)}
          </ul>
        </section>
        <p className="py-5 text-center">© 2026 cosmicbet. All rights reserved.</p>
      </div>
    </footer>
  );
}
