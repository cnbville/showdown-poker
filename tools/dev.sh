#!/bin/bash
# fresh copy of the site with sample content, for looking at pages
set -e; cd "$(dirname "$0")/.."; rm -rf dev; cp -r site dev; cp engine/poker.js dev/js/poker.js; rm -rf dev/content; mkdir dev/content
node -e 'const fs=require("fs");let h=fs.readFileSync("dev/index.html","utf8");h=h.replace(/<!-- courses -->[\s\S]*?(?=<script src="js\/ui\.js">)/,"<!-- courses -->\n");fs.writeFileSync("dev/index.html",h)'
node tools/devcontent.js dev
