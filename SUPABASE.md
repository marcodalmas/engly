# Sincronizzare Engly tra dispositivi (facoltativo)

Senza questa configurazione l'app funziona lo stesso: i progressi restano sul dispositivo dove si studia. Con Supabase (piano gratuito) ogni profilo ritrova i suoi progressi su iPhone, iPad e Mac.

Puoi usare il progetto Supabase che hai già oppure crearne uno nuovo. L'app usa una sola tabella e non tocca le altre.

## 1. Crea la tabella

In Supabase apri **SQL Editor → New query**, incolla questo e premi **Run**:

```sql
create table if not exists public.family_english (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.family_english enable row level security;

-- Dal 2026 Supabase non rende più accessibili in automatico le nuove tabelle:
-- senza questa riga l'app riceve "errore 401".
grant select, insert, update on public.family_english to anon;

drop policy if exists "Engly: accesso con codice famiglia" on public.family_english;
create policy "Engly: accesso con codice famiglia"
  on public.family_english
  for all
  to anon
  using (true)
  with check (true);
```

## 2. Recupera URL e chiave

- **Project URL** (es. `https://abcd1234.supabase.co`): lo trovi in **Project Settings → Data API** (o con il pulsante **Connect** in alto).
- **Chiave publishable** (`sb_publishable_…`): **Project Settings → API Keys**. Se non c'è, premi **Create new API Keys**.
  Va bene anche la vecchia chiave **anon public** (scheda *Legacy API Keys*), ma Supabase la sta dismettendo: meglio la publishable.

Non usare mai la chiave **secret** né la **service_role**.

## 3. Configura l'app

Su un dispositivo: **Profilo → Sincronizzazione tra dispositivi**
1. incolla URL e chiave publishable;
2. premi **Genera** per creare il codice famiglia;
3. premi **Salva e sincronizza**.

Sugli altri dispositivi inserisci **lo stesso URL, la stessa chiave e lo stesso codice famiglia**.

## Come funziona

- L'app si sincronizza all'apertura, quando torni nell'app, quando torna la connessione e alla fine di ogni lezione o test.
- I profili con lo stesso nome su dispositivi diversi vengono considerati lo stesso profilo.
- Se un profilo studia su due dispositivi, le lezioni completate e gli XP di entrambi vengono uniti.
- Un profilo eliminato su un dispositivo sparisce anche dagli altri.
- Il percorso attivo, l'accento della voce e gli effetti sonori restano impostazioni di ciascun dispositivo.

## Nota sulla sicurezza

Si salvano solo nomi dei profili e progressi di studio, nessun dato sensibile. Chi conosce URL, chiave anon **e** codice famiglia può leggere quei progressi: non condividere il codice fuori dalla famiglia. Se vuoi, puoi cambiare codice in qualsiasi momento con **Genera** e salvarlo su tutti i dispositivi.

La sincronizzazione funziona dall'app installata da GitHub Pages; nell'anteprima dentro Claude le connessioni esterne sono bloccate.
