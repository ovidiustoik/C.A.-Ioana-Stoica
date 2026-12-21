# Cabinet de avocat – Stoica Ioana

Aplicație web pentru organizarea activității cabinetului. Rulează în browser (calculator, tabletă, telefon), nu are nevoie de server și **păstrează toate datele doar pe dispozitivul pe care este folosită**.

## Secțiuni

| Secțiune | Ce face |
|---|---|
| **Acasă – 7 zile** | Gmail și Yahoo Mail (Ymail) în prim-plan (și în bara laterală). TO DO pe următoarele 7 zile, grupat pe zile, cu bife, urgență și notă direct lângă fiecare sarcină. Sus apar restanțele. În lateral: termene în instanță (14 zile), obligații ANAF, acte care expiră, acces rapid. |
| **TO DO** | Toate sarcinile, cu filtre după stare, urgență (Critică / Ridicată / Normală / Scăzută) și dosar. |
| **Dosare în lucru** | Număr, instanță, client, calitate, parte adversă, stadiu, complet, onorariu, note. Fiecare dosar are propriile termene, sarcini, acte și încasări. |
| **Legătura cu portal.just.ro** | În aplicația desktop: „＋ Din portal.just.ro” creează un dosar după număr; „⟳ Actualizează de pe portal” preia instanța, obiectul, stadiul, completul, părțile, termenele și soluțiile. Zilnic, la prima pornire, dosarele în lucru se actualizează singure; termenele noi intră în calendar, iar fiecare soluție nouă devine o sarcină în TO DO. Notele scrise de mână nu sunt modificate. |
| **Calendar** | Vedere lunară cu termene, întâlniri, obligații ANAF, sarcini și expirări de acte. Zilele nelucrătoare sunt marcate. Export `.ics` pentru Google Calendar / Outlook / telefon. |
| **Clienți** | Date de contact și dosarele fiecărui client. |
| **Acte clienți** | Actele încărcate, grupate pe fiecare dosar și pe categorii. |
| **Semnătură electronică** | Semnătura „Stoica” desenată pe ecran (mouse, creion, deget) sau importată dintr-o fotografie; ștampilă/parafă opțională. Orice act PDF sau imagine se semnează cu butonul ✍: se alege pagina și locul, cu opțiunea „pe toate paginile”. Se creează o copie semnată, cu amprentă SHA-256, iar originalul rămâne neschimbat. |
| **Geamantan personal** | Acte personale și profesionale (CI, legitimație, asigurare RCP etc.), cu dată de expirare și alertă cu 30 de zile înainte. |
| **Contabilitate & ANAF** | Buton către SPV ANAF și Ghișeul.ro; evidența obligațiilor și notificărilor din SPV, introduse automat în calendar și TO DO; registru simplu de încasări și plăți, cu export CSV pentru Excel. |
| **Calcul termene** | Calculează ultima zi a unui termen procedural (art. 181 C.proc.civ.), cu prelungire peste zilele nelucrătoare, și îl poate adăuga în TO DO. |
| **Contabilitate & ANAF** | Cabinet individual, neplătitor de TVA, partidă simplă: Registrul-jurnal de încasări și plăți (cod 14-1-1/b) cu nr. crt., document (fel, număr), încasări/plăți numerar și bancă, totaluri lunare, tipărire și CSV; sume în valută la cursul BNR din ultima zi bancară anterioară; plăți deductibile / nedeductibile / parțial; corectare prin stornare; facturi seria AVIS (de la 0002) cu XML e-Factura și încasare trecută automat în registru; termene (e-Factura 5 zile lucrătoare, CAA, Declarația unică); rezumat anual fără calcul de impozit. Reamintire de copie de siguranță pe fiecare pagină. |
| **Instrumente** | Un singur meniu cu șase file: Taxă timbru & competență, Calcul cauțiune, Ajutor public judiciar, Pensie de întreținere, Actualizare & dobânzi, Calcul termene. |
| **Actualizare & dobânzi** | Suma de restituit după o perioadă: indexare cu inflația (rata cumulată, indicii de început și sfârșit sau indicii lunari INS), dobânda legală remuneratorie sau penalizatoare după O.G. nr. 13/2011 (rata de politică monetară BNR inclusă – seria oficială preluată la 21.12.2026; +4 p.p. regula generală, +8 p.p. între profesioniști, −20% în raporturile neprofesionale; verificarea art. 5) și penalități din clauza penală (% pe zi / lună / an, cu plafon opțional). Indicii de inflație se introduc din comunicatele INS. |
| **Pensie de întreținere** | Plafoanele art. 529 alin. (2)–(3) C.civ.: până la 1/4 din venitul lunar net pentru un copil, 1/3 pentru 2, 1/2 pentru 3 sau mai mulți; toată întreținerea datorată (copii și alte persoane) cel mult 1/2 din venitul net. Ține cont de alți copii și de întreținerea deja stabilită, verifică o sumă propusă, text gata de copiat. |
| **Taxă timbru & competență** | Taxa judiciară de timbru după O.U.G. nr. 80/2013 (text consolidat, inclusiv Legea nr. 268/2024, Legea nr. 199/2025 și RIL nr. 22/2025), verificată și cu planul de seminar INM: 113 obiecte non-penale (fără încuviințarea executării silite), inclusiv căile de atac (art. 23–26), cererile netaxabile și scutirile. Imobile: taxa la valoarea impozabilă sau, dacă e contestată/derizorie, la valoarea din **grila notarială Curtea de Argeș 2026** (calculator integrat: teren, apartament, casă), competența rămânând la valoarea impozabilă. Pentru fiecare obiect: competența generală, materială și teritorială, cu temeiul legal; pentru mai multe capete – total, competența pe întreaga cerere (art. 98, 99, 123 C.proc.civ.) și text gata de copiat. Punctele neconfirmate sunt marcate „de verificat”. Există și ca **aplicație separată** (vezi mai jos). |
| **Calcul cauțiune** | Baremul art. 719 alin. (2)–(3) C.proc.civ. (10% până la 10.000 lei; 1.000 lei + 5%; 5.500 lei + 1%; 14.500 lei + 0,1%; 1.000 lei pentru obiect neevaluabil), aplicat și la art. 484, 507, 512 și 450; scutirea consumatorilor cu venituri de cel mult două salarii minime (Legea nr. 193/2000, O.U.G. nr. 58/2022); sechestrul și poprirea asigurătorie (art. 953). Text gata de copiat. |
| **Ajutor public judiciar** | Verificarea condițiilor din O.U.G. nr. 51/2008: membrii familiei, vârsta, veniturile pe ultimele 2 luni, cheltuieli (medicale, copii, întreținere, locuință), costurile procesului; pragurile de 25% / 50% din salariul minim brut (Legea nr. 31/2023), plafonul anual (art. 7), aprecierea după art. 8 alin. (3), actele necesare și o propunere de dispozitiv. Pentru persoane juridice: facilitățile din art. 42–44 O.U.G. nr. 80/2013. |
| **Linkuri utile** | legislatie.just.ro, ReJust, Registratura electronică, Portalul instanțelor, Ghișeul.ro, ANAF, ICCJ, CCR, HUDOC, CJUE, UNBR, ONRC, ANCPI ePay, Claude etc. Se pot edita. |
| **Setări & backup** | Nume, adresa SPV, temă, zile nelucrătoare suplimentare, backup/restaurare, ștergerea datelor. |

## Limitări de știut

- **ANAF / SPV:** datele **nu se preiau automat**. Accesul în SPV cere autentificare personală, iar, din informațiile disponibile, ANAF nu oferă o interfață publică prin care o aplicație să citească mesajele SPV ale unei persoane fizice. Obligațiile se introduc manual, cu butonul „Adaugă din SPV”, iar aplicația le pune automat în calendar și în TO DO.
- **Calculul termenelor** aplică doar regulile generale din art. 181 C.proc.civ. și lista sărbătorilor legale din art. 139 Codul muncii, în forma cunoscută la realizarea aplicației. Nu acoperă reguli speciale. **Rezultatul trebuie verificat de fiecare dată.**
- **Datele stau doar în browserul de pe dispozitivul folosit.** Nu se sincronizează între telefon și calculator. Pentru mutare sau siguranță folosiți *Setări → Descarcă backup*, iar pe celălalt dispozitiv *Restaurează din backup*. Backup-ul conține și fișierele, deci trebuie păstrat în siguranță (secret profesional, GDPR).
- Nu folosiți aplicația în modul privat/incognito, pentru că datele se pierd la închidere.

- **Portal.just.ro** se interoghează prin serviciul public `portalquery.just.ro`, doar din aplicația desktop (din browser serviciul nu poate fi apelat). Datele afișate sunt cele publicate pe portal; pentru acte procedurale verificați întotdeauna și sursa oficială.
- **Semnătura electronică** din aplicație este o imagine a semnăturii olografe aplicată pe PDF, adică o **semnătură electronică simplă** (Regulamentul eIDAS nr. 910/2014). Nu înlocuiește **semnătura electronică calificată**, singura cu efect echivalent semnăturii olografe (art. 25 alin. (2) eIDAS). Documentele Word se salvează mai întâi ca PDF. Dacă un PDF are deja o semnătură digitală, copia nouă o invalidează; aplicația avertizează în acest caz.

## Instalare pe calculator (la fel ca My Rejust)

1. În **GitHub Desktop**: *File → Clone repository* → `ovidiustoik/C.A.-Ioana-Stoica` → *Clone*.
2. Deschideți folderul (*Repository → Show in Explorer*) și dați dublu-clic pe **`Porneste.cmd`**.
   - Se deschide o fereastră neagră (programul local) și aplicația, într-o fereastră proprie (Edge sau Chrome).
   - La prima pornire apare pe **Desktop** iconița **„Cabinet Stoica”** (doamna Justiției). De atunci porniți de acolo.
3. Fereastra neagră trebuie să rămână deschisă cât lucrați (o puteți minimiza). Închiderea ei oprește aplicația.

**Actualizare:** în GitHub Desktop, *Fetch origin* → *Pull origin*. La următoarea pornire de pe iconiță, versiunea veche se oprește singură și pornește cea nouă.

**Ce face programul local (`server.ps1`, port 8766):** servește aplicația, face legătura cu **portal.just.ro** (preluarea dosarelor, termenelor și soluțiilor), deschide actele cu Word/Acrobat și salvează zilnic o **copie de siguranță** în `Documente\Cabinet Stoica\backup` (ultimele 30). Copiile de siguranță nu stau niciodată în folderul legat de GitHub.

**Datele** (sarcini, dosare, acte, semnătura) rămân **numai pe calculator**. Pe GitHub se află doar codul programului. My Rejust (portul 8765) și Cabinet Stoica (portul 8766) pot rula în același timp.

### Variante alternative

- **Online / telefon:** https://ovidiustoik.github.io/C.A.-Ioana-Stoica/ (fără legătura cu portalul și fără copia automată pe disc; pe telefon: „Adaugă pe ecranul principal”).
- **Aplicația Electron** (`electron/`, fișierul `.exe`): încarcă versiunea publicată online și are aceleași funcții ca programul local. Construire: `npm install`, apoi `npm run dist:win -- portable`.

Fiecare variantă își păstrează datele separat (sunt „browsere” diferite). Le mutați cu *Setări → Descarcă backup / Restaurează din backup*.

## Aplicația separată „Taxă de timbru & competență”

Aceleași calculatoare (taxă de timbru & competență, cauțiune, ajutor public judiciar, pensie de întreținere, actualizare & dobânzi), fără nimic din cabinet (fără dosare, clienți sau date personale) – pentru grefă sau colegi.

- **Instalare pe Windows:** [Instalare-Taxa-timbru-competenta.exe](https://ovidiustoik.github.io/C.A.-Ioana-Stoica/calculator/Instalare-Taxa-timbru-competenta.exe) (≈190 KB). Se instalează doar pentru utilizatorul curent, fără drepturi de administrator, pune iconița pe Desktop și în meniul Start și se deschide într-o fereastră proprie (Edge sau Chrome în modul aplicație). Merge fără internet. Când apare o versiune nouă, aplicația afișează un anunț cu linkul de descărcare. Dezinstalare: *Setări → Aplicații* sau *Start → Taxă de timbru și competență → Dezinstalare*.
- **Online / telefon:** https://ovidiustoik.github.io/C.A.-Ioana-Stoica/calculator/ – în Chrome/Edge: *Instalează aplicația*; pe Android: *Adaugă pe ecranul principal*. Se actualizează singură.
- **Un singur fișier:** [Taxa-timbru-competenta.html](https://ovidiustoik.github.io/C.A.-Ioana-Stoica/calculator/Taxa-timbru-competenta.html) – se poate trimite pe e-mail sau stick și se deschide cu dublu-clic.

**Actualizare după o modificare** în `taxa.js`, `competenta.js`, `grila.js`, `cautiune.js`, `apj.js`, `pensie.js`, `actualizare.js` sau `style.css`: `python3 tools/construieste-calculator.py` refac pagina, fișierul unic, `versiune.json` și fișierul de instalare (cu `makensis`).

## Structură

- `Porneste.cmd`, `server.ps1`: pornirea pe calculator și programul local
- `index.html`, `style.css`: pagina și aspectul
- `local.js`: legătura paginii cu programul local
- `db.js`: stocarea locală (IndexedDB)
- `app.js`: logica aplicației
- `portal.js`: legătura cu portal.just.ro
- `sign.js`: semnătura electronică; `vendor/` conține pdf-lib (MIT) și PDF.js (Apache-2.0)
- `sw.js`, `manifest.webmanifest`, iconițele: funcționare offline și instalare pe telefon
- `electron/`, `build/`: varianta Electron și iconițele (doamna Justiției)
- `taxa.js`, `competenta.js`, `grila.js`: taxa de timbru, competența și grila notarială Curtea de Argeș 2026
- `cautiune.js`, `apj.js`: calculul cauțiunii și verificarea ajutorului public judiciar
- `pensie.js`: plafonul pensiei de întreținere (art. 529 C.civ.)
- `actualizare.js`: actualizarea cu inflația, dobânda legală (O.G. nr. 13/2011) și penalitățile din clauza penală
- `contabilitate.js`: registrul-jurnal, termenele contabile, rezumatul anual, reamintirea copiei de siguranță
- `fonturi/`, `imagini/`: fonturile (SIL Open Font License) și sigla balanței, ca pe www.avocatioanastoica.ro
- `facturi.js`: facturile e-Factura (preluare din SPV, emitere XML CIUS-RO și PDF, legătura cu registrul), datele cabinetului din Geamantan și datele de acces websign
- datele de acces websign (link, utilizator, parolă) se introduc din aplicație și rămân doar pe calculator; depozitul fiind public, ele nu se scriu în cod
- `calculator/`: aplicația separată (`calc.js`, `sablon.html`, `instalare.nsi` sunt sursele; restul se generează cu `tools/construieste-calculator.py`)
