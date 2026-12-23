import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

/**
 * Keep the historical imported baseline intact. Per AGENTS.md, Black-Purple now owns
 * its API standard: reviewed changes have a reason and checksum in projectOverrides.
 * Both unchanged baseline files and overridden/new files remain checked for drift.
 */
const ROOT = process.cwd();
const MANIFEST = join(ROOT, "backend-layer.manifest.json");
const IS_SOURCE = existsSync(join(ROOT, "scripts/backend-layer/sync.mjs"));

interface BackendLayerManifest {
  source: string;
  commit: string;
  files: Record<string, string>;
  extensions: string[];
  /** Reviewed Black-Purple changes supersede the historical glass snapshot. */
  projectOverrides?: Record<string, { sha256: string; reason: string }>;
}

const sha256 = (path: string) =>
  createHash("sha256").update(readFileSync(path, "utf8").replace(/\r\n/g, "\n")).digest("hex");

test("backend layer matches the baseline and documented project overrides", { skip: IS_SOURCE && "glass คือต้นแบบ" }, () => {
  assert.ok(existsSync(MANIFEST), "ไม่พบ backend-layer.manifest.json — รัน `pnpm backend:sync` ใน glass");
  const manifest = JSON.parse(readFileSync(MANIFEST, "utf8")) as BackendLayerManifest;
  const missing: string[] = [];
  const changed: string[] = [];
  const expected = { ...manifest.files };
  for (const [file, override] of Object.entries(manifest.projectOverrides ?? {})) {
    assert.ok(override.reason.trim(), `Missing reason for project override: ${file}`);
    assert.match(override.sha256, /^[a-f0-9]{64}$/);
    expected[file] = override.sha256;
  }
  for (const [file, hash] of Object.entries(expected)) {
    const path = join(ROOT, file);
    if (!existsSync(path)) missing.push(file);
    else if (sha256(path) !== hash) changed.push(file);
  }
  assert.deepEqual(missing, [], `ไฟล์ในชั้นเชื่อม back-end หายไป (glass ${manifest.commit}):\n${missing.join("\n")}`);
  assert.deepEqual(
    changed,
    [],
    `ไฟล์ต่างจาก baseline/Black-Purple override — ตรวจการเปลี่ยนแปลงและปรับ projectOverrides ตาม AGENTS.md:\n${changed.join("\n")}`,
  );
});
