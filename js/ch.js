/* ---------- Umzug Schweiz durchrechnen: eure echten Ausgaben, umgerechnet auf Schweizer Preise. Alles lokal ----------
   Standardwerte (Stand Dez 2026, im Rechner änderbar):
   Kurs 1 € = 0,93 CHF (EZB-Referenzkurs Dez 2026) · Preisniveau Schweiz ≈ 1,35 × Österreich (Eurostat: CH 159, AT 119, EU = 100)
   Krankenkasse: BAG-Mittelwerte 2027 (Erwachsene 487,60, Kinder 128,10 CHF/Monat) · Kinderzulage Kanton Zürich 215 CHF je Kind */
const CH_DEF = {net:null, rent:200000, kk:123140, zul:43000, rate:0.93, factor:1.35, cats:{}};
const chScen = () => Object.assign({}, CH_DEF, S.profile.chScenario || {}, {cats:Object.assign({}, (S.profile.chScenario || {}).cats || {})});
/* Wohnen und Hauskredit fallen standardmäßig weg (die Miete kommt extra), alles andere wird übernommen */
const chDefaultMode = c => /wohn|miete|haus|kredit|energie/i.test(c.id + ' ' + c.name) ? 'drop' : 'keep';
const chf = c => 'CHF ' + Math.round((c || 0) / 100).toLocaleString('de-CH');
/* Schnitt der letzten 3 Monate mit Daten, je Ausgabenkategorie (ohne Sparen), in Cent pro Monat */
function chBase(){
  const ms = [1, 2, 3, 4, 5, 6].map(i => addMonths(mkey(today()), -i)).filter(m => entriesIn(m).length >= 5).slice(0, 3), by = {};
  let inc = 0;
  for (const m of ms) { const l = entriesIn(m), sp = spentByCat(forBudget(l)); inc += sums(l).inc;
    for (const c of cats()) if (c.kind === 'expense' && !c.saving && sp[c.id] > 0) by[c.id] = (by[c.id] || 0) + sp[c.id]; }
  for (const k of Object.keys(by)) by[k] = Math.round(by[k] / ms.length);
  return {months:ms.length, by, inc:ms.length ? Math.round(inc / ms.length) : 0};
}
function chCalc(sc){
  sc = sc || chScen(); const b = chBase(), rows = [];
  let atCost = 0, chCost = (sc.rent || 0) + (sc.kk || 0);
  for (const c of cats().filter(x => x.kind === 'expense' && !x.saving)) {
    const at = b.by[c.id] || 0, m = sc.cats[c.id] || chDefaultMode(c); if (!at && typeof m !== 'object') continue;
    const v = m === 'drop' ? 0 : typeof m === 'object' ? Math.round(m.chf || 0) : Math.round(at * sc.factor * sc.rate);
    atCost += at; chCost += v; rows.push({c, at, mode:typeof m === 'object' ? 'fix' : m, v});
  }
  rows.sort((x, y) => y.at - x.at);
  const chInc = sc.net == null ? null : sc.net + (sc.zul || 0);
  return {sc, b, rows, atCost, atLeft:b.inc - atCost, chCost, chInc, chLeft:chInc == null ? null : chInc - chCost, chLeftEur:chInc == null ? null : Math.round((chInc - chCost) / sc.rate)};
}
async function chSave(sc){ const p = clean(S.profile); p.chScenario = {net:sc.net, rent:sc.rent, kk:sc.kk, zul:sc.zul, rate:sc.rate, factor:sc.factor, cats:sc.cats}; await saveProfile(p); }
function openMikeCH(){
  const sc = chScen();
  const num = (id, label, v, step, unit) => '<label class="field"><span>' + label + '</span><div class="ch-in"><input class="input" type="number" inputmode="decimal" id="' + id + '" step="' + step + '" value="' + (v == null ? '' : v) + '"' + (id === 'ch-net' ? ' placeholder="z. B. 9000"' : '') + '><em>' + unit + '</em></div></label>';
  const res = () => { const r = chCalc(sc), good = r.chLeft != null && r.chLeft >= 0, mood = r.chLeft == null ? 'thinking' : r.chLeft > r.chInc * 0.15 ? 'cool' : good ? 'neutral' : 'worried';
    return '<div class="mike-head">' + mikeSVG(mood, 'bob') + '<div><b>' + (r.chLeft == null ? 'Trag dein Netto in CHF ein' : (good ? 'Übrig in der Schweiz: ' : 'Fehlbetrag in der Schweiz: ') + chf(Math.abs(r.chLeft)) + ' im Monat') + '</b><span>' +
      (r.chLeft == null ? 'Dann rechne ich mit euren echten Ausgaben der letzten ' + (r.b.months || 0) + ' Monate.' : 'Das sind ca. ' + money0(Math.abs(r.chLeftEur)) + '. Heute bleiben euch im Schnitt ' + money0(r.atLeft) + (r.atLeft >= 0 ? ' übrig' : ' Minus') + ' (ohne Sparen).') + '</span></div></div>' +
      '<div class="ch-sum"><div><span>Einnahmen</span><b>' + (r.chInc == null ? '–' : chf(r.chInc)) + '</b></div><div><span>Kosten</span><b>' + chf(r.chCost) + '</b></div><div><span>davon Miete + KK</span><b>' + chf((sc.rent || 0) + (sc.kk || 0)) + '</b></div></div>' +
      (r.b.months ? '' : '<p class="note">Noch zu wenig Buchungen: Mike braucht mindestens einen vollen Monat.</p>') +
      '<div class="list ch-cats">' + r.rows.map(x => '<div class="irow"><div class="row-main"><span class="row-title">' + esc(x.c.name) + '</span><span class="row-sub">heute ' + money0(x.at) + ' → ' + (x.mode === 'drop' ? 'fällt weg' : chf(x.v)) + '</span></div>' +
        '<select class="input" data-chc="' + esc(x.c.id) + '" aria-label="' + esc(x.c.name) + ' in der Schweiz"><option value="keep"' + (x.mode === 'keep' ? ' selected' : '') + '>übernehmen</option><option value="drop"' + (x.mode === 'drop' ? ' selected' : '') + '>fällt weg</option><option value="fix"' + (x.mode === 'fix' ? ' selected' : '') + '>fester Betrag</option></select>' +
        (x.mode === 'fix' ? '<input class="input ch-fix" type="number" inputmode="decimal" data-chf="' + esc(x.c.id) + '" value="' + Math.round(x.v / 100) + '" aria-label="Betrag in CHF">' : '') + '</div>').join('') + '</div>'; };
  openSheet('Umzug Schweiz', '<div id="chRes">' + res() + '</div>' +
    '<div class="ch-grid">' + num('ch-net', 'Netto pro Monat', sc.net == null ? null : sc.net / 100, 50, 'CHF') + num('ch-rent', 'Miete inkl. NK', sc.rent / 100, 50, 'CHF') + num('ch-kk', 'Krankenkasse Familie', sc.kk / 100, 10, 'CHF') +
    num('ch-zul', 'Kinderzulagen', sc.zul / 100, 5, 'CHF') + num('ch-rate', '1 € =', sc.rate, 0.01, 'CHF') + num('ch-fac', 'Preise vs. Österreich', sc.factor, 0.05, '×') + '</div>' +
    '<p class="note">Rechnet mit euren Ausgaben der letzten Monate × Preisniveau × Kurs. Standardwerte: Kurs 0,93 (EZB, Dez 2026), Krankenkasse = Mittel 2027 für 2 Erwachsene + 2 Kinder (BAG), Kinderzulage Zürich 215 CHF je Kind, Preise ca. 35 % über Österreich (Eurostat). Steuern stecken im Netto. Alles bleibt auf dem iPhone.</p>' +
    (SET.apiKey ? '<button class="btn" id="ch-ai">Mit Mike besprechen</button>' : ''),
    root => {
      let tm = null; const save = () => { clearTimeout(tm); tm = setTimeout(() => chSave(sc), 400); };
      const redraw = () => { const box = $('#chRes', root), y = root.scrollTop; box.innerHTML = res(); root.scrollTop = y; };
      const map = {'ch-net':['net', 100], 'ch-rent':['rent', 100], 'ch-kk':['kk', 100], 'ch-zul':['zul', 100], 'ch-rate':['rate', 1], 'ch-fac':['factor', 1]};
      for (const [id, [k, mul]] of Object.entries(map)) $('#' + id, root).addEventListener('input', ev => { const v = parseFloat(String(ev.target.value).replace(',', '.'));
        sc[k] = isNaN(v) ? (k === 'net' ? null : CH_DEF[k]) : mul === 100 ? Math.round(v * 100) : Math.min(5, Math.max(0.1, v)); redraw(); save(); });
      root.addEventListener('change', ev => { const s = ev.target.closest('[data-chc]'); if (!s) return; const id = s.dataset.chc;
        if (s.value === 'fix') { const r = chCalc(sc).rows.find(x => x.c.id === id); sc.cats[id] = {chf:r ? r.v : 0}; } else sc.cats[id] = s.value; redraw(); save(); });
      root.addEventListener('input', ev => { const f = ev.target.closest('[data-chf]'); if (!f) return; const v = parseFloat(String(f.value).replace(',', '.')); sc.cats[f.dataset.chf] = {chf:isNaN(v) ? 0 : Math.round(v * 100)};
        const r = chCalc(sc); const head = $('#chRes .mike-head', root); if (head) { const tmp = document.createElement('div'); tmp.innerHTML = res(); $('#chRes .mike-head', root).replaceWith(tmp.querySelector('.mike-head')); $('#chRes .ch-sum', root).replaceWith(tmp.querySelector('.ch-sum')); } save(); void r; });
      const ai = $('#ch-ai', root); if (ai) ai.onclick = () => openAssistant(false, 'Schau dir meine Schweiz-Rechnung an. Was fällt dir auf, und wo ist das Risiko am größten?');
    });
}
