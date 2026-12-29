// Card faces and labels use the letters that are customary in the page's language.
"use strict";
const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(__dirname, "..", "card-faces.js"), "utf8");
let failures = 0;
const want = { en: "AKQJ", de: "AKDB", fr: "ARDV", nl: "AHVB", pl: "AKDW", ru: "ТКДВ", uk: "ТКДВ", es: "AKQJ", it: "AKQJ", ja: "AKQJ", zh: "AKQJ", ar: "AKQJ" };
for (const [lang, letters] of Object.entries(want)) {
  const document = { documentElement: { lang } };
  const faces = new Function("document", src + "\nreturn CardFaces;")(document);
  const el = {};
  faces.renderTall(el, { rank: 14, suit: "S" });
  const got = [1, 13, 12, 11].map((rank) => faces.label({ rank, suit: "S" }).slice(0, -1)).join("");
  if (got !== letters) { failures++; console.log("FAIL " + lang + ": " + got + " instead of " + letters); }
  if (el.innerHTML.indexOf(">" + letters[0] + "<") < 0) { failures++; console.log("FAIL " + lang + ": Durak's ace"); }
}
console.log("card letters: " + failures + " failures");
process.exit(failures ? 1 : 0);
