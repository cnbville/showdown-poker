#!/usr/bin/env python3
"""Once: does the walk tell a text that is not painted from a text that only moved? Two texts are added to the page. Expected: only the first one is reported."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.argv = [sys.argv[0], '1/40']
import painted
START, STOP = '  for (const page of (PAGES)()', 'texts: now })); '
assert painted.TOUR.count(START) == 1 and painted.TOUR.count(STOP) == 1
painted.TOUR = painted.TOUR.replace(START, '''  const box = document.body.appendChild(document.createElement("div")); box.style.cssText = "position:fixed;left:200px;top:220px;z-index:9999;width:420px;height:110px;background:#123;color:#123;font-size:16px";
  box.innerHTML = '<p style="margin:10px">Same color as the ground</p><p style="margin:10px;color:#fff;position:relative" id="mv">Moves away</p>';
''' + START).replace(STOP, STOP + '''const mv = document.querySelector("#mv"); mv.style.left = mv.style.left === "200px" ? "0px" : "200px"; ''')
painted.main()
