# Far conoscere il Banco CAD: testi pronti

Preparati il 3 dicembre 2026 (scelta dell'utente: «fai punto 2», cioè le strade oltre ad AlternativeTo). Ogni sito vuole **il tuo account**: io ho preparato i testi, li incolli tu. I testi per i siti stranieri sono in inglese. Per AlternativeTo c'è già `tools/alternativeto/SCHEDA.md`.

Ordine consigliato: 1 (due minuti, dal telefono) → 2 e 3 (stesso file, già nel repository) → 4 → 5 → 6.

---

## 1. GitHub: argomenti e indirizzo del sito (lo fai tu, 2 minuti)

Da qui non ho potuto farlo: il collegamento a GitHub di Claude non permette di cambiare le impostazioni del repository (risposta «not permitted through this proxy»).

1. Apri `https://github.com/Rayuk-creator/CAD` (dal telefono: nel browser, con «Versione desktop» se l'ingranaggio non si vede).
2. A destra, accanto ad **About**, tocca l'**ingranaggio**.
3. **Website:** `https://rayuk-creator.github.io/CAD/`
4. **Topics**: uno alla volta, con **Invio** dopo ciascuno (massimo 20). Niente spazi dentro un argomento: GitHub rifiuta il salvataggio («Repository topics must start with a lowercase letter…»).

```
cad
3d-modeling
parametric-modeling
cad-software
mechanical-engineering
technical-drawing
education
school
step
dxf
dwg
stl
webgl
javascript
html
offline-first
assembly
free-software
gpl3
italian
```

5. **Save changes.**

---

## 2. Catalogo di Developers Italia (pubblica amministrazione, scuole statali comprese)

**Il file è già pronto:** `publiccode.yml` nella cartella principale del repository (descrizione in italiano e in inglese, icona, schermate, licenza GPL 3 o successive).

Cosa dice oggi il sito di Developers Italia (pagina «Publication», controllata il 3 dicembre 2026): il software open source di terzi che può interessare la PA entra nel catalogo con **due passi**: il file `publiccode.yml` nel repository, senza codice IPA (fatto), e **l'indirizzo del repository mandato con una Pull Request su GitHub**. La pagina **non dice a quale repository** mandarla: la vecchia policy del 2020 indicava il file `thirdparty.yml` di `italia/developers-italia-backend`, ma quel sistema è stato sostituito. Prima di farla:

1. Controlla il file con l'editor ufficiale: `https://publiccode-editor.developers.italia.it/` → importa da indirizzo: `https://raw.githubusercontent.com/Rayuk-creator/CAD/main/publiccode.yml`. Se segnala errori, mandameli e li correggo (non ho potuto far girare il controllo ufficiale qui: il programma di verifica non si scarica da questo ambiente; ho controllato a mano campi obbligatori, lunghezze dei testi, categorie e percorsi delle immagini).
2. Chiedi dove mandare la Pull Request, per esempio aprendo una «issue» su `https://github.com/italia/publiccode-crawler` con questo testo:

```
Hello, I maintain Banco CAD (https://github.com/Rayuk-creator/CAD), a free GPL-3.0
parametric 3D CAD for technical schools. The repository now has a publiccode.yml
without codiceIPA. The "Publication" page says third-party software is added by
opening a pull request with the repository URL: which repository and file should
the pull request target today? Thank you.
```

**Punto da decidere tu:** lo standard chiede che il **contatto** (`maintenance/contacts`) sia **una persona vera**, non un nome generico. Nel file ho scritto «Rayuk-creator», come nella licenza. Se vuoi restare con lo pseudonimo, va bene per il controllo automatico, ma chi gestisce il catalogo potrebbe chiedere un nome vero. Dimmi tu se lasciarlo così o mettere il tuo nome (ed eventualmente un'email).

## 3. Catalogo europeo EU OSS (Interoperable Europe)

Trovato il 3 dicembre: il catalogo europeo del software open source per i servizi pubblici usa **lo stesso file `publiccode.yml`**, e invita chi ha già il file a chiedere l'inserimento. Quindi il lavoro del punto 2 serve anche qui. Pagina: `https://interoperable-europe.ec.europa.eu/` › EU OSS Catalogue. Il modo esatto di chiedere l'inserimento non l'ho verificato: guardalo lì quando hai un momento, o chiedimelo in una task corta.

---

## 4. Show HN (Hacker News)

Regole (pagina ufficiale e FAQ di Hacker News): Show HN è per **cose fatte da te che gli altri possono provare** (il Banco CAD va bene: si apre senza registrazione); titolo che comincia con «Show HN:»; **vietato chiedere voti** ad amici o usare più account. Serve un account (gratis). Gli account con meno di 2 settimane hanno il nome in verde: va bene, ma è meglio crearlo qualche giorno prima. **Dopo la pubblicazione bisogna rispondere ai commenti, in inglese**, per qualche ora: scegli un giorno in cui hai tempo (posso aiutarti a scrivere le risposte).

Modulo «submit»:

**title**
```
Show HN: Banco CAD – a parametric 3D CAD for schools in a single HTML file
```

**url**
```
https://rayuk-creator.github.io/CAD/?lang=en
```

**Primo commento** (scriverlo subito sotto il proprio post):
```
Hi HN, I made Banco CAD, a free (GPL-3.0) parametric 3D modeler for technical
schools. It follows the SolidWorks workflow and command names (sketch with
relations and dimensions, features, design tree, property manager), so students
learn something that carries over to professional CAD.

The whole program is one HTML file (about 10 MB, no build step): it opens offline
with a double click, works on tablets, needs no account and stores projects in
the browser. It includes a constraint solver, extrude/revolve/sweep/loft, fillets,
ISO hole wizard, multibody parts, exact mass properties, assemblies with mates,
ISO drawings exported to PDF/SVG/DXF, and STEP/IGES/DWG import (OpenCascade and
LibreDWG compiled to WebAssembly and embedded in the page). STEP export writes
exact planes, cylinders, cones, spheres and tori.

I wrote it with the help of Claude (Anthropic's AI). The calculations are checked
by a test suite with values computed by hand, which also runs inside the program.

Source: https://github.com/Rayuk-creator/CAD
I'd love feedback, especially from teachers and from people who use SolidWorks.
```

(La riga sull'aiuto di Claude è la stessa dei README: su Hacker News è meglio dirlo subito, altrimenti lo chiedono loro.)

---

## 5. SourceForge

Gratis; importa il progetto da GitHub. Account su sourceforge.net › **Create** › **Import project** (o «Import from GitHub»), scegliere `Rayuk-creator/CAD`. Campi:

- **Name:** `Banco CAD`
- **Summary:** `Free, open-source parametric 3D CAD for schools that runs in the browser, inspired by SolidWorks.`
- **Description:** la stessa di AlternativeTo (`tools/alternativeto/SCHEDA.md`, campo «Description»).
- **Website:** `https://rayuk-creator.github.io/CAD/`
- **License:** GNU General Public License version 3.0 (GPLv3)
- **Categories:** CAD, Education, 3D Modeling
- **Language:** English, Italian · **OS:** OS Independent / Browser
- **Icon e screenshot:** `docs/icona/icona-512.png` e `tools/alternativeto/schermate/`.

## 6. SaaSHub

Gratis; si inserisce l'indirizzo, le categorie e i concorrenti, poi c'è un'approvazione fatta a mano **senza tempi dichiarati** (sito saascity.io, ottobre 2026). Esiste un «Featured listing» a pagamento (99 dollari al mese): **non serve**. Account su saashub.com › **Submit**:

- **URL:** `https://rayuk-creator.github.io/CAD/`
- **Name / Tagline / Description:** come AlternativeTo.
- **Categories:** CAD, 3D Modeling, Education.
- **Competitors / alternatives:** `SOLIDWORKS, FreeCAD, Onshape, Autodesk Fusion, Tinkercad, SolveSpace`
- **Pricing:** Free / Open Source.
