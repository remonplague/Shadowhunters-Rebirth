# Shadowhunters Rebirth

Skin e script del forum **Shadowhunters Rebirth** (shrgdr.forumfree.it), un GDR play by forum nel Mondo delle
Ombre: **New York, 2027**, un anno dopo la **Notte delle Rune Spente**. Solo personaggi originali: Nephilim,
stregoni, vampiri, licantropi, Fate e Mondani con la Vista. Le figure della saga restano sullo sfondo.

Il motore (barra in alto, pannelli, piu' personaggi per account con "Chi scrive?", Tocca a te, calendario delle
giocate, registro dei personaggi, profilo, la tagboard come chat) deriva da quello di Spyiconic, Incantatio,
Excelsior e Oltre la Foschia; identita' grafica, homepage, scheda, sistema di gioco e funzioni sono nuovi.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `shr-boot.js` | Avvio: dati salvati, tema Ombra/Adamas, ingresso riservato (la chiesa sbarrata che con la Vista diventa l'Istituto) | Riquadro "in cima", per primo |
| `shr.css` | Tutta la grafica del forum (Ombra e Adamas), homepage compresa | Riquadro "in cima" |
| `shr.js` | Tutti gli script | Riquadro "in cima" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | - |

`forumfree/colori-e-stili.css` e' una base di emergenza: vale solo se i file di GitHub non arrivano e nelle
pagine di errore ("Il glamour si e' incrinato"), dove ForumFree non carica i riquadri HTML.

## L'identita'

- **Ombra** (notte, predefinita): onice, cremisi di sangue d'angelo e oro di adamas. **Adamas** (giorno):
  pergamena chiara, inchiostro e cremisi. La pietra di **luce stregata** nella barra cambia tema: la luce si
  allarga a cerchio dalla pietra.
- La barra in alto e' nera in entrambi i temi; sotto corre una **fascia di rune** che si accende dove passa il
  cursore. Il **Portale** (pulsante nella barra o Alt+P) apre un vortice con tutte le destinazioni del forum.
- Le sezioni sono **pagine di pergamena incisa**: il sigillo con la runa della sezione, che si traccia al
  passaggio, e la foto che diventa un disegno a china.
- I ritratti stanno **sotto un arco gotico**; la scheda e' una pagina del **Registro del Conclave**.
- Il **Messaggio di fuoco** (la fiamma nella barra, il Messenger o Alt+I) e' la tagboard come una chat.
- Caratteri: Cinzel (titoli), Spectral (testo e racconto), Cormorant Garamond (citazioni), Jost (etichette).
- Foto da Unsplash; rune, sigilli, mappa e simboli sono disegnati in codice (non sono quelli dei libri).

## La homepage

New York di notte e **la Vista**: una lente che segue il cursore e mostra il Mondo delle Ombre (la runa nel
cielo, le rune sui palazzi, gli occhi tra le case); "Apri gli occhi" la apre del tutto. Cenere che cade, braci
che salgono e la scia della stele dietro al cursore. L'**Almanacco del Conclave**: ora di New York, alba e
tramonto, fase lunare, cielo (Open-Meteo, senza chiavi), lo stato degli Accordi e l'**attivita' demoniaca**.
Poi **la Rinascita** (cinque fasi), il Bollettino, le ultime attivita' con la chat del fuoco, la ronda (chi e'
online), il Conclave (lo staff), gli ultimi arrivi, **i popoli di New York** (quanti personaggi per razza) e
**la mappa delle Ombre**: i quartieri che si accendono, zoom con la rotella o con +, trascinamento, e la voce
di ogni luogo con le giocate aperte lette dalla sezione. I luoghi sono nel blocco `DIST` di `shr.js`.

Nel riquadro homepage: `data-shr-year="2027"` (l'anno di gioco), `data-shr-demon="3"` (attivita' demoniaca da
1 a 5), `data-shr-phase="3"` (fase della Rinascita da 1 a 5); lo stato degli Accordi e' il testo in
`<b class="shr-acc">`.

## Il sistema: Forgiati nel Fuoco Celeste

Regolamento casalingo basato su **Blades in the Dark** (Forged in the Dark).

- **Tre attributi, dodici azioni** da 0 a 4: *Lama* (Combattere, Mirare, Muoversi, Abbattere), *Runa*
  (Incidere, Studiare, Scrutare, Percepire), *Sangue* (Comandare, Persuadere, Legare, Ingannare).
- **Sforzo** da 0 a 9, il **Retaggio** della propria razza da 0 a 4 (Bruciatura, Esaurimento, Sete, Luna,
  Vincolo, Velo) e fino a quattro **Cicatrici**.
- **Vocazioni**: Lama Angelica, Runista, Segugio (Nephilim), Stregone, Figlio della Notte, Figlio della Luna,
  Popolo Fatato, Veggente (blocco `VILL` in `shr.js`).
- **Talenti**: sei per vocazione (`SHR_TALENTI` in `shr.js`). Nella scheda basta il nome.
- **Rune**: quindici rune originali disegnate in codice (`SHR_RUNE`); nella scheda si scrive il nome.

## Le schede

Una scheda e' il primo messaggio di una discussione in Schede approvate (o in revisione), con righe
`Campo: valore`. Campi letti: Nome, Ritratto, Volto, Soprannome, Razza, Vocazione, Famiglia, Ruolo, Rango,
Eta', Dimora, Parabatai, Mentore, Sfogo, le dodici azioni, Sforzo, Retaggio, Cicatrici, Talenti, Rune (o
Incantesimi, o Doni), Armi, Citazione, Moodboard, Interpretato da. Parti del racconto (in grassetto): Aspetto,
Carattere, Storia, Segreti, Legami, Moodboard.

Ogni account puo' avere fino a **6 personaggi** (`pgLimit` in `WG_CONFIG`).

## Il Codice

Le discussioni della sezione Il Codice si scrivono in BBCode semplice e la skin le impagina (copertina,
libri, indice che segue la lettura con la barra di avanzamento, libro precedente e successivo):

- una riga tutta in **grassetto** = un capitolo dell'indice; una riga breve tutta in *corsivo* = un sottotitolo;
- il corsivo prima del primo capitolo = l'introduzione;
- righe che iniziano con `- ` = elenco; con `- Nome: testo` diventano voci;
- `Nota:`, `Attenzione:`, `Importante:`, `Esempio:`, `Consiglio:`, `In breve:` a inizio riga = riquadri;
- `[tabella: dadi]`, `[tabella: azioni]`, `[tabella: vocazioni]`, `[tabella: talenti]`, `[tabella: rune]`,
  `[tabella: retaggi]` = tabelle automatiche;
- un blocco `[code]` diventa un modello con il tasto Copia.

L'ordine dei libri e' nel blocco `MANUAL` di `shr.js`.

## Aggiornare

I file arrivano al forum tramite jsDelivr con il codice di un commit fisso (per esempio `@1a2b3c...`).
Una modifica qui diventa visibile sul forum solo quando si scrive il codice del nuovo commit nel riquadro
"in cima" di ForumFree (quattro volte).

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto e' pubblico.
- Le pubblicita' e i crediti di ForumFree non vengono toccati.
- Niente loghi, rune o illustrazioni ufficiali della saga di Cassandra Clare: rune e simboli sono disegni originali.
- Nessun testo dei libri copiato: tutto e' scritto con parole nostre.
- Forgiati nel Fuoco Celeste: basato su Blades in the Dark (One Seven Design, John Harper), licenza Creative
  Commons Attribuzione 3.0 (http://creativecommons.org/licenses/by/3.0/). Testi scritti con parole nostre.
- Foto da Unsplash (licenza Unsplash).

Codice di Skylark. Tutti i diritti riservati.
