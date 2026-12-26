#!/usr/bin/env node
// Hooks every howto/<slug>.js into <slug>.html and APP_SHELL of sw.js (task 280).
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
let sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
for (const file of fs.readdirSync(path.join(root, "howto")).sort()) {
  const slug = file.replace(/\.js$/, "");
  const page = path.join(root, slug + ".html");
  let html = fs.readFileSync(page, "utf8");
  if (!html.includes('src="howto/' + file + '"')) {
    const tags = (html.includes('src="howto.js"') ? "" : '<script src="howto.js"></script>\n') + '<script src="howto/' + file + '"></script>\n';
    html = html.replace("</body>", tags + "</body>");
    fs.writeFileSync(page, html);
  }
  if (!sw.includes('"howto/' + file + '"')) sw = sw.replace('  "howto.js",\n', '  "howto.js",\n  "howto/' + file + '",\n');
}
fs.writeFileSync(path.join(root, "sw.js"), sw);
