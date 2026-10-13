#!/usr/bin/env bash
# อัปโหลดตัวแปรจากไฟล์ local ไป Vercel (ต้อง vercel login + vercel link ก่อน)
# ใช้: คัดลอก .env.example → .env.vercel ใส่ค่าจริง แล้วรัน ./scripts/vercel-sync-env.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENV_FILE="${1:-$ROOT/.env.vercel}"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "ไม่พบ $ENV_FILE — คัดลอกจาก .env.example แล้วใส่ค่าก่อน"
  exit 1
fi

if ! command -v vercel >/dev/null 2>&1; then
  echo "ใช้: pnpm dlx vercel@latest login && pnpm dlx vercel@latest link"
  VERCEL=(pnpm dlx vercel@latest)
else
  VERCEL=(vercel)
fi

TARGETS=(production preview development)

while IFS= read -r line || [[ -n "$line" ]]; do
  line="${line%%#*}"
  line="$(echo "$line" | sed 's/^[[:space:]]*//;s/[[:space:]]*$//')"
  [[ -z "$line" ]] && continue
  key="${line%%=*}"
  val="${line#*=}"
  key="$(echo "$key" | sed 's/[[:space:]]*$//')"
  val="$(echo "$val" | sed 's/^[[:space:]]*//')"
  [[ -z "$key" || -z "$val" ]] && continue

  for env in "${TARGETS[@]}"; do
    echo "→ $key ($env)"
    printf '%s' "$val" | "${VERCEL[@]}" env add "$key" "$env" --force 2>/dev/null \
      || printf '%s' "$val" | "${VERCEL[@]}" env add "$key" "$env"
  done
done < "$ENV_FILE"

echo "เสร็จ — ไป Vercel Dashboard กด Redeploy หรือรัน: pnpm dlx vercel@latest --prod"
