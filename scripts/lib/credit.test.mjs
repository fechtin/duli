import { describe, expect, it } from "vitest";
import { cleanCredit, creditLooksRaw } from "./credit.mjs";

// Every input below was in image-manifest.json, painted over a photo, before cleanCredit existed.
const CASES = [
  ["[//commons.wikimedia.org/wiki/User:Trantuonglam Trantuonglam]", "Trantuonglam"],
  ["[Tycho]  talk , http://shansov.net", "Tycho"],
  ["http://blog.daum.net/wjlee4284 사이팔사]", "사이팔사"],
  ["Marco Schmidt [1]", "Marco Schmidt"],
  ["Kien1980v (thảo luận)", "Kien1980v"],
  ["Diane Selwyn (talk)", "Diane Selwyn"],
  ["Handyhuy (thảo luận) 14:20, ngày 21 tháng 4 năm 2008 (UTC)", "Handyhuy"],
  ["Rbtjd0201(talk / Contributions) at the Korean Wikipedia", "Rbtjd0201"],
  ["Neoalpha\n\n This photo was taken with Samsung Galaxy J5 (2015)", "Neoalpha"],
  ["Katsujiro Maekawa on flickr\n\n This photo was taken with Samsung Galaxy S5 LTE-A", "Katsujiro Maekawa"],
  ["No machine-readable author provided. Geomr~commonswiki assumed (based on copyright claims).", "Geomr"],
  ["User: (WT-shared) Iron Dwarf at  wts wikivoyage", "Iron Dwarf"],
  ["User dalbera on Flickr", "dalbera"],
  ["https://www.flickr.com/photos/pruzicka/", "pruzicka"],
  ["Tri Nguyen | P h o t o g r a p h y", "Tri Nguyen"],
  ['<a href="//commons.wikimedia.org/wiki/User:X">Lê &amp; Co</a>', "Lê & Co"],
];

describe("cleanCredit", () => {
  it.each(CASES)("%j → %j", (raw, name) => {
    expect(cleanCredit(raw)).toBe(name);
    expect(creditLooksRaw(cleanCredit(raw))).toBe(false);
  });

  it("leaves real names alone, brackets included", () => {
    for (const name of ["Jakub Hałun", "Bonjin/凡人[ラナ]", "CEphoto, Uwe Aranas", "Thomas Hirsch / User:Ravn"]) {
      expect(cleanCredit(name)).toBe(name);
      expect(creditLooksRaw(name)).toBe(false);
    }
  });

  it("flags what it would have shown", () => {
    for (const [raw] of CASES.slice(0, 11)) expect(creditLooksRaw(raw)).toBe(true);
  });
});
