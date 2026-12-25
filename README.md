# S33M - RD-4

Drum machine poliritmica per iPhone: quattro voci, quattro manopole, un display a punti.
Ogni manopola decide **quanti** colpi suona una voce e **su quale giro** li suona. Il resto viene da sé.

![Tre schermate di RD-4](docs/schermate.png)

RD-4 fa parte di **S33M**, la linea S33 pensata solo per iPhone. È una web app installabile (PWA): niente App Store, niente account, funziona anche offline.

## Cosa fa

- **Quattro voci** sintetizzate: Kick, Snare, Hat, Perc
- **Densità continua**: a zero la voce tace; girando entrano prima i colpi forti, poi quelli deboli
- **Giri indipendenti** da 3 a 16 step per ogni voce, in polimetria o in poliritmia
- **Sync**: riporta tutte le voci sull'uno alla battuta successiva
- **Ritocco a mano** dei singoli colpi sul display
- **Sei kit**: Analog, Dust, Glass, Skin, Volt, Fog
- **Tune, Decay, Drive e Volume** per ogni voce
- **Otto memorie**, "Sorprendimi" e Annulla
- **Export** in WAV (mix o voci separate) e MIDI
- **Sei grafiche**: Salvia, Carta, Notte, Linea, Blocchi, Fosforo

## Comandi

| Gesto sulla manopola | Effetto |
|---|---|
| Trascina su o giù | Densità dei colpi |
| Trascina di lato | Lunghezza del giro, da 3 a 16 step |
| Tocca | Mostra la voce sul display, per ritoccarne i colpi |
| Doppio tocco | Mute |
| Pressione lunga | Tune, Decay, Drive, Volume e tipo di giro |

Con una tastiera: `Spazio` avvia e ferma. Con una manopola selezionata, `↑` `↓` cambiano la densità, `←` `→` il giro, `Invio` mostra la voce, `M` la mette in mute.

Il manuale completo è in [`docs/Manuale_RD-4.pdf`](docs/Manuale_RD-4.pdf).

## Pubblicare su GitHub Pages

1. Crea un repository e carica il **contenuto** di questa cartella, con `index.html` nella radice.
2. In **Settings → Pages** scegli *Deploy from a branch*, ramo `main`, cartella `/ (root)`.
3. Dopo qualche minuto l'app risponde a `https://<utente>.github.io/<repository>/`.

I percorsi sono tutti relativi, quindi funziona con qualsiasi nome di repository.

## Installare sull'iPhone

1. Apri l'indirizzo in **Safari**.
2. Tocca **Condividi → Aggiungi alla schermata Home**.
3. Avvia RD-4 dalla nuova icona.

## Provarla in locale

Non c'è niente da compilare. Il service worker richiede però un server, quindi non basta aprire il file:

```bash
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`.

## Struttura

```
index.html               interfaccia, sequencer, sintesi ed export
manifest.webmanifest     nome, icone e colori della PWA
sw.js                    service worker per l'uso offline
fonts/                   Familjen Grotesk e la sua licenza
icons/                   icone 180, 192 e 512 px
docs/                    manuale e schermate
```

## Come funziona

- **Tecnologia**: HTML, CSS e JavaScript in un solo file, senza librerie. Suono con la Web Audio API, nessun campione caricato.
- **Tempo**: uno scheduler programma i colpi 120 ms in anticipo sull'orologio audio, per restare preciso anche mentre l'interfaccia lavora.
- **Giri di 16 step**: i colpi entrano secondo un ordine di importanza ritmica, diverso per ogni voce.
- **Altri giri**: i colpi si distribuiscono in modo euclideo, il più regolare possibile.
- **Export WAV**: 44,1 kHz, 16 bit, mono. Le code dei suoni rientrano all'inizio del file, che va quindi in loop senza stacchi.
- **Export MIDI**: formato 1, una traccia per voce, canale 10, 480 tick per quarto.

## Aggiornare l'app

Il service worker cerca prima la versione in rete e usa la copia salvata solo se la rete manca o è lenta. Per un aggiornamento basta caricare i file nuovi. Se aggiungi o rinomini dei file, aggiorna in `sw.js` l'elenco `FILES` e il numero in `CACHE`.

## Più app sullo stesso dominio

In `manifest.webmanifest` manca di proposito il campo `id`: così il browser usa l'indirizzo di avvio, diverso per ogni repository. Un `id` come `"./"` vale invece la radice del dominio, uguale per tutte le app pubblicate sotto lo stesso `github.io`, e Chrome le scambia per la stessa app.

## Dati e privacy

Ritmi, memorie e preferenze restano nel dispositivo, nella memoria del browser. L'app non invia dati e non contiene strumenti di tracciamento. Se cancelli l'app o i dati del sito, perdi anche le memorie.

## Limiti

- È disegnata per l'iPhone in verticale. Sul computer funziona, ma resta in formato telefono.
- Safari su iPhone non supporta Web MIDI: il MIDI si esporta come file e non si può inviare dal vivo ad altri strumenti.

## Crediti

Ideazione: Luca, progetto S33. Carattere [Familjen Grotesk](https://github.com/Familjen-Sthlm/Familjen-Grotesk), licenza SIL Open Font License 1.1.
