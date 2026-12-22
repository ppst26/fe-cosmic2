import assert from "node:assert/strict";
import test from "node:test";
import { combine, shortcuts, winNumbers } from "./classicDraft";

test("import keeps zeros, skips unavailable and duplicate lines, resets old stakes", () => {
  const type = { id:"three_top_tod", digits:3, label:"tod", rate:150 };
  const line = { typeKey:"three_tod", number:"001", amount:30 };
  const rows = combine([], [line,line,{...line,number:"99"},{...line,typeKey:"three_back"}], [type]);
  assert.deepEqual(rows,[{typeKey:type.id, number:"001", amount:0}]);
  rows[0].amount = 5;
  assert.deepEqual(combine(rows,[line],[type]), rows);
});
test("19 doors counts the double once, triples and front retain leading zero", () => {
  assert.equal(shortcuts(0,"0").length,19);
  assert.equal(shortcuts(5,"")[0],"000");
  assert.equal(shortcuts(7,"0")[9],"09");
  assert.equal(shortcuts(6,"").length,10);
});
test("combine deduplicates repeated digits before permutation", () => {
  assert.equal(winNumbers("1200",3,false,true).length,6);
  assert.deepEqual(winNumbers("01",2,true,true).sort(), ["00","01","10","11"]);
});
