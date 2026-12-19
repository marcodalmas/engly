// Livello C1 (60 lezioni). Formato spiegato in more-1.js.
// Crea il percorso C1 al posto del vecchio "Avanzato" e riusa le sue 18 lezioni.
(() => {
  const i = COURSES.findIndex(c => c.id === 'adv');
  COURSES.splice(i, 0,
    { id: 'c1', name: 'C1', age: 'Avanzato', level: 5, color: '#c2185b', desc: 'Sfumature, idiomi, strutture eleganti e comunicazione professionale.', units: [] },
    { id: 'c2', name: 'C2', age: 'Padronanza', level: 6, color: '#3d1f5c', desc: 'Grammatica raffinata, lessico ricercato, registro e stile.', units: [] });
})();

addUnits('c1', `
# Sfumature
> a7
> a8
> a9
> a10
@ x1 | Rafforzare le parole | 💪 | Avverbi che rafforzano: utterly, thoroughly, deeply, highly, bitterly. Si combinano con parole precise: utterly ridiculous, thoroughly enjoyed.
w utterly = completamente
w thoroughly = davvero / a fondo
w deeply = profondamente
w highly = estremamente
w bitterly = amaramente
w fully = pienamente
w entirely = interamente
w strongly = fortemente
s The idea is utterly ridiculous = L'idea è del tutto ridicola
s We thoroughly enjoyed the evening = Ci è piaciuta tantissimo la serata
s I'm deeply grateful for your support = Sono profondamente grato per il tuo sostegno
s It's highly unlikely that he'll agree = È estremamente improbabile che accetti
s I strongly disagree with that decision = Sono fortemente in disaccordo con quella decisione
g We ___ enjoyed the concert. | thoroughly | utterly much, bitterly | Thoroughly enjoy = apprezzare moltissimo.
g She was ___ disappointed with the result. | bitterly | highly, fully | Bitterly disappointed.
@ x2 | Verbi più precisi | 🎯 | Al posto di get, make, do: obtain, achieve, carry out, reach, undertake, implement.
w obtain = ottenere
w achieve = raggiungere
w carry out = svolgere
w reach = raggiungere
w undertake = intraprendere
w implement = attuare
w acquire = acquisire
w generate = generare
s We obtained permission from the council = Abbiamo ottenuto il permesso dal comune
s The team achieved remarkable results = Il team ha raggiunto risultati notevoli
s We will implement the new policy in March = Attueremo la nuova politica a marzo
s She undertook a major research project = Ha intrapreso un importante progetto di ricerca
s The campaign generated a lot of interest = La campagna ha generato molto interesse
g We need to ___ the changes quickly. | implement | implementation, implementing | Need to + verbo base.
g The survey was carried ___ by an external company. | out | on, off | Carry out = svolgere.
@ x3 | Modi di dire "dire" | 🗨️ | Verbi più precisi di say: claim (sostenere), state (dichiarare), imply (lasciare intendere), point out (far notare), admit (ammettere).
w claim = sostenere
w state = dichiarare
w imply = lasciare intendere
w point out = far notare
w mention = menzionare
w hint = alludere
w insist = insistere
w acknowledge = riconoscere
s He claims he was never informed = Sostiene di non essere mai stato informato
s She pointed out a mistake in the report = Ha fatto notare un errore nella relazione
s Are you implying that I lied? = Stai insinuando che ho mentito?
s The report states that costs will rise = La relazione dichiara che i costi saliranno
s He acknowledged that the plan had failed = Ha riconosciuto che il piano era fallito
g She ___ out that the deadline was unrealistic. | pointed | showed, told | Point out = far notare.
g What are you ___? That I'm lazy? | implying | inferring of, claiming to | Imply = insinuare.
@ x4 | Avverbi di atteggiamento | 🧭 | Esprimono il punto di vista di chi parla: frankly, admittedly, presumably, understandably, surprisingly, hopefully.
w frankly = francamente
w admittedly = bisogna ammettere
w presumably = presumibilmente
w understandably = comprensibilmente
w surprisingly = sorprendentemente
w ideally = idealmente
w apparently = a quanto pare
w undoubtedly = indubbiamente
s Frankly, I don't care = Francamente non mi importa
s Understandably, the staff were upset = Comprensibilmente il personale era turbato
s Presumably, they'll call us back = Presumibilmente ci richiameranno
s Ideally, we'd finish by Friday = Idealmente finiremmo entro venerdì
s It was undoubtedly the best decision = È stata indubbiamente la decisione migliore
g ___, the plan has some weaknesses. | Admittedly | Admitted, Admitting | Avverbio a inizio frase.
g ___, the customers were angry about the delay. | Understandably | Understandable, Understood | Understandably = comprensibilmente.
@ x5 | L'arte del dire poco | 🤏 | Understatement e litote: not bad (molto bene), not uncommon (abbastanza frequente), a bit of a problem (un grosso problema).
w not bad = niente male
w not uncommon = non raro
w a bit of a = un bel
w not exactly = non proprio
w rather = piuttosto
w hardly ideal = non proprio ideale
w could be worse = potrebbe andare peggio
w not the best = non il massimo
s It's not uncommon for flights to be delayed = Non è raro che i voli siano in ritardo
s We have a bit of a problem = Abbiamo un bel problema
s The timing is hardly ideal = Il momento non è proprio ideale
s He's not exactly the most patient person = Non è proprio la persona più paziente
s It could be worse = Potrebbe andare peggio
g It's ___ uncommon to see deer here. | not | no, none | Not uncommon = abbastanza frequente.
g The weather was ___ ideal for a picnic. | hardly | hard, hardy | Hardly ideal = tutt'altro che ideale.
@ x6 | Storia: Il discorso del direttore | 📖 | Due colleghi commentano un discorso aziendale.
t Ruth | Well, that was not exactly the most inspiring speech. = Beh, non è stato proprio il discorso più stimolante.
t Leo | Frankly, I found it a bit vague. He implied there might be job cuts. = Francamente l'ho trovato un po' vago. Ha lasciato intendere che potrebbero esserci tagli.
q What did the director imply? | there might be job cuts | salaries would rise, the company would expand
t Ruth | He didn't state it clearly, though. = Però non l'ha detto chiaramente.
t Leo | Understandably. Nobody wants to announce bad news before Christmas. = Comprensibile. Nessuno vuole dare brutte notizie prima di Natale.
q Why didn't he speak clearly, according to Leo? | it's close to Christmas | he was ill, he didn't know
t Ruth | Admittedly, he did point out that sales were up. = Bisogna ammettere che ha fatto notare che le vendite sono salite.
t Leo | True. Presumably we'll know more in January. = Vero. Presumibilmente ne sapremo di più a gennaio.
q When do they expect to know more? | in January | next week, in the summer
# Linguaggio vivo
> a1
> a11
> a12
> a13
> a14
@ x7 | Idiomi con gli animali | 🐘 | The elephant in the room = il problema di cui nessuno parla. Let the cat out of the bag = svelare un segreto.
w the elephant in the room = il problema di cui nessuno parla
w let the cat out of the bag = svelare il segreto
w a dark horse = un outsider a sorpresa
w the lion's share = la parte del leone
w a wild goose chase = una ricerca inutile
w smell a rat = sentire puzza di bruciato
w kill two birds with one stone = prendere due piccioni con una fava
w hold your horses = calma
s Someone has to mention the elephant in the room = Qualcuno deve affrontare il problema di cui nessuno parla
s Who let the cat out of the bag? = Chi ha svelato il segreto?
s The lion's share of the budget goes to marketing = La parte del leone del budget va al marketing
s I smell a rat = Sento puzza di bruciato
s Let's kill two birds with one stone = Prendiamo due piccioni con una fava
g She was a dark ___ and won the election. | horse | cat, sheep | A dark horse.
g It was a wild goose ___. We found nothing. | chase | hunt, race | A wild goose chase.
@ x8 | Idiomi con i colori | 🎨 | Out of the blue = all'improvviso. Red tape = burocrazia. Green with envy = verde d'invidia. In the black = in attivo.
w out of the blue = all'improvviso
w red tape = burocrazia
w green with envy = verde d'invidia
w in the black = in attivo
w in the red = in passivo
w a grey area = una zona grigia
w once in a blue moon = una volta ogni tanto
w red-handed = con le mani nel sacco
s He called me out of the blue = Mi ha chiamato all'improvviso
s There's too much red tape = C'è troppa burocrazia
s The company is back in the black = L'azienda è tornata in attivo
s It's a legal grey area = È una zona grigia dal punto di vista legale
s They caught him red-handed = L'hanno colto con le mani nel sacco
g The account is in the ___. We owe money. | red | black, blue | In the red = in passivo.
g We were delayed by bureaucratic red ___. | tape | line, paper | Red tape = burocrazia.
@ x9 | Inglese britannico e americano | 🇬🇧 | Parole diverse: flat / apartment, lift / elevator, holiday / vacation, queue / line, autumn / fall, bill / check.
w flat = appartamento (UK)
w apartment = appartamento (US)
w lift = ascensore (UK)
w elevator = ascensore (US)
w queue = coda (UK)
w line = coda (US)
w autumn = autunno (UK)
w fall = autunno (US)
s We live in a flat in London = Viviamo in un appartamento a Londra
s Take the elevator to the tenth floor = Prendi l'ascensore fino al decimo piano
s There was a long queue at the post office = C'era una lunga coda all'ufficio postale
s We're going on vacation in the fall = In autunno andiamo in vacanza
s Could we have the check, please? = Possiamo avere il conto, per favore?
g In the US, a "lift" is an ___. | elevator | escalator, apartment | Lift (UK) = elevator (US).
g In British English, "fall" is ___. | autumn | spring, winter | Fall (US) = autumn (UK).
@ x10 | Reazioni naturali | 💬 | Fair enough = giusto. Tell me about it = a chi lo dici. No way! = ma dai! Fingers crossed = speriamo. Bear with me = abbi pazienza.
w fair enough = giusto
w tell me about it = a chi lo dici
w no way = ma dai
w I'm with you = sono con te
w bear with me = abbi pazienza
w you're telling me = a chi lo dici
w that's a shame = che peccato
w go for it = buttati
s Fair enough, let's do it your way = Giusto, facciamo a modo tuo
s "This traffic is awful." "Tell me about it!" = "Questo traffico è terribile." "A chi lo dici!"
s Bear with me for a moment = Abbi pazienza un attimo
s You got the job? No way! = Hai avuto il lavoro? Ma dai!
s If you want it, go for it = Se lo vuoi, buttati
g "I'm exhausted." "Tell me ___ it!" | about | of, for | Tell me about it.
g Bear ___ me, I'm almost done. | with | for, to | Bear with me = abbi pazienza.
@ x11 | Storia: La cena con i clienti americani | 📖 | Due colleghi preparano una cena con clienti di New York.
t Anna | Remember, they're American. Say "check", not "bill", and "elevator", not "lift". = Ricorda, sono americani. Di' "check", non "bill", ed "elevator", non "lift".
t Paolo | Fair enough. Anything else? = Giusto. Altro?
t Anna | Don't let the cat out of the bag about the new prices. = Non svelare niente sui nuovi prezzi.
q What must Paolo keep secret? | the new prices | the dinner, the hotel
t Paolo | And what about the elephant in the room, the late delivery? = E il problema che nessuno nomina, la consegna in ritardo?
t Anna | Mention it briefly. They'll respect us for being honest. = Accennalo brevemente. Ci rispetteranno per l'onestà.
q What is "the elephant in the room"? | the late delivery | the prices, the restaurant
t Paolo | Got it. Fingers crossed! = Capito. Speriamo bene!
q What does Anna suggest about the delivery? | mention it briefly | ignore it, apologise many times
# Strutture eleganti
> a15
> a16
> a17
> a18
> a5
@ x12 | Condizionali con inversione | 🔁 | Stile formale senza if: Had I known... (If I had known), Should you need... (If you need), Were I to... (If I were to).
w had I known = se avessi saputo
w should you need = qualora avesse bisogno
w were I to = se dovessi
w had we left = se fossimo partiti
w should you wish = qualora desideri
w were it not for = se non fosse per
w had it not been for = se non fosse stato per
w should there be = qualora ci fosse
s Had I known, I would have called you = Se l'avessi saputo, ti avrei chiamato
s Should you need any help, let me know = Qualora avessi bisogno di aiuto, fammelo sapere
s Were I to accept, I would move to Milan = Se dovessi accettare, mi trasferirei a Milano
s Had it not been for her, we would have failed = Se non fosse stato per lei, avremmo fallito
s Should there be any problems, call this number = Qualora ci fossero problemi, chiamate questo numero
g ___ I known, I wouldn't have come. | Had | If, Have | Had + soggetto + participio.
g ___ you require assistance, please ask. | Should | Would, Shall | Should + soggetto = qualora.
@ x13 | Ellissi e sostituzione | ✂️ | Per evitare ripetizioni: I think so / I hope not / I'd like to / So do I / If so / If not / do so.
w I think so = penso di sì
w I hope not = spero di no
w I'm afraid not = temo di no
w if so = in tal caso
w if not = altrimenti
w do so = farlo
w I'd love to = mi piacerebbe
w I'd rather not = preferirei di no
s Will it rain? I hope not = Pioverà? Spero di no
s Is he coming? I think so = Viene? Penso di sì
s Are you free tomorrow? If so, let's meet = Sei libero domani? In tal caso vediamoci
s You can leave early if you wish to do so = Puoi andare via prima se desideri farlo
s Would you like to come? I'd love to = Vuoi venire? Mi piacerebbe
g "Is the shop open?" "I'm afraid ___." | not | no, don't | I'm afraid not = temo di no.
g Do you have a ticket? If ___, show it at the door. | so | yes, it | If so = in tal caso.
@ x14 | Il futuro nel passato | 🔮 | Was going to = stavo per / avevo intenzione di. Was about to = ero sul punto di. Would = (futuro visto dal passato).
w was going to = avevo intenzione di
w was about to = stavo per
w was on the point of = ero sul punto di
w would = (futuro nel passato)
w was supposed to = avrei dovuto
w was due to = era previsto che
w little did I know = non immaginavo
w turned out = si è rivelato
s I was going to call you, but I forgot = Stavo per chiamarti, ma me ne sono dimenticato
s We were about to leave when it started to rain = Stavamo per uscire quando ha cominciato a piovere
s The train was due to arrive at six = Il treno doveva arrivare alle sei
s I knew it would be difficult = Sapevo che sarebbe stato difficile
s Little did I know that I would marry her = Non immaginavo che l'avrei sposata
g We ___ about to go to bed when the phone rang. | were | was, are | We + were about to.
g The meeting was ___ to start at nine. | due | about, going | Was due to = era previsto.
@ x15 | Come se | 🎭 | As if / as though + past simple per situazioni irreali: He talks as if he were the boss. It looks as if it's going to rain (probabile).
w as if = come se
w as though = come se
w it looks as if = sembra che
w it feels as though = sembra che
w he acts as if = si comporta come se
w were = fosse
w had seen = avesse visto
w nothing had happened = niente fosse successo
s He talks as if he were the boss = Parla come se fosse il capo
s She looked at me as though she had seen a ghost = Mi ha guardato come se avesse visto un fantasma
s It looks as if it's going to rain = Sembra che stia per piovere
s He acted as if nothing had happened = Si è comportato come se niente fosse
s It feels as though we've known each other for years = Sembra che ci conosciamo da anni
g He behaves as if he ___ everything. | knew | knows to, had know | As if + past simple (irreale).
g She looked as though she ___ been crying. | had | has, was | As though + past perfect.
@ x16 | Storia: L'occasione mancata | 📖 | Un manager racconta un'opportunità persa.
t Clara | You look as if you've seen a ghost. What's wrong? = Sembri aver visto un fantasma. Cosa c'è?
t Ivo | I've just heard that Bianchi signed with our competitor. = Ho appena saputo che Bianchi ha firmato con il nostro concorrente.
q What happened? | a client signed with a competitor | Ivo lost his job, a store closed
t Clara | Oh no. Weren't you about to make him an offer? = Oh no. Non stavi per fargli un'offerta?
t Ivo | I was going to call him on Monday. Had I called him last week, he'd be our client now. = Avevo intenzione di chiamarlo lunedì. Se l'avessi chiamato la settimana scorsa, ora sarebbe nostro cliente.
q When was Ivo going to call him? | on Monday | last week, yesterday
t Clara | Should another opportunity come up, you'll be faster. = Qualora si presentasse un'altra occasione, sarai più veloce.
q What does Clara say about the future? | Ivo will be faster next time | Ivo should resign, Bianchi will come back
# Parole precise
> a2
> a3
@ x17 | Aggettivo e nome inseparabili | 🧲 | Collocazioni C1: sheer luck, vast majority, sweeping changes, fierce competition, profound impact, narrow escape.
w sheer luck = pura fortuna
w vast majority = stragrande maggioranza
w sweeping changes = cambiamenti radicali
w fierce competition = concorrenza spietata
w profound impact = impatto profondo
w narrow escape = scampato pericolo
w ample time = tempo più che sufficiente
w keen interest = vivo interesse
s It was sheer luck that we found it = È stata pura fortuna trovarlo
s The vast majority of customers are satisfied = La stragrande maggioranza dei clienti è soddisfatta
s The new CEO made sweeping changes = Il nuovo amministratore ha fatto cambiamenti radicali
s There's fierce competition in retail = Nel retail c'è una concorrenza spietata
s The book had a profound impact on me = Il libro ha avuto un impatto profondo su di me
g The ___ majority voted in favour. | vast | huge big, wide | Vast majority.
g We had a narrow ___. The car missed us by inches. | escape | exit, run | A narrow escape.
@ x18 | Parole quasi gemelle | 👯 | Principal (principale) / principle (principio). Compliment (complimento) / complement (completare). Stationary (fermo) / stationery (cancelleria).
w principal = principale
w principle = principio
w compliment = complimento
w complement = completare
w stationary = fermo
w stationery = cancelleria
w eligible = idoneo
w illegible = illeggibile
s It's a matter of principle = È una questione di principio
s The wine complements the cheese perfectly = Il vino si abbina perfettamente al formaggio
s Thank you for the compliment = Grazie per il complimento
s The car was stationary at the lights = L'auto era ferma al semaforo
s You're eligible for a discount = Hai diritto a uno sconto
g I refuse on ___. | principle | principal, principles of | Principle = principio.
g Her handwriting is almost ___. | illegible | eligible, ineligible | Illegible = illeggibile.
@ x19 | Phrasal verbs con up, down, out | ⬆️ | Up = completamente (eat up, use up). Down = riduzione (slow down, cut down). Out = fino in fondo (sort out, figure out).
w use up = esaurire
w eat up = finire di mangiare
w slow down = rallentare
w cut down = ridurre
w wear out = consumare
w figure out = capire
w back down = fare marcia indietro
w step up = intensificare
s We've used up all the paper = Abbiamo finito tutta la carta
s You need to slow down = Devi rallentare
s My shoes are worn out = Le mie scarpe sono consumate
s He refused to back down = Si è rifiutato di fare marcia indietro
s We need to step up our efforts = Dobbiamo intensificare gli sforzi
g I can't figure ___ how this works. | out | up, down | Figure out = capire.
g The government refused to back ___. | down | up, over | Back down = fare marcia indietro.
@ x20 | Prefissi negativi | 🚫 | Un- (unlikely), in- (inaccurate), im- (impatient), il- (illegal), ir- (irrelevant), dis- (dishonest), non- (non-existent).
w unlikely = improbabile
w inaccurate = impreciso
w impatient = impaziente
w illegal = illegale
w irrelevant = irrilevante
w dishonest = disonesto
w non-existent = inesistente
w irresponsible = irresponsabile
s That information is inaccurate = Quell'informazione è imprecisa
s It's illegal to park here = È illegale parcheggiare qui
s Your comment is irrelevant = Il tuo commento è irrilevante
s It would be irresponsible to ignore it = Sarebbe irresponsabile ignorarlo
s Customer service was non-existent = Il servizio clienti era inesistente
g That's completely ___ to our discussion. | irrelevant | unrelevant, disrelevant | Ir- davanti a r.
g It's ___ to drive without insurance. | illegal | unlegal, inlegal | Il- davanti a l.
@ x21 | Verbi descrittivi | 🚶 | Al posto di walk e say: stroll (passeggiare), wander (girovagare), rush (precipitarsi), whisper (sussurrare), mutter (borbottare), yell (urlare).
w stroll = passeggiare
w wander = girovagare
w rush = precipitarsi
w stride = camminare a grandi passi
w whisper = sussurrare
w mutter = borbottare
w yell = urlare
w sigh = sospirare
s We strolled along the beach = Abbiamo passeggiato lungo la spiaggia
s She whispered something in his ear = Gli ha sussurrato qualcosa all'orecchio
s He muttered something and left = Ha borbottato qualcosa ed è andato via
s We wandered around the old town = Abbiamo girovagato per il centro storico
s The kids rushed into the garden = I bambini si sono precipitati in giardino
g He ___ angrily at the referee. | yelled | strolled, wandered | Yell = urlare.
g We ___ around the market for hours. | wandered | wondered, rushed out | Wander = girovagare (non wonder!).
@ x22 | Oltre good e bad | ✨ | Sinonimi più ricchi: outstanding, superb, remarkable, dreadful, appalling, mediocre, flawless.
w outstanding = eccezionale
w superb = superbo
w remarkable = notevole
w flawless = impeccabile
w mediocre = mediocre
w dreadful = terribile
w appalling = spaventoso
w dismal = deprimente
s The service was outstanding = Il servizio è stato eccezionale
s Her English is flawless = Il suo inglese è impeccabile
s The food was mediocre at best = Il cibo era mediocre, nella migliore delle ipotesi
s The weather has been dreadful = Il tempo è stato terribile
s The conditions were appalling = Le condizioni erano spaventose
g Her presentation was ___. Not a single mistake. | flawless | flawful, mediocre | Flawless = impeccabile.
g The results were ___ at best. | mediocre | outstanding, remarkable | Mediocre at best.
@ x23 | Eufemismi | 🌸 | Per dire cose delicate: pass away (morire), let go (licenziare), between jobs (disoccupato), economical with the truth (non del tutto sincero).
w pass away = venire a mancare
w let go = licenziare
w between jobs = tra un lavoro e l'altro
w economical with the truth = poco sincero
w senior citizens = anziani
w downsizing = ridimensionamento
w under the weather = indisposto
w pre-owned = usato
s His grandfather passed away last year = Suo nonno è venuto a mancare l'anno scorso
s Fifty employees were let go = Cinquanta dipendenti sono stati lasciati a casa
s I'm between jobs at the moment = In questo momento sono tra un lavoro e l'altro
s He was a bit economical with the truth = È stato un po' avaro di verità
s Discounts for senior citizens = Sconti per gli anziani
g Several staff were let ___ last month. | go | gone, going | Let go = licenziare.
g She's ___ jobs right now. | between | among, without of | Between jobs.
@ x24 | Storia: La recensione | 📖 | Due amici commentano un ristorante appena provato.
t Mia | So, what did you think of the restaurant? = Allora, cosa ne pensi del ristorante?
t Tom | The starter was superb, but the main course was mediocre at best. = L'antipasto era superbo, ma il piatto principale era mediocre, nella migliore delle ipotesi.
q How was the main course? | mediocre | outstanding, flawless
t Mia | And the service? The waiter seemed rather impatient. = E il servizio? Il cameriere sembrava piuttosto impaziente.
t Tom | He was. And the bill was inaccurate. They charged us for two bottles of wine. = Lo era. E il conto era sbagliato. Ci hanno fatto pagare due bottiglie di vino.
q What was wrong with the bill? | it included an extra bottle | it was too low, it was illegible
t Mia | I'll write a review. Fair, but honest. = Scriverò una recensione. Equa, ma onesta.
q What will Mia do? | write a review | complain to the police, never go out again
# Comunicazione professionale
> a4
@ x25 | Negoziazioni complesse | 🤝 | Leverage = potere contrattuale. Walk away = rinunciare. Win-win = vantaggioso per entrambi. Non-negotiable = non negoziabile.
w leverage = potere contrattuale
w walk away = abbandonare la trattativa
w win-win = vantaggioso per tutti
w non-negotiable = non negoziabile
w sticking point = punto critico
w common ground = terreno comune
w trade-off = compromesso
w table a proposal = presentare una proposta
s We're prepared to walk away if necessary = Siamo pronti ad abbandonare la trattativa se necessario
s The price is the main sticking point = Il prezzo è il principale punto critico
s Let's look for a win-win solution = Cerchiamo una soluzione vantaggiosa per tutti
s Quality standards are non-negotiable = Gli standard di qualità non sono negoziabili
s There's always a trade-off between speed and cost = C'è sempre un compromesso tra velocità e costo
g We have very little ___ in this negotiation. | leverage | levering, lever up | Leverage = potere contrattuale.
g The main sticking ___ is delivery time. | point | place, issue of | Sticking point.
@ x26 | Gestire le obiezioni | 🛡️ | I take your point, but... = capisco, ma... Let me address that = lasciatemi rispondere. That's a valid concern = è una preoccupazione legittima.
w I take your point = capisco il tuo punto
w that's a valid concern = è una preoccupazione legittima
w let me address that = lasciatemi rispondere
w to put it another way = per dirla in altro modo
w with respect = con rispetto
w I hear you = ti capisco
w reassure = rassicurare
w misconception = idea sbagliata
s I take your point, but the numbers say otherwise = Capisco, ma i numeri dicono il contrario
s That's a valid concern. Let me address it = È una preoccupazione legittima. Lasciatemi rispondere
s To put it another way, we save time and money = Per dirla in altro modo, risparmiamo tempo e denaro
s I'd like to reassure you about the costs = Vorrei rassicurarvi sui costi
s That's a common misconception = È un'idea sbagliata molto diffusa
g I take your ___, but I still disagree. | point | idea, opinion | I take your point.
g Let me ___ that concern. | address | address to, addressing | Address a concern.
@ x27 | Presentare dati con stile | 📈 | A dramatic rise = un aumento drastico. A marginal decline = un lieve calo. To level off = stabilizzarsi. To account for = rappresentare.
w a dramatic rise = un aumento drastico
w a marginal decline = un calo marginale
w level off = stabilizzarsi
w account for = rappresentare
w outperform = superare
w year-on-year = anno su anno
w a sharp drop = un calo netto
w on a par with = alla pari con
s There was a dramatic rise in online sales = C'è stato un aumento drastico delle vendite online
s Online sales now account for forty percent of revenue = Le vendite online rappresentano ora il quaranta per cento dei ricavi
s Growth has levelled off = La crescita si è stabilizzata
s Our stores outperformed the market = I nostri negozi hanno fatto meglio del mercato
s Results are on a par with last year = I risultati sono in linea con l'anno scorso
g Exports account ___ half of our sales. | for | to, of | Account for = rappresentare.
g After a strong start, sales levelled ___. | off | up, away | Level off = stabilizzarsi.
@ x28 | Il business case | 📑 | Rationale = motivazione. Payback period = tempo di rientro. Mitigate risks = mitigare i rischi. Rollout = lancio.
w rationale = motivazione
w payback period = tempo di rientro
w mitigate = mitigare
w risk = rischio
w rollout = lancio
w scalable = scalabile
w benchmark = parametro di riferimento
w key assumption = ipotesi chiave
s The rationale for the project is clear = La motivazione del progetto è chiara
s The payback period is under two years = Il tempo di rientro è inferiore a due anni
s We've identified ways to mitigate the risks = Abbiamo individuato modi per mitigare i rischi
s The model is fully scalable = Il modello è completamente scalabile
s The key assumption is a five percent growth = L'ipotesi chiave è una crescita del cinque per cento
g We must ___ the main risks. | mitigate | mitigation, mitigating | Must + verbo base.
g The ___ for the investment is strong. | rationale | rational, rationally | Rationale = motivazione (nome).
@ x29 | Feedback difficili | 🪞 | I'd like to share some concerns = vorrei condividere alcune preoccupazioni. It's not meeting expectations = non è all'altezza delle aspettative.
w share some concerns = condividere alcune preoccupazioni
w meet expectations = essere all'altezza delle aspettative
w going forward = d'ora in poi
w on the whole = nel complesso
w I've noticed that = ho notato che
w what support do you need = di che supporto hai bisogno
w action plan = piano d'azione
w follow up = fare il punto
s I'd like to share some concerns about your reports = Vorrei condividere alcune preoccupazioni sulle tue relazioni
s Your work isn't meeting expectations at the moment = Il tuo lavoro al momento non è all'altezza delle aspettative
s What support do you need from me? = Di che supporto hai bisogno da me?
s Going forward, let's meet every two weeks = D'ora in poi incontriamoci ogni due settimane
s Let's agree on an action plan = Concordiamo un piano d'azione
g The results are not ___ expectations. | meeting | reaching to, matching with | Meet expectations.
g ___ forward, we'll review progress monthly. | Going | Moving to, Looking | Going forward = d'ora in poi.
@ x30 | Stakeholder | 🧩 | Buy-in = adesione. Align = allineare. Keep someone in the loop = tenere aggiornato. Escalate = portare a un livello superiore.
w stakeholder = parte interessata
w buy-in = adesione
w align = allineare
w in the loop = aggiornato
w escalate = portare più in alto
w sign off = approvare
w touch base = sentirsi
w expectations = aspettative
s We need buy-in from the franchisees = Ci serve l'adesione degli affiliati
s Please keep me in the loop = Per favore tienimi aggiornato
s Let's align our priorities = Allineiamo le nostre priorità
s The CEO has to sign off on the budget = L'amministratore deve approvare il budget
s Let's touch base next week = Sentiamoci la settimana prossima
g Please keep me in the ___. | loop | circle, line | Keep someone in the loop.
g The director must sign ___ on the project. | off | up, out | Sign off = approvare.
@ x31 | Il linguaggio della visione | 🔭 | Vision = visione. Roadmap = tabella di marcia. Game-changer = svolta decisiva. Pave the way = aprire la strada.
w vision = visione
w roadmap = tabella di marcia
w game-changer = svolta decisiva
w pave the way = aprire la strada
w ambitious = ambizioso
w bold = audace
w long-term = di lungo periodo
w transform = trasformare
s Our vision is to be the leading brand in Europe = La nostra visione è essere il marchio leader in Europa
s This app could be a game-changer = Questa app potrebbe essere una svolta decisiva
s This deal paves the way for expansion = Questo accordo apre la strada all'espansione
s We need a clear roadmap for the next three years = Ci serve una tabella di marcia chiara per i prossimi tre anni
s It's a bold but realistic plan = È un piano audace ma realistico
g The agreement paves the ___ for growth. | way | road, path to | Pave the way.
g This technology is a real game-___. | changer | change, changing | Game-changer.
@ x32 | Email delicate | 📨 | Scuse e solleciti: Please accept our apologies. I would like to follow up on... It appears that... I'm afraid we have yet to receive...
w please accept our apologies = vogliate accettare le nostre scuse
w follow up on = fare seguito a
w we have yet to receive = non abbiamo ancora ricevuto
w it appears that = risulta che
w oversight = svista
w rectify = rimediare
w at your earliest convenience = al più presto
w regrettably = purtroppo
s Please accept our apologies for the inconvenience = Vogliate accettare le nostre scuse per il disagio
s I'm afraid we have yet to receive your payment = Temo che non abbiamo ancora ricevuto il vostro pagamento
s It was an oversight on our part = È stata una svista da parte nostra
s We will rectify the error immediately = Rimedieremo subito all'errore
s Please reply at your earliest convenience = Vi preghiamo di rispondere al più presto
g We have ___ to receive the documents. | yet | still, already | Have yet to = non avere ancora.
g We will ___ the mistake immediately. | rectify | rectification, rectifying | Will + verbo base.
@ x33 | Storia: La trattativa con il franchisee | 📖 | Un direttore di rete parla con un affiliato insoddisfatto.
t Franchisee | Frankly, the new royalty rate is unacceptable. = Francamente la nuova royalty è inaccettabile.
t Director | I take your point, and it's a valid concern. Let me address it. = Capisco, ed è una preoccupazione legittima. Lasciami rispondere.
q How does the franchisee feel about the royalty? | it's unacceptable | it's fair, it's too low
t Director | The increase pays for the new app, which should be a game-changer for footfall. = L'aumento finanzia la nuova app, che dovrebbe essere decisiva per gli ingressi.
t Franchisee | And if it doesn't work? = E se non funziona?
t Director | Then we'll review the rate after twelve months. That's a win-win. = Allora rivedremo la percentuale dopo dodici mesi. Così vinciamo entrambi.
q What will happen after twelve months? | the rate will be reviewed | the contract will end, the app will be removed
t Franchisee | Fair enough. Keep me in the loop. = Giusto. Tienimi aggiornato.
q What does the franchisee ask? | to be kept informed | a discount, a new store
# Pensiero critico e cultura
> a6
@ x34 | Argomentare con forza | 🏛️ | It stands to reason = è logico. By the same token = allo stesso modo. Needless to say = inutile dire. It goes without saying = va da sé.
w it stands to reason = è logico
w by the same token = allo stesso modo
w needless to say = inutile dire
w it goes without saying = va da sé
w on balance = tutto sommato
w in light of = alla luce di
w the bottom line is = la conclusione è
w compelling = convincente
s It stands to reason that prices will rise = È logico che i prezzi saliranno
s Needless to say, we were delighted = Inutile dire che eravamo felicissimi
s On balance, I think we should go ahead = Tutto sommato penso che dovremmo procedere
s In light of the results, we'll change strategy = Alla luce dei risultati cambieremo strategia
s It's a compelling argument = È un argomento convincente
g It goes without ___ that safety comes first. | saying | say, to say | It goes without saying.
g On ___, the advantages outweigh the risks. | balance | the whole of, weight | On balance = tutto sommato.
@ x35 | Ragionamento logico | 🧠 | Premise = premessa. Assumption = presupposto. Flawed = viziato. Draw a conclusion = trarre una conclusione.
w premise = premessa
w assumption = presupposto
w flawed = viziato
w draw a conclusion = trarre una conclusione
w evidence = prove
w correlation = correlazione
w causation = causalità
w biased = di parte
s The argument is based on a false premise = L'argomento si basa su una premessa falsa
s That's a dangerous assumption = È un presupposto pericoloso
s Correlation doesn't mean causation = Correlazione non significa causalità
s The study was flawed = Lo studio era viziato
s Don't draw conclusions too quickly = Non trarre conclusioni troppo in fretta
g It's too early to ___ conclusions. | draw | take, make out | Draw conclusions.
g The survey was ___ towards younger people. | biased | bias, biasing | Biased = di parte.
@ x36 | Linguaggio accademico | 🎓 | Hypothesis = ipotesi. Framework = quadro di riferimento. Findings suggest... = i risultati suggeriscono... It could be argued that... = si potrebbe sostenere che...
w hypothesis = ipotesi
w framework = quadro di riferimento
w findings suggest = i risultati suggeriscono
w it could be argued = si potrebbe sostenere
w significant = significativo
w sample = campione
w methodology = metodologia
w further research = ulteriori ricerche
s The findings suggest a clear link = I risultati suggeriscono un legame chiaro
s It could be argued that the sample was too small = Si potrebbe sostenere che il campione fosse troppo piccolo
s Further research is needed = Sono necessarie ulteriori ricerche
s The results were not statistically significant = I risultati non erano statisticamente significativi
s We tested the hypothesis in three countries = Abbiamo verificato l'ipotesi in tre paesi
g The ___ suggest that diet affects sleep. | findings | founds, findouts | Findings = risultati.
g It could ___ argued that the method is weak. | be | being, been | It could be argued.
@ x37 | Arte e cultura | 🖼️ | Masterpiece = capolavoro. Thought-provoking = che fa riflettere. Critically acclaimed = acclamato dalla critica.
w masterpiece = capolavoro
w thought-provoking = che fa riflettere
w critically acclaimed = acclamato dalla critica
w exhibition = mostra
w performance = interpretazione
w moving = commovente
w avant-garde = d'avanguardia
w overrated = sopravvalutato
s It's widely considered a masterpiece = È ampiamente considerato un capolavoro
s The film was thought-provoking = Il film faceva riflettere
s Her performance was deeply moving = La sua interpretazione era profondamente commovente
s It's a critically acclaimed novel = È un romanzo acclamato dalla critica
s Personally, I found it a little overrated = Personalmente l'ho trovato un po' sopravvalutato
g It's ___ considered his best work. | widely | wide, widen | Widely considered.
g The documentary was very thought-___. | provoking | provoked, provocative of | Thought-provoking.
@ x38 | Etica e dilemmi | ⚖️ | Dilemma = dilemma. Integrity = integrità. Conflict of interest = conflitto di interessi. Whistle-blower = chi denuncia illeciti.
w dilemma = dilemma
w integrity = integrità
w conflict of interest = conflitto di interessi
w whistle-blower = chi denuncia illeciti
w accountable = responsabile
w transparency = trasparenza
w turn a blind eye = chiudere un occhio
w the right thing = la cosa giusta
s It's a real moral dilemma = È un vero dilemma morale
s He's a man of integrity = È un uomo integro
s That would be a conflict of interest = Sarebbe un conflitto di interessi
s We can't turn a blind eye to this = Non possiamo chiudere un occhio su questo
s Transparency builds trust = La trasparenza crea fiducia
g We can't turn a blind ___ to the problem. | eye | look, sight | Turn a blind eye.
g Leaders must be held ___ for their decisions. | accountable | account, accounted | Held accountable.
@ x39 | Psicologia quotidiana | 🧩 | Mindset = mentalità. Resilience = resilienza. Bias = pregiudizio. Comfort zone = zona di comfort.
w mindset = mentalità
w resilience = resilienza
w bias = pregiudizio
w comfort zone = zona di comfort
w self-aware = consapevole di sé
w overthink = pensarci troppo
w procrastinate = rimandare
w burnout = esaurimento
s A growth mindset helps you learn = Una mentalità di crescita aiuta a imparare
s Resilience is key in difficult times = La resilienza è fondamentale nei momenti difficili
s We all have unconscious biases = Abbiamo tutti pregiudizi inconsci
s Try to step out of your comfort zone = Prova a uscire dalla tua zona di comfort
s I tend to overthink things = Tendo a pensarci troppo
g Step ___ of your comfort zone. | out | off, away of | Step out of.
g Stop ___! Just make a decision. | overthinking | overthink, to overthink | Stop + -ing.
@ x40 | Consumi e comportamenti | 🛍️ | Impulse buy = acquisto d'impulso. Nudge = spinta gentile. Incentive = incentivo. Peer pressure = pressione sociale.
w impulse buy = acquisto d'impulso
w nudge = spinta gentile
w incentive = incentivo
w peer pressure = pressione sociale
w loss aversion = avversione alla perdita
w anchoring = ancoraggio
w scarcity = scarsità
w habit = abitudine
s Chocolate by the till encourages impulse buys = Il cioccolato vicino alla cassa incoraggia gli acquisti d'impulso
s A small nudge can change behaviour = Una piccola spinta può cambiare i comportamenti
s Discounts are a strong incentive = Gli sconti sono un forte incentivo
s Teenagers often give in to peer pressure = Gli adolescenti spesso cedono alla pressione sociale
s "Only two left!" creates a sense of scarcity = "Ne restano solo due!" crea un senso di scarsità
g Teenagers often give ___ to peer pressure. | in | up, out | Give in = cedere.
g Free delivery is a strong ___ to buy online. | incentive | incentivate, incentiving | Incentive = incentivo.
@ x41 | Descrizioni letterarie | 🌙 | Aggettivi evocativi: gloomy (cupo), serene (sereno), eerie (inquietante), vivid (vivido), bleak (desolato), lush (rigoglioso).
w gloomy = cupo
w serene = sereno
w eerie = inquietante
w vivid = vivido
w bleak = desolato
w lush = rigoglioso
w faint = flebile
w crisp = frizzante
s The sky was grey and gloomy = Il cielo era grigio e cupo
s There was an eerie silence = C'era un silenzio inquietante
s The valley was lush and green = La valle era rigogliosa e verde
s I have vivid memories of that summer = Ho ricordi vividi di quell'estate
s It was a crisp autumn morning = Era una frizzante mattina d'autunno
g There was a ___ smell of smoke. | faint | feint, faintly | Faint = flebile.
g The future looks ___ for the industry. | bleak | bleach, bleakly | Bleak = desolante.
@ x42 | Storia: Il dilemma | 📖 | Una responsabile chiede consiglio a un collega.
t Sara | I'm facing a real dilemma. One of our suppliers is owned by my brother-in-law. = Mi trovo davanti a un vero dilemma. Uno dei nostri fornitori è di mio cognato.
t Max | That sounds like a conflict of interest. Does your boss know? = Sembra un conflitto di interessi. Il tuo capo lo sa?
q Who owns the supplier? | Sara's brother-in-law | Max, Sara's boss
t Sara | Not yet. Needless to say, I'd rather keep it quiet. = Non ancora. Inutile dire che preferirei non dirlo.
t Max | On balance, transparency is safer. If it comes out later, it'll look much worse. = Tutto sommato la trasparenza è più sicura. Se viene fuori dopo, sembrerà molto peggio.
q What does Max recommend? | being transparent | changing supplier secretly, doing nothing
t Sara | You're right. It goes without saying that integrity comes first. = Hai ragione. Va da sé che l'integrità viene prima.
q What will Sara probably do? | tell her boss | resign, ignore it
`);
