// Percorso Lavoro (80 lezioni, Business English). Formato spiegato in more-1.js.
// Riorganizza le 26 lezioni esistenti in 8 unità e aggiunge le nuove.
(() => {
  const w = COURSES.find(c => c.id === 'work');
  COURSES.push({ id: '_old_work', units: w.units });
  w.units = [];
  w.desc = 'Ufficio, punto vendita, franchising, finanza, persone, vendite, strategia e carriera.';
})();

addUnits('work', `
# Comunicare in ufficio
> w1
> w2
> w3
> w4
@ z1 | Presentarsi in modo professionale | 🙋 | Elevator pitch = presentazione in 30 secondi. I'm responsible for... = mi occupo di... I've been with the company for... = lavoro in azienda da...
w elevator pitch = presentazione lampo
w I'm responsible for = sono responsabile di
w I've been with the company = lavoro per l'azienda da
w my background is in = vengo da
w I look after = mi occupo di
w based in = con sede a
w role = ruolo
w department = reparto
s I'm responsible for a network of forty stores = Sono responsabile di una rete di quaranta negozi
s I've been with the company for ten years = Lavoro per l'azienda da dieci anni
s My background is in retail and franchising = Vengo dal retail e dal franchising
s I'm based in Udine, but I travel a lot = Lavoro a Udine, ma viaggio molto
s I look after the north-east region = Mi occupo dell'area del nord-est
g I've been ___ the company since 2015. | with | at the, by | Be with a company = lavorare per un'azienda.
g My background is ___ marketing. | in | of, on | Background in.
@ z2 | Chiedere e offrire aiuto | 🙌 | Could you give me a hand with...? = mi daresti una mano con...? Let me know if you need anything = fammi sapere se ti serve qualcosa.
w give me a hand = darmi una mano
w do me a favour = farmi un favore
w let me know = fammi sapere
w happy to help = felice di aiutare
w I'm swamped = sono sommerso
w take something off your plate = alleggerirti il carico
w cover for = sostituire
w owe you one = ti devo un favore
s Could you give me a hand with this report? = Mi daresti una mano con questa relazione?
s I'm swamped this week = Questa settimana sono sommerso di lavoro
s Can I take something off your plate? = Posso alleggerirti un po' il carico?
s Could you cover for me on Friday? = Potresti sostituirmi venerdì?
s Thanks a lot, I owe you one = Grazie mille, ti devo un favore
g Could you give me a ___ with the boxes? | hand | help, arm | Give someone a hand.
g Can you cover ___ me tomorrow? | for | to, at | Cover for someone.
@ z3 | Messaggi rapidi in chat | 💬 | Nelle chat di lavoro: FYI (per tua informazione), ASAP (il prima possibile), EOD (entro fine giornata), heads-up (avviso), quick question (domanda veloce).
w FYI = per tua informazione
w ASAP = il prima possibile
w EOD = entro fine giornata
w heads-up = avviso
w quick question = domanda veloce
w no rush = nessuna fretta
w on it = ci penso io
w noted = preso nota
s FYI, the meeting has moved to three = Per tua informazione, la riunione è spostata alle tre
s Can you send it by EOD? = Puoi mandarlo entro fine giornata?
s Just a heads-up: the client is coming at ten = Solo un avviso: il cliente arriva alle dieci
s Quick question: who's in charge of the window display? = Domanda veloce: chi si occupa della vetrina?
s No rush, next week is fine = Nessuna fretta, la settimana prossima va bene
g Just a ___: the system will be down tonight. | heads-up | head-on, heads up to | Heads-up = avviso.
g Please reply ___ soon as possible. | as | so, at | As soon as possible.
@ z4 | Scusarsi al lavoro | 🙇 | Sorry for the delay = scusa il ritardo. That's my mistake = è un mio errore. It won't happen again = non succederà più. I'll sort it out = sistemo io.
w sorry for the delay = scusa il ritardo
w that's my mistake = è un mio errore
w it slipped my mind = mi è sfuggito
w it won't happen again = non succederà più
w I'll sort it out = sistemo io
w apologies for = mi scuso per
w mix-up = equivoco
w take responsibility = assumersi la responsabilità
s Sorry for the delay in getting back to you = Scusa il ritardo nel risponderti
s It completely slipped my mind = Mi è completamente sfuggito
s There's been a mix-up with the order = C'è stato un equivoco con l'ordine
s That's my mistake. I'll sort it out today = È un mio errore. Sistemo oggi
s It won't happen again = Non succederà più
g Sorry ___ the late reply. | for | of, about to | Sorry for.
g It completely slipped my ___. | mind | head, memory | It slipped my mind.
@ z5 | Organizzare l'agenda | 📆 | Calendar invite = invito in calendario. Clash = sovrapposizione. Slot = spazio libero. Availability = disponibilità.
w calendar invite = invito in calendario
w clash = sovrapposizione
w slot = spazio libero
w availability = disponibilità
w block out = bloccare (in agenda)
w back-to-back = uno dopo l'altro
w free up = liberare
w recurring = ricorrente
s I'll send you a calendar invite = Ti mando un invito in calendario
s I have a clash on Tuesday morning = Martedì mattina ho una sovrapposizione
s I have a free slot at four = Ho uno spazio libero alle quattro
s I've got back-to-back meetings all day = Ho riunioni una dopo l'altra tutto il giorno
s Can you share your availability for next week? = Puoi condividere la tua disponibilità per la prossima settimana?
g I've blocked ___ Friday afternoon for planning. | out | in, down | Block out = bloccare.
g Can you free ___ some time on Monday? | up | out, off | Free up = liberare.
@ z6 | Storia: Lunedì mattina | 📖 | Due colleghi organizzano la settimana in chat e poi al telefono.
t Elisa | Quick question: can we move our call? I have a clash at ten. = Domanda veloce: possiamo spostare la nostra call? Alle dieci ho una sovrapposizione.
t Andrea | Sure. I've got back-to-back meetings until two, but I'm free at three. = Certo. Ho riunioni una dopo l'altra fino alle due, ma alle tre sono libero.
q When is Marco free? | at three | at ten, at two
t Elisa | Perfect. I'll send you a calendar invite. And sorry for the delay on the report. = Perfetto. Ti mando un invito in calendario. E scusa il ritardo sulla relazione.
t Andrea | No rush. Could you send it by EOD on Wednesday? = Nessuna fretta. Puoi mandarla entro fine giornata mercoledì?
q When does Marco need the report? | by the end of Wednesday | today, on Friday morning
t Elisa | On it. I owe you one! = Ci penso io. Ti devo un favore!
q What will Elisa send Marco? | a calendar invite | a gift, a contract
# Il punto vendita
> w5
> w18
@ z7 | Apertura e chiusura | 🔑 | Float = fondo cassa. Cash-up = chiusura di cassa. Till = cassa. Alarm = allarme.
w opening procedure = procedura di apertura
w float = fondo cassa
w till = cassa
w cash-up = chiusura di cassa
w alarm = allarme
w shutters = saracinesca
w lights on = luci accese
w handover = passaggio di consegne
s The float should be two hundred euros = Il fondo cassa deve essere di duecento euro
s We do the cash-up at closing time = Facciamo la chiusura di cassa all'orario di chiusura
s Don't forget to set the alarm = Non dimenticare di inserire l'allarme
s The till was fifty euros short = Alla cassa mancavano cinquanta euro
s Please write a handover note for the next shift = Per favore scrivi una nota di passaggio di consegne per il turno successivo
g The till is ten euros ___. | short | less, missing of | Be short = mancare (soldi).
g Who's doing the cash-___ tonight? | up | out, in | Cash-up = chiusura di cassa.
@ z8 | Personale e turni | 🗓️ | Rota = turni (UK). Shift = turno. Cover = coprire. Swap = scambiare. Day off = giorno libero.
w rota = tabella dei turni
w shift = turno
w cover = coprire
w swap = scambiare
w day off = giorno libero
w staff room = sala del personale
w part-timer = dipendente part-time
w short-staffed = a corto di personale
s The new rota is on the notice board = La nuova tabella dei turni è in bacheca
s Can you cover the morning shift on Saturday? = Puoi coprire il turno del mattino di sabato?
s Can I swap shifts with you? = Posso scambiare il turno con te?
s We're short-staffed this weekend = Questo fine settimana siamo a corto di personale
s Tuesday is my day off = Il martedì è il mio giorno libero
g Can I ___ shifts with Paolo? | swap | change to, switch of | Swap shifts.
g We're short-___ because two people are ill. | staffed | staff, stuffed | Short-staffed.
@ z9 | Accogliere i clienti | 🛎️ | Approach = avvicinare. Browse = curiosare. Upsell = proporre un prodotto superiore. Cross-sell = proporre prodotti abbinati.
w greet = salutare
w approach = avvicinarsi
w browse = curiosare
w upsell = proporre un articolo superiore
w cross-sell = proporre articoli abbinati
w assist = assistere
w recommend = consigliare
w queue = coda
s Greet every customer within thirty seconds = Saluta ogni cliente entro trenta secondi
s Let them browse before you approach = Lasciali curiosare prima di avvicinarti
s Would you like a matching belt? = Desidera una cintura abbinata?
s Are you looking for anything in particular? = Cerca qualcosa in particolare?
s Cross-selling increases the average ticket = Proporre articoli abbinati aumenta lo scontrino medio
g Are you looking ___ anything special? | for | on, after | Look for = cercare.
g Don't approach customers ___ quickly. | too | to, so much | Too = troppo.
@ z10 | Inventario e scorte | 📦 | Stocktake = inventario. Shrinkage = differenze inventariali. Replenish = riassortire. Back order = ordine in attesa.
w stocktake = inventario
w shrinkage = differenze inventariali
w replenish = riassortire
w back order = ordine arretrato
w SKU = codice articolo
w stockroom = magazzino del negozio
w best seller = articolo più venduto
w slow mover = articolo a bassa rotazione
s We do a full stocktake twice a year = Facciamo un inventario completo due volte all'anno
s Shrinkage is under one percent = Le differenze inventariali sono sotto l'uno per cento
s Please replenish the shelves before opening = Per favore riassortisci gli scaffali prima dell'apertura
s This item is on back order = Questo articolo è in ordine arretrato
s We need to clear the slow movers = Dobbiamo smaltire gli articoli a bassa rotazione
g The shelves need ___ every morning. | replenishing | to replenished, replenish | Need + -ing (passivo).
g This model is on back ___. | order | ordering, orders | On back order.
@ z11 | Prevenzione delle perdite | 🛡️ | Loss prevention = prevenzione perdite. Security tag = placca antitaccheggio. CCTV = videosorveglianza. Suspicious = sospetto.
w loss prevention = prevenzione delle perdite
w security tag = placca antitaccheggio
w CCTV = videosorveglianza
w suspicious = sospetto
w shoplifting = taccheggio
w fitting room = camerino
w procedure = procedura
w report = segnalare
s All high-value items have security tags = Tutti gli articoli di valore hanno la placca antitaccheggio
s The store is covered by CCTV = Il negozio è coperto da videosorveglianza
s Count the items going into the fitting room = Conta gli articoli che entrano in camerino
s Report anything suspicious to the manager = Segnala qualsiasi cosa sospetta al responsabile
s Follow the procedure and stay safe = Segui la procedura e resta al sicuro
g Please report any ___ behaviour. | suspicious | suspected, suspicion | Suspicious = sospetto.
g Remove the security ___ at the till. | tag | label, tap | Security tag.
@ z12 | Promozioni e stagioni | 🏷️ | Markdown = ribasso. Clearance = svendita. Season launch = lancio di stagione. Promo = promozione.
w markdown = ribasso
w clearance = svendita
w season launch = lancio della stagione
w promo = promozione
w buy one get one free = prendi due paghi uno
w end of season = fine stagione
w window = vetrina
w footfall = ingressi
s The markdowns start next week = I ribassi iniziano la settimana prossima
s Everything in clearance is fifty percent off = Tutto ciò che è in svendita è scontato del cinquanta per cento
s The spring season launch is in February = Il lancio della stagione primaverile è a febbraio
s The promo brought a lot of footfall = La promozione ha portato molti ingressi
s Buy one, get one free on all socks = Prendi due paghi uno su tutti i calzini
g Everything is thirty percent ___. | off | of, discount | Thirty percent off.
g The new collection ___ next month. | launches | launch, is launch | He / she / it: + s.
@ z13 | Esperienza del cliente | 😊 | Customer journey = percorso del cliente. Mystery shopper = cliente misterioso. NPS = indice di raccomandazione. Pain point = punto critico.
w customer experience = esperienza del cliente
w mystery shopper = cliente misterioso
w NPS = indice di raccomandazione
w pain point = punto critico
w feedback = riscontro
w loyalty = fedeltà
w seamless = fluido
w exceed expectations = superare le aspettative
s The mystery shopper visited us yesterday = Ieri ci ha visitato il cliente misterioso
s Waiting at the till is a pain point = L'attesa in cassa è un punto critico
s Our NPS went up by ten points = Il nostro indice di raccomandazione è salito di dieci punti
s We want a seamless experience online and in store = Vogliamo un'esperienza fluida online e in negozio
s The team exceeded expectations = Il team ha superato le aspettative
g The checkout is our biggest pain ___. | point | spot, part | Pain point.
g We always try to ___ customer expectations. | exceed | excess, exceeding | Try to + verbo base.
@ z14 | Storia: Il sabato dei saldi | 📖 | Una store manager organizza il primo giorno di saldi.
t Giulia | Morning, everyone. Today is the first day of the markdowns, so expect big footfall. = Buongiorno a tutti. Oggi è il primo giorno dei ribassi, quindi aspettatevi molti ingressi.
t Luca | We're short-staffed, though. Sara called in sick. = Però siamo a corto di personale. Sara si è data malata.
q Why are they short-staffed? | Sara is ill | it's a holiday, Luca is late
t Giulia | I'll cover the till myself. Luca, please replenish the shelves every hour. = Coprirò io la cassa. Luca, per favore riassortisci gli scaffali ogni ora.
t Luca | Sure. And the fitting rooms? = Certo. E i camerini?
t Giulia | Count the items going in and coming out. And remember to cross-sell the new belts! = Conta gli articoli che entrano ed escono. E ricordatevi di proporre le nuove cinture!
q What should Luca do every hour? | replenish the shelves | do the cash-up, clean the windows
q What product should they cross-sell? | belts | socks, bags
# Franchising
> w6
@ z15 | Il modello di franchising | 🏗️ | Concept = format. Know-how = saper fare. Brand = marchio. Replicable = replicabile.
w business format = format commerciale
w know-how = know-how
w brand = marchio
w replicable = replicabile
w network = rete
w franchise package = pacchetto di affiliazione
w direct store = negozio diretto
w master franchise = master franchising
s Our format is simple and replicable = Il nostro format è semplice e replicabile
s The franchisor provides the know-how = L'affiliante fornisce il know-how
s We have forty direct stores and sixty franchised stores = Abbiamo quaranta negozi diretti e sessanta in franchising
s We're looking for a master franchisee in Spain = Cerchiamo un master franchisee in Spagna
s The brand is our most valuable asset = Il marchio è il nostro bene più prezioso
g The concept must be easy to ___. | replicate | replicable, replication | To + verbo base.
g We're looking ___ a partner in Poland. | for | after, at | Look for.
@ z16 | Selezionare gli affiliati | 🔎 | Candidate = candidato. Financial capacity = capacità finanziaria. Business plan = piano d'impresa. Shortlist = rosa.
w candidate = candidato
w profile = profilo
w financial capacity = capacità finanziaria
w business plan = piano d'impresa
w screening = selezione preliminare
w discovery day = giornata di presentazione
w hands-on = operativo
w commitment = impegno
s We're looking for hands-on franchisees = Cerchiamo affiliati operativi
s Candidates must show financial capacity = I candidati devono dimostrare capacità finanziaria
s Please send us your business plan = Per favore mandateci il vostro piano d'impresa
s The discovery day is in March = La giornata di presentazione è a marzo
s Commitment is more important than experience = L'impegno conta più dell'esperienza
g Candidates are invited to a discovery ___. | day | date, meeting day of | Discovery day.
g We need franchisees who are ___. | hands-on | hand-on, hands-in | Hands-on = operativo.
@ z17 | Il contratto | 📃 | Term = durata. Renewal = rinnovo. Exclusivity = esclusiva. Non-compete clause = patto di non concorrenza. Termination = risoluzione.
w term = durata
w renewal = rinnovo
w exclusivity = esclusiva
w non-compete clause = patto di non concorrenza
w termination = risoluzione
w territory = zona
w obligations = obblighi
w breach = violazione
s The initial term is five years = La durata iniziale è di cinque anni
s Renewal is automatic unless either party objects = Il rinnovo è automatico salvo opposizione di una delle parti
s The franchisee has exclusivity in this area = L'affiliato ha l'esclusiva in questa zona
s The non-compete clause lasts one year = Il patto di non concorrenza dura un anno
s This is a breach of the contract = Questa è una violazione del contratto
g The contract is valid ___ five years. | for | since, during the | For + durata.
g They have exclusivity ___ the whole city. | in | by, at | Exclusivity in an area.
@ z18 | Supporto alla rete | 🧑‍🏫 | Field manager = responsabile di zona. Store visit = visita in negozio. Audit = verifica. Operations manual = manuale operativo.
w field manager = responsabile di zona
w store visit = visita in negozio
w audit = verifica
w operations manual = manuale operativo
w training = formazione
w ongoing support = supporto continuo
w best practice = buona pratica
w checklist = lista di controllo
s The field manager visits each store monthly = Il responsabile di zona visita ogni negozio ogni mese
s We provide ongoing support and training = Forniamo supporto e formazione continui
s The audit checks brand standards = La verifica controlla gli standard del marchio
s Everything is in the operations manual = È tutto nel manuale operativo
s Let's share best practice across the network = Condividiamo le buone pratiche in tutta la rete
g The audit found two ___ to improve. | areas | area, aria | Plurale: areas.
g The field manager checks compliance ___ the standards. | with | to, of | Compliance with.
@ z19 | Royalty e fee | 💶 | Royalty = percentuale sul fatturato. Marketing fund = fondo marketing. Entry fee = diritto d'ingresso. Turnover = fatturato (UK).
w royalty = royalty
w marketing fund = fondo marketing
w entry fee = diritto d'ingresso
w turnover = fatturato
w invoice = fattura
w monthly = mensile
w percentage = percentuale
w fee structure = struttura delle commissioni
s The royalty is five percent of turnover = La royalty è il cinque per cento del fatturato
s Two percent goes to the marketing fund = Il due per cento va al fondo marketing
s The entry fee is twenty thousand euros = Il diritto d'ingresso è di ventimila euro
s We send the invoice at the end of each month = Mandiamo la fattura alla fine di ogni mese
s Our fee structure is very transparent = La nostra struttura delle commissioni è molto trasparente
g The royalty is calculated ___ net turnover. | on | of, at | Calculated on.
g The entry fee is paid ___ signing. | on | in, by the | On signing = alla firma.
@ z20 | Aprire un nuovo negozio | 🏪 | Site = location. Lease = contratto di locazione. Fit-out = allestimento. Grand opening = inaugurazione.
w site = location
w lease = contratto di locazione
w fit-out = allestimento
w grand opening = inaugurazione
w footfall = flusso di persone
w landlord = proprietario
w square metres = metri quadrati
w timeline = cronoprogramma
s We found a great site in the city centre = Abbiamo trovato un'ottima location in centro
s We signed a nine-year lease = Abbiamo firmato una locazione di nove anni
s The fit-out takes about six weeks = L'allestimento richiede circa sei settimane
s The grand opening is on the fifth of May = L'inaugurazione è il cinque maggio
s The store is one hundred square metres = Il negozio è di cento metri quadrati
g The fit-out will take ___ six weeks. | about | around of, nearly about | About = circa.
g We signed the lease ___ the landlord yesterday. | with | to, at | Sign with.
@ z21 | Un affiliato in difficoltà | 🆘 | Underperforming = sotto le attese. Action plan = piano d'azione. Turnaround = rilancio. Warning letter = lettera di richiamo.
w underperforming = sotto le attese
w action plan = piano d'azione
w turnaround = rilancio
w warning letter = lettera di richiamo
w root cause = causa principale
w support = supporto
w deadline = scadenza
w improvement = miglioramento
s The store has been underperforming for six months = Il negozio è sotto le attese da sei mesi
s Let's agree on a three-month action plan = Concordiamo un piano d'azione di tre mesi
s We need to find the root cause = Dobbiamo trovare la causa principale
s If nothing changes, we'll send a warning letter = Se non cambia niente, manderemo una lettera di richiamo
s We've seen a real improvement since March = Da marzo abbiamo visto un vero miglioramento
g The store has been ___ for months. | underperforming | underperform, underperformed of | Present perfect continuous.
g We need to identify the root ___. | cause | reason of, source to | Root cause.
@ z22 | Comunicare con la rete | 📣 | Convention = convention. Newsletter = newsletter. Survey = sondaggio. Intranet = intranet. Roll out = estendere.
w convention = convention
w newsletter = newsletter
w survey = sondaggio
w intranet = intranet
w announcement = annuncio
w roll out = estendere
w feedback = riscontro
w franchisee council = consiglio degli affiliati
s The annual convention is in Rimini = La convention annuale è a Rimini
s Please fill in the franchisee survey = Per favore compilate il sondaggio per gli affiliati
s All documents are on the intranet = Tutti i documenti sono sull'intranet
s We'll roll out the new uniforms in April = Estenderemo le nuove divise ad aprile
s The franchisee council meets every quarter = Il consiglio degli affiliati si riunisce ogni trimestre
g The new app will be rolled ___ in June. | out | up, on | Roll out.
g The council meets ___ quarter. | every | all, each of | Every quarter.
@ z23 | Storia: Il candidato affiliato | 📖 | Un direttore franchising incontra un potenziale affiliato.
t Director | Thanks for coming to our discovery day. Tell me about yourself. = Grazie di essere venuto alla nostra giornata di presentazione. Mi parli di lei.
t Candidate | I've worked in fashion retail for twelve years, and now I want my own store. = Lavoro nel retail della moda da dodici anni, e ora voglio un negozio mio.
q How long has the candidate worked in retail? | twelve years | two years, twenty years
t Director | Great. The entry fee is twenty thousand euros and the royalty is five percent. = Bene. Il diritto d'ingresso è di ventimila euro e la royalty è del cinque per cento.
t Candidate | Would I have exclusivity in my town? = Avrei l'esclusiva nella mia città?
t Director | Yes, for the whole term of the contract, which is five years. = Sì, per tutta la durata del contratto, che è di cinque anni.
q How long is the contract? | five years | three years, ten years
q What does the candidate ask about? | exclusivity | the salary, holidays
# Numeri e finanza
> w7
> w21
@ z24 | Budget e previsioni | 📊 | Forecast = previsione. Reforecast = revisione delle previsioni. Assumption = ipotesi. Target = obiettivo.
w budget = budget
w forecast = previsione
w reforecast = revisione delle previsioni
w assumption = ipotesi
w target = obiettivo
w conservative = prudente
w ambitious = ambizioso
w full year = intero anno
s We're working on next year's budget = Stiamo lavorando al budget dell'anno prossimo
s The forecast is based on three percent growth = La previsione si basa su una crescita del tre per cento
s We'll do a reforecast in July = Faremo una revisione delle previsioni a luglio
s The target is quite ambitious = L'obiettivo è piuttosto ambizioso
s I'd prefer a more conservative forecast = Preferirei una previsione più prudente
g The forecast is based ___ last year's figures. | on | of, from | Based on.
g We're well ___ track to meet the full-year target. | on | in, at | On track.
@ z25 | Analizzare le vendite | 🔍 | LFL = a parità di perimetro. ATV = scontrino medio. UPT = pezzi per scontrino. Conversion = conversione. Sales per square metre = vendite al metro quadrato.
w like-for-like = a parità di perimetro
w ATV = scontrino medio
w UPT = pezzi per scontrino
w conversion rate = tasso di conversione
w sales per square metre = vendite al metro quadro
w drive = trainare
w trend = tendenza
w year to date = da inizio anno
s Like-for-like sales are up four percent = Le vendite a parità di perimetro sono salite del quattro per cento
s ATV is driven by the new collection = Lo scontrino medio è trainato dalla nuova collezione
s UPT went from 1.8 to 2.1 = I pezzi per scontrino sono passati da 1,8 a 2,1
s Conversion is our main weakness = La conversione è il nostro punto debole principale
s Year to date, we're ahead of budget = Da inizio anno siamo sopra il budget
g Sales are ___ by tourism in the summer. | driven | drived, driving | Passivo: are driven.
g UPT went ___ 1.8 to 2.1. | from | of, since | From... to...
@ z26 | Costi e margini | 🧮 | COGS = costo del venduto. Mark-up = ricarico. Gross margin = margine lordo. Opex = costi operativi.
w COGS = costo del venduto
w mark-up = ricarico
w gross margin = margine lordo
w opex = costi operativi
w fixed costs = costi fissi
w variable costs = costi variabili
w margin erosion = erosione del margine
w cost base = struttura dei costi
s Our mark-up is two and a half times cost = Il nostro ricarico è di due volte e mezzo il costo
s Markdowns caused margin erosion = I ribassi hanno causato un'erosione del margine
s Rent is our biggest fixed cost = L'affitto è il nostro costo fisso maggiore
s We need to reduce the cost base = Dobbiamo ridurre la struttura dei costi
s Gross margin is fifty-eight percent = Il margine lordo è del cinquantotto per cento
g Rent and salaries are ___ costs. | fixed | fix, fixing | Fixed costs.
g Heavy discounts lead ___ margin erosion. | to | at, for | Lead to.
@ z27 | Cassa e capitale circolante | 💧 | Receivables = crediti. Payables = debiti verso fornitori. Inventory days = giorni di magazzino. Working capital = capitale circolante.
w working capital = capitale circolante
w receivables = crediti
w payables = debiti verso fornitori
w inventory days = giorni di magazzino
w payment terms = termini di pagamento
w overdue = scaduto
w liquidity = liquidità
w tie up cash = immobilizzare liquidità
s Too much stock ties up cash = Troppa merce immobilizza liquidità
s Our payment terms are sixty days = I nostri termini di pagamento sono sessanta giorni
s Three invoices are overdue = Tre fatture sono scadute
s We need to reduce inventory days = Dobbiamo ridurre i giorni di magazzino
s Liquidity is good this quarter = Questo trimestre la liquidità è buona
g This invoice is thirty days ___. | overdue | overdo, overtime | Overdue = scaduto.
g Excess stock ties ___ a lot of cash. | up | in, down | Tie up cash.
@ z28 | Valutare un investimento | 🏦 | Capex = investimenti. ROI = ritorno sull'investimento. Payback = rientro. NPV = valore attuale netto.
w capex = investimenti
w ROI = ritorno sull'investimento
w payback = rientro
w NPV = valore attuale netto
w IRR = tasso interno di rendimento
w business case = business case
w sensitivity = sensibilità
w worst case = caso peggiore
s The refit requires three hundred thousand euros of capex = Il rinnovo richiede trecentomila euro di investimenti
s The payback is under three years = Il rientro è inferiore a tre anni
s The NPV is positive even in the worst case = Il valore attuale netto è positivo anche nel caso peggiore
s Let's run a sensitivity analysis = Facciamo un'analisi di sensibilità
s The ROI looks very attractive = Il ritorno sull'investimento sembra molto interessante
g The project pays ___ in two years. | back | in, up | Pay back = rientrare.
g Let's look at the worst-case ___. | scenario | scene, situate | Worst-case scenario.
@ z29 | Il report mensile | 📝 | Variance = scostamento. Ahead of / behind budget = sopra / sotto il budget. Mainly due to = principalmente a causa di. Offset = compensare.
w variance = scostamento
w ahead of budget = sopra il budget
w behind budget = sotto il budget
w mainly due to = principalmente a causa di
w offset = compensare
w one-off = una tantum
w underlying = di fondo
w commentary = commento
s Sales were five percent behind budget = Le vendite sono state del cinque per cento sotto il budget
s This was mainly due to bad weather = Ciò è stato dovuto principalmente al maltempo
s Lower costs partly offset the drop in sales = Costi inferiori hanno compensato in parte il calo delle vendite
s It was a one-off expense = È stata una spesa una tantum
s The underlying trend is positive = La tendenza di fondo è positiva
g The variance was mainly due ___ the weather. | to | of, at | Due to.
g Savings partly ___ the higher rent. | offset | offsetted, offsets of | Offset (passato irregolare = offset).
@ z30 | Strategie di prezzo | 🏷️ | Price point = fascia di prezzo. Premium = alto di gamma. Entry-level = primo prezzo. Price elasticity = elasticità al prezzo.
w price point = fascia di prezzo
w premium = di fascia alta
w entry-level = primo prezzo
w price elasticity = elasticità al prezzo
w price increase = aumento di prezzo
w competitive = competitivo
w perceived value = valore percepito
w psychological pricing = prezzo psicologico
s Our key price point is forty-nine euros = La nostra fascia di prezzo chiave è quarantanove euro
s We want a stronger entry-level offer = Vogliamo un'offerta di primo prezzo più forte
s Customers accepted the price increase = I clienti hanno accettato l'aumento di prezzo
s Perceived value matters more than price = Il valore percepito conta più del prezzo
s €9.99 is a classic example of psychological pricing = 9,99 euro è un classico esempio di prezzo psicologico
g We need to stay ___ on price. | competitive | competition, competing of | Stay + aggettivo.
g Demand is very ___ to price changes. | sensitive | sensible, sensitivity | Sensitive to = sensibile a.
@ z31 | Storia: La chiusura del trimestre | 📖 | Un controller e un direttore commerciale commentano i numeri.
t Controller | We're three percent behind budget for the quarter. = Siamo tre punti percentuali sotto il budget del trimestre.
t Director | Mainly due to the warm autumn. Coats didn't sell. = Principalmente a causa dell'autunno caldo. I cappotti non si sono venduti.
q Why are sales behind budget? | a warm autumn | a strike, a new competitor
t Controller | True, but gross margin is up. Fewer markdowns, so less margin erosion. = Vero, ma il margine lordo è salito. Meno ribassi, quindi meno erosione del margine.
q What happened to gross margin? | it went up | it went down, it stayed the same
t Director | And stock? = E le scorte?
t Controller | Too high. It ties up cash. I suggest a promo on coats in December. = Troppo alte. Immobilizzano liquidità. Propongo una promozione sui cappotti a dicembre.
q What does the controller suggest? | a promotion on coats | closing a store, raising prices
# Persone e leadership
> w11
> w12
> w13
> w14
@ z32 | Fare un colloquio | 🎤 | Le domande del selezionatore: Tell me about a time when... Walk me through your CV. Where do you see yourself in five years?
w tell me about a time when = mi racconti di una volta in cui
w walk me through = mi illustri
w strengths and weaknesses = punti di forza e debolezza
w where do you see yourself = dove si vede
w notice period = preavviso
w salary expectations = aspettative economiche
w cultural fit = affinità culturale
w red flag = campanello d'allarme
s Walk me through your CV = Mi illustri il suo curriculum
s Tell me about a time when you solved a conflict = Mi racconti di una volta in cui ha risolto un conflitto
s Where do you see yourself in five years? = Dove si vede tra cinque anni?
s What are your salary expectations? = Quali sono le sue aspettative economiche?
s Constant job changes can be a red flag = Cambiare spesso lavoro può essere un campanello d'allarme
g Could you walk me ___ your last role? | through | across, along | Walk someone through.
g Tell me about a time ___ you failed. | when | that when, which | A time when.
@ z33 | Inserimento e formazione | 🎓 | Onboarding = inserimento. Buddy = collega di riferimento. Shadow = affiancare. Induction = accoglienza.
w onboarding = inserimento
w induction = giornata di accoglienza
w buddy = collega di riferimento
w shadow = affiancare
w e-learning = formazione online
w first ninety days = primi novanta giorni
w milestone = traguardo
w check-in = incontro di verifica
s Every new hire has a buddy for the first month = Ogni nuovo assunto ha un collega di riferimento per il primo mese
s You'll shadow an experienced manager = Affiancherai un manager esperto
s The induction day is on Monday = La giornata di accoglienza è lunedì
s Let's set goals for your first ninety days = Fissiamo gli obiettivi per i tuoi primi novanta giorni
s We'll have a check-in every Friday = Faremo un incontro di verifica ogni venerdì
g New staff ___ a senior colleague for a week. | shadow | shade, shadows of | Shadow = affiancare.
g Your buddy will help you settle ___. | in | on, up | Settle in = ambientarsi.
@ z34 | La valutazione annuale | 📋 | Appraisal = valutazione. Objectives = obiettivi. Rating = punteggio. Development plan = piano di sviluppo.
w appraisal = valutazione
w objectives = obiettivi
w rating = giudizio
w development plan = piano di sviluppo
w self-assessment = autovalutazione
w achievements = risultati
w exceed = superare
w promotion = promozione
s Please complete your self-assessment before the appraisal = Per favore completa l'autovalutazione prima della valutazione
s You exceeded three of your four objectives = Hai superato tre dei tuoi quattro obiettivi
s Let's agree on a development plan = Concordiamo un piano di sviluppo
s Your rating this year is "excellent" = Il tuo giudizio quest'anno è "eccellente"
s We'll discuss promotion in March = Parleremo di promozione a marzo
g You met all your ___ this year. | objectives | objective, objects | Plurale: objectives.
g Please fill ___ the self-assessment form. | in | on, at | Fill in.
@ z35 | Gestire il cambiamento | 🔄 | Resistance to change = resistenza al cambiamento. Buy-in = adesione. Communicate early = comunicare presto. Quick wins = risultati rapidi.
w change management = gestione del cambiamento
w resistance = resistenza
w buy-in = adesione
w quick wins = risultati rapidi
w transition = transizione
w communicate = comunicare
w uncertainty = incertezza
w embrace = abbracciare
s There's always some resistance to change = C'è sempre un po' di resistenza al cambiamento
s We need buy-in from store managers = Ci serve l'adesione degli store manager
s Start with a few quick wins = Inizia con qualche risultato rapido
s Uncertainty makes people nervous = L'incertezza rende le persone nervose
s Most of the team embraced the new system = La maggior parte del team ha accolto il nuovo sistema
g There was strong resistance ___ the new rules. | to | for, at | Resistance to.
g The team quickly ___ the change. | embraced | embrace, embracing | Past simple.
@ z36 | Benessere del team | 🌱 | Morale = morale. Workload = carico di lavoro. Recognition = riconoscimento. Burnout = esaurimento.
w morale = morale
w workload = carico di lavoro
w recognition = riconoscimento
w burnout = esaurimento
w work-life balance = equilibrio vita-lavoro
w team building = attività di gruppo
w open door = porta aperta
w check in on = informarsi su
s Team morale is high after the results = Il morale del team è alto dopo i risultati
s We need to watch their workload = Dobbiamo tenere d'occhio il loro carico di lavoro
s Recognition costs nothing = Il riconoscimento non costa niente
s My door is always open = La mia porta è sempre aperta
s I like to check in on my team every week = Mi piace informarmi sul mio team ogni settimana
g Morale is ___ after the bad news. | low | short, small | Low morale.
g I'll check in ___ the new staff tomorrow. | on | at, for | Check in on someone.
@ z37 | Storia: La valutazione di Paolo | 📖 | Una responsabile fa la valutazione annuale a un collaboratore.
t Laura | Thanks for your self-assessment, Paolo. You exceeded three of your four objectives. = Grazie per l'autovalutazione, Paolo. Hai superato tre dei tuoi quattro obiettivi.
t Paolo | Thank you. The one I missed was the training plan. = Grazie. Quello che non ho raggiunto è il piano di formazione.
q Which objective did Paolo miss? | the training plan | the sales target, the budget
t Laura | Yes, but your workload was huge this year. How do you feel? = Sì, ma il tuo carico di lavoro quest'anno è stato enorme. Come ti senti?
t Paolo | Honestly, a bit tired. But I'd like to grow into a regional role. = Sinceramente un po' stanco. Ma vorrei crescere verso un ruolo regionale.
q What does Paolo want? | a regional role | a different company, a pay cut
t Laura | Let's build a development plan together. And take a proper holiday first! = Costruiamo insieme un piano di sviluppo. E prima prenditi una vera vacanza!
q What does Laura suggest first? | a holiday | a course, a new job
# Clienti e vendite
> w15
> w16
> w17
@ z38 | Primo contatto | 📇 | Prospect = potenziale cliente. Cold call = chiamata a freddo. Lead = contatto commerciale. Follow up = ricontattare.
w prospect = potenziale cliente
w lead = contatto commerciale
w cold call = chiamata a freddo
w warm introduction = presentazione tramite conoscenti
w decision-maker = chi decide
w follow up = ricontattare
w pipeline = portafoglio trattative
w pitch = presentazione commerciale
s We got ten new leads at the trade fair = Alla fiera abbiamo raccolto dieci nuovi contatti
s Who's the decision-maker? = Chi è che decide?
s I'll follow up with an email tomorrow = Domani ricontatto via email
s Our pipeline looks strong this quarter = Questo trimestre il nostro portafoglio trattative sembra solido
s A warm introduction works better than a cold call = Una presentazione tramite conoscenti funziona meglio di una chiamata a freddo
g I'll follow ___ next week. | up | on, out | Follow up.
g Can you put me in touch ___ the buyer? | with | to, at | Put in touch with.
@ z39 | Capire i bisogni | 🧠 | Domande aperte: What are your main priorities? What's not working at the moment? How do you measure success?
w open question = domanda aperta
w priority = priorità
w challenge = difficoltà
w needs = esigenze
w measure success = misurare il successo
w pain point = problema
w listen actively = ascoltare attivamente
w summarise = riassumere
s What are your main priorities this year? = Quali sono le vostre priorità principali quest'anno?
s What's not working at the moment? = Cosa non funziona in questo momento?
s How do you measure success? = Come misurate il successo?
s So, if I understand correctly, speed is the key issue = Quindi, se ho capito bene, la questione chiave è la velocità
s Let me summarise what you've told me = Mi lasci riassumere ciò che mi ha detto
g If I understand ___, you need faster delivery. | correctly | correct, correction | Avverbio: correctly.
g How do you ___ success? | measure | measuring, measures | Do + verbo base.
@ z40 | Chiudere la vendita | ✍️ | Shall we go ahead? = procediamo? The next step would be... = il prossimo passo sarebbe... Sign the order = firmare l'ordine.
w close a deal = chiudere un affare
w go ahead = procedere
w next step = prossimo passo
w sign the order = firmare l'ordine
w objection = obiezione
w hesitate = esitare
w trial = prova
w commitment = impegno
s Shall we go ahead with the order? = Procediamo con l'ordine?
s The next step would be a two-week trial = Il prossimo passo sarebbe una prova di due settimane
s Is there anything stopping you from deciding today? = C'è qualcosa che le impedisce di decidere oggi?
s We closed the deal last Friday = Abbiamo chiuso l'affare venerdì scorso
s I understand your hesitation = Capisco la sua esitazione
g Shall we go ___ with the contract? | ahead | on, forward to | Go ahead.
g We finally ___ the deal. | closed | shut, finished up | Close a deal.
@ z41 | Clienti aziendali | 🏢 | Account manager = responsabile cliente. Tender = gara. Purchase order = ordine d'acquisto. SLA = livello di servizio concordato.
w account manager = responsabile cliente
w key account = cliente chiave
w tender = gara d'appalto
w purchase order = ordine d'acquisto
w SLA = livello di servizio concordato
w volume discount = sconto quantità
w framework agreement = accordo quadro
w procurement = ufficio acquisti
s I'm the account manager for this client = Sono il responsabile di questo cliente
s We're preparing a bid for the tender = Stiamo preparando un'offerta per la gara
s Please send us a purchase order = Per favore mandateci un ordine d'acquisto
s The SLA guarantees delivery in 48 hours = Il livello di servizio garantisce la consegna in 48 ore
s We can offer a volume discount = Possiamo offrire uno sconto quantità
g We submitted a bid ___ the tender. | for | to, at | A bid for.
g Procurement must ___ the order. | approve | approval, approving | Must + verbo base.
@ z42 | Fidelizzare | 🤝 | Retention = fidelizzazione. Churn = abbandono. Loyalty programme = programma fedeltà. Repeat purchase = riacquisto.
w retention = fidelizzazione
w churn = tasso di abbandono
w loyalty programme = programma fedeltà
w repeat purchase = riacquisto
w lifetime value = valore nel tempo
w personalised = personalizzato
w win back = riconquistare
w reward = premiare
s Retention is cheaper than acquisition = Fidelizzare costa meno che acquisire
s Our churn rate dropped to eight percent = Il nostro tasso di abbandono è sceso all'otto per cento
s Members of the loyalty programme spend more = I membri del programma fedeltà spendono di più
s We send personalised offers by email = Mandiamo offerte personalizzate via email
s Let's try to win back lost customers = Proviamo a riconquistare i clienti persi
g Retention is cheaper ___ acquisition. | than | that, of | Cheaper than.
g We want to win ___ our old customers. | back | again, over to | Win back.
@ z43 | Vendere a distanza | 💻 | Video call = videochiamata. Screen share = condivisione schermo. Demo = dimostrazione. Follow-up email = email di riepilogo.
w video call = videochiamata
w screen share = condivisione dello schermo
w demo = dimostrazione
w follow-up email = email di riepilogo
w can you see my screen = vedi il mio schermo
w you're breaking up = la connessione va e viene
w record = registrare
w recap = riepilogo
s Can you see my screen? = Vedi il mio schermo?
s Sorry, you're breaking up = Scusa, la connessione va e viene
s Let me give you a quick demo = Ti faccio una breve dimostrazione
s I'll send a recap after the call = Mando un riepilogo dopo la chiamata
s Is it okay if I record this meeting? = Va bene se registro questa riunione?
g Sorry, you're breaking ___. | up | down, out | Breaking up = connessione disturbata.
g I'll send you a quick ___ of the call. | recap | recapture, resume of | Recap = riepilogo.
@ z44 | Storia: La gara d'appalto | 📖 | Due commerciali preparano l'offerta per un grande cliente.
t Anna | The tender closes on Friday. Have we got everything? = La gara chiude venerdì. Abbiamo tutto?
t Davide | Almost. Procurement wants a volume discount and a forty-eight-hour SLA. = Quasi. L'ufficio acquisti vuole uno sconto quantità e un livello di servizio a quarantotto ore.
q What does the client want? | a volume discount and fast delivery | a free trial, a longer contract
t Anna | Forty-eight hours is tight, but our warehouse can do it. = Quarantotto ore sono poche, ma il nostro magazzino ce la fa.
t Davide | Good. Who's the decision-maker? = Bene. Chi decide?
t Anna | The purchasing director. I'll follow up with her on Monday. = La direttrice acquisti. La ricontatto lunedì.
q When does the tender close? | on Friday | on Monday, next month
q Who will Anna contact? | the purchasing director | the warehouse, the CEO
# Strategia e progetti
> w8
> w19
> w20
> w22
@ z45 | L'analisi SWOT | 🧭 | Strengths = punti di forza. Weaknesses = debolezze. Opportunities = opportunità. Threats = minacce.
w SWOT analysis = analisi SWOT
w strengths = punti di forza
w weaknesses = punti deboli
w opportunities = opportunità
w threats = minacce
w internal = interno
w external = esterno
w leverage = sfruttare
s Our main strength is the brand = Il nostro principale punto di forza è il marchio
s A weakness is our online presence = Un punto debole è la nostra presenza online
s There's an opportunity in Eastern Europe = C'è un'opportunità nell'Europa dell'Est
s Discount chains are a serious threat = Le catene discount sono una seria minaccia
s We should leverage our store network = Dovremmo sfruttare la nostra rete di negozi
g Online competition is a major ___. | threat | threaten, threatening | Threat = minaccia (nome).
g We must ___ our strengths. | leverage | leveraging, leverages | Must + verbo base.
@ z46 | La concorrenza | 🥊 | Competitor = concorrente. Benchmark = confrontare. Market leader = leader di mercato. Differentiate = differenziarsi.
w competitor = concorrente
w market leader = leader di mercato
w benchmark = confrontare
w differentiate = differenziarsi
w market share = quota di mercato
w new entrant = nuovo operatore
w price war = guerra dei prezzi
w unique selling point = elemento distintivo
s Our main competitor opened two stores nearby = Il nostro principale concorrente ha aperto due negozi qui vicino
s We benchmark our prices every month = Confrontiamo i nostri prezzi ogni mese
s We must differentiate through service = Dobbiamo differenziarci con il servizio
s We don't want a price war = Non vogliamo una guerra dei prezzi
s What's our unique selling point? = Qual è il nostro elemento distintivo?
g We need to differentiate ___ our competitors. | from | of, than | Differentiate from.
g A new ___ has entered the market. | entrant | entry, entrance | New entrant.
@ z47 | Digitale e omnicanalità | 📲 | Omnichannel = omnicanale. Click and collect = ordina online e ritira in negozio. E-commerce = commercio elettronico. Data-driven = guidato dai dati.
w omnichannel = omnicanale
w click and collect = ordina online e ritira in negozio
w e-commerce = commercio elettronico
w data-driven = guidato dai dati
w app = app
w online sales = vendite online
w endless aisle = scaffale infinito
w CRM = gestione clienti
s Click and collect now accounts for a third of online orders = Il ritiro in negozio vale ora un terzo degli ordini online
s We want a truly omnichannel experience = Vogliamo un'esperienza davvero omnicanale
s Our decisions should be data-driven = Le nostre decisioni dovrebbero basarsi sui dati
s The CRM tracks every purchase = Il sistema di gestione clienti registra ogni acquisto
s Online sales grew by twenty percent = Le vendite online sono cresciute del venti per cento
g Click and collect accounts ___ thirty percent of orders. | for | to, of | Account for.
g Our strategy is ___ by data. | driven | drove, driving | Passivo: is driven.
@ z48 | Sostenibilità in azienda | ♻️ | ESG = ambiente, sociale, governance. Carbon footprint = impronta di carbonio. Circular economy = economia circolare. Supply chain = filiera.
w ESG = criteri ambientali, sociali e di governance
w carbon footprint = impronta di carbonio
w circular economy = economia circolare
w supply chain = filiera
w recycled = riciclato
w packaging = imballaggi
w transparency = trasparenza
w target = obiettivo
s We aim to halve our carbon footprint by 2030 = Puntiamo a dimezzare la nostra impronta di carbonio entro il 2030
s All our packaging is recycled = Tutti i nostri imballaggi sono riciclati
s Customers want transparency in the supply chain = I clienti vogliono trasparenza nella filiera
s We publish an ESG report every year = Pubblichiamo un rapporto ESG ogni anno
s The circular economy is a big opportunity = L'economia circolare è una grande opportunità
g We aim ___ our emissions by half. | to cut | cutting, cut | Aim to + verbo.
g Our packaging is made ___ recycled paper. | from | of by, with | Made from (trasformato).
@ z49 | KPI e OKR | 🎯 | KPI = indicatore chiave. OKR = obiettivi e risultati chiave. Dashboard = cruscotto. Measurable = misurabile.
w KPI = indicatore chiave
w OKR = obiettivi e risultati chiave
w dashboard = cruscotto
w measurable = misurabile
w key result = risultato chiave
w quarterly = trimestrale
w track = monitorare
w stretch goal = obiettivo sfidante
s Every objective must be measurable = Ogni obiettivo deve essere misurabile
s We track our KPIs on a weekly dashboard = Monitoriamo i nostri indicatori su un cruscotto settimanale
s Our OKRs are set quarterly = I nostri OKR sono fissati ogni trimestre
s This is a stretch goal, not a promise = Questo è un obiettivo sfidante, non una promessa
s Which KPI matters most for you? = Quale indicatore conta di più per te?
g Goals should be specific and ___. | measurable | measured, measuring | Measurable = misurabile.
g We set our OKRs ___ the start of each quarter. | at | in, on | At the start of.
@ z50 | Storia: Il piano strategico | 📖 | Un comitato di direzione discute il piano triennale.
t CEO | Our SWOT is clear. The brand is our main strength, online is our main weakness. = La nostra SWOT è chiara. Il marchio è il punto di forza principale, l'online il punto debole principale.
q What is the company's main weakness? | online | the brand, the stores
t Director | And the discount chains are a growing threat. We can't win a price war. = E le catene discount sono una minaccia crescente. Non possiamo vincere una guerra dei prezzi.
t CEO | Agreed. We'll differentiate through service and a truly omnichannel experience. = D'accordo. Ci differenzieremo con il servizio e un'esperienza davvero omnicanale.
q How will they differentiate? | through service and omnichannel | through lower prices, by closing stores
t Director | Then let's set measurable OKRs and track them on a dashboard. = Allora fissiamo OKR misurabili e monitoriamoli su un cruscotto.
q How will they track progress? | on a dashboard | in a newspaper, with a survey
# Internazionale e carriera
> w9
> w10
> w23
> w24
> w25
> w26
@ z51 | Call internazionali | 🌐 | Time zone = fuso orario. Accent = accento. Could you speak a bit more slowly? Just to confirm... = solo per conferma...
w time zone = fuso orario
w accent = accento
w just to confirm = solo per conferma
w could you repeat that = potrebbe ripetere
w lag = ritardo
w mute = microfono spento
w action items = azioni da fare
w wrap up = chiudere
s What time is it in your time zone? = Che ora è nel tuo fuso orario?
s Just to confirm, the deadline is the tenth = Solo per conferma, la scadenza è il dieci
s There's a bit of a lag on the line = C'è un po' di ritardo sulla linea
s Let's go over the action items = Ripassiamo le azioni da fare
s Let's wrap up here, thanks everyone = Chiudiamo qui, grazie a tutti
g Just ___ confirm, we meet on Tuesday. | to | for, at | Just to confirm.
g Let's go ___ the action items. | over | on, by | Go over = ripassare.
@ z52 | Fiere ed eventi | 🎪 | Trade fair = fiera. Stand = stand. Exhibitor = espositore. Networking = fare rete. Badge = pass.
w trade fair = fiera
w stand = stand
w exhibitor = espositore
w visitor = visitatore
w badge = pass
w networking = fare rete
w keynote = intervento principale
w follow-up = seguito
s We have a stand at the Milan trade fair = Abbiamo uno stand alla fiera di Milano
s Our stand is in Hall 3 = Il nostro stand è nel padiglione 3
s The keynote starts at nine = L'intervento principale inizia alle nove
s Don't forget your badge = Non dimenticare il pass
s We collected two hundred business cards = Abbiamo raccolto duecento biglietti da visita
g Our stand is ___ Hall 4. | in | on, at the | In Hall 4.
g We'll follow ___ with every visitor. | up | on, out | Follow up.
@ z53 | Cambiare lavoro | 🚀 | Headhunter = cacciatore di teste. Counteroffer = controfferta. Open to opportunities = aperto a nuove opportunità. Hand in your notice = dare le dimissioni.
w headhunter = cacciatore di teste
w open to opportunities = aperto a nuove opportunità
w counteroffer = controfferta
w hand in your notice = dare le dimissioni
w package = pacchetto retributivo
w career move = passo di carriera
w reference = referenza
w gardening leave = periodo di preavviso retribuito senza lavorare
s A headhunter called me about a director role = Un cacciatore di teste mi ha chiamato per un ruolo da direttore
s I'm open to new opportunities = Sono aperto a nuove opportunità
s My company made me a counteroffer = La mia azienda mi ha fatto una controfferta
s I handed in my notice yesterday = Ieri ho dato le dimissioni
s It's a great career move = È un ottimo passo di carriera
g I handed ___ my notice this morning. | in | on, out | Hand in your notice.
g The package includes a car and a ___. | bonus | bonuses of, bonusses | A bonus.
@ z54 | Storia: La chiamata del cacciatore di teste | 📖 | Un manager riceve una proposta di lavoro.
t Headhunter | Hello, Andrea. I'm calling about a regional director role in a retail consultancy. = Buongiorno, Andrea. La chiamo per un ruolo di direttore regionale in una società di consulenza retail.
q What role is the headhunter offering? | regional director | store manager, accountant
t Andrea | Thanks for thinking of me. I'm open to opportunities, but I'm happy where I am. = Grazie per aver pensato a me. Sono aperto a nuove opportunità, ma mi trovo bene dove sono.
t Headhunter | Understood. The package is very competitive, and there's a strong focus on franchising. = Capisco. Il pacchetto è molto competitivo, e c'è una forte attenzione al franchising.
q What is the role focused on? | franchising | e-commerce, logistics
t Andrea | That's interesting. Could you send me the job description? = Interessante. Potrebbe mandarmi la descrizione del ruolo?
t Headhunter | Of course. I'll email it today and follow up on Thursday. = Certo. Gliela mando oggi via email e la ricontatto giovedì.
q When will the headhunter follow up? | on Thursday | today, next month
`);

(() => { COURSES.splice(COURSES.findIndex(c => c.id === '_old_work'), 1); })();
