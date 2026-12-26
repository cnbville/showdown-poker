// A stand-in for the parts of claude.ai that the school uses, shared by several browser pages: each page is one signed-in person.
// The rules are the ones the school declares: everybody reads the class, each person writes only their own documents, and data/users/<id> is private.
// What can be changed while a test runs: ack is the way to the server and back in ms, fail (or down, as the other schools say) refuses every write, delay is how long the others wait for the news, and
// a person with deaf = true hears nothing new, like a page on a laptop that was closed
const SHARED = /^(class|posts|votes|weekly|tables|live)\/([^/]+)$/;
module.exports = function hub(o) {
  o = o || {}; const docs = new Map(), pages = [], stats = { writes: 0, tries: {}, refused: [], biggest: 0 }, wait = ms => new Promise(r => setTimeout(r, ms));
  const readable = (path, uid) => { const m = path.match(/^data\/users\/([^/]+)/); return !m || m[1] === uid; };
  async function push(path) { const d = docs.has(path) ? docs.get(path) : null; await wait(o.delay == null ? 15 : o.delay); await Promise.all(pages.filter(p => p.on && !p.deaf && !p.page.isClosed() && readable(path, p.uid)).map(p => p.page.evaluate(([a, b]) => window.__push && window.__push(a, b), [path, d]).catch(() => {}))); }
  async function attach(page, who) {
    const me = { page, uid: who.uid, on: true, deaf: false, level: who.level || "interact" }; pages.push(me);
    await page.exposeFunction("__hub", async (op, path, data) => {
      if (o.ack) await wait(o.ack / 2);
      if (!me.on) return { error: "unavailable" }; if (op === "list") return [...docs.entries()].filter(([k]) => k.startsWith(path + "/") && k.split("/").length === path.split("/").length + 1 && readable(k, me.uid)); if (op === "get") return readable(path, me.uid) && docs.has(path) ? docs.get(path) : null;
      const m = path.match(SHARED), own = m ? m[2] === me.uid : path.startsWith(`data/users/${me.uid}/`); if (!own || me.level === "view") { stats.refused.push(me.uid + " → " + path); return { error: "invalid_argument" }; }
      stats.tries[path] = (stats.tries[path] || 0) + 1; if (o.fail || o.down) { if (o.ack) await wait(o.ack / 2); return { error: "unavailable" }; }
      stats.writes++; if (op === "delete") docs.delete(path); else { const s = JSON.stringify(data); stats.biggest = Math.max(stats.biggest, s.length); if (s.length > 262144) return { error: "invalid_argument" }; docs.set(path, JSON.parse(s)); } if (o.onWrite) o.onWrite(path, docs.get(path)); push(path); if (o.ack) await wait(o.ack / 2); return {};
    });
    await page.addInitScript(({ uid, level, names, owner }) => {
      // store: what the server is known to have. own: writes of this page that are not confirmed yet, which every snapshot shows already
      const store = new Map(), own = new Map(), subs = [], freeze = x => { if (x && typeof x === "object") { Object.values(x).forEach(freeze); Object.freeze(x); } return x; }, copy = x => JSON.parse(JSON.stringify(x)), meta = p => ({ fromCache: false, hasPendingWrites: !!p });
      const last = path => (own.get(path) || []).slice(-1)[0], has = path => last(path) ? last(path).d !== null : store.has(path), read = path => last(path) ? last(path).d : store.get(path);
      const snap = path => ({ id: path.split("/").pop(), exists: has(path), data: () => has(path) ? freeze(copy(read(path))) : undefined, metadata: meta(last(path)) }), under = c => [...new Set([...store.keys(), ...own.keys()])].filter(k => k.startsWith(c + "/") && k.split("/").length === c.split("/").length + 1 && has(k)).sort(), all = c => ({ docs: under(c).map(snap), size: under(c).length, metadata: meta([...own.keys()].some(k => k.startsWith(c + "/") && last(k))) });
      const tell = path => subs.forEach(s => { if (s.doc === path) s.f(snap(path)); else if (s.col && path.startsWith(s.col + "/") && path.split("/").length === s.col.split("/").length + 1) s.f(all(s.col)); });
      window.__push = (path, d) => { if (d === null) store.delete(path); else store.set(path, d); tell(path); }; const bad = c => { const e = new Error(c); e.code = c; return e; };
      // as on claude.ai: my own write shows at once, the snapshot that confirms it comes before the promise is kept
      const write = async (op, path, d) => { if (path.split("/").length % 2) throw bad("invalid_argument"); if (op === "set" && (!d || typeof d !== "object" || JSON.stringify(d) === undefined)) throw bad("invalid_argument"); const w = { d: op === "set" ? copy(d) : null }; own.set(path, [...(own.get(path) || []), w]); tell(path); const r = await window.__hub(op, path, d && copy(d)); own.set(path, own.get(path).filter(x => x !== w)); if (!(r && r.error)) { if (w.d === null) store.delete(path); else store.set(path, w.d); } tell(path); if (r && r.error) throw bad(r.error); };
      const db = { doc: path => ({ set: d => write("set", path, d), delete: () => write("delete", path), get: async () => { const d = await window.__hub("get", path); if (d && d.error) throw bad(d.error); return { id: path.split("/").pop(), exists: !!d, data: () => d ? freeze(copy(d)) : undefined, metadata: meta() }; }, onSnapshot: (f, e) => { const s = { doc: path, f }; window.__hub("get", path).then(d => { if (d && !d.error && !store.has(path)) store.set(path, d); f(snap(path)); subs.push(s); }); return () => subs.splice(subs.indexOf(s), 1); } }), collection: path => ({ onSnapshot: (f, e) => { const s = { col: path, f }; window.__hub("list", path).then(a => { if (!a.error) a.forEach(([k, d]) => { if (!store.has(k)) store.set(k, d); }); f(all(path)); subs.push(s); }); return () => subs.splice(subs.indexOf(s), 1); } }) };
      const user = { id: async () => uid, isOwner: async () => owner, can: async () => level !== "view", profiles: async ids => Object.fromEntries(ids.filter(i => names[i]).map(i => [i, { name: names[i], avatarUrl: "" }])) }; window.claude = { use: async n => n === "db" ? db : n === "user" ? user : null };
    }, { uid: who.uid, level: me.level, names: o.names || {}, owner: !!who.owner });
    return me;
  }
  return { docs, stats, attach, push };
};
