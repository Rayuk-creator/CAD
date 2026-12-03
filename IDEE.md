# Idee e lavori futuri

Promemoria delle cose discusse ma **non ancora fatte**. Da leggere all'inizio di una nuova sessione di lavoro.

## Funzioni per l'elica: FATTE (12 novembre)

Elica e spirale, sweep lungo la curva, Estrusione e Taglio con loft, guida PDF dell'elica con la pala svergolata (`bash tools/guide/fai.sh`, PDF in `tools/guide/out`, non vanno sul sito: sono per l'utente, scelta del 12 novembre sera) e manuale rifatto. Possibili aggiunte, solo se servono: curve guida nel loft, tangenze agli estremi del loft.

## Traduzione in inglese: FATTA (12 novembre)

Scelta dell'utente del 5 novembre, confermata il 12 novembre (ordine: elica, traduzione, installabile; e subito dopo la traduzione: **ripubblicare su claude.ai**, scelta del 12 novembre). L'italiano resta la lingua normale, l'inglese si sceglie con Progetto › Language: English. Come funziona: `RIPARTENZA.md`, punto «Lingua».

1. **Interfaccia e scelta della lingua: FATTA il 12 novembre** (1 600 frasi, `tools/traduzione/en.json`).
2. **Glossario: FATTO il 12 novembre sera** (233 voci, `tools/traduzione/glossario-en.json`; come funziona: `RIPARTENZA.md`, punto «Lingua»).
3. **Guida: FATTA il 12 novembre sera** (66 argomenti, circa 7 300 parole, `tools/traduzione/guida-en.json`; come funziona: `RIPARTENZA.md`, punto «Lingua»). Anche il pulsante «Come si fa: …» del Glossario ora mostra il titolo inglese.
4. **Manuale PDF in inglese: FATTO il 12 novembre notte** (`docs/Manual-Banco-CAD.pdf`, 63 pagine, schermate in inglese; si rifà con `bash tools/manuale/fai.sh <cartella> en`). README inglese riscritto con i nomi inglesi dei comandi.
5. **Convertitore DWG in inglese e prova finale: FATTI il 12 novembre notte** (pulsante «Language: English», stessa scelta del Banco CAD; dizionario `tools/traduzione/convertitore-en.json`). `npm run test:lingua`: **0 frasi senza traduzione** (resta fuori solo l'Autoverifica). «Prova ricarica» sistemata nella pagina (`I18N.user`).

**Ripubblicati su claude.ai il 12 novembre notte** il Banco CAD (versione 25) e il Convertitore (versione 8), tutti e due tradotti. **Le due guide PDF (ingranaggio ed elica) non vanno sul sito: sono per l'utente** (12 novembre sera).

L'Autoverifica (5 400 parole) resta fuori dalla traduzione: i nomi delle prove possono restare in italiano. Il lavoro consuma molto del limite settimanale dell'utente: dopo ogni tappa il programma deve restare usabile.

## DOPO LA TRADUZIONE: rendere installabile il Banco CAD (dopo la traduzione)

Scelta dell'utente del 5 novembre: subito dopo la traduzione, così pulsante e avvisi nascono già in due lingue e le schermate del manuale si rifanno una volta sola. Installazione dal browser (PWA, come il pulsante «Installa» del gioco di Matematica), **non** un installatore classico per Windows (oltre 100 MB, firma a pagamento). Tempo stimato: 1-2 ore, prove comprese.

- **Solo dal sito GitHub Pages:** da disco e su claude.ai non si installa, e il programma funziona come oggi. Sul sito servono file in più (descrizione dell'app, icone, service worker); `index.html` deve restare completo e funzionante da solo.
- **Aggiornamenti:** il punto da curare di più. Serve un avviso «nuova versione disponibile», perché nessuno resti su una versione vecchia senza saperlo.
- **iPhone e iPad:** il pulsante non compare da solo: breve messaggio con Condividi › Aggiungi alla schermata Home.
- **Manuale PDF (scelta dell'utente del 5 novembre):** solo online, non salvato per l'uso offline. Basta la voce che rimanda al PDF sul sito (Progetto › Manuale d'uso (PDF), già presente).
- **Da provare:** che il lavoro salvato sul sito si ritrovi nella versione installata. Esporta resta il vero salvataggio.

## Google Play (rimandato il 5 novembre 2026)

Scelta dell'utente: non ora. Con l'installazione dal browser, chi ha Android può già installare il Banco CAD, e un CAD si usa soprattutto su PC. **Da riprendere solo quando insegnanti o studenti useranno il programma**: si avrebbero già i tester e si saprebbe se serve davvero su Android.

Motivi e controlli del 5 novembre (da ricontrollare prima di decidere, le regole cambiano):

- **12 tester iscritti di continuo per 14 giorni** con un account personale nuovo, poi domanda a Google, esame di solito entro 7 giorni (pagina ufficiale di Google Play Console).
- **Nome vero in pubblico:** un account personale mostrerebbe il nome completo del documento, con verifica tramite documento e selfie (solo una guida non ufficiale, appswap.pages.dev). Il Banco CAD è a nome Rayuk-creator: **controllare sulle pagine ufficiali prima di decidere**.
- **25 dollari una volta sola**, non rimborsabili (stessa guida non ufficiale).
- **Lavoro in più:** informativa sulla privacy, moduli sui dati e sull'età, grafica, chiave di firma da conservare (guida non ufficiale, spacenexus.us). L'aggiornamento periodico del pacchetto dell'app non è stato verificato.
- **Sito:** il file `.well-known/assetlinks.json` va nella radice del dominio, mentre il Banco CAD sta in `rayuk-creator.github.io/CAD`: quasi certamente serve un secondo repository per la radice del sito o un dominio proprio.

## Importare file di altri programmi

Il 20 ottobre 2026 abbiamo valutato l'importazione di altri formati. Il 21 ottobre sono stati fatti **STL e OBJ** (Progetto › Importa STL o OBJ, funzione «Importato»), **DXF negli schizzi** (Progetto › Importa DXF (schizzo), Schizzo › Inserisci DXF) e **STEP/IGES** (Progetto › Importa STEP o IGES). Valutazione:

| Formato | Fattibile? | Risultato | Note |
|---|---|---|---|
| STL, OBJ | Sì, facile | Solido a faccette da vedere, misurare, mettere in tavola, calcolarne volume e massa | **Fatto** il 21 ottobre 2026 |
| DXF | Sì, medio | Linee, archi e cerchi importati in uno schizzo, poi estrusione o rivoluzione | **Fatto** il 21 ottobre 2026 (polilinee con tratti curvi, blocchi, unità, assi tratto-punto → mezzerie; ellissi e spline come archi tangenti); dal 22 ottobre **senza limite di entità** (tavole intere, decine di migliaia di elementi) |
| STEP (.stp, .step), IGES (.igs, .iges) | Sì, impegnativo | Solido con le facce vere, diviso in triangoli fitti (errore su volume e massa molto sotto l'1 %) | **Fatto** il 21 ottobre 2026 con occt-import-js (OpenCascade in WebAssembly, LGPL 2.1), compresso dentro `index.html`: la pagina passa da ~0,8 MB a ~5 MB |
| DWG | Difficile | Disegno negli schizzi, come un DXF | **Fatto**: il 22 ottobre 2026 il Convertitore DWG → DXF (pagina separata, cartella `convertitore-dwg/`, LibreDWG), il 3 novembre il lettore **dentro il Banco CAD** (pagina ≈ 9 MB). Il Convertitore resta per salvare i DXF |
| Esportare STEP (per gli altri CAD) | Sì | Solido in mm con le superfici vere | **Fatto** il 28 ottobre 2026 (Progetto › Esporta STEP); dal 29 ottobre piani, cilindri, coni, sfere e tori sono superfici vere (bordi a cerchio o ellisse); dal 3 novembre i bordi più complicati sono B-spline |
| SolidWorks (.sldprt, .sldasm, .slddrw), Inventor (.ipt, .iam, .idw, .ipn) | No | — | Formati proprietari senza specifiche pubbliche; consigliare di esportare in STEP (parti, assiemi) o DXF (tavole) dal programma d'origine |

Limite comune: i pezzi importati arrivano **senza la storia delle funzioni** (le quote originali non si modificano); si possono aggiungere funzioni nuove sopra. Gli schizzi DXF arrivano senza quote (blu): si possono quotare.

Miglioramenti del DXF **fatti** il 21 ottobre: ellissi e spline (biarchi, scostamento ≤ 1/10 000 della dimensione minore), scelta dei layer e anteprima nella finestra, bordo di un foro ellittico o a spline scelto con un clic e raccordato tutto insieme («spigolo curvo»). Fatto anche il raccordo che si propaga agli spigoli tangenti (asole, curve aperte), il 21 ottobre notte. Fatto il 22 ottobre: tolto il limite di 3000 entità (schizzi grandi veloci). Fatto il 29 ottobre: circa il 40 % di archi in meno per curva, con la tolleranza misurata davvero.

Miglioramenti di STEP/IGES **fatti** il 21 ottobre: scelta dei corpi di un assieme, colori delle facce, lettura in un Worker (pagina libera, si può annullare). Fatti il 21 ottobre notte: colori nella messa in tavola (assonometria ombreggiata) e un «Importato» per ogni corpo..

## Cablaggio 3D da un disegno PDF (harness)

Idea del 20 ottobre 2026: trasformare il disegno di un cablaggio in un modello 3D. **In automatico non si può**: nel PDF le linee dei fasci non si distinguono da quote, squadratura, tabelle e simboli, e il disegno mostra il cablaggio steso sul banco di montaggio (formboard), non il percorso reale nella macchina.

Versione **semi-automatica** fattibile (il lettore DXF ora c'è: `Import.parseDXF`; per i PDF vettoriali servirebbe pdf.js, da incorporare come il lettore STEP):

1. Importare il PDF **vettoriale** (non scansionato) come schizzo 2D, per esempio con pdf.js.
2. L'utente clicca le linee che sono fasci e assegna a ciascuno il diametro (anche dalla tabella dei fili).
3. Il programma fa scorrere un cerchio lungo ogni fascio con l'**estrusione con percorso** già esistente, unendo le diramazioni.
4. Ai capi mette dei blocchetti al posto dei connettori.

Risultato: il cablaggio 3D steso in piano. Ellissi e spline del DXF sono pronte.

## Assiemi con gli accoppiamenti (come SolidWorks)

Chiesto dall'utente il 28 ottobre 2026. **La base è fatta il 4 novembre 2026** (scelte dell'utente: parti dentro il progetto; nel primo lavoro solo la base, con un assieme per progetto e senza sottoassiemi, poi aggiunti lo stesso giorno): vedi `RIPARTENZA.md`.

**Fatti il 4 novembre, pomeriggio (fino alle 16):** sottoassieme flessibile; Verifica interferenze dentro i sottoassiemi; Tangente, anche sulle superfici libere degli STEP; piani e origine nell'albero sopra la vista; numeri di posizione trascinabili; direzione dell'esplosione da una faccia; distinta base in CSV.

**Fatti il 4 novembre:** calcoli sull'assieme (massa, distinta base, interferenze); vista esplosa e tavola dell'assieme; più assiemi e sottoassiemi; tori degli STEP; piani e origine nella vista; accoppiamenti con i piani e l'origine delle parti; coni e sfere nelle facce curve degli STEP; vertici che si ritrovano quando cambia la parte.
- Se servirà: parti collegate a file separati (scartate per ora: funzionerebbero solo in Chrome ed Edge).

## Viti, bulloni e filettature

**Fatti il 4 novembre 2026** (vedi `RIPARTENZA.md`), compresi smussi, filetti nelle sezioni, Vite nel foro ed elica vera.

## Licenza e pubblicazione su AlternativeTo (controllo del 1° novembre 2026)

L'utente vuole inserire il Banco CAD su **AlternativeTo**. Controllo fatto su tutto il repository (non è un parere legale). **Licenza consigliata e accettata dall'utente: GNU GPL 3** (resta libero; stessa licenza del Convertitore; permetterebbe di rimettere il lettore DWG dentro il Banco CAD; la LGPL 2.1 di OpenCascade è compatibile). **Decisioni del 3 novembre:** copyright a nome **Rayuk-creator**; le 8 esercitazioni sono state **tolte**.

**Fatti il 3 novembre:** punti 1, 2, 3, 4, 6, 7 e 8; il 4 novembre il punto 5 (riga «scritto con l'aiuto di Claude» nei README; file `LICENSE`, avvisi di csg.js e Adobe, finestra «Informazioni e licenze», marchi, caratteri dentro le pagine, riga sulla privacy).

Cose ancora da fare:

5. **Sorgenti di occt-import-js «nello stesso posto»** (LGPL 2.1, punto 6d): **fatto** il 4 novembre con due fork (`Rayuk-creator/occt-import-js` e `Rayuk-creator/OCCT`, vedi `licenze/LEGGIMI.md`). Fatto il 4 novembre anche per libredwg-web 0.8.2 (`Rayuk-creator/libredwg-web`).
9. **Materiale pronto il 3 dicembre 2026** (scelta dell'utente: prima AlternativeTo, poi l'installazione; nome «Banco CAD» confermato, icona «A» scelta, schermate rifatte in inglese): `tools/alternativeto/SCHEDA.md`. **Resta all'utente:** inserire la scheda con il suo account e scegliere tra revisione gratuita (molto lenta) e prioritaria (a pagamento). Testo di partenza: scheda AlternativeTo (la fa l'utente con il suo account; io preparo i testi in inglese: nome, descrizione breve e lunga, piattaforma «Online», categorie, alternative: SolidWorks, FreeCAD, Onshape, Tinkercad, Fusion; schermate da `docs/img`). **Rischio:** AlternativeTo rifiuta spesso i programmi non in inglese; per questo l'utente ha deciso il 5 novembre di tradurre prima tutto il programma (vedi in cima a questo file).

## Far conoscere il Banco CAD: altre strade oltre ad AlternativeTo (ricerca del 3 dicembre 2026)

Richiesta dell'utente: una soluzione alternativa ad AlternativeTo (la cui revisione gratuita è molto lenta). Controlli fatti il 3 dicembre sulle pagine dei siti.

**3 dicembre (dopo): l'utente ha scelto «fai punto 2», cioè tutte queste strade. Materiale pronto in `tools/divulgazione/CANALI.md`** (istruzioni e testi da incollare; ogni sito vuole l'account dell'utente) e `publiccode.yml` nella radice del repository. **Restano all'utente:**
- GitHub, argomenti e indirizzo del sito nella casella «About»: da qui **non si può** (il collegamento a GitHub di Claude rifiuta le modifiche alle impostazioni del repository, errore 403); istruzioni nel file.
- Developers Italia: controllare `publiccode.yml` con l'editor ufficiale (il programma di verifica non si scarica da questo ambiente: controllato a mano) e chiedere a quale repository mandare la Pull Request (la pagina di oggi dice «Pull Request», non dove; testo della domanda pronto). **Da decidere:** il contatto deve essere una persona vera; per ora c'è «Rayuk-creator».
- Catalogo europeo EU OSS: stesso `publiccode.yml`; procedura da verificare.
- Show HN, SourceForge, SaaSHub: testi pronti.

1. **GitHub stesso** (gratis, subito): il repository non ha argomenti («topics») né l'indirizzo del sito nella casella «About» (controllato con `gh api`). Aggiungerli lo fa trovare nelle ricerche di GitHub per argomento (cad, parametric-modeling, education…). Serve il permesso dell'utente: cambia la pagina pubblica del repository.
2. **Catalogo di Developers Italia** (gratis, italiano, per la Pubblica Amministrazione: le scuole statali ne fanno parte). Accoglie anche software open source di terzi che può interessare la PA (area B). Serve il file `publiccode.yml` nel repository; la policy del 2020 dice che i software di terzi entrano con una Pull Request alla lista `thirdparty.yml` del repository developers-italia-backend, oppure se li trovano i gestori. Esclusi: software senza documentazione di installazione, incompleto, senza licenza aperta. **La procedura di oggi va verificata** (la policy è del 2020). La PA preferisce la licenza EUPL, ma accetta le licenze OSI (la GPL 3 lo è).
3. **Show HN su Hacker News** (gratis, subito): per cose fatte da sé che si possono provare senza registrazione (il Banco CAD lo è). Serve un account; bisogna rispondere ai commenti (in inglese); vietato chiedere voti agli amici.
4. **SourceForge** (gratis): importa il progetto da GitHub; catalogo grande di software open source, ma molti lo considerano superato.
5. **SaaSHub** (gratis): approvazione a mano senza tempi dichiarati.
- **Scartato:** OpenAlternative, ora solo a pagamento (da 97 dollari). Itch.io era già stato scartato dall'utente il 5 novembre.

AlternativeTo resta possibile nella coda gratuita (non costa nulla aspettare): `tools/alternativeto/SCHEDA.md`.

## Tutela del nome e dell'autore (4 novembre 2026)

Il marchio ora costa troppo. **Fatti:** condizioni aggiuntive GPL 3 sezione 7 (`CONDIZIONI-AGGIUNTIVE.md`), impronta SHA-256 di una frase nota solo all'autore (`IMPRONTA.md`). **Restano all'utente, se vuole:** archiviare il repository su Software Heritage, mandarsi una PEC con il file e l'impronta, conservare le prove del collegamento con «Rayuk-creator» e dell'uso del nome. Il deposito del marchio resta possibile più avanti.

## Altro ancora da fare

- Sfondo del disegno: **fatti** il 3 novembre testi e quote, il 4 novembre tratteggi, tolleranze geometriche, MULTILEADER e tabelle (limite: le tabelle dei DWG dal 2010 in poi, che LibreDWG non scrive).
- Convertitore DWG → DXF: **fatti** il 29 ottobre memoria iniziale 16 MB (invece di 1 GB), anteprima del disegno, più file in un solo .zip.
- Le pagine pubblicate su claude.ai: «Banco CAD» (versione 26) e «Convertitore DWG → DXF» (versione 9), tutte e due del 13 novembre mattina, con l'inglese, sono condivise con chiunque abbia il link. La versione di riferimento resta `index.html` in questo repository.
