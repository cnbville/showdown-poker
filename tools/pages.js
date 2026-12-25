// Every page of the school, one list for all tests. It runs in the page: await p.evaluate(require("../pages.js"))
module.exports = () => ["home", "courses", "play", "train", "library", "you", "class", "plan", "nights", "clock", "choice", "deck", "my-charts", "notebook", "watch", "climb", "live", "check", "search", "sprint", "placement", "daily",
  ...["home", "mixed", "tough", "sng", "week"].map(x => "table-" + x), ...["hands", "charts", "odds", "tools", "glossary"].map(x => "library-" + x), ...window.School.watch.map(w => "watch-" + w.id), ...window.Drills.LIST.map(d => "drill-" + d.id),
  ...window.School.courses.flatMap(c => ["course-" + c.id, "exam-" + c.id, "decisions-" + c.id, ...c.lessons.map(l => "lesson-" + l.id)])];
// the name under which the browser keeps the progress
module.exports.saved = "showdown-school";
