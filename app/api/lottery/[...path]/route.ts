import { readMockLotteryContent } from "@/lib/lottery/mockContent";
import { isMockMode } from "@/lib/api/mock";

/** Public mock reads. Existing authenticated bets/slips routes take precedence. */
export async function GET(request: Request, context: { params: Promise<{ path: string[] }> }) {
  if (!isMockMode()) return Response.json({ error: "Mock lottery API is disabled" }, { status: 404 });
  const { path } = await context.params;
  const result = await readMockLotteryContent(path.join("/"), new URL(request.url).searchParams);
  return Response.json(result.ok ? result.data : { error: result.error.message }, {
    status: result.ok ? result.status : result.error.status,
    headers: { "Cache-Control": "no-store", "X-Lottery-Data-Source": "mock" },
  });
}
