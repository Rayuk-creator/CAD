# Scheda del Banco CAD su AlternativeTo

Testi pronti da copiare nel modulo «Suggest new application» di AlternativeTo (la scheda la inserisce l'utente con il suo account). Preparati il 3 dicembre 2026. I testi sono **in inglese**, perché AlternativeTo accetta solo schede in inglese e programmi che hanno l'inglese.

Immagini:
- **Icona:** `docs/icona/icona-512.png` (oppure `docs/icona/icona.svg`): quadrata, sfondo trasparente fuori dalla piastrella. AlternativeTo consiglia PNG o SVG da almeno 280×280.
- **Schermate (in inglese):** `tools/alternativeto/schermate/`, nell'ordine dei numeri. Si rifanno con `CHROMIUM_PATH=… node tools/alternativeto/schermate.js tools/alternativeto/schermate`.

## Regole di AlternativeTo da rispettare (controllo del 3 dicembre 2026, FAQ di AlternativeTo)

- Prima si registra l'account e si conferma l'email; poi menu in alto a destra › **Suggest new application**.
- Nella descrizione **niente collegamenti, indirizzi email o numeri di telefono**: gli indirizzi vanno solo nei campi appositi.
- **Revisione:** la coda gratuita è molto lunga (nessuna data: può volerci molto tempo). C'è una **revisione prioritaria a pagamento**, una volta sola (il prezzo si vede prima di pagare; un sito non ufficiale, saascity.io, dice 5 dollari): di solito 1-2 giorni lavorativi, **non garantisce l'approvazione**, rimborsabile solo se annullata prima della revisione. La scelta è dell'utente.
- Rifiutati di solito: programmi solo per un paese o una città, strumenti con una sola funzione, programmi non ancora usciti. Per questo nei testi si parla di «technical schools» in generale, non solo italiane.
- Dopo l'approvazione si può chiedere l'**accesso da sviluppatore** alla propria scheda: le modifiche si pubblicano subito, senza attesa.

---

## Campi del modulo

**Name**

```
Banco CAD
```

**Short description** (una riga)

```
Free, open-source parametric 3D CAD for schools that runs in the browser, inspired by SolidWorks.
```

**Description**

```
Banco CAD is a free, open-source parametric 3D modeler made for technical schools (mechanical and mechatronic engineering). It follows the SolidWorks workflow (dimensioned sketch, feature, design tree, property panel) and uses the command names of the English version of SolidWorks, so what students learn carries over to professional CAD.

The whole program is a single HTML file. It runs in Chrome, Edge or Firefox on computers and tablets, with nothing to install and no account, and it also works offline. Projects are saved in the browser and can be exported to a file. The program collects no data.

Main features:
- Sketches with relations, smart dimensions and a constraint solver (under defined, fully defined and over defined shown in color)
- Extrude, revolve, sweep (also along a helix), loft, rib, ISO Hole Wizard, fillets and chamfers, linear and circular patterns, mirror, multibody parts
- Exact mass properties with 13 materials, measure tool and section view
- Assemblies with mates, exploded views, bill of materials, interference detection and ISO screws, nuts and washers
- ISO technical drawings (first-angle projection) with dimensions, sections and title block, saved as PDF, SVG or DXF
- Import of STEP, IGES, STL, OBJ, DXF and DWG files; export to STEP (with exact planes, cylinders, cones, spheres and tori) and STL
- Built-in Guide (66 step-by-step topics), Glossary (233 terms) and a PDF user manual
- Interface in English and Italian
- Built-in self-check: the calculations are verified by automated tests with values computed by hand
```

**Official website**

```
https://rayuk-creator.github.io/CAD/?lang=en
```

(Con `?lang=en` il programma si apre subito in inglese: senza, alla prima apertura è in italiano. Non è un'etichetta UTM, quindi è ammesso.)

**Creator website / Source code**

```
https://github.com/Rayuk-creator/CAD
```

**Platforms:** Online

**License / Cost:** Free · Open Source (GNU GPL 3.0)

**Languages:** English, Italian

**Categories / tags:** CAD Software, 3D Modeler

**Features** (scegliere quelli che il modulo propone, scrivere gli altri):

```
Parametric Modeling, 3D Modeling, Technical Drawing, Assemblies, Works Offline, No registration required, Education, STEP support, DXF support, DWG support, Ad-free, Privacy focused
```

**Alternative da indicare** (nomi come compaiono su AlternativeTo):

```
SOLIDWORKS, FreeCAD, Onshape, Autodesk Fusion, Tinkercad, SolveSpace
```

---

## Note

- Tutte le funzioni elencate nella descrizione sono nel programma al 13 novembre 2026 (`RIPARTENZA.md`); i numeri di Guida e Glossario sono contati da `tools/traduzione/guida-en.json` e `glossario-en.json`.
- «Inspired by SolidWorks» e i nomi degli altri programmi servono solo a descrivere: il Banco CAD non è collegato a quei marchi (lo dicono già i README).
