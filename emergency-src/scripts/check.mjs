// One runnable check: every string exists in all 3 languages, numbers are dialable,
// every protocol is complete, and the CPR numbers match the 2025 guidelines.
import { countries, protocols, ui, numLabel, guessCountry } from "../src/content.ts";
import assert from "node:assert/strict";

const LANGS = ["en", "mn", "zh"];
const full = (t, where) => LANGS.forEach((l) => assert.ok(t?.[l]?.trim(), `${where}: missing ${l}`));

Object.entries(ui).forEach(([k, t]) => full(t, `ui.${k}`));
Object.entries(numLabel).forEach(([k, t]) => full(t, `numLabel.${k}`));
const ids = new Set();
for (const c of countries) {
  assert.ok(!ids.has(c.id), `duplicate country ${c.id}`); ids.add(c.id);
  full(c.name, `country ${c.id}`);
  assert.ok(c.nums.length > 0, `${c.id} has no numbers`);
  for (const [n, k] of c.nums) { assert.match(n, /^\d{2,6}$/, `${c.id} number ${n}`); assert.ok(numLabel[k], `${c.id} kind ${k}`); }
}
assert.equal(countries.find((c) => c.id === "MN").nums[0][0], "103");
assert.equal(countries.find((c) => c.id === "CN").nums[0][0], "120");
for (const p of protocols) {
  full(p.title, `${p.id}.title`); full(p.when, `${p.id}.when`);
  assert.ok(p.steps.length >= 3, `${p.id}: too few steps`);
  p.steps.forEach((s, i) => full(s, `${p.id}.steps[${i}]`));
  p.dont.forEach((s, i) => full(s, `${p.id}.dont[${i}]`));
}
const cpr = protocols.find((p) => p.id === "cpr").steps.map((s) => s.en).join(" ");
assert.match(cpr, /100 to 120/); assert.match(cpr, /5 to 6 cm/); assert.match(cpr, /30 compressions/);

// country guess: time zone wins over language (a Mongolian phone in Beijing must get 120)
Object.defineProperty(globalThis, "navigator", { value: { languages: ["mn-MN"], language: "mn-MN" }, configurable: true });
const realTZ = Intl.DateTimeFormat;
const withTZ = (tz) => { Intl.DateTimeFormat = () => ({ resolvedOptions: () => ({ timeZone: tz }) }); const r = guessCountry(); Intl.DateTimeFormat = realTZ; return r; };
assert.equal(withTZ("Asia/Shanghai"), "CN");
assert.equal(withTZ("Asia/Ulaanbaatar"), "MN");
assert.equal(withTZ("Etc/Unknown"), "MN");
console.log(`ok: ${countries.length} countries, ${protocols.length} protocols, all in ${LANGS.join("/")}`);
