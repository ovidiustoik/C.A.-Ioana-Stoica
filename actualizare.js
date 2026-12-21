'use strict';
/* Actualizarea unei sume datorate: indexare cu inflația (IPC), dobânda legală (O.G. nr. 13/2011) și penalitățile
   dintr-o clauză penală.
   O.G. nr. 13/2011, art. 3 (text de pe portalul e-Justiție al UE, pagina actualizată la 08.08.2022; alin. (2^1) nu apare
   în forma inițială a ordonanței, a fost adăugat ulterior):
   (1) dobânda legală remuneratorie = rata dobânzii de referință a BNR = rata dobânzii de politică monetară;
   (2) dobânda legală penalizatoare = rata de referință + 4 puncte procentuale;
   (2^1) în raporturile dintre profesioniști și între aceștia și autoritățile contractante: rata de referință + 8 p.p.;
   (3) în raporturile care nu decurg din exploatarea unei întreprinderi cu scop lucrativ: (1), respectiv (2), diminuat cu 20%;
   (4) nivelul ratei de referință se publică în Monitorul Oficial ori de câte ori se modifică rata de politică monetară.
   Art. 5 alin. (1)–(3): în raporturile neprofesionale, dobânda nu poate depăși dobânda legală cu mai mult de 50% pe an,
   prin raportare la dobânda legală în vigoare la data stipulării.
   Rata de politică monetară: seria oficială BNR „Ratele dobânzilor BNR – după data valabilităţii” (BNRDOBO_DPM),
   preluată de pe bnr.ro la 21.12.2026 (85 de valori, 08.01.2003 – 08.08.2024; ultima ședință CA: 12.11.2026).
   Indicii prețurilor de consum (INS) se introduc de utilizator: site-ul INS nu a putut fi citit automat.
   Dobânda se calculează simplu (fără capitalizare), pe zile calendaristice, an de 365 de zile – convenții de verificat. */

// [valabilă din, rata dobânzii de politică monetară % pe an] – BNR, seria BNRDOBO_DPM, preluată la 21.12.2026
const BNR_DPM = [['2003-01-08', 19.75], ['2003-01-22', 19.25], ['2003-02-06', 19.00], ['2003-03-26', 18.50], ['2003-03-31', 18.50], ['2003-05-08', 18.25], ['2003-08-07', 19.25], ['2003-10-02', 20.25], ['2003-11-20', 21.25], ['2004-06-07', 20.75], ['2004-07-12', 20.00], ['2004-08-05', 19.25], ['2004-08-27', 18.75], ['2004-11-02', 18.25], ['2004-11-22', 17.75], ['2004-12-20', 17.00], ['2005-01-17', 16.50], ['2005-02-14', 15.75], ['2005-03-14', 14.50], ['2005-04-11', 12.50], ['2005-08-09', 8.50], ['2005-09-22', 7.50], ['2006-02-09', 8.50], ['2006-06-28', 8.75], ['2007-02-12', 8.00], ['2007-03-27', 7.50], ['2007-05-03', 7.25], ['2007-06-26', 7.00], ['2007-08-01', 7.00], ['2007-11-01', 7.50], ['2008-01-08', 8.00], ['2008-02-04', 9.00], ['2008-03-26', 9.50], ['2008-05-07', 9.75], ['2008-06-27', 10.00], ['2008-08-01', 10.25], ['2009-02-05', 10.00], ['2009-05-07', 9.50], ['2009-07-01', 9.00], ['2009-08-05', 8.50], ['2009-09-30', 8.00], ['2010-01-06', 7.50], ['2010-02-04', 7.00], ['2010-03-30', 6.50], ['2010-05-05', 6.25], ['2011-11-03', 6.00], ['2012-01-06', 5.75], ['2012-02-03', 5.50], ['2012-03-30', 5.25], ['2013-05-03', 5.25], ['2013-07-02', 5.00], ['2013-08-06', 4.50], ['2013-10-01', 4.25], ['2013-11-06', 4.00], ['2014-01-09', 3.75], ['2014-02-05', 3.50], ['2014-08-05', 3.25], ['2014-10-01', 3.00], ['2014-11-05', 2.75], ['2015-01-08', 2.50], ['2015-02-05', 2.25], ['2015-04-01', 2.00], ['2015-05-07', 1.75], ['2017-10-04', 1.75], ['2017-11-08', 1.75], ['2018-01-09', 2.00], ['2018-02-08', 2.25], ['2018-05-08', 2.50], ['2020-03-23', 2.00], ['2020-06-02', 1.75], ['2020-08-06', 1.50], ['2021-01-18', 1.25], ['2021-10-06', 1.50], ['2021-11-10', 1.75], ['2022-01-11', 2.00], ['2022-02-10', 2.50], ['2022-04-06', 3.00], ['2022-05-11', 3.75], ['2022-07-07', 4.75], ['2022-08-08', 5.50], ['2022-10-06', 6.25], ['2022-11-09', 6.75], ['2023-01-11', 7.00], ['2024-07-08', 6.75], ['2024-08-08', 6.50]];
const BNR_PRELUARE = '2026-12-21';
const AC_REGIM = {
  prof: ['Între profesioniști sau profesionist – autoritate contractantă', 'art. 3 alin. (2^1): referință + 8 p.p.', 8, 1],
  general: ['Alte raporturi din exploatarea unei întreprinderi (regula generală)', 'art. 3 alin. (2): referință + 4 p.p.', 4, 1],
  neprof: ['Raporturi care nu decurg din exploatarea unei întreprinderi (ex. între persoane fizice)', 'art. 3 alin. (3): nivelul diminuat cu 20%', 4, 0.8],
};

const AC = {
  v: { suma: '', start: '', end: '', inflatie: '', ipcMod: 'rata', dobanda: '', regim: 'prof', penal: '', penUnit: 'zi' },
  sursa: 'bnr',
  rate: [{ de: '', rata: '' }],
};
const acNum = x => Number(String(x ?? '').replace(/\s/g, '').replace(',', '.'));
const acPoz = x => Math.max(0, acNum(x) || 0);
const acZi = s => (s ? Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) : NaN);
const acZile = (a, b) => Math.round((acZi(b) - acZi(a)) / 86400000);
const acData = s => (s ? `${s.slice(8, 10)}.${s.slice(5, 7)}.${s.slice(0, 4)}` : '—');
const acProc = n => (Math.round(n * 10000) / 10000).toLocaleString('ro-RO', { maximumFractionDigits: 4 }) + '%';
const AC_UNIT = { zi: ['pe zi', 1], luna: ['pe lună', 12 / 365], an: ['pe an', 1 / 365] };

// indicii lunari (luna precedentă = 100), lipiți câte unul pe rând sau separați prin spațiu / punct și virgulă
const acIndici = text => String(text || '').split(/[\s;]+/).map(acNum).filter(n => n > 0);

function acInflatie(suma, v, pasi, verif) {
  let coef = null;
  if (v.ipcMod === 'rata') {
    if (v.ipcRata === undefined || String(v.ipcRata).trim() === '') return null;
    coef = 1 + acNum(v.ipcRata) / 100;
    if (!(coef > 0)) return null;
    pasi.push(`Inflație: rata cumulată pentru perioadă ${acProc(acNum(v.ipcRata))} → coeficient ${coef.toLocaleString('ro-RO', { maximumFractionDigits: 6 })}.`);
  } else if (v.ipcMod === 'indici') {
    const a = acPoz(v.ipcStart), b = acPoz(v.ipcEnd);
    if (!a || !b) return null;
    coef = b / a;
    pasi.push(`Inflație: indicele final ${b.toLocaleString('ro-RO')} / indicele inițial ${a.toLocaleString('ro-RO')} = ${coef.toLocaleString('ro-RO', { maximumFractionDigits: 6 })}.`);
  } else {
    const l = acIndici(v.ipcLunar);
    if (!l.length) return null;
    coef = l.reduce((p, x) => p * x / 100, 1);
    pasi.push(`Inflație: produsul celor ${l.length} indici lunari (luna precedentă = 100) = ${coef.toLocaleString('ro-RO', { maximumFractionDigits: 6 })}.`);
  }
  const actualizat = r2(suma * coef);
  pasi.push(`Suma actualizată: ${lei(suma)} × ${coef.toLocaleString('ro-RO', { maximumFractionDigits: 6 })} = ${lei(actualizat)} (actualizare ${lei(actualizat - suma)}).`);
  verif.push('Indicii prețurilor de consum se iau de la INS (insse.ro), pentru luna scadenței și luna plății; verificați ce lună de început și de sfârșit se ia în calcul.');
  return { coef, actualizat, dif: r2(actualizat - suma) };
}

// rata de referință în vigoare la o dată (din seria BNR)
function acRefLa(data) { let r = null; for (const [de, v] of BNR_DPM) if (de <= data) r = v; return r; }

// rata anuală a dobânzii legale, după tip și regim
function acRataLegala(ref, nume, regim) {
  const [, , plus, coef] = AC_REGIM[regim] || AC_REGIM.prof;
  return (ref + (nume === 'penalizatoare' ? plus : 0)) * coef;
}

function acDobanda(suma, v, pasi, verif) {
  const manual = AC.sursa === 'manual';
  const rate = manual
    ? AC.rate.filter(r => r.de && String(r.rata).trim() !== '').map(r => ({ de: r.de, rata: acNum(r.rata) })).sort((a, b) => a.de.localeCompare(b.de))
    : BNR_DPM.map(([de, rata]) => ({ de, rata }));
  if (!rate.length) return { lipsa: 'Introduceți rata dobânzii de referință a BNR (cel puțin una, cu data de la care se aplică).' };
  const nume = v.dobanda === 'remuneratorie' ? 'remuneratorie' : 'penalizatoare';
  const regim = AC_REGIM[v.regim] ? v.regim : 'prof';
  const [eticheta, , plus, coef] = AC_REGIM[regim];
  const formula = nume === 'penalizatoare'
    ? `rata de referință + ${plus} p.p.${coef < 1 ? ', diminuată cu 20%' : ''} (O.G. nr. 13/2011, ${regim === 'prof' ? 'art. 3 alin. (2^1)' : 'art. 3 alin. (2)'}${coef < 1 ? ' și alin. (3)' : ''})`
    : `rata de referință${coef < 1 ? ', diminuată cu 20%' : ''} (O.G. nr. 13/2011, art. 3 alin. (1)${coef < 1 ? ' și (3)' : ''})`;
  pasi.push(`Dobânda legală ${nume} – ${eticheta.toLowerCase()}: ${formula}.`);
  pasi.push(manual ? 'Ratele de referință: introduse manual.' : `Ratele de referință: seria oficială BNR a ratei dobânzii de politică monetară (preluată la ${acData(BNR_PRELUARE)}).`);
  if (v.start < rate[0].de) return { lipsa: `Lipsește rata pentru perioada ${acData(v.start)} – ${acData(rate[0].de)}: prima rată se aplică de la ${acData(rate[0].de)}.` };
  let total = 0, zileTot = 0;
  const seg = [];
  rate.forEach((r, i) => {
    const de = r.de > v.start ? r.de : v.start;
    const pana = rate[i + 1] && rate[i + 1].de < v.end ? rate[i + 1].de : v.end;
    const zile = acZile(de, pana);
    if (zile <= 0) return;
    const rataAn = acRataLegala(r.rata, nume, regim);
    const dob = r2(suma * rataAn / 100 * zile / 365);
    seg.push({ de, pana, zile, ref: r.rata, rataAn, dob });
    total += dob; zileTot += zile;
  });
  seg.forEach(s => pasi.push(`${acData(s.de)} – ${acData(s.pana)}: ${s.zile} zile × ${acProc(s.rataAn)}/an (referință ${acProc(s.ref)}) × ${lei(suma)} / 365 = ${lei(s.dob)}.`));
  if (!manual && v.end > BNR_PRELUARE) verif.push(`Seria BNR din aplicație a fost preluată la ${acData(BNR_PRELUARE)}; pentru perioada de după această dată verificați pe bnr.ro dacă rata de politică monetară s-a modificat.`);
  verif.push('Fiecare rată se aplică din data de la care este valabilă (art. 3 alin. (4) O.G. nr. 13/2011: nivelul se publică ori de câte ori se modifică). Convenții de calcul: zile calendaristice de la scadență până la data plății, an de 365 de zile, dobândă simplă (fără capitalizare).');
  if (regim === 'prof' && nume === 'penalizatoare') verif.push('Alin. (2^1) (+8 p.p. între profesioniști) nu exista în forma inițială a O.G. nr. 13/2011; pentru o întârziere anterioară modificării verificați regimul aplicabil.');
  return { total: r2(total), zile: zileTot, seg, nume, regim, formula };
}

function acPenalitati(suma, v, zile, pasi, verif) {
  const p = acPoz(v.penProc);
  if (!p) return null;
  const [eticheta, f] = AC_UNIT[v.penUnit] || AC_UNIT.zi;
  let pen = r2(suma * p / 100 * zile * f);
  pasi.push(`Penalități: ${acProc(p)} ${eticheta} × ${lei(suma)} × ${zile} zile${v.penUnit === 'luna' ? ' (pro rata: 12 luni / 365 zile)' : v.penUnit === 'an' ? ' / 365' : ''} = ${lei(pen)}.`);
  const plafon = acPoz(v.penPlafon);
  let plafonat = false;
  if (plafon) {
    const max = r2(suma * plafon / 100);
    if (pen > max) { pen = max; plafonat = true; }
    pasi.push(`Plafonul convenit: ${acProc(plafon)} din debit = ${lei(max)}${plafonat ? ' – se aplică plafonul' : ''}.`);
  }
  const anual = p * (v.penUnit === 'zi' ? 365 : v.penUnit === 'luna' ? 12 : 1);
  pasi.push(`Echivalent anual al penalității: ${acProc(anual)} pe an.`);
  if (v.regim === 'neprof') {
    const dc = v.dataContract || '';
    const ref = dc ? acRefLa(dc) : null;
    if (ref != null) {
      const prag = r2(acRataLegala(ref, 'penalizatoare', 'neprof') * 1.5);
      verif.push(`Raporturi neprofesionale: art. 5 alin. (1) O.G. nr. 13/2011 – dobânda nu poate depăși dobânda legală cu mai mult de 50% pe an, raportat la dobânda legală de la data stipulării (alin. (3)). La ${acData(dc)}: dobânda legală penalizatoare ${acProc(acRataLegala(ref, 'penalizatoare', 'neprof'))} × 1,5 = ${acProc(prag)} pe an; penalitatea convenită echivalează cu ${acProc(anual)} pe an${anual > prag ? ' – PESTE prag' : ''}. Dacă și cum se aplică art. 5 unei clauze penale (și citirea „+50%” ca ×1,5) rămân de verificat.`);
    } else verif.push('Raporturi neprofesionale: art. 5 O.G. nr. 13/2011 limitează dobânda convenită la dobânda legală + 50% pe an, la data stipulării. Introduceți data contractului pentru comparație.');
  }
  verif.push('Clauza penală: verificați textul contractului (procentul, baza de calcul, data de la care curg penalitățile și un eventual plafon). Instanța poate reduce penalitatea în condițiile art. 1.541 C.civ.');
  return { pen, plafonat };
}

function acCalcul() {
  const v = AC.v, pasi = [], verif = [];
  const suma = acPoz(v.suma);
  if (!suma) return { lipsa: 'Introduceți suma datorată.', pasi, verif };
  if (!v.start || !v.end) return { lipsa: 'Introduceți data scadenței și data plății (sau a calculului).', pasi, verif };
  const zile = acZile(v.start, v.end);
  if (zile <= 0) return { lipsa: 'Data plății trebuie să fie după data scadenței.', pasi, verif };
  const ani = zile / 365;
  pasi.push(`Debit ${lei(suma)}, scadent la ${acData(v.start)}; calcul până la ${acData(v.end)}: ${zile} zile (≈ ${ani.toLocaleString('ro-RO', { maximumFractionDigits: 2 })} ani).`);
  const r = { suma, zile, pasi, verif, lipsuri: [] };
  if (v.inflatie) {
    r.inf = acInflatie(suma, v, pasi, verif);
    if (!r.inf) r.lipsuri.push('Completați datele pentru inflație.');
  }
  if (v.dobanda) {
    const d = acDobanda(suma, v, pasi, verif);
    if (d.lipsa) r.lipsuri.push(d.lipsa); else r.dob = d;
  }
  if (v.penal) {
    r.pen = acPenalitati(suma, v, zile, pasi, verif);
    if (!r.pen) r.lipsuri.push('Introduceți procentul penalităților.');
  }
  if (!v.inflatie && !v.dobanda && !v.penal) r.lipsuri.push('Alegeți ce se adaugă la debit: inflația, dobânda legală și/sau penalitățile.');
  if (r.dob && r.pen) verif.push('Dobânda legală penalizatoare și penalitățile de întârziere repară, de regulă, același prejudiciu (întârzierea); cumulul lor trebuie justificat (art. 1.535 și 1.538 C.civ.).');
  if (r.inf && (r.dob || r.pen)) verif.push('Actualizarea cu inflația alături de dobânzi sau penalități: verificați dacă se cuvine cumulul (art. 1.535 alin. (3) C.civ. – daune-interese suplimentare, dacă prejudiciul depășește dobânda legală).');
  r.total = r2(suma + (r.inf?.dif || 0) + (r.dob?.total || 0) + (r.pen?.pen || 0));
  return r;
}

function acText(r) {
  if (r.lipsa || r.lipsuri.length) return '';
  const parti = [`debitul de ${lei(r.suma)}`];
  if (r.inf) parti.push(`actualizarea cu rata inflației, de ${lei(r.inf.dif)}`);
  if (r.dob) parti.push(`dobânda legală ${r.dob.nume}, de ${lei(r.dob.total)}`);
  if (r.pen) parti.push(`penalitățile de întârziere, de ${lei(r.pen.pen)}${r.pen.plafonat ? ' (limitate la plafonul convenit)' : ''}`);
  return `Pentru perioada ${acData(AC.v.start)} – ${acData(AC.v.end)} (${r.zile} zile), suma datorată este de ${lei(r.total)}, compusă din ${parti.join(', ')}.${r.dob ? ` Dobânda legală ${r.dob.nume} a fost calculată la nivelul ${r.dob.formula.replace(/^rata/, 'ratei')}, pe zile calendaristice, fără capitalizare, cu ratele dobânzii de politică monetară a B.N.R. valabile în fiecare subperioadă.` : ''}`;
}

function viewActualizare() {
  const r = acCalcul(), v = AC.v, text = acText(r);
  const inp = (n, eticheta, tip = 'text', extra = '') => `<label class="field" style="margin-top:10px"><span>${eticheta}</span><input type="${tip}" ${tip === 'text' ? 'inputmode="decimal" placeholder="0"' : ''} data-acv="${n}" value="${h(v[n] ?? '')}"${extra}></label>`;
  const bifa = (n, eticheta) => `<label style="display:flex;gap:8px;align-items:flex-start;margin-top:14px;font-weight:600"><input type="checkbox" data-acv="${n}" ${v[n] ? 'checked' : ''}><span>${eticheta}</span></label>`;
  const sel = (n, eticheta, opt) => `<label class="field" style="margin-top:10px"><span>${eticheta}</span><select data-acv="${n}">${opt.map(([k, l]) => `<option value="${k}" ${v[n] === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`;
  const rand = (eticheta, val) => `<tr><td>${eticheta}</td><td class="num">${val}</td></tr>`;
  return `
  ${avertismentJurist('Sumele și explicațiile')}
  <div class="callout" style="margin-bottom:14px"><p>Actualizarea unei sume neplătite la scadență: <b>indexare cu inflația</b> (indicii INS), <b>dobânda legală</b> remuneratorie sau penalizatoare (O.G. nr. 13/2011, la rata de referință a BNR) și/sau <b>penalitățile</b> dintr-o clauză penală. Rata de referință BNR e inclusă (seria oficială, preluată la ${acData(BNR_PRELUARE)}); indicii de inflație se introduc din comunicatele INS.</p></div>
  <div class="grid-2">
    <div class="card">
      <h2>Debitul</h2>
      ${inp('suma', 'Suma datorată (lei)')}
      ${inp('start', 'Data scadenței (de la care curg)', 'date')}
      ${inp('end', 'Data plății sau a calculului', 'date')}
      ${sel('regim', 'Raportul juridic', Object.entries(AC_REGIM).map(([k, x]) => [k, x[0]]))}
      <p class="small muted" style="margin:4px 0 0">Dobânda legală: ${h((AC_REGIM[v.regim] || AC_REGIM.prof)[1])}</p>

      ${bifa('inflatie', 'Actualizare cu rata inflației')}
      ${v.inflatie ? `${sel('ipcMod', 'Cum introduceți inflația', [['rata', 'Rata inflației cumulată pe perioadă (%)'], ['indici', 'Indicele de la început și de la sfârșit (aceeași bază)'], ['lunar', 'Indicii lunari (luna precedentă = 100)']])}
        ${v.ipcMod === 'rata' ? inp('ipcRata', 'Rata inflației pentru perioadă (%)') : v.ipcMod === 'indici' ? inp('ipcStart', 'Indicele IPC la scadență') + inp('ipcEnd', 'Indicele IPC la data plății') : `<label class="field" style="margin-top:10px"><span>Indicii lunari, câte unul pe rând (ex. 100,52)</span><textarea rows="4" data-acv="ipcLunar" style="font:inherit;padding:8px;border-radius:9px;border:1px solid var(--line)">${h(v.ipcLunar ?? '')}</textarea></label>`}` : ''}

      ${bifa('dobanda', 'Dobânda legală (O.G. nr. 13/2011)')}
      ${v.dobanda ? `${sel('dobanda', 'Tipul dobânzii', [['penalizatoare', 'Penalizatoare – pentru întârzierea la plată'], ['remuneratorie', 'Remuneratorie']])}
        <label class="field" style="margin-top:10px"><span>Rata dobânzii de referință</span><select data-acsursa="1"><option value="bnr" ${AC.sursa !== 'manual' ? 'selected' : ''}>Seria oficială BNR (inclusă, ${BNR_DPM.length} valori, ultima: ${acData(BNR_DPM[BNR_DPM.length - 1][0])} – ${String(BNR_DPM[BNR_DPM.length - 1][1]).replace('.', ',')}%)</option><option value="manual" ${AC.sursa === 'manual' ? 'selected' : ''}>Introduc ratele manual</option></select></label>
        ${AC.sursa === 'manual' ? `${AC.rate.map((x, i) => `<div class="field" style="display:flex;flex-direction:row;gap:8px;margin-top:6px;align-items:center"><input type="date" data-acr="${i}:de" value="${h(x.de)}" style="flex:1;min-width:0" aria-label="De la data"><input type="text" inputmode="decimal" placeholder="%" data-acr="${i}:rata" value="${h(x.rata)}" style="width:90px" aria-label="Rata de referință (%)">${AC.rate.length > 1 ? `<button class="icon-btn" data-act="acScoateRata" data-i="${i}" title="Scoate rândul">✕</button>` : ''}</div>`).join('')}
        <div class="actions" style="margin-top:6px"><button class="btn sm" data-act="acAdaugaRata">＋ Încă o rată (de la altă dată)</button></div>` : ''}` : ''}

      ${bifa('penal', 'Penalități din clauza penală')}
      ${v.penal ? `<div style="display:flex;gap:8px">${inp('penProc', 'Procent (%)')}${sel('penUnit', 'Unitatea', [['zi', 'pe zi de întârziere'], ['luna', 'pe lună de întârziere'], ['an', 'pe an']])}</div>
        ${inp('penPlafon', 'Plafon convenit (% din debit, opțional)')}
        ${v.regim === 'neprof' ? inp('dataContract', 'Data contractului (pentru art. 5 O.G. nr. 13/2011)', 'date') : ''}` : ''}
    </div>
    <div class="card">
      <span class="muted small">C.civ. art. 1.535, 1.538–1.541 · O.G. nr. 13/2011</span>
      <h2 style="margin:4px 0 10px">Suma de restituit</h2>
      <div class="calc-result" style="text-transform:none">${r.lipsa || r.lipsuri.length ? '—' : lei(r.total)}</div>
      ${r.lipsa ? `<p class="muted">${h(r.lipsa)}</p>` : r.lipsuri.map(x => `<p class="muted">${h(x)}</p>`).join('')}
      ${!r.lipsa && !r.lipsuri.length ? `<table style="margin-top:8px"><tbody>
        ${rand('Debit', lei(r.suma))}
        ${r.inf ? rand('Actualizare cu inflația', lei(r.inf.dif)) : ''}
        ${r.dob ? rand(`Dobânda legală ${r.dob.nume}`, lei(r.dob.total)) : ''}
        ${r.pen ? rand(`Penalități${r.pen.plafonat ? ' (plafonate)' : ''}`, lei(r.pen.pen)) : ''}
      </tbody><tfoot><tr><td><b>Total</b></td><td class="num"><b>${lei(r.total)}</b></td></tr></tfoot></table>` : ''}
      ${r.pasi.length ? `<ol class="steps">${r.pasi.map(p => `<li>${h(p)}</li>`).join('')}</ol>` : ''}
      ${r.verif.map(x => `<div class="callout warn small" style="margin-top:8px"><span class="pill u2">de verificat</span> ${h(x)}</div>`).join('')}
      ${text ? `<textarea readonly rows="5" style="width:100%;margin-top:10px;font:inherit;font-size:.9rem;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink)">${h(text)}</textarea>
      <div class="actions"><button class="btn" data-act="acCopiaza">Copiază textul</button></div>` : ''}
    </div>
  </div>`;
}

function acSet(n, val) {
  if (n === 'dobanda') { AC.v.dobanda = val === '1' ? 'penalizatoare' : val; return; }
  AC.v[n] = val;
}
function acSetSursa(val) { AC.sursa = val === 'manual' ? 'manual' : 'bnr'; }
function acSetRata(k, val) { const [i, camp] = k.split(':'); if (AC.rate[i]) AC.rate[i][camp] = val; }
function acAdaugaRata() { AC.rate.push({ de: '', rata: '' }); rerender(); }
function acScoateRata(i) { AC.rate.splice(Number(i), 1); rerender(); }
