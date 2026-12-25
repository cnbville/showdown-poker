/* New in the school: a row of cards on the home page until it is put away. For the next version: new cards at the top, and another ID. */
(function () {
"use strict";
const { esc, fan } = window.UI, KEY = "showdown-news", ID = "3.7.3";
const NEW = [
  ["drill-table", "A walk around the table", "Eight steps: your cards, the pot, the seats and your moves. The button Show me around is above the table", "#0e6b45", ["Qs", "Qh"]],
  ["lesson-start-ten-hands", "The ten hands", "The new first lesson. The button Hand rankings opens the list next to every page and every table", "#1f4fbf", ["Kd", "Qd", "Jd"]],
  ["course-other-games", "Dealer's choice", "A new course: Omaha, short deck, five-card draw, stud and more", "#155e75", ["Ah", "Kh", "Qd"]],
  ["choice", "Rule cards", "Eleven games for your next evening. Pick one, or let the deck decide", "#7c2d12", ["As", "Kh"]],
  ["listen", "Listen to a lesson", "A voice reads it to you and waits at every question. The button is at the top of each lesson", "#1d4ed8", ["Js", "Jd"]],
  ["drill-words", "Know the words", "One meaning, four words. A drill with the whole word list", "#9d174d", ["Qc", "Jc"]],
  ["check", "Check a hand", `A hand from your real game night: put it in${window.claude ? " or tell it to Claude" : ""}, and the coach grades every move`, "#0e6b45", ["Ad", "Qs"]],
  ["climb", "The climb", "A year as a poker player: from the kitchen table to the big game", "#8a3b12", ["Kh", "Qh"]],
  ["my-charts", "Your charts", "The 200 close hands fill in as you get them right", "#0e6b45", ["As", "9s"]],
  ["sprint", "60-second sprint", "Raise or fold: as many hands as you can in one minute", "#b4381a", ["Td", "9d"]],
  ["deck", "A deck to earn", "52 cards, one for every goal you reach", "#a71930", ["Ah", "2h", "3h"]],
];
const off = () => { try { return localStorage.getItem(KEY) === ID; } catch (e) { return false; } };
// a card only leads to something that is there
const there = h => { const m = h.match(/^(course|drill)-(.+)$/); return h.startsWith("lesson-") ? true : !m ? (window.PAGES || []).some(p => p.re.test(h)) : m[1] === "course" ? window.School.courses.some(c => c.id === m[2]) : window.Drills.LIST.some(d => d.id === m[2]); };
// the lesson that comes next, if there is a voice to read it
const nextLesson = () => { const L = window.Page.LESSONS; return window.Voice.kind ? "lesson-" + (L.find(l => !window.Store.passed(l.id)) || L[0]).id : ""; };
const shelf = () => {
  const L = off() ? [] : NEW.map(x => x[0] === "listen" ? [nextLesson(), ...x.slice(1)] : x).filter(x => x[0] && there(x[0])); if (!L.length) return "";
  return window.Page.shelf("New in the school", '<button type="button" class="linkish" id="news-off">Put away</button>', L.map(([h, t, s, color, art]) => `<a class="drillcard" style="--accent:${color}" href="#${h}">${fan(art)}<span class="dc-text"><b>${esc(t)}</b><small>${esc(s)}</small></span><span class="st-pill">New</span></a>`).join(""), "rail-news");
};
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("#news-off"); if (!b) return; try { localStorage.setItem(KEY, ID); } catch (x) {} const s = b.closest(".st-shelf"); if (s) s.remove(); });
window.News = { shelf };
})();
