// Kassabuch – Mike: Figur, Stimmung, Tageshinweise, Schnellerfassung per Text
'use strict';
/* ---------- Figur ----------
   Eigene Figur: eine kleine Kupfer-Eule mit wachem, leicht verschmitztem Blick. Gezeichnet als SVG, damit sie scharf bleibt und sich bewegen kann.
   Stimmungen: neutral, happy, proud, cool, wave, wink, worried, shocked, thinking, sleepy */
let mikeSeq = 0;
/* „Ziel erreicht“ zeigt Mike nur, bis das Ziel einmal geöffnet wurde (localStorage, nur auf diesem iPhone) */
const closeGoalSeen = id => { try { return (JSON.parse(localStorage.getItem('kb-goal-seen') || '[]')).includes(id); } catch (_) { return true; } };
const markGoalSeen = id => { try { const l = JSON.parse(localStorage.getItem('kb-goal-seen') || '[]'); if (!l.includes(id)) { l.push(id); localStorage.setItem('kb-goal-seen', JSON.stringify(l.slice(-50))); } } catch (_) {} };
const MK_C = {body:'#C9773F', dark:'#A95A2A', light:'#F4CDA5', mask:'#EDB384', eye:'#FFF8EF', ink:'#2A1C14', beak:'#E8A23A', lid:'#BC6A35', lidline:'#6E3818'};
const MK_EL = [37, 46], MK_ER = [63, 46];
function mikeSVG(mood, cls){
  const id = 'mk' + (++mikeSeq), m = MIKE_FACE[mood] ? mood : 'neutral', f = MIKE_FACE[m], C = MK_C;
  const wingL = '<path d="M17 50 Q12 74 30 88 Q22 70 25 48 Z" fill="' + C.dark + '"/>';
  const wingR = f.wave ? '<path class="mk-wing" d="M74 62 Q90 54 95 32 L89 36 L90 27 L84 33 L83 25 Q80 42 71 50 Z" fill="' + C.dark + '"/>' : '<path d="M83 50 Q88 74 70 88 Q78 70 75 48 Z" fill="' + C.dark + '"/>';
  return '<svg class="mike ' + (cls || '') + ' mk-' + m + '" viewBox="0 0 100 100" aria-hidden="true">' +
    '<defs><radialGradient id="' + id + 'g" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#EBA673"/><stop offset=".55" stop-color="' + C.body + '"/><stop offset="1" stop-color="#A55526"/></radialGradient>' +
    '<clipPath id="' + id + 'c"><circle cx="' + MK_EL[0] + '" cy="' + MK_EL[1] + '" r="12"/><circle cx="' + MK_ER[0] + '" cy="' + MK_ER[1] + '" r="12"/></clipPath></defs>' +
    '<ellipse class="mk-shadow" cx="50" cy="95" rx="22" ry="3.2"/>' +
    '<g class="mk-body">' +
    '<path d="M26 31 L20 9 L31 19 L41 23 Z" fill="' + C.dark + '"/><path d="M74 31 L80 9 L69 19 L59 23 Z" fill="' + C.dark + '"/>' +
    '<ellipse cx="50" cy="57" rx="34" ry="36" fill="url(#' + id + 'g)"/>' + wingL + wingR +
    '<ellipse cx="50" cy="73" rx="19" ry="17" fill="' + C.light + '"/>' +
    '<path d="M41 69 l3 3 3 -3 M53 69 l3 3 3 -3 M47 77 l3 3 3 -3" fill="none" stroke="#D99B6A" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<ellipse cx="42" cy="25.5" rx="8" ry="3" fill="#FFFFFF" fill-opacity=".3" transform="rotate(-12 42 25.5)"/>' +
    '<circle cx="' + MK_EL[0] + '" cy="' + MK_EL[1] + '" r="15.5" fill="' + C.mask + '"/><circle cx="' + MK_ER[0] + '" cy="' + MK_ER[1] + '" r="15.5" fill="' + C.mask + '"/>' +
    '<g class="mk-eyes">' + f.eyes(id) + '</g>' + (f.beak || MK_BEAK) +
    '<ellipse cx="42" cy="92.5" rx="5" ry="2.4" fill="' + C.beak + '"/><ellipse cx="58" cy="92.5" rx="5" ry="2.4" fill="' + C.beak + '"/>' +
    '</g>' + (f.extra || '') + '</svg>';
}
/* kleine Mike-Figur für leere Listen */
const mikeEmpty = m => mikeSVG(m || 'wave', 'empty-mk bob');
const MK_BEAK = '<path d="M45 56 Q50 53.5 55 56 L50 65.5 Z" fill="' + MK_C.beak + '"/>';
const MK_BEAK_OPEN = '<path d="M45.5 56 Q50 54 54.5 56 L50 60.5 Z" fill="' + MK_C.beak + '"/><path d="M46.5 60 Q50 68 53.5 60 Q50 62 46.5 60 Z" fill="#5E2418"/>';
/* offenes Auge: Augapfel, Pupille (dx/dy verschoben), Lid oben (yl/yr = Lidkante links/rechts relativ zur Augenmitte, null = kein Lid) */
const MK_OPEN = ([cx, cy], o) => { o = o || {}; const r = o.r || 5.5, px = cx + (o.dx || 0), py = cy + (o.dy || 0);
  return '<circle cx="' + cx + '" cy="' + cy + '" r="12" fill="' + MK_C.eye + '"/><circle cx="' + px + '" cy="' + py + '" r="' + r + '" fill="' + MK_C.ink + '"/><circle cx="' + (px + r * .35) + '" cy="' + (py - r * .4) + '" r="' + Math.max(1.3, r * .32) + '" fill="#FFFFFF"/>'; };
const MK_LID = (id, [cx, cy], yl, yr) => { const ym = (yl + yr) / 2 + 2;
  return '<g clip-path="url(#' + id + 'c)"><path d="M' + (cx - 13) + ' ' + (cy + yl) + ' Q' + cx + ' ' + (cy + ym) + ' ' + (cx + 13) + ' ' + (cy + yr) + ' L' + (cx + 13) + ' ' + (cy - 14) + ' L' + (cx - 13) + ' ' + (cy - 14) + ' Z" fill="' + MK_C.lid + '"/>' +
    '<path d="M' + (cx - 13) + ' ' + (cy + yl) + ' Q' + cx + ' ' + (cy + ym) + ' ' + (cx + 13) + ' ' + (cy + yr) + '" fill="none" stroke="' + MK_C.lidline + '" stroke-width="2.2" stroke-linecap="round"/></g>'; };
const MK_HAPPY = ([cx, cy]) => '<path d="M' + (cx - 8) + ' ' + (cy + 3) + ' Q' + cx + ' ' + (cy - 7) + ' ' + (cx + 8) + ' ' + (cy + 3) + '" fill="none" stroke="' + MK_C.ink + '" stroke-width="3.2" stroke-linecap="round"/>';
const MK_SHUT = ([cx, cy]) => '<path d="M' + (cx - 8) + ' ' + (cy - 1) + ' Q' + cx + ' ' + (cy + 6) + ' ' + (cx + 8) + ' ' + (cy - 1) + '" fill="none" stroke="' + MK_C.ink + '" stroke-width="3" stroke-linecap="round"/>';
const MK_SPARK = (x, y, s) => '<path class="mk-spark" d="M' + x + ' ' + (y - 6 * s) + ' l' + 2 * s + ' ' + 4 * s + ' ' + 4 * s + ' ' + 2 * s + ' -' + 4 * s + ' ' + 2 * s + ' -' + 2 * s + ' ' + 4 * s + ' -' + 2 * s + ' -' + 4 * s + ' -' + 4 * s + ' -' + 2 * s + ' ' + 4 * s + ' -' + 2 * s + 'z" fill="#F2C14E"/>';
const MIKE_FACE = {
  neutral:{eyes:id => MK_OPEN(MK_EL, {dy:1}) + MK_OPEN(MK_ER, {dy:1}) + MK_LID(id, MK_EL, -5, -5) + MK_LID(id, MK_ER, -5, -5)},
  happy:{eyes:() => MK_HAPPY(MK_EL) + MK_HAPPY(MK_ER), beak:MK_BEAK_OPEN, extra:MK_SPARK(88, 22, 1)},
  proud:{eyes:() => MK_HAPPY(MK_EL) + MK_HAPPY(MK_ER), beak:MK_BEAK_OPEN,
    extra:'<g class="mk-confetti"><rect x="6" y="22" width="5" height="3" rx="1" fill="#7F9FEA" transform="rotate(-20 8 23)"/><rect x="88" y="32" width="5" height="3" rx="1" fill="#EE7CA2" transform="rotate(25 90 33)"/><circle cx="10" cy="44" r="2" fill="#F2C14E"/><circle cx="92" cy="52" r="2" fill="#5BC2A9"/><rect x="86" y="8" width="4" height="3" rx="1" fill="#F2C14E" transform="rotate(15 88 9)"/><rect x="8" y="6" width="4" height="3" rx="1" fill="#5BC2A9" transform="rotate(-35 10 7)"/></g>'},
  cool:{eyes:() => '<path d="M21 39.5 L79 39.5" stroke="#1E1A1F" stroke-width="3" stroke-linecap="round"/><rect x="23" y="38" width="25.5" height="17" rx="8" fill="#1E1A1F"/><rect x="51.5" y="38" width="25.5" height="17" rx="8" fill="#1E1A1F"/>' +
    '<path d="M28 42.5 L35 42.5 M56.5 42.5 L63.5 42.5" stroke="#77727F" stroke-width="2.2" stroke-linecap="round"/>', extra:MK_SPARK(86, 20, .8)},
  wave:{wave:true, eyes:id => MK_OPEN(MK_EL, {dx:1}) + MK_OPEN(MK_ER, {dx:1}) + MK_LID(id, MK_EL, -8, -8) + MK_LID(id, MK_ER, -8, -8), beak:MK_BEAK_OPEN},
  wink:{eyes:id => MK_OPEN(MK_EL) + MK_LID(id, MK_EL, -5, -5) + MK_HAPPY(MK_ER)},
  worried:{eyes:id => MK_OPEN(MK_EL, {dy:2.5}) + MK_OPEN(MK_ER, {dy:2.5}) + MK_LID(id, MK_EL, -1, -9) + MK_LID(id, MK_ER, -9, -1),
    extra:'<path class="mk-drop" d="M88 28 q-5 8 0 11 q5 -3 0 -11z" fill="#8CC8F0"/>'},
  shocked:{eyes:() => MK_OPEN(MK_EL, {r:3.6}) + MK_OPEN(MK_ER, {r:3.6}), beak:MK_BEAK_OPEN},
  thinking:{eyes:id => MK_OPEN(MK_EL, {dx:3, dy:-1}) + MK_OPEN(MK_ER, {dx:3, dy:-1}) + MK_LID(id, MK_EL, -11, -11) + MK_LID(id, MK_ER, -6, -4),
    extra:'<g class="mk-dots"><circle cx="82" cy="24" r="2.4" fill="currentColor"/><circle cx="89" cy="16" r="3" fill="currentColor"/><circle cx="96" cy="8" r="3.4" fill="currentColor"/></g>'},
  sleepy:{eyes:() => MK_SHUT(MK_EL) + MK_SHUT(MK_ER),
    extra:'<text class="mk-z" x="80" y="26" font-size="15" font-weight="700" fill="currentColor">z</text><text class="mk-z" x="90" y="14" font-size="11" font-weight="700" fill="currentColor">z</text>'},
};

/* ---------- Stimmung: aus der Lage im laufenden Monat, ganz lokal ---------- */
/* wie „Heute noch verfügbar“ in der Übersicht: Tagesbudget ohne Fixkosten */
function mikeDay(){
  const k = mkey(today()), tb = totalBudget(k); if (!tb) return null;
  const t = today(), list = entriesIn(k), remDays = dim(k) - parseISO(t).getDate() + 1, db = dailyBase(k);
  const perDay = Math.floor((db.budget - db.spent(list.filter(e => e.date < t)) - db.due) / remDays);
  return {perDay, left:perDay - db.spent(list.filter(e => e.date === t))};
}
function mikeMood(){
  const h = new Date().getHours();
  if (h >= 23 || h < 5) return 'sleepy';
  const d = mikeDay(); if (!d) return 'neutral';
  if (d.perDay <= 0) return 'shocked';
  const k = mkey(today()), P = pl(k), sp = spentByCat(forBudget(entriesIn(k)));
  if (d.left < 0 || cats().some(c => P.budgets[c.id] && c.kind === 'expense' && !c.saving && (sp[c.id] || 0) > P.budgets[c.id])) return 'worried';
  return d.left >= d.perDay * 0.5 ? 'happy' : 'neutral';
}

/* ---------- Tageshinweise: Regeln auf dem iPhone, keine Daten nach außen ---------- */
function mikeTips(){
  const t = today(), k = mkey(t), out = [], tips = [];
  if (S.month !== k) return [{mood:'neutral', text:'Du schaust auf ' + esc(monthLabel(S.month)) + '. Meine Hinweise gelten für den laufenden Monat.', acts:[{label:'Zum aktuellen Monat', act:'month-now'}]}];
  /* 1 · morgen geplante Abbuchungen */
  { const tm = addDays(t, 1), pl = (plannedIn(mkey(tm))[tm] || []).filter(r => r.type === 'expense');
    if (pl.length) { const sum = pl.reduce((a, r) => a + r.amount, 0), first = pl.slice().sort((a, b) => b.amount - a.amount)[0];
      tips.push({prio:90, mood:'thinking', text:'Morgen gehen <b>' + money0(sum) + '</b> ab: ' + esc(ruleTitle(first)) + (pl.length > 1 ? ' und ' + (pl.length - 1) + ' weitere' : '') + '.', acts:[{label:'Ansehen', act:'mike-cal', data:{day:tm}}]}); } }
  /* 2 · Budgets: drüber oder zu schnell */
  { const P = pl(k), list = entriesIn(k), sp = spentByCat(forBudget(list)), pace = paceOf(k);
    const over = [], fast = [];
    for (const c of cats()) {
      const b = P.budgets[c.id]; if (!b || c.kind !== 'expense' || c.saving) continue;
      const v = sp[c.id] || 0;
      if (v > b) over.push({c, d:v - b});
      else if (!isFixedCat(c) && v / b >= 0.7 && v / b > pace + 0.15) fast.push({c, r:v / b});
    }
    over.sort((a, b) => b.d - a.d); fast.sort((a, b) => b.r - a.r);
    if (over.length) tips.push({prio:85, mood:over[0].d > P.budgets[over[0].c.id] * 0.15 ? 'shocked' : 'worried', text:'<b>' + esc(over[0].c.name) + '</b> ist ' + money0(over[0].d) + ' über dem Budget' + (over.length > 1 ? ', dazu ' + (over.length - 1) + ' weitere Kategorie' + (over.length > 2 ? 'n' : '') : '') + '.', acts:[{label:'Budget ansehen', act:'budget-edit', data:{cat:over[0].c.id}}]});
    if (fast.length) tips.push({prio:70, mood:'worried', text:'<b>' + esc(fast[0].c.name) + '</b> ist schon bei ' + Math.round(fast[0].r * 100) + ' %, der Monat erst bei ' + Math.round(pace * 100) + ' %. Etwas bremsen?', acts:[{label:'Budget ansehen', act:'budget-edit', data:{cat:fast[0].c.id}}]}); }
  /* 3 · Reisen prüfen */
  for (const tr of (typeof tripList === 'function' ? tripList() : [])) { const n = tripToCheck(tr).length + tripCandidates(tr).length;
    if (n) { tips.push({prio:65, mood:'thinking', text:n + (n === 1 ? ' Buchung' : ' Buchungen') + ' für <b>' + esc(tr.name) + '</b> warten auf deine Prüfung.', acts:[{label:'Prüfen', act:'trip', data:{id:tr.id}}]}); break; } }
  /* 4 · Abo teurer */
  { const r = detectSubs().find(x => x.rise && dayDiff(t, x.last.date) <= 45);
    if (r) tips.push({prio:60, mood:'worried', text:'<b>' + esc(r.merchant) + '</b> ist ' + money(r.rise) + ' teurer geworden. Aufs Jahr ≈ ' + money0(r.rise * (r.freq === 'monthly' ? 12 : 1)) + '.', acts:[{label:'Abos', act:'tab', data:{tab:'fixkosten'}}]}); }
  /* 5 · Rückblick Vormonat */
  { const pm = addMonths(k, -1);
    if (parseISO(t).getDate() <= 10 && entriesIn(pm).length && closeSeen() !== pm) tips.push({prio:80, mood:'happy', text:'Der ' + esc(monthLabel(pm).split(' ')[0]) + ' ist abgeschlossen. Machen wir den Monatsabschluss? Dauert eine Minute.', acts:[{label:'Monatsabschluss', act:'mike-close', data:{k:pm}}, {label:'Rückblick', act:'review', data:{k:pm}}]}); }
  /* 6 · Backup */
  if (S.entries.size >= 5) { const d = SET.lastBackup ? dayDiff(t, SET.lastBackup.slice(0, 10)) : null;
    if (d == null || d >= 14) tips.push({prio:50, mood:'worried', text:(d == null ? 'Es gibt noch kein Backup.' : 'Letztes Backup vor ' + d + ' Tagen.') + ' Deine Daten liegen nur auf diesem iPhone.', acts:[{label:'Jetzt sichern', act:'backup'}]}); }
  /* 7 · Tagesbudget: Lob oder Bremse */
  { const d = mikeDay();
    if (d && d.perDay <= 0) tips.push({prio:88, mood:'shocked', text:'Das Budget für diesen Monat ist ohne Fixkosten aufgebraucht. Ab jetzt zählt jeder Euro.', acts:[{label:'Budgets', act:'tab', data:{tab:'budgets'}}]});
    else if (d && d.left < 0) tips.push({prio:55, mood:'worried', text:'Heute bist du ' + money0(-d.left) + ' über dem Tagesbudget. Morgen etwas ruhiger, dann passt es wieder.', acts:[]});
    else if (d && tips.length === 0) tips.push({prio:20, mood:d.left >= d.perDay * 0.5 ? 'cool' : 'happy', text:'Alles im Plan. Heute sind noch <b>' + money0(d.left) + '</b> frei.', acts:[]}); }
  /* 7a · Auffälligkeiten */
  for (const x of mikeOdd()) tips.push(x);
  /* 7b · Wochenrückblick */
  { const wm = mikeWeekDue(); if (wm && weekSeen() !== wm && weekSpend(wm).n) tips.push({prio:79, mood:'happy', text:'Dein Wochenrückblick ist da: ' + esc(WK_D.format(parseISO(wm))) + ' bis ' + esc(WK_D.format(parseISO(addDays(wm, 6)))) + '.', acts:[{label:'Ansehen', act:'mike-week', data:{w:wm}}]}); }
  /* 8 · Sparziele: Mike rechnet mit */
  { const gs = (S.profile.goals || []).map(g => ({g, st:goalStatus(g)}));
    const late = gs.find(x => x.st.left > 0 && x.g.due && x.st.need && x.st.rate < x.st.need), done = gs.find(x => x.st.left === 0 && !closeGoalSeen(x.g.id));
    const ok = gs.find(x => x.st.left > 0 && x.st.eta);
    const due = g => MON.format(parseISO(g.due + '-01'));
    if (done) tips.push({prio:75, mood:'proud', text:'Sparziel <b>' + esc(done.g.name) + '</b> erreicht: ' + money0(done.g.target) + '. Stark!', acts:[{label:'Ansehen', act:'goal-edit', data:{id:done.g.id}}]});
    if (late) tips.push({prio:68, mood:'worried', text:'Für <b>' + esc(late.g.name) + '</b> bis ' + esc(due(late.g)) + ' brauchst du <b>' + money0(late.st.need) + '</b> im Monat. ' + (late.st.rate ? 'Aktuell sind es ' + money0(late.st.rate) + ', es fehlen also ' + money0(late.st.need - late.st.rate) + ' pro Monat.' : 'Dafür ist noch keine monatliche Sparrate eingeplant.'),
      acts:(late.g.catId ? [{label:'Sparrate anpassen', act:'budget-edit', data:{cat:late.g.catId}}] : []).concat([{label:'Rechnen', act:'goal-edit', data:{id:late.g.id}}])});
    else if (ok) tips.push({prio:tips.length ? 24 : 21, mood:'cool', text:'<b>' + esc(ok.g.name) + '</b>: ' + money0(ok.st.cur) + ' von ' + money0(ok.g.target) + '. Bei ' + money0(ok.st.rate) + ' im Monat bist du ca. ' + esc(MON.format(parseISO(ok.st.eta + '-01'))) + ' am Ziel' + (ok.g.due ? ', also rechtzeitig.' : '.'), acts:[{label:'Rechnen', act:'goal-edit', data:{id:ok.g.id}}]});
    if (!gs.length && S.entries.size >= 10 && cats().some(c => c.saving)) tips.push({prio:12, mood:'wave', text:'Leg ein Sparziel an, z. B. für den Umzug. Ich sag dir dann, wie viel du im Monat brauchst und ob du im Plan bist.', acts:[{label:'Sparziel anlegen', act:'goal-add'}]}); }
  tips.sort((a, b) => b.prio - a.prio);
  for (const x of tips) out.push(x);
  if (!out.length) out.push({mood:S.entries.size ? 'happy' : 'wave', text:S.entries.size ? 'Alles ruhig. Erfass einfach weiter – oder sag mir kurz, was du ausgegeben hast.' : 'Servus, ich bin Mike. Sag mir einfach, was du ausgegeben hast, z. B. „12,50 Bäckerei“.', acts:[]});
  return out;
}
function mikeCard(){
  const tips = mikeTips(), i = (S.mikeIdx || 0) % tips.length, tp = tips[i];
  const btn = a => '<button class="btn small" data-act="' + a.act + '"' + Object.entries(a.data || {}).map(([k, v]) => ' data-' + k + '="' + esc(v) + '"').join('') + '>' + esc(a.label) + '</button>';
  return '<section class="mike-card"><button class="mike-av" data-act="mike-next" aria-label="Nächster Hinweis von Mike">' + mikeSVG(tp.mood, 'bob') + '</button>' +
    '<div class="mike-body"><div class="mike-name">Mike' + (tips.length > 1 ? '<button class="linkbtn" data-act="mike-next">' + (i + 1) + ' von ' + tips.length + ' ›</button>' : '') + '</div><p>' + tp.text + '</p>' +
    '<div class="mike-acts">' + tp.acts.map(btn).join('') + '<button class="btn small mike-say" data-act="mike-say">' + ICON.plus + 'Sag\'s Mike</button></div></div></section>';
}

/* ---------- Schnellerfassung: „45 Tanken gestern Revolut“ ---------- */
const MIKE_SHOPS = [
  [/\b(lidl|billa|spar|hofer|penny|merkur|interspar|eurospar|mpreis|unimarkt|supermarkt|bäcker\w*|metzger\w*|fleischer\w*|markt)\b/i, /lebensmittel/i],
  [/\b(omv|shell|bp|eni|avia|turmöl|jet|tankstelle|tanken|diesel|benzin|sprit)\b/i, /tank|mobil/i],
  [/\b(restaurant|pizza\w*|kebab|döner|mcdonald\w*|burger\w*|gasthaus|wirt\w*|café|cafe|kaffee|kino|essen)\b/i, /freizeit/i],
  [/\b(dm|bipa|müller|drogerie|ikea|baumarkt|obi|hornbach|lagerhaus)\b/i, /haushalt|drogerie/i],
  [/\b(apotheke|arzt|ärztin|zahnarzt|optiker)\b/i, /gesundheit/i],
  [/\b(gehalt|lohn)\b/i, /gehalt|lohn/i],
];
function mikeParse(text){
  let s = ' ' + String(text || '').replace(/\s+/g, ' ').trim() + ' ';
  let date = today();
  const dm = s.match(/\b(vorgestern|gestern|heute)\b/i), dd = s.match(/\bam\s+(\d{1,2})\.(\d{1,2})\.?(\d{2,4})?\b/) || s.match(/\b(\d{1,2})\.(\d{1,2})\.(\d{2,4})?(?=\s)/);   // Datum nur mit „am“ oder Schlusspunkt, damit 3.12 als Betrag bleibt
  if (dm) { date = addDays(today(), {heute:0, gestern:-1, vorgestern:-2}[dm[1].toLowerCase()]); s = s.replace(dm[0], ' '); }
  else if (dd) { const y = dd[3] ? (dd[3].length === 2 ? '20' + dd[3] : dd[3]) : today().slice(0, 4), iso = y + '-' + pad(+dd[2]) + '-' + pad(+dd[1]); if (validISO(iso)) { date = iso > today() && !dd[3] ? (+y - 1) + iso.slice(4) : iso; s = s.replace(dd[0], ' '); } }
  const am = s.match(/([+-]?)\s*(?:€\s*)?(\d{1,6}(?:[.,]\d{1,2})?)\s*(?:€|eur(?:o)?\b)?/i);
  if (!am) return null;
  const amount = Math.round(parseFloat(am[2].replace(',', '.')) * 100); if (!(amount > 0)) return null;
  s = s.replace(am[0], ' ');
  /* Karte nach Name */
  let cardId = '';
  for (const c of activeCards()) { const w = (c.name || '').toLowerCase().split(/\s+/).filter(x => x.length >= 3); const hit = w.find(x => new RegExp('\\b' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(s)); if (hit) { cardId = c.id; s = s.replace(new RegExp('\\b' + hit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i'), ' '); break; } }
  if (/\b(bar|bargeld|cash)\b/i.test(s)) { const b = activeCards().find(c => c.kind === 'cash'); if (b && !cardId) cardId = b.id; s = s.replace(/\b(bar|bargeld|cash)\b/i, ' '); }
  /* Typ */
  let type = am[1] === '+' || /\b(einnahme|bekommen|erhalten|gehalt|lohn|zurück\w*)\b/i.test(s) ? 'income' : 'expense';
  s = s.replace(/\b(am|für|bei|im|in|beim|von|mit|auf|ausgegeben|bezahlt|gezahlt|einnahme|bekommen|erhalten)\b/gi, ' ');
  /* Kategorie: Name, früherer Händler, bekannte Geschäfte */
  const all = cats().filter(c => type === 'income' ? c.kind === 'income' : c.kind === 'expense');
  let catId = '', catWord = '';
  for (const c of all) { const n = c.name.toLowerCase().split(/[\s&,/]+/).filter(x => x.length >= 4); const w = n.find(x => s.toLowerCase().includes(x)); if (w) { catId = c.id; catWord = w; break; } }
  if (catWord) s = s.replace(new RegExp(catWord, 'i'), ' ');
  const merchant = s.replace(/\s+/g, ' ').trim().replace(/^[-–,.]+|[-–,.]+$/g, '').trim();
  const mer = merchant ? merchant.charAt(0).toUpperCase() + merchant.slice(1) : '';
  if (!catId && mer) { const prev = allEntries().filter(e => (e.merchant || '').toLowerCase() === mer.toLowerCase() && e.type === type).sort(byDateDesc)[0]; if (prev) { catId = prev.catId; if (!cardId) cardId = prev.cardId || ''; } }
  if (!catId) for (const [re, cre] of MIKE_SHOPS) if (re.test(' ' + text + ' ')) { const c = all.find(x => cre.test(x.name) || cre.test(x.id)); if (c) { catId = c.id; break; } }
  if (!catId) catId = type === 'income' ? ((all.find(c => c.id === 'einnahmen') || all[0] || {}).id || '') : ((all.find(c => c.id === 'sonstiges') || all[0] || {}).id || '');
  if (!cardId) cardId = lastCard.get() && cardById(lastCard.get()) ? lastCard.get() : ((activeCards()[0] || {}).id || '');
  return {type, amount, date, catId, cardId, merchant:mer};
}
/* sieht nach Buchung aus, nicht nach Frage? */
const mikeLooksLikeBooking = q => /\d/.test(q) && !/\?/.test(q) && q.length <= 90 && !/^\s*(wie|was|wo|wann|warum|wieso|welche\w*|wieviel|zeig\w*|liste|vergleich\w*|hab|habe|bin|kann|soll|setz\w*|leg\w*|änder\w*|mach\w*|erstell\w*|erhöh\w*|senk\w*|stell\w*|plan\w*)\b/i.test(q) && !/\b(budget\w*|reise|urlaub|ab (jänner|januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember|nächste\w*))\b/i.test(q);
function mikePreview(p, id){
  const c = catById(p.catId), cd = cardById(p.cardId);
  return '<div class="msg ai mike-book" id="' + id + '"><b>' + (p.type === 'income' ? 'Einnahme' : 'Ausgabe') + ' ' + money(p.amount) + '</b><br>' + esc([c.name, p.date === today() ? 'heute' : p.date === addDays(today(), -1) ? 'gestern' : DAY.format(parseISO(p.date)), cd ? cd.name : '', p.merchant].filter(Boolean).join(' · ')) +
    '<div class="mike-acts"><button type="button" class="btn small primary" data-mk-book>Buchen</button><button type="button" class="btn small" data-mk-edit>Ändern</button></div></div>';
}
async function mikeBook(p){
  const e = {id:newId(), type:p.type, amount:p.amount, catId:p.catId, cardId:p.cardId, date:p.date, merchant:p.merchant, note:'', persons:personsFor(p.merchant), source:'mike'};
  if (p.cardId) lastCard.set(p.cardId);
  await saveEntry(e); return e;
}

/* ---------- Aktionen: nur nach Bestätigung ----------
   Ein Vorschlag (von der KI oder vom Monatsabschluss) wird hier geprüft, beschrieben und erst nach Tipp auf „Bestätigen“ ausgeführt. */
const mkCents = v => v == null ? null : Math.round(Number(v) * 100);
function mikeCheck(a){
  if (!a || typeof a !== 'object') return {error:'invalid'};
  if (a.kind === 'budget') {
    const c = S.profile.categories.find(x => x.id === a.category);
    if (!c || c.kind !== 'expense') return {error:'unknown expense category id'};
    const amount = mkCents(a.amount); if (amount != null && !(amount > 0 && amount < 1e8)) return {error:'amount out of range'};
    const from = /^\d{4}-(0[1-9]|1[0-2])$/.test(a.from || '') ? a.from : mkey(today());
    return {kind:'budget', category:c.id, amount, per:a.per === 'year' ? 'year' : 'month', from};
  }
  if (a.kind === 'trip') {
    const name = String(a.name || '').trim().slice(0, 40); if (!name) return {error:'name missing'};
    if (!validISO(a.from) || !validISO(a.to) || a.to < a.from) return {error:'invalid dates'};
    const budget = a.budget == null ? null : mkCents(a.budget); if (budget != null && !(budget > 0 && budget < 1e8)) return {error:'budget out of range'};
    return {kind:'trip', name, from:a.from, to:a.to, budget};
  }
  if (a.kind === 'booking') {
    const type = a.type === 'income' ? 'income' : 'expense', c = S.profile.categories.find(x => x.id === a.category);
    if (!c || (type === 'income') !== (c.kind === 'income')) return {error:'category does not fit the type'};
    const amount = mkCents(a.amount); if (!(amount > 0 && amount < 1e8)) return {error:'amount out of range'};
    return {kind:'booking', type, amount, catId:c.id, date:validISO(a.date) ? a.date : today(), merchant:String(a.merchant || '').trim().slice(0, 60)};
  }
  return {error:'unknown proposal'};
}
function mikeDescribe(v, plain){
  const b = s => plain ? s : '<b>' + esc(s) + '</b>';
  if (v.kind === 'budget') { const c = catById(v.category), P = pl(v.from), cur = v.per === 'year' ? (P.yearBudgets || {})[v.category] : P.budgets[v.category];
    return 'Budget ' + b(c.name) + ' ab ' + esc(monthLabel(v.from)) + ': ' + (v.amount == null ? 'entfernen' : money0(v.amount) + (v.per === 'year' ? ' pro Jahr' : ' pro Monat')) + (cur ? ' (bisher ' + money0(cur) + ')' : ''); }
  if (v.kind === 'trip') return 'Reise ' + b(v.name) + ' anlegen: ' + esc(DAY.format(parseISO(v.from))) + ' bis ' + esc(DAY.format(parseISO(v.to))) + (v.budget ? ', Budget ' + money0(v.budget) : '');
  if (v.kind === 'booking') return (v.type === 'income' ? 'Einnahme ' : 'Ausgabe ') + b(money(v.amount)) + ' · ' + esc(catById(v.catId).name) + ' · ' + esc(DAY.format(parseISO(v.date))) + (v.merchant ? ' · ' + esc(v.merchant) : '');
  return '';
}
async function mikeApply(v){
  if (v.kind === 'budget') {
    const p = clean(S.profile);
    planEdit(p, v.from, x => { x.budgets = x.budgets || {}; x.yearBudgets = x.yearBudgets || {};
      if (v.amount == null) { delete x.budgets[v.category]; delete x.yearBudgets[v.category]; }
      else if (v.per === 'year') { x.yearBudgets[v.category] = v.amount; delete x.budgets[v.category]; }
      else { x.budgets[v.category] = v.amount; delete x.yearBudgets[v.category]; } });
    await saveProfile(p); return 'Erledigt. Gilt ab ' + monthLabel(v.from) + ', frühere Monate bleiben.';
  }
  if (v.kind === 'trip') { const p = clean(S.profile); p.trips = p.trips || []; p.trips.push({id:'t-' + newId(), name:v.name, from:v.from, to:v.to, budget:v.budget, catId:''}); await saveProfile(p); return 'Reise angelegt.'; }
  if (v.kind === 'booking') { await mikeBook({type:v.type, amount:v.amount, catId:v.catId, date:v.date, merchant:v.merchant, cardId:lastCard.get() && cardById(lastCard.get()) ? lastCard.get() : ((activeCards()[0] || {}).id || '')}); return 'Gebucht.'; }
}
function mikeActionCard(log, v){
  const id = 'mka' + newId();
  log.insertAdjacentHTML('beforeend', '<div class="msg ai mike-book" id="' + id + '">' + mikeDescribe(v) + '<div class="mike-acts"><button type="button" class="btn small primary" data-mk-ok>Bestätigen</button><button type="button" class="btn small" data-mk-no>Abbrechen</button></div></div>');
  const box = document.getElementById(id), acts = box.querySelector('.mike-acts');
  box.querySelector('[data-mk-ok]').onclick = async () => { acts.innerHTML = ''; const m = await mikeApply(v); acts.outerHTML = '<div class="note" style="margin-top:6px">' + esc(m) + ' ✓</div>'; toast(m); };
  box.querySelector('[data-mk-no]').onclick = () => { acts.outerHTML = '<div class="note" style="margin-top:6px">Verworfen.</div>'; };
}

/* ---------- Monatsabschluss: Bilanz, Ausreißer, Budget-Vorschläge – alles auf dem iPhone ---------- */
const ceil10 = c => Math.ceil(c / 1000) * 1000;
function mikeClose(k){
  const list = entriesIn(k), P = pl(k), sp = spentByCat(forBudget(list)), tb = totalBudget(k), bs = budgetSpent(list, k), s = sums(list);
  const from = addMonths(k, 1) > mkey(today()) ? addMonths(k, 1) : mkey(today());
  const hist = [addMonths(k, -2), addMonths(k, -1), k].filter(m => entriesIn(m).length).map(m => spentByCat(forBudget(entriesIn(m))));
  const over = [], under = [], props = [];
  for (const c of cats()) {
    const b = P.budgets[c.id]; if (!b || c.kind !== 'expense' || c.saving) continue;
    const a = sp[c.id] || 0, avg = hist.reduce((t, h) => t + (h[c.id] || 0), 0) / Math.max(1, hist.length), d = a - b;
    if (d > 1000) over.push({c, d, a}); else if (d < -1000) under.push({c, d, a});
    const cur = pl(from).budgets[c.id];
    if (cur !== b) continue;   // ab dem Folgemonat schon selbst geändert
    let nb = null, why = '';
    if (isFixedCat(c)) { if (a > b * 1.03) { nb = ceil10(a); why = 'Fixkosten gestiegen'; } }
    else if (a > b && avg > b * 1.05) { nb = ceil10(avg); why = hist.length > 1 ? 'Ø ' + hist.length + ' Monate ' + money0(avg) : 'tatsächlich ' + money0(a); }
    else if (a < b * 0.8 && avg < b * 0.8) { nb = ceil10(Math.max(a, avg) * 1.1); why = 'mehrmals deutlich drunter, Ø ' + money0(avg); }
    if (nb && nb !== b) props.push({kind:'budget', category:c.id, amount:nb, per:'month', from, was:b, why});
  }
  over.sort((x, y) => y.d - x.d); under.sort((x, y) => x.d - y.d);
  const top = c => list.filter(e => e.type === 'expense' && (e.catId === c.id || (isSplit(e) && catShares(e).some(([id]) => id === c.id)))).sort((x, y) => y.amount - x.amount)[0];
  return {k, tb, bs, s, over:over.slice(0, 3).map(o => Object.assign(o, {top:top(o.c)})), under:under.slice(0, 3), props, from};
}
function closeSeen(){ try { return localStorage.getItem('kb-close-seen') || ''; } catch (_) { return ''; } }
function openMikeClose(k){
  try { localStorage.setItem('kb-close-seen', k); } catch (_) {}
  const r = mikeClose(k), mon = monthLabel(k).split(' ')[0], good = r.tb && r.bs <= r.tb;
  const say = [];
  if (r.tb) say.push((good ? 'Gut gemacht: ' : 'Der ' + esc(mon) + ' war teurer als geplant: ') + '<b>' + money0(r.bs) + '</b> von ' + money0(r.tb) + ' Budget, ' + (good ? money0(r.tb - r.bs) + ' drunter.' : money0(r.bs - r.tb) + ' drüber.') + (r.s.inc ? ' Sparquote ' + saveRate(r.s) + ' %.' : ''));
  else say.push('Im ' + esc(mon) + ' hast du ' + money0(r.s.exp) + ' ausgegeben' + (r.s.inc ? ', Sparquote ' + saveRate(r.s) + ' %' : '') + '. Ohne Budgets kann ich nicht vergleichen.');
  if (r.over.length) say.push('Drüber: ' + r.over.map(o => '<b>' + esc(o.c.name) + '</b> +' + money0(o.d) + (o.top ? ' (größter Posten ' + esc(o.top.merchant || '–') + ' ' + money0(o.top.amount) + ')' : '')).join(', ') + '. Waren das Ausreißer oder wird das öfter so sein?');
  if (r.under.length) say.push('Drunter: ' + r.under.map(o => esc(o.c.name) + ' ' + money0(o.d)).join(', ') + '.');
  const props = r.props.map((p, i) => '<label class="row tpick"><input type="checkbox" data-cp="' + i + '" checked><span class="row-main"><span class="row-title">' + esc(catById(p.category).name) + ': ' + money0(p.was) + ' → ' + money0(p.amount) + '</span><span class="row-sub">' + esc(p.why) + '</span></span></label>').join('');
  openSheet('Monatsabschluss ' + mon, '<div class="mike-head">' + mikeSVG(good ? 'cool' : r.tb ? 'worried' : 'neutral', 'bob') + '<div><span>Ich hab den ' + esc(mon) + ' für dich durchgerechnet.</span></div></div>' +
    '<div class="chat" id="mcLog">' + say.map(t => '<div class="msg ai"><p>' + t + '</p></div>').join('') +
    (props ? '<div class="msg ai"><p>Mein Vorschlag für die Budgets ab <b>' + esc(monthLabel(r.from)) + '</b>. Der ' + esc(mon) + ' bleibt, wie er war.</p></div></div><div class="list">' + props + '</div><button class="btn primary" id="mc-go">Ausgewählte übernehmen</button>'
      : '<div class="msg ai"><p>Dein Plan passt, ich würde nichts ändern.</p></div></div>') +
    (SET.apiKey ? '<button class="btn" id="mc-ai">Mit Mike genauer besprechen</button>' : '') +
    '<p class="note" style="margin:0">Berechnet auf dem iPhone, ohne Internet. Ausreißer kannst du abwählen, bevor du übernimmst.</p>',
    root => {
      const go = $('#mc-go', root);
      if (go) go.onclick = async () => { const sel = [...root.querySelectorAll('[data-cp]:checked')].map(c => r.props[+c.dataset.cp]); if (!sel.length) { toast('Nichts ausgewählt'); return; }
        const p = clean(S.profile); for (const v of sel) planEdit(p, v.from, x => { x.budgets = x.budgets || {}; x.budgets[v.category] = v.amount; if (x.yearBudgets) delete x.yearBudgets[v.category]; });
        await saveProfile(p); go.disabled = true; go.textContent = 'Übernommen ✓'; $('#mcLog', root).insertAdjacentHTML('beforeend', '<div class="msg ai"><p>Erledigt: ' + sel.length + (sel.length === 1 ? ' Budget' : ' Budgets') + ' ab ' + esc(monthLabel(r.from)) + ' angepasst.</p></div>'); toast('Budgets ab ' + monthLabel(r.from) + ' angepasst'); };
      const ai = $('#mc-ai', root); if (ai) ai.onclick = () => openAssistant(false, 'Mach mit mir den Monatsabschluss für ' + monthLabel(k) + ': was lief gut, was nicht, und welche Budgets sollte ich ab ' + monthLabel(r.from) + ' ändern?');
    });
}

/* ---------- Wochenrückblick: sonntags, lokal gerechnet, ohne Internet ---------- */
const WK_D = new Intl.DateTimeFormat('de-AT', {day:'numeric', month:'short'});
const weekMon = d => addDays(d, -((parseISO(d).getDay() + 6) % 7));
/* welche Woche ist dran? Sonntag ab Mittag: die laufende, Montag und Dienstag: die vergangene */
function mikeWeekDue(){
  const t = today(), wd = (parseISO(t).getDay() + 6) % 7;
  if (wd === 6 && new Date().getHours() >= 12) return weekMon(t);
  if (wd <= 1) return addDays(weekMon(t), -7);
  return null;
}
const weekSeen = () => { try { return localStorage.getItem('kb-week-seen'); } catch (_) { return null; } };
/* variable Ausgaben einer Woche (ohne Fixkosten, Sparen, Daueraufträge, Umbuchungen), Gutschriften abgezogen */
function weekSpend(mon){
  const fixed = new Set(cats().filter(c => c.kind === 'expense' && (c.saving || isFixedCat(c))).map(c => c.id)), end = addDays(mon, 6), by = {};
  let tot = 0, top = null, n = 0;
  for (const e of allEntries()) { if (e.date < mon || e.date > end || e.recurringId || e.type === 'transfer') continue;
    const sg = e.type === 'expense' ? 1 : isRefund(e) ? -1 : 0; if (!sg) continue; let part = 0;
    for (const [c, a] of catShares(e)) if (!fixed.has(c)) { by[c] = (by[c] || 0) + sg * a; part += sg * a; }
    if (part) { tot += part; n++; } if (sg > 0 && part > 0 && (!top || part > top.v)) top = {e, v:part}; }
  return {mon, end, tot:Math.max(0, tot), by, top, n};
}
function mikeWeek(mon){
  const w = weekSpend(mon), prev = [1, 2, 3, 4].map(i => weekSpend(addDays(mon, -7 * i))).filter(x => x.n), avgBy = {};
  const avg = prev.length ? Math.round(prev.reduce((a, x) => a + x.tot, 0) / prev.length) : null;
  for (const x of prev) for (const [c, v] of Object.entries(x.by)) avgBy[c] = (avgBy[c] || 0) + v / prev.length;
  const ids = new Set(Object.keys(w.by).concat(Object.keys(avgBy)));
  const delta = [...ids].map(c => ({c:catById(c), v:w.by[c] || 0, a:Math.round(avgBy[c] || 0)})).map(x => Object.assign(x, {d:x.v - x.a}));
  const good = delta.filter(x => prev.length && x.a >= 1000 && x.d <= -1000 && x.v <= x.a * 0.8).sort((a, b) => a.d - b.d).slice(0, 2);
  const bad = delta.filter(x => prev.length && x.d >= 2000 && x.v >= x.a * 1.3).sort((a, b) => b.d - a.d).slice(0, 2);
  const mood = !w.n ? 'sleepy' : avg == null ? 'happy' : w.tot <= avg ? 'cool' : w.tot > avg * 1.2 ? 'worried' : 'neutral';
  return {w, avg, good, bad, mood, weeks:prev.length};
}
function openMikeWeek(mon){
  mon = mon || mikeWeekDue() || addDays(weekMon(today()), -7);
  try { localStorage.setItem('kb-week-seen', mon); } catch (_) {}
  const r = mikeWeek(mon), w = r.w, span = WK_D.format(parseISO(mon)) + ' – ' + WK_D.format(parseISO(w.end)), say = [];
  if (!w.n) say.push('In dieser Woche ist nichts Variables gebucht. Entweder eine sehr sparsame Woche – oder es fehlt noch was.');
  else {
    say.push('Ausgegeben: <b>' + money0(w.tot) + '</b>, ohne Fixkosten. ' + (r.avg == null ? 'Zum Vergleich fehlen mir noch ältere Wochen.' : Math.abs(w.tot - r.avg) < 500 ? 'Genau dein Schnitt der letzten ' + r.weeks + ' Wochen.' : '<b>' + money0(Math.abs(w.tot - r.avg)) + (w.tot < r.avg ? ' weniger' : ' mehr') + '</b> als im Schnitt der letzten ' + r.weeks + ' Wochen (' + money0(r.avg) + ').'));
    const topC = Object.entries(w.by).filter(p => p[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);
    if (topC.length) say.push('Am meisten ging in ' + topC.map(([c, v]) => '<b>' + esc(catById(c).name) + '</b> ' + money0(v)).join(', ') + '.' + (w.top ? ' Größter Posten: ' + esc(w.top.e.merchant || catById(w.top.e.catId).name) + ' ' + money0(w.top.v) + ' am ' + esc(WDAY.format(parseISO(w.top.e.date))) + '.' : ''));
    if (r.good.length) say.push('Gut gelaufen: ' + r.good.map(x => '<b>' + esc(x.c.name) + '</b> ' + money0(-x.d) + ' weniger als sonst').join(', ') + '.');
    if (r.bad.length) say.push('Teurer als sonst: ' + r.bad.map(x => '<b>' + esc(x.c.name) + '</b> +' + money0(x.d)).join(', ') + '. Einmalig oder neue Gewohnheit?');
    const d = mkey(w.end) === mkey(today()) || mkey(addDays(w.end, 1)) === mkey(today()) ? mikeDay() : null;
    say.push('<b>Tipp der Woche:</b> ' + (r.bad.length ? 'Nächste Woche bei ' + esc(r.bad[0].c.name) + ' auf ca. ' + money0(r.bad[0].a) + ' achten, das ist dein normaler Wert.'
      : r.avg != null && w.tot < r.avg ? 'Weiter so. Hältst du dieses Tempo, bleiben im Monat ca. ' + money0((r.avg - w.tot) * 4.3) + ' mehr übrig.'
      : 'Einen fixen Einkaufstag pro Woche einplanen, spontane Wege kosten am meisten.') + (d && d.perDay > 0 ? ' Für den Rest vom Monat hast du ' + money0(d.perDay) + ' pro Tag.' : ''));
  }
  openSheet('Wochenrückblick', '<div class="mike-head">' + mikeSVG(r.mood, 'bob') + '<div><b>' + esc(span) + '</b><span>Deine Woche, auf dem iPhone durchgerechnet.</span></div></div>' +
    '<div class="chat">' + say.map(t => '<div class="msg ai"><p>' + t + '</p></div>').join('') + '</div>' +
    '<div class="btnrow"><button class="btn small" id="mw-prev">‹ Woche davor</button>' + (mon < addDays(weekMon(today()), -6) ? '<button class="btn small" id="mw-next">Woche danach ›</button>' : '') + '</div>' +
    (SET.apiKey && w.n ? '<button class="btn" id="mw-ai">Mit Mike besprechen</button>' : ''),
    root => {
      $('#mw-prev', root).onclick = () => openMikeWeek(addDays(mon, -7));
      const nx = $('#mw-next', root); if (nx) nx.onclick = () => openMikeWeek(addDays(mon, 7));
      const ai = $('#mw-ai', root); if (ai) ai.onclick = () => openAssistant(false, 'Wie war unsere Woche vom ' + mon + ' bis ' + w.end + '? Was fällt dir auf, verglichen mit den Wochen davor?');
    });
}

/* ---------- Auffälligkeiten: doppelt gebucht, ungewöhnlich hoch, neues Abo. Lokal, „Passt so“ merkt sich das iPhone ---------- */
const oddOk = () => { try { return new Set(JSON.parse(localStorage.getItem('kb-odd-ok') || '[]')); } catch (_) { return new Set(); } };
function oddDismiss(key){ try { const l = [...oddOk()]; if (!l.includes(key)) l.push(key); localStorage.setItem('kb-odd-ok', JSON.stringify(l.slice(-200))); } catch (_) {} }
function mikeOdd(){
  const t = today(), ok = oddOk(), out = [], live = e => e.type === 'expense' && !e.recurringId && !e.example;
  const recent = allEntries().filter(e => live(e) && e.date >= addDays(t, -21) && e.date <= t);
  /* doppelt: gleicher Händler, gleicher Betrag, höchstens 2 Tage auseinander */
  { const seen = {}; let hit = null;
    for (const e of recent.slice().sort((a, b) => a.date.localeCompare(b.date))) { if (!e.merchant || e.amount < 300) continue;
      const k = e.merchant.toLowerCase().trim() + '|' + e.amount, prev = seen[k];
      if (prev && dayDiff(e.date, prev.date) <= 2) { const key = 'dup:' + [prev.id, e.id].sort().join('+'); if (!ok.has(key)) hit = {key, a:prev, b:e}; }
      seen[k] = e; }
    if (hit) out.push({prio:86, key:hit.key, mood:'shocked', text:'Doppelt gebucht? <b>' + esc(hit.b.merchant) + '</b> ' + money(hit.b.amount) + ' steht ' + (hit.a.date === hit.b.date ? 'am selben Tag' : 'am ' + esc(DAYL.format(parseISO(hit.a.date))) + ' und am ' + esc(DAYL.format(parseISO(hit.b.date)))) + ' zweimal drin.',
      acts:[{label:'Ansehen', act:'edit', data:{id:hit.b.id}}, {label:'Passt so', act:'mike-odd-ok', data:{key:hit.key}}]}); }
  /* ungewöhnlich hoch: mindestens 3× so viel wie sonst in der Kategorie und ab 50 € */
  { const hist = allEntries().filter(e => live(e) && e.date >= addDays(t, -180)); let hit = null;
    for (const e of recent.filter(x => x.date >= addDays(t, -10) && !isSaving(x.catId))) { const key = 'high:' + e.id; if (ok.has(key)) continue;
      const l = hist.filter(x => x.catId === e.catId && x.id !== e.id).map(x => x.amount); if (l.length < 6) continue;
      const med = median(l); if (e.amount >= Math.max(5000, med * 3) && (!hit || e.amount / med > hit.r)) hit = {key, e, med, r:e.amount / med}; }
    if (hit) out.push({prio:62, key:hit.key, mood:'thinking', text:'Ungewöhnlich hoch: <b>' + esc(hit.e.merchant || catById(hit.e.catId).name) + '</b> ' + money0(hit.e.amount) + ' in ' + esc(catById(hit.e.catId).name) + '. Sonst sind es dort meist um die ' + money0(hit.med) + '. Stimmt der Betrag?',
      acts:[{label:'Ansehen', act:'edit', data:{id:hit.e.id}}, {label:'Passt so', act:'mike-odd-ok', data:{key:hit.key}}]}); }
  /* neues Abo: gerade zum dritten Mal monatlich abgebucht */
  { const x = detectSubs().find(s => s.freq === 'monthly' && s.n === 3 && dayDiff(t, s.last.date) <= 35 && !ok.has('sub:' + s.key));
    if (x) out.push({prio:58, key:'sub:' + x.key, mood:'thinking', text:'Neues Abo erkannt: <b>' + esc(x.merchant) + '</b> bucht seit drei Monaten ' + money(x.amount) + ' ab, ≈ ' + money0(x.perYear) + ' im Jahr. Gewollt?',
      acts:[{label:'Abos', act:'tab', data:{tab:'fixkosten'}}, {label:'Passt so', act:'mike-odd-ok', data:{key:'sub:' + x.key}}]}); }
  return out;
}
