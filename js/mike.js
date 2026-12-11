// Kassabuch – Mike: Figur, Stimmung, Tageshinweise, Schnellerfassung per Text
'use strict';
/* ---------- Figur ----------
   Eigene Figur: eine kleine Kupfermünze mit Gesicht. Gezeichnet als SVG, damit sie scharf bleibt und sich bewegen kann.
   Stimmungen: neutral, happy, proud, wink, worried, shocked, thinking, sleepy */
let mikeSeq = 0;
function mikeSVG(mood, cls){
  const id = 'mk' + (++mikeSeq), m = MIKE_FACE[mood] ? mood : 'neutral', f = MIKE_FACE[m];
  return '<svg class="mike ' + (cls || '') + ' mk-' + m + '" viewBox="0 0 100 100" aria-hidden="true">' +
    '<defs><radialGradient id="' + id + 'g" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#F8CFAE"/><stop offset=".55" stop-color="#EBA67C"/><stop offset="1" stop-color="#CF7A4E"/></radialGradient></defs>' +
    '<ellipse class="mk-shadow" cx="50" cy="94" rx="24" ry="3.5"/>' +
    '<g class="mk-body"><circle cx="50" cy="52" r="38" fill="url(#' + id + 'g)"/>' +
    '<circle cx="50" cy="52" r="31.5" fill="none" stroke="#FFFFFF" stroke-opacity=".38" stroke-width="2"/>' +
    '<circle cx="50" cy="52" r="37" fill="none" stroke="#B8643C" stroke-opacity=".35" stroke-width="1.5"/>' +
    '<ellipse cx="36" cy="30" rx="9" ry="5" fill="#FFFFFF" fill-opacity=".35" transform="rotate(-25 36 30)"/>' +
    '<circle cx="33" cy="61" r="4.6" fill="#F07D74" fill-opacity=".42"/><circle cx="67" cy="61" r="4.6" fill="#F07D74" fill-opacity=".42"/>' +
    (f.brows || '') + '<g class="mk-eyes">' + f.eyes + '</g>' + f.mouth + '</g>' + (f.extra || '') + '</svg>';
}
const MK_EYE = (x, y, dx, dy, r) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (r || 4.2) + '" ry="' + ((r || 4.2) * 1.25) + '" fill="#2B1D16"/><circle cx="' + (x + 1.3 + (dx || 0)) + '" cy="' + (y - 1.8 + (dy || 0)) + '" r="1.5" fill="#FFFFFF"/>';
const MK_ARC_UP = x => '<path d="M' + (x - 5) + ' 51 q5 -6 10 0" fill="none" stroke="#2B1D16" stroke-width="2.6" stroke-linecap="round"/>';
const MK_ARC_DN = x => '<path d="M' + (x - 5) + ' 50 q5 4.5 10 0" fill="none" stroke="#2B1D16" stroke-width="2.4" stroke-linecap="round"/>';
const MK_MOUTH = d => '<path d="' + d + '" fill="none" stroke="#5E2418" stroke-width="2.4" stroke-linecap="round"/>';
const MIKE_FACE = {
  neutral:{eyes:MK_EYE(40, 50) + MK_EYE(60, 50), mouth:MK_MOUTH('M45 64 q5 3.5 10 0')},
  happy:{eyes:MK_ARC_UP(40) + MK_ARC_UP(60), mouth:'<path d="M41.5 61.5 q8.5 11 17 0 z" fill="#5E2418"/><path d="M45.5 66.5 q4.5 3.5 9 0" fill="#E9796B"/>',
    extra:'<path class="mk-spark" d="M84 18 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#F2C14E"/>'},
  proud:{eyes:MK_ARC_UP(40) + MK_ARC_UP(60), mouth:'<path d="M40.5 61 q9.5 12 19 0 z" fill="#5E2418"/><path d="M45 66.5 q5 4 10 0" fill="#E9796B"/>',
    extra:'<g class="mk-confetti"><rect x="10" y="20" width="5" height="3" rx="1" fill="#7F9FEA" transform="rotate(-20 12 21)"/><rect x="84" y="28" width="5" height="3" rx="1" fill="#EE7CA2" transform="rotate(25 86 29)"/><circle cx="18" cy="40" r="2" fill="#F2C14E"/><circle cx="88" cy="48" r="2" fill="#5BC2A9"/><rect x="76" y="10" width="4" height="3" rx="1" fill="#F2C14E" transform="rotate(15 78 11)"/><rect x="20" y="8" width="4" height="3" rx="1" fill="#5BC2A9" transform="rotate(-35 22 9)"/></g>'},
  wink:{eyes:MK_EYE(40, 50) + MK_ARC_UP(60), mouth:MK_MOUTH('M44 63 q6.5 5 12.5 -1')},
  worried:{brows:'<path d="M34 42 L45 39.5 M66 42 L55 39.5" stroke="#2B1D16" stroke-width="2.2" stroke-linecap="round"/>', eyes:MK_EYE(40, 50.5) + MK_EYE(60, 50.5), mouth:MK_MOUTH('M44 66.5 q6 -4.5 12 0'),
    extra:'<path class="mk-drop" d="M85 30 q-5 8 0 11 q5 -3 0 -11z" fill="#8CC8F0"/>'},
  shocked:{brows:'<path d="M34 38.5 q5 -3 10 -1 M56 37.5 q5 -2 10 1" fill="none" stroke="#2B1D16" stroke-width="2.2" stroke-linecap="round"/>', eyes:MK_EYE(40, 50, 0, 0, 5) + MK_EYE(60, 50, 0, 0, 5), mouth:'<ellipse cx="50" cy="66.5" rx="4.2" ry="5.2" fill="#5E2418"/>'},
  thinking:{eyes:MK_EYE(41, 49, 1.2, -1.4) + MK_EYE(61, 49, 1.2, -1.4), mouth:MK_MOUTH('M46 65 q4 -1 9 1'),
    extra:'<g class="mk-dots"><circle cx="78" cy="22" r="2.6" fill="currentColor"/><circle cx="86" cy="16" r="3.2" fill="currentColor"/><circle cx="94" cy="9" r="3.8" fill="currentColor"/></g>'},
  sleepy:{eyes:MK_ARC_DN(40) + MK_ARC_DN(60), mouth:'<circle cx="50" cy="65" r="2.4" fill="#5E2418"/>',
    extra:'<text class="mk-z" x="78" y="26" font-size="15" font-weight="700" fill="currentColor">z</text><text class="mk-z" x="88" y="14" font-size="11" font-weight="700" fill="currentColor">z</text>'},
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
    else if (d && tips.length === 0) tips.push({prio:20, mood:d.left >= d.perDay * 0.5 ? 'proud' : 'happy', text:'Alles im Plan. Heute sind noch <b>' + money0(d.left) + '</b> frei.', acts:[]}); }
  tips.sort((a, b) => b.prio - a.prio);
  for (const x of tips) out.push(x);
  if (!out.length) out.push({mood:'happy', text:S.entries.size ? 'Alles ruhig. Erfass einfach weiter – oder sag mir kurz, was du ausgegeben hast.' : 'Servus, ich bin Mike. Sag mir einfach, was du ausgegeben hast, z. B. „12,50 Bäckerei“.', acts:[]});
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
  openSheet('Monatsabschluss ' + mon, '<div class="mike-head">' + mikeSVG(good ? 'proud' : r.tb ? 'worried' : 'neutral', 'bob') + '<div><span>Ich hab den ' + esc(mon) + ' für dich durchgerechnet.</span></div></div>' +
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
