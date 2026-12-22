import { test } from "node:test";
import assert from "node:assert/strict";
import { featureHref, featureParams } from "./featureOverlay";
import { clearLayerParams } from "./overlayUrl";

for (const [modal, layer, hub] of [
  ["menu","menu",null], ["language","language",null], ["held","hub","held"], ["check-in","hub","check-in"], ["shop","hub","gems-store"],
  ["transactions","hub","transactions"], ["referral","hub","referral"], ["cashback","hub","cashback"],
  ["profile","hub","account"], ["vip","hub","vip"], ["coupon","coupon",null], ["deposit","deposit",null], ["withdraw","withdraw",null]] as const) {
  test("feature deep link and close: " + modal, () => {
    const source = new URLSearchParams("tab=mine&modal=" + modal);
    const params = featureParams("/promotions", source);
    assert.equal(params.get("layer"), layer);
    assert.equal(params.get("hub"), hub);
    assert.equal(featureHref("/promotions", params), "/promotions?" + source);
    clearLayerParams(params, layer);
    assert.equal(params.toString(), "tab=mine");
    assert.equal(featureParams("/", source), source);
  });
}
