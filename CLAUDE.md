# Jeramica — regole permanenti del progetto

Sito di Jeramica, ceramiche fatte a mano da Jessica Mori in Lunigiana.
Tono: prima persona, intimo, semplice (come i testi attuali).
Messaggio generale: "pezzi unici fatti a mano". Ogni pezzo ha piccole variazioni.

## Fonte dei testi
- I testi vanno presi solo da `legacy/sito-attuale/` (il sito online oggi, testi veri di Jessica).
- `legacy/sito-statico/` è una vecchia bozza con testi inventati: non va mai usata come fonte di copy.

## Stack
- Astro statico, nessun framework JS lato client salvo piccoli script vanilla.

## Deploy
- GitHub Action che esegue la build e carica `dist/` via FTP su Hostinger.
- `public_html/prova` per il sito di prova, `public_html` al lancio.
- Le credenziali FTP stanno solo nei Secrets di GitHub, mai nel codice.

## Lingue
- Italiano su "/", inglese su "/en/".
- Tutti i testi dell'interfaccia in file di traduzione.

## Design
- Design "materico", riferimento visivo `legacy/mockup/index.html` (mockup di riferimento, non fa parte della build).
- Token in `src/styles/tokens.css`:
  - argilla-cruda `#FEF8EC`
  - biscotto `#F1E4D1`
  - ingobbio `#E4D2BC`
  - terra `#5F230A`
  - mogano `#351911` (al posto del nero)
  - smalto-blu `#7695CA`
  - smalto-bronzo `#C65527`
- Font Geist self-hosted (pacchetto npm `geist`, nessun Google Fonts): titoli bold, titoletti semibold, testo regular. Anche le citazioni usano Geist.
- Earth Tone compare solo dentro il logo SVG: non è installato come web font, non esiste una classe `.display`.

## Collezioni
- Al lancio: Signature, Casa, Gioielli, Natale.
- Signature corrisponde alla collezione "Statue stele" del mockup, nome visualizzato "Signature · Statue stele" ("Signature · Stele statues" in inglese).

## Fase VETRINA
- Flag `SHOP_ENABLED=false` in `src/config.ts`.
- Nessun pagamento online. Il bottone prodotto apre il modulo d'ordinazione.

## Moduli
- Formspree, endpoint `https://formspree.io/f/xyegwloz`.
- Campo nascosto "tipo" per distinguere ordinazione, su misura, contatto.

## Newsletter
- Flag `SHOW_NEWSLETTER=false` in `src/config.ts`. Form senza invio per ora.
- Verrà collegata a Brevo a gennaio 2027.

## Pagina Workshop
- Esiste ma esclusa da menu, sitemap e build pubblica (flag `SHOW_WORKSHOP=false`).

## Privacy
- Nessun cookie: niente Google Fonts esterni, niente analytics con cookie.

## Accessibilità
- Contrasto AA, focus visibile, `prefers-reduced-motion` rispettato.
- Mobile first: si controlla sempre a 375px.

## Workflow
- Prima di ogni modifica grande proponi un piano.
- Dopo ogni passo esegui `npm run build` e correggi gli errori.
