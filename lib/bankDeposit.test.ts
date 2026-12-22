import test from "node:test";
import assert from "node:assert/strict";
import { slipError, transferSeconds } from "./cashierLimits";

test("bank countdown measures elapsed time even when a tab was suspended", () => {
  assert.equal(transferSeconds(100,100),900);
  assert.equal(transferSeconds(100,32100),868);
  assert.equal(transferSeconds(100,900099),1);
  assert.equal(transferSeconds(100,900100),0);
  assert.equal(transferSeconds(100,1000000),0);
});

test("bank slip must be a nonempty image of up to 10 MiB", () => {
  const file = {type:"image/jpeg",size:10 * 1024 * 1024};
  assert.equal(slipError(file),null);
  assert.equal(slipError({...file,size:file.size + 1}),"size");
  assert.equal(slipError({...file,size:0}),"image");
  assert.equal(slipError({...file,type:"application/pdf"}),"image");
});
