import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const css = (name: string) => readFileSync("app/styles/" + name + ".css", "utf8");
const lobby = css("cm2-lobby");
const palettes = css("lobby-palettes");
const themes = css("themes");

// Read the flat, generated token blocks without depending on a browser or build.
function tokens(source: string, selector: string) {
  const start = source.indexOf("\n" + selector + " {");
  assert.notEqual(start, -1, selector);
  const block = source.slice(start, source.indexOf("}", start));
  return new Map(Array.from(block.matchAll(/(--[\w-]+):\s*([^;]+);/g), m => [m[1], m[2]]));
}

test("Dark navigation shares Doom's neutral header and sidebar directions", () => {
  const frame = tokens(lobby, "html[data-theme][data-mode=dark]");
  for (const [key, angle] of [["--cm-header", "90deg"], ["--cm-sidebar", "155deg"]]) {
    assert.ok(frame.get(key)?.startsWith("linear-gradient(" + angle + ","), key);
    for (const match of (palettes + lobby).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (match[2].includes(key + ":") && !match[1].includes("data-mode=light")) {
        assert.equal(match[1].split("*/").pop()?.trim(), "html[data-theme][data-mode=dark]", key);
      }
    }
  }
});

function luminance(hex: string) {
  const [r, g, b] = hex.slice(1).match(/../g)!.map(channel => {
    const value = parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const doom = tokens(palettes, 'html[data-theme="doom"][data-mode]');
for (const name of ["graphite", "navy", "cosmic"]) {
  test(name + " keeps Doom surfaces and a readable bright primary", () => {
    const selector = '[data-theme="' + name + '"]';
    const palette = tokens(palettes, "html" + selector + "[data-mode]");
    const base = tokens(themes, selector);
    for (const key of ["--cm-panel", "--cm-tile", "--cm-row"]) {
      assert.ok(doom.has(key));
      assert.equal(palette.get(key), doom.get(key), key);
    }
    const gradient = palette.get("--primary-gradient")!.replace("var(--t-action)", base.get("--t-action")!);
    assert.match(gradient, /^linear-gradient\(170deg,/);
    const stops = gradient.match(/#[a-f\d]{6}/gi)!.map(luminance);
    assert.equal(stops.length, 3);
    assert.ok(stops[0] > stops[1] && stops[1] > stops[2]);
    const ink = luminance(base.get("--primary-text")!);
    assert.ok((stops[2] + 0.05) / (ink + 0.05) >= 4.5);
  });
}

test("Dark shortcuts stay neutral while light shortcuts follow the theme", () => {
  const dark = tokens(lobby, "html[data-theme][data-mode=dark]").get("--cm-shortcut")!;
  const light = tokens(lobby, "html[data-theme][data-mode=light]").get("--cm-shortcut")!;
  assert.equal(dark, "linear-gradient(162deg,#383f40,#292f30 48%,#202526)");
  assert.ok(light.includes("var(--t-active)"));
  assert.ok(!palettes.includes("--cm-shortcut:"));
});

for (const name of ["crimson", "gold", "orange"]) {
  test(name + " dark primary has three descending stops with readable text", () => {
    const selector = '[data-theme="' + name + '"]';
    const palette = tokens(palettes, "html" + selector + "[data-mode]");
    const ink = luminance(tokens(themes, selector).get("--primary-text")!);
    const gradient = palette.get("--primary-gradient")!;
    assert.match(gradient, /^linear-gradient\(162deg,/);
    const stops = gradient.match(/#[a-f\d]{6}/gi)!.map(luminance);
    assert.equal(stops.length, 3);
    assert.ok(stops[0] > stops[1] && stops[1] > stops[2]);
    for (const stop of stops) {
      assert.ok((Math.max(stop, ink) + 0.05) / (Math.min(stop, ink) + 0.05) >= 4.5);
    }
  });
}
