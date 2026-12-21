'use strict';
/* Actualizarea unei sume datorate: indexare cu inflația (IPC), dobânda legală (O.G. nr. 13/2011) și penalitățile
   dintr-o clauză penală. Aplicația NU conține rate sau indici introduși din memorie: rata dobânzii de referință a BNR
   (pe perioade) și indicii prețurilor de consum (INS) se introduc din sursa oficială, iar calculul doar îi aplică.
   Formulele folosite, de verificat cu textul O.G. nr. 13/2011 în forma consolidată:
   – dobânda legală remuneratorie = rata dobânzii de referință a BNR;
   – dobânda legală penalizatoare = rata dobânzii de referință + 8 puncte procentuale;
   – în raporturile care nu decurg din exploatarea unei întreprinderi cu scop lucrativ, nivelurile de mai sus
     diminuate cu 20%.
   Dobânda se calculează simplu (fără capitalizare), pe zile calendaristice, an de 365 de zile – convenții de verificat. */

const AC = {
  v: { suma: '', start: '', end: '', inflatie: '', ipcMod: 'rata', dobanda: '', regim: 'prof', penal: '', penUnit: 'zi' },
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

function acDobanda(suma, v, pasi, verif) {
  const rate = AC.rate.filter(r => r.de && String(r.rata).trim() !== '').map(r => ({ de: r.de, rata: acNum(r.rata) })).sort((a, b) => a.de.localeCompare(b.de));
  if (!rate.length) return { lipsa: 'Introduceți rata dobânzii de referință a BNR (cel puțin una, cu data de la care se aplică).' };
  const nume = v.dobanda === 'penalizatoare' ? 'penalizatoare' : 'remuneratorie';
  const neprof = v.regim === 'neprof';
  const formula = `${nume === 'penalizatoare' ? 'rata de referință + 8 p.p.' : 'rata de referință'}${neprof ? ', diminuată cu 20%' : ''}`;
  pasi.push(`Dobânda legală ${nume}${neprof ? ' (raporturi care nu decurg din exploatarea unei întreprinderi)' : ' (profesioniști)'}: ${formula}.`);
  if (v.start < rate[0].de) return { lipsa: `Lipsește rata pentru perioada ${acData(v.start)} – ${acData(rate[0].de)}: prima rată introdusă se aplică de la ${acData(rate[0].de)}.` };
  let total = 0, zileTot = 0;
  const seg = [];
  rate.forEach((r, i) => {
    const de = r.de > v.start ? r.de : v.start;
    const pana = rate[i + 1] && rate[i + 1].de < v.end ? rate[i + 1].de : v.end;
    const zile = acZile(de, pana);
    if (zile <= 0) return;
    const rataAn = (r.rata + (nume === 'penalizatoare' ? 8 : 0)) * (neprof ? 0.8 : 1);
    const dob = r2(suma * rataAn / 100 * zile / 365);
    seg.push({ de, pana, zile, ref: r.rata, rataAn, dob });
    total += dob; zileTot += zile;
  });
  seg.forEach(s => pasi.push(`${acData(s.de)} – ${acData(s.pana)}: ${s.zile} zile × ${acProc(s.rataAn)}/an (referință ${acProc(s.ref)}) × ${lei(suma)} / 365 = ${lei(s.dob)}.`));
  verif.push('Ratele dobânzii de referință și perioadele în care se aplică se iau de la BNR (Monitorul Oficial / bnr.ro). Verificați dacă, pentru perioada de calcul, se aplică rata în vigoare la data fiecărei modificări sau rata în vigoare la începutul semestrului.');
  verif.push('Convenții de calcul: zile calendaristice de la scadență până la data plății, an de 365 de zile, dobândă simplă (fără capitalizare). Capitalizarea dobânzilor (anatocismul) e permisă numai în condițiile legii.');
  return { total: r2(total), zile: zileTot, seg, nume, neprof };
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
  return `Pentru perioada ${acData(AC.v.start)} – ${acData(AC.v.end)} (${r.zile} zile), suma datorată este de ${lei(r.total)}, compusă din ${parti.join(', ')}.${r.dob ? ` Dobânda legală a fost calculată potrivit O.G. nr. 13/2011, la rata dobânzii de referință a B.N.R.${r.dob.nume === 'penalizatoare' ? ' plus 8 puncte procentuale' : ''}${r.dob.neprof ? ', diminuată cu 20%' : ''}, pe zile calendaristice, fără capitalizare.` : ''}`;
}

function viewActualizare() {
  const r = acCalcul(), v = AC.v, text = acText(r);
  const inp = (n, eticheta, tip = 'text', extra = '') => `<label class="field" style="margin-top:10px"><span>${eticheta}</span><input type="${tip}" ${tip === 'text' ? 'inputmode="decimal" placeholder="0"' : ''} data-acv="${n}" value="${h(v[n] ?? '')}"${extra}></label>`;
  const bifa = (n, eticheta) => `<label style="display:flex;gap:8px;align-items:flex-start;margin-top:14px;font-weight:600"><input type="checkbox" data-acv="${n}" ${v[n] ? 'checked' : ''}><span>${eticheta}</span></label>`;
  const sel = (n, eticheta, opt) => `<label class="field" style="margin-top:10px"><span>${eticheta}</span><select data-acv="${n}">${opt.map(([k, l]) => `<option value="${k}" ${v[n] === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`;
  const rand = (eticheta, val) => `<tr><td>${eticheta}</td><td class="num">${val}</td></tr>`;
  return `
  ${avertismentJurist('Sumele și explicațiile')}
  <div class="callout" style="margin-bottom:14px"><p>Actualizarea unei sume neplătite la scadență: <b>indexare cu inflația</b> (indicii INS), <b>dobânda legală</b> remuneratorie sau penalizatoare (O.G. nr. 13/2011, la rata de referință a BNR) și/sau <b>penalitățile</b> dintr-o clauză penală. Ratele și indicii se introduc din sursa oficială – aplicația nu conține valori proprii.</p></div>
  <div class="grid-2">
    <div class="card">
      <h2>Debitul</h2>
      ${inp('suma', 'Suma datorată (lei)')}
      ${inp('start', 'Data scadenței (de la care curg)', 'date')}
      ${inp('end', 'Data plății sau a calculului', 'date')}

      ${bifa('inflatie', 'Actualizare cu rata inflației')}
      ${v.inflatie ? `${sel('ipcMod', 'Cum introduceți inflația', [['rata', 'Rata inflației cumulată pe perioadă (%)'], ['indici', 'Indicele de la început și de la sfârșit (aceeași bază)'], ['lunar', 'Indicii lunari (luna precedentă = 100)']])}
        ${v.ipcMod === 'rata' ? inp('ipcRata', 'Rata inflației pentru perioadă (%)') : v.ipcMod === 'indici' ? inp('ipcStart', 'Indicele IPC la scadență') + inp('ipcEnd', 'Indicele IPC la data plății') : `<label class="field" style="margin-top:10px"><span>Indicii lunari, câte unul pe rând (ex. 100,52)</span><textarea rows="4" data-acv="ipcLunar" style="font:inherit;padding:8px;border-radius:9px;border:1px solid var(--line)">${h(v.ipcLunar ?? '')}</textarea></label>`}` : ''}

      ${bifa('dobanda', 'Dobânda legală (O.G. nr. 13/2011)')}
      ${v.dobanda ? `${sel('dobanda', 'Tipul dobânzii', [['penalizatoare', 'Penalizatoare – pentru întârzierea la plată'], ['remuneratorie', 'Remuneratorie']])}
        ${sel('regim', 'Părțile', [['prof', 'Profesioniști (raport din exploatarea unei întreprinderi)'], ['neprof', 'Alte raporturi (ex. între persoane fizice) – minus 20%']])}
        <div class="field" style="margin-top:10px"><span>Rata dobânzii de referință a BNR (% pe an), de la data:</span></div>
        ${AC.rate.map((x, i) => `<div class="field" style="display:flex;flex-direction:row;gap:8px;margin-top:6px;align-items:center"><input type="date" data-acr="${i}:de" value="${h(x.de)}" style="flex:1;min-width:0" aria-label="De la data"><input type="text" inputmode="decimal" placeholder="%" data-acr="${i}:rata" value="${h(x.rata)}" style="width:90px" aria-label="Rata de referință (%)">${AC.rate.length > 1 ? `<button class="icon-btn" data-act="acScoateRata" data-i="${i}" title="Scoate rândul">✕</button>` : ''}</div>`).join('')}
        <div class="actions" style="margin-top:6px"><button class="btn sm" data-act="acAdaugaRata">＋ Încă o rată (de la altă dată)</button></div>` : ''}

      ${bifa('penal', 'Penalități din clauza penală')}
      ${v.penal ? `<div style="display:flex;gap:8px">${inp('penProc', 'Procent (%)')}${sel('penUnit', 'Unitatea', [['zi', 'pe zi de întârziere'], ['luna', 'pe lună de întârziere'], ['an', 'pe an']])}</div>
        ${inp('penPlafon', 'Plafon convenit (% din debit, opțional)')}` : ''}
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
function acSetRata(k, val) { const [i, camp] = k.split(':'); if (AC.rate[i]) AC.rate[i][camp] = val; }
function acAdaugaRata() { AC.rate.push({ de: '', rata: '' }); rerender(); }
function acScoateRata(i) { AC.rate.splice(Number(i), 1); rerender(); }
