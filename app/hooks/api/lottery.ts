"use client";

import {
  fetchLotteryCatalog,
  fetchLotteryHub,
  fetchLotteryPlayRounds,
  fetchThaiLottoBoard,
  fetchYikiBoard,
  lotteryCatalogSnapshot,
  lotteryHubSnapshot,
  thaiLottoBoardSnapshot,
  yikiBoardSnapshot,
} from "@/lib/api/lotteryContent";
import { useApi } from "@/app/hooks/useApi";

/**
 * เนื้อหาหวย (สาธารณะ) — แคตตาล็อก · hub · รอบเปิดรับ · กระดานแทง
 * ข้อมูลคงที่ใส่ fallbackData เพื่อให้ HTML จาก server มีเนื้อหาครบ (LCP ไม่ต้องรอ hydrate + fetch) · SWR ยัง revalidate ตามปกติ
 */
export const useLotteryCatalog = () =>
  useApi(["lottery-catalog"], fetchLotteryCatalog, { swr: { fallbackData: lotteryCatalogSnapshot() } });
export const useLotteryHub = () =>
  useApi(["lottery-hub"], fetchLotteryHub, { swr: { fallbackData: lotteryHubSnapshot() } });
/** รอบของตลาด — อิงเวลาปัจจุบัน ดึงฝั่ง client เท่านั้น (ไม่มี SSR snapshot คนละเวลา) */
export const useLotteryPlayRounds = (slug: string) =>
  useApi(["lottery-rounds", slug], () => fetchLotteryPlayRounds(slug));
export const useYikiBoard = () =>
  useApi(["yiki-board"], fetchYikiBoard, { swr: { fallbackData: yikiBoardSnapshot() } });
export const useThaiLottoBoard = () =>
  useApi(["thai-lotto-board"], fetchThaiLottoBoard, { swr: { fallbackData: thaiLottoBoardSnapshot() } });
