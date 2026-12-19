# Engly

App per imparare l'inglese in famiglia, in stile Duolingo. È una web app installabile (PWA): funziona su iPhone, iPad e Mac, anche offline, e non dipende da Claude né da altri servizi.

## Cosa c'è dentro

- **Profili separati**: ognuno ha il suo percorso, i suoi XP, la sua serie di giorni consecutivi (🔥) e il suo obiettivo giornaliero.
- **720 lezioni**: A1, A2, B1 e B2 da 100 lezioni ciascuno, C1 (60), C2 (40), Lavoro (80), Junior (60) e Scuola (80).
- **72 storie**: ogni unità si chiude con un dialogo da ascoltare, con voci diverse per i personaggi e domande di comprensione.
- **Test d'ingresso**: circa 5 minuti, sale di livello finché rispondi bene a 4 domande su 5 e sblocca i livelli che conosci già.
- **Test per saltare un'unità**: 10 domande, massimo 2 errori.
- **Esercizi**: scegli la traduzione, ascolta e scegli, componi la frase con le parole, scrivi ciò che senti, abbina le coppie, completa la grammatica, scrivi in inglese, pronuncia con il microfono.
- **Audio** con le voci inglesi del dispositivo (britannico o americano) e il tasto 🐢 per ascoltare lentamente.
- **Ripetizioni più difficili**: ripetendo una lezione aumentano ascolto e scrittura.
- **Cuori** per gli adulti (si ricarica un cuore ogni 30 minuti), disattivabili per i bambini.
- **Ripasso intelligente**: le parole sbagliate tornano nei giorni successivi finché non le hai imparate.
- **Classifica di casa** settimanale.
- **Sincronizzazione facoltativa con Supabase**: ogni profilo ritrova i progressi su tutti i dispositivi (istruzioni in `SUPABASE.md`).
- **Aggiornamenti**: in Profilo → Aggiornamenti trovi la versione installata e il tasto "Cerca aggiornamenti"; quando c'è una nuova versione compare anche un avviso nella schermata dei profili.
- **Backup**: con Esporta/Importa sposti i progressi da un dispositivo all'altro anche senza Supabase.

## Pubblicarla su GitHub Pages (gratis)

1. Su GitHub crea un nuovo repository, per esempio `engly`.
2. Premi **Add file → Upload files** e trascina **tutti i file e la cartella `icons`** di questo pacchetto, con `index.html` nella cartella principale. Poi premi **Commit changes**.
3. Vai su **Settings → Pages**. In "Branch" scegli `main` e `/ (root)`, poi premi **Save**.
4. Dopo un minuto l'app è online all'indirizzo `https://TUO-UTENTE.github.io/engly/`.

## Installarla

- **iPhone / iPad**: apri l'indirizzo in Safari → tasto Condividi → **Aggiungi alla schermata Home**.
- **Mac**: apri l'indirizzo in Safari → menu **File → Aggiungi al Dock**.

Ogni dispositivo tiene i progressi dei profili che ci studiano. Per averli ovunque configura la sincronizzazione (vedi `SUPABASE.md`), oppure usa Profilo → Esporta sul vecchio dispositivo e Importa sul nuovo.

## Pronuncia

Il microfono usa il riconoscimento vocale del browser. Se non è disponibile, oppure se il permesso viene negato, l'esercizio diventa "ascolta e ripeti" e ti autovaluti.

Per voci più naturali su iPhone: Impostazioni → Accessibilità → Contenuti letti → Voci → Inglese, poi scarica una voce "Avanzata" o "Premium".

## Aggiungere o modificare lezioni

I contenuti sono in `content.js`, `more-1.js`, `more-2.js`, `more-3.js` e nei file per livello o percorso (`a1-1.js` … `c2.js`, `work2.js`, `junior2.js`, `school2.js`). Questi ultimi usano un formato semplice, una riga per elemento:

```
# Titolo unità
@ id | titolo | icona | spiegazione
w parola inglese = traduzione | emoji
s frase inglese = frase italiana
g frase con ___ | risposta | errata1, errata2 | spiegazione
t Personaggio | battuta inglese = traduzione      (storie)
q domanda | risposta | errata1, errata2          (storie)
```

Basta copiare una lezione e cambiarla. Ogni ripetizione di una lezione diventa un po' più difficile (più ascolto e più scrittura). Dopo una modifica, cambia `VERSION` in `sw.js` e `APP_VERSION` in `app.js` (per esempio `1.0.1`): in Profilo → Aggiornamenti comparirà "Aggiorna ora".
