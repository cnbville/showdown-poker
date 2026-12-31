// Every page of the school, one list for all tests. It runs in the page: await p.evaluate(require("../pages.js"))
module.exports = () => ["home", "courses", "play", "train", "library", "you", "class", "plan", "nights", "settings", "title", "clock", "choice", "deck", "my-charts", "replies", "notebook", "file", "habit-pay", "again", "sol", "sol-game", "watch", "climb", "circuit", "big", "hard", "hard-mix", "career", "night", "people", "torn-deck", "map", "night-train", "stop", "tapes", "tape-1", "tape-7", "tape-8", "tape-9", "chair-1", "week", "night-3", "night-4", "week-66", "week-73", "week-74", "envelopes", "envelope-1", "envelope-6", "envelope-7", "envelope-7-table", "floor", "floor-1", "floor-5", "floor-8", "floor-9", "sketchbook", "sketchbook-1", "sketchbook-7", "sketchbook-12", "sketchbook-end", "handshake", "handshake-3", "handshake-6", "handshake-10", "live", "check", "search", "sprint", "placement", "daily",
  ...["home", "mixed", "tough", "wild", "night", "sng", "week"].map(x => "table-" + x), ...window.People.ROOMS.map(r => "room-" + r.id), ...window.People.IDS.map(id => "person-" + id), ...window.Places.LIST.map(p => "place-" + p.id), ...window.Places.LIST.slice(0, 4).map(p => "person-" + p.who[4]), ...["hands", "charts", "odds", "tools", "glossary"].map(x => "library-" + x), ...window.School.watch.map(w => "watch-" + w.id), ...window.Drills.LIST.map(d => "drill-" + d.id),
  ...window.School.courses.flatMap(c => ["course-" + c.id, "exam-" + c.id, "decisions-" + c.id, ...c.lessons.map(l => "lesson-" + l.id)])];
// Things that open on a click, for the walk on a Mac (mac/painted.py): a name, the page, and what to press there, one after the other.
// "field := words" types something, a number waits that long, and a ? in front says that this is not always there
module.exports.opens = [
  ["word", "lesson-odds-outs", "button.gl"],
  ["rankings", "lesson-start-seats", "[data-ranks]"],
  ["coach", "lesson-adv-check-raise", "[data-ask]"],
  ["checked", "lesson-odds-outs", "#start-check", ".opts button"],
  ["seat", "table-tough", ".plate[data-seat='1']"],
  ["around", "table-home", "[data-tour]", ".tour [data-t='next']"],
  ["their-cards", "table-home", "?[data-act='fold']", 6000, "?#tb-eye"],
  ["their-two", "drill-table", "?[data-act='fold']", "?#pt-eye"],
  ["hint", "table-home", "?[data-go='hint']"],
  ["called", "drill-table", "?[data-act='call'], [data-act='check']", 600],
  ["folded", "table-home", "?[data-act='fold']"],
  ["priced", "hard-second", 5000, "?[data-act='call']", 1500],
  ["paid", "hard-bigbet", 8000, "?[data-act='call']", 2500],
  ["held", "hard-bigbet", 8000, "?[data-act='call']", 2500, "?a[href^='#hand-h']", 800, "?.hl-panel [data-go='-1']"],
  ["raised", "table-mixed", "?[data-to]", "?[data-act='raise']"],
  ["night", "nights", "#n-new"],
  ["players", "check", ".hc-more summary"],
  ["own-cards", "check", "#hc-go"],
  ["found", "search", "#find := flush"],
  ["drill", "drill-table", "?[data-act='fold']"],
  ["spots", "drill-spots", ".opts button"],
  ["texture", "drill-texture", ".opts button"],
  ["five", "daily", ".opts button"],
  ["exam", "exam-poker-from-zero", "#go-exam", ".opts button"],
  ["placement", "placement", "#go-place", ".opts button"],
  ["sprint", "sprint", "#sp-go"],
  ["clock", "clock", "#ck-go"],
  ["choice", "choice", "#ch-go"],
  ["climb", "climb", "main .st-btn.primary"],
  ["told", "watch-first-hand", ".w-start"],
  ["read-out", "lesson-start-seats", "?#listen"],
  ["chart", "library-charts", "[data-h='A8s']"],
  ["reply", "replies", "[data-h='KTs']"],
  ["replied", "replies", "[data-go='mixed']", ".ans-ask [data-i]"],
  ["memory", "sol", "?.sol-talk summary"],
  ["certificate", "you", ".cert", 2500],
  ["card", "deck", ".dk-c"]
];
// the name under which the browser keeps the progress
module.exports.saved = "showdown-school";
