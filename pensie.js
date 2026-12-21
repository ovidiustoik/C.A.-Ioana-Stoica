'use strict';
/* Pensia de întreținere datorată de părinte – plafoanele din art. 529 C.civ.
   Alin. (1): întreținerea se datorează potrivit cu nevoia celui care o cere și cu mijloacele celui care urmează a o plăti.
   Alin. (2): când întreținerea este datorată de părinte, ea se stabilește până la o pătrime din venitul său lunar net
   pentru un copil, o treime pentru 2 copii și o jumătate pentru 3 sau mai mulți copii.
   Alin. (3): cuantumul întreținerii datorate copiilor, împreună cu întreținerea datorată altor persoane, potrivit legii,
   nu poate depăși jumătate din venitul net lunar al celui obligat la plată.
   Textul a fost confruntat cu mai multe surse secundare (decembrie 2026), fără o modificare identificată; nu a putut fi
   verificat direct pe legislatie.just.ro. Interpretările de practică sunt marcate „de verificat”. */

const PI = { v: { copii: '1', alti: '0' } };
const PENSIE_FRACTII = [[1, 4, 'o pătrime'], [1, 3, 'o treime'], [1, 2, 'o jumătate']];
const pnum = x => Math.max(0, Number(String(x ?? '').replace(/\s/g, '').replace(',', '.')) || 0);
const pint = x => Math.max(0, Math.floor(pnum(x)));
// r2 (rotunjire la bani) vine din apj.js, încărcat înainte

function pensieFractie(nrCopii) {
  const [a, b, text] = PENSIE_FRACTII[Math.min(nrCopii, 3) - 1];
  return { val: a / b, frac: `${a}/${b}`, text };
}

function pensieCalcul() {
  const v = PI.v, pasi = [], verif = [];
  const venit = pnum(v.venit), copii = Math.max(1, pint(v.copii)), alti = pint(v.alti), datorat = pnum(v.datorat), propus = pnum(v.propus);
  if (!venit) return { lipsa: true, pasi: ['Introduceți venitul lunar net al părintelui.'], verif };
  const total = copii + alti, f = pensieFractie(total);
  const plafonCopii = r2(venit * f.val);
  pasi.push(`Venit lunar net: ${lei(venit)}.`);
  pasi.push(`Copii cărora părintele le datorează întreținere: ${total}${alti ? ` (${copii} în această cauză + ${alti} alți copii)` : ''} → până la ${f.text} (${f.frac}) din venit [art. 529 alin. (2)] = ${lei(plafonCopii)} lunar${total > 1 ? ', pentru toți copiii' : ''}.`);
  let parte = plafonCopii;
  if (alti) {
    parte = r2(plafonCopii * copii / total);
    pasi.push(`Partea copiilor din această cauză, la împărțire egală: ${lei(plafonCopii)} × ${copii}/${total} = ${lei(parte)}.`);
    verif.push('Raportarea fracției la numărul total al copiilor (inclusiv cei din alte relații) și împărțirea egală între ei sunt soluții de practică, nu formulări ale textului; instanța poate repartiza diferit, după nevoile fiecărui copil.');
  }
  const jumatate = r2(venit / 2), limita = r2(Math.max(0, jumatate - datorat));
  if (datorat) pasi.push(`Limita art. 529 alin. (3): jumătate din venit (${lei(jumatate)}) − întreținerea deja datorată altor persoane (${lei(datorat)}) = ${lei(limita)}.`);
  else pasi.push(`Limita art. 529 alin. (3): toată întreținerea datorată (copii și alte persoane) nu poate depăși jumătate din venit, adică ${lei(jumatate)}.`);
  if (alti && !datorat) verif.push('Ați indicat alți copii cărora le datorează întreținere: completați și suma lunară deja stabilită în favoarea lor (și a altor persoane), pentru verificarea limitei de la alin. (3).');
  const maxim = Math.min(parte, limita), limitat = limita < parte;
  if (limitat) pasi.push(`Se aplică limita de la alin. (3), mai mică decât ${lei(parte)}.`);
  const perCopil = r2(maxim / copii);
  if (copii > 1) pasi.push(`Pe copil, la împărțire egală: ${lei(maxim)} / ${copii} = ${lei(perCopil)}.`);
  let verdict = null;
  if (propus) {
    const proc = r2(propus / venit * 100);
    verdict = { propus, proc, ok: propus <= maxim + 0.005 };
    pasi.push(`Suma propusă: ${lei(propus)} lunar = ${proc.toLocaleString('ro-RO')}% din venitul net – ${verdict.ok ? 'în limita maximă' : `peste limita maximă de ${lei(maxim)}`}.`);
  }
  return { venit, copii, alti, total, f, plafonCopii, parte, limita, maxim: r2(maxim), perCopil, limitat, verdict, pasi, verif };
}

function pensieText(r) {
  if (r.lipsa) return '';
  const copii = r.copii === 1 ? 'un copil' : `${r.copii} copii`;
  let t = `Potrivit art. 529 alin. (2) C.civ., raportat la venitul lunar net de ${lei(r.venit)} al părintelui și la ${r.total === 1 ? 'un copil' : `cei ${r.total} copii`} cărora acesta le datorează întreținere, întreținerea se stabilește până la ${r.f.text} din venit, adică cel mult ${lei(r.plafonCopii)} lunar`;
  if (r.alti) t += `, din care, la o împărțire egală, ${lei(r.parte)} pentru copiii din prezenta cauză`;
  t += '.';
  if (r.limitat) t += ` Întrucât, potrivit art. 529 alin. (3) C.civ., întreținerea datorată copiilor, împreună cu cea datorată altor persoane, nu poate depăși jumătate din venitul net lunar, suma rămasă disponibilă este de ${lei(r.limita)}.`;
  t += ` Cuantumul maxim pentru ${copii} este, așadar, de ${lei(r.maxim)} lunar${r.copii > 1 ? ` (${lei(r.perCopil)} pentru fiecare copil)` : ''}; cuantumul efectiv se stabilește potrivit cu nevoia copilului și cu mijloacele părintelui (art. 529 alin. (1) C.civ.).`;
  if (r.verdict) t += ` Suma propusă, de ${lei(r.verdict.propus)} lunar (${r.verdict.proc.toLocaleString('ro-RO')}% din venitul net), ${r.verdict.ok ? 'se încadrează în' : 'depășește'} această limită.`;
  return t;
}

function viewPensie() {
  const r = pensieCalcul(), v = PI.v, text = pensieText(r);
  const camp = (n, eticheta, extra = '') => `<label class="field" style="margin-top:10px"><span>${eticheta}</span><input type="text" inputmode="decimal" data-pnv="${n}" value="${h(v[n] ?? '')}" placeholder="0"${extra}></label>`;
  return `
  ${avertismentJurist('Plafoanele și explicațiile')}
  <div class="callout" style="margin-bottom:14px"><p>Plafoanele pensiei de întreținere datorate de părinte, după <b>art. 529 alin. (2)–(3) C.civ.</b>: până la <b>1/4</b> din venitul lunar net pentru un copil, <b>1/3</b> pentru 2 copii, <b>1/2</b> pentru 3 sau mai mulți copii; toată întreținerea datorată nu poate depăși jumătate din venitul net. Sunt <b>limite maxime</b>, nu sume fixe.</p></div>
  <div class="grid-2">
    <div class="card">
      <h2>Datele părintelui</h2>
      ${camp('venit', 'Venitul lunar net al părintelui (lei)')}
      ${camp('copii', 'Copii pentru care se stabilește acum pensia')}
      ${camp('alti', 'Alți copii cărora le datorează deja întreținere (număr)')}
      ${camp('datorat', 'Întreținere deja stabilită în favoarea altor copii sau persoane (lei/lună)')}
      ${camp('propus', 'Suma propusă sau solicitată (lei/lună, opțional)')}
      <p class="small muted" style="margin-top:10px">Ce intră în venitul net și cum se apreciază venitul când părintele nu are venituri dovedite decide instanța, după probe; aplicația doar aplică fracțiile legale la suma introdusă.</p>
    </div>
    <div class="card">
      <span class="muted small">art. 529 alin. (1)–(3) C.civ.</span>
      <h2 style="margin:4px 0 10px">Pensie de întreținere – cuantum maxim</h2>
      <div class="calc-result" style="text-transform:none">${r.lipsa ? '—' : `cel mult ${lei(r.maxim)} / lună`}</div>
      ${!r.lipsa && r.copii > 1 ? `<p class="muted small" style="margin:4px 0 0">${lei(r.perCopil)} pentru fiecare copil, la împărțire egală</p>` : ''}
      ${r.verdict ? `<div class="callout ${r.verdict.ok ? '' : 'danger'} small" style="margin-top:8px">Suma propusă (${lei(r.verdict.propus)}, ${r.verdict.proc.toLocaleString('ro-RO')}% din venit) ${r.verdict.ok ? 'se încadrează în limita maximă.' : 'depășește limita maximă.'}</div>` : ''}
      <ol class="steps">${r.pasi.map(p => `<li>${h(p)}</li>`).join('')}</ol>
      <div class="callout small" style="margin-top:8px">Instanța stabilește cuantumul efectiv potrivit cu nevoia copilului și cu mijloacele părintelui [art. 529 alin. (1)], deci poate fi și sub plafon. Fracțiile se aplică venitului lunar net.</div>
      <div class="callout warn small" style="margin-top:8px"><span class="pill u2">de verificat</span> Pensia se poate stabili ca sumă fixă sau ca procent din venitul lunar net (art. 530 alin. (3) C.civ.) și se poate mări, micșora sau înceta dacă se schimbă nevoile copilului sau mijloacele părintelui (art. 531 C.civ.) – texte necitite încă din forma oficială consolidată.</div>
      ${r.verif.map(x => `<div class="callout warn small" style="margin-top:8px"><span class="pill u2">de verificat</span> ${h(x)}</div>`).join('')}
      ${text ? `<textarea readonly rows="6" style="width:100%;margin-top:10px;font:inherit;font-size:.9rem;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink)">${h(text)}</textarea>
      <div class="actions"><button class="btn" data-act="pensieCopiaza">Copiază textul</button></div>` : ''}
    </div>
  </div>`;
}

function pensieSet(n, val) { PI.v[n] = val; }
