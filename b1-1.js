// Livello B1 (parte 1: unità 1–5). Formato spiegato in more-1.js.
// Crea i percorsi B1 e B2 al posto del vecchio "Intermedio".
(() => {
  const i = COURSES.findIndex(c => c.id === 'inter');
  COURSES.splice(i, 0,
    { id: 'b1', name: 'B1', age: 'Intermedio', level: 3, color: '#2f6bff', desc: 'Tempi verbali, lavoro, opinioni, viaggi e racconti.', units: [] },
    { id: 'b2', name: 'B2', age: 'Intermedio alto', level: 4, color: '#5a3fd6', desc: 'Ipotesi, passivo, argomentare, lavoro avanzato, idiomi e stile.', units: [] });
})();

addUnits('b1', `
# Esperienze e tempi
> i1
> i2
> i10
@ p1 | Sto facendo da tempo | ⏳ | Present perfect continuous: have / has been + -ing per un'azione iniziata nel passato e ancora in corso: I've been waiting for an hour.
w have been waiting = aspetto da
w has been working = lavora da
w have been learning = sto imparando da
w all day = tutto il giorno
w lately = ultimamente
w recently = di recente
w for ages = da secoli
w how long = da quanto tempo
s I've been waiting for an hour = Aspetto da un'ora
s She's been working here since March = Lavora qui da marzo
s How long have you been learning English? = Da quanto tempo studi inglese?
s It's been raining all day = Piove da tutto il giorno
s I've been feeling tired lately = Ultimamente mi sento stanco
g We've been ___ for two hours. | walking | walk, walked | Have been + -ing.
g How long ___ you been living in Udine? | have | did, are | How long have you been + -ing?
@ p2 | Il trapassato | ⏮️ | Past perfect: had + participio per un'azione avvenuta prima di un'altra nel passato: When I arrived, the train had left.
w had left = era partito
w had already = aveva già
w had never = non aveva mai
w by the time = quando ormai
w before = prima che
w after = dopo che
w realised = mi sono reso conto
w forgotten = dimenticato
s When I arrived, the train had already left = Quando sono arrivato, il treno era già partito
s I had never seen the sea before = Non avevo mai visto il mare prima
s By the time we got there, the shop had closed = Quando siamo arrivati, il negozio aveva chiuso
s I realised I had forgotten my keys = Mi sono reso conto di aver dimenticato le chiavi
s She had finished dinner before I called = Aveva finito di cenare prima che chiamassi
g When we arrived, the film ___ started. | had already | has already, already had | Azione precedente nel passato: had + participio.
g I ___ never flown before that trip. | had | have, was | Past perfect: had + participio.
@ p3 | Raccontare un viaggio | 🎒 | Sightseeing = visitare i luoghi turistici. Breathtaking = mozzafiato. Explore = esplorare.
w sightseeing = giro turistico
w explore = esplorare
w hostel = ostello
w breathtaking = mozzafiato
w local = del posto
w crowded = affollato
w off the beaten track = fuori dai percorsi turistici
w highlight = momento migliore
s We spent the day sightseeing = Abbiamo passato la giornata a visitare la città
s The view from the top was breathtaking = La vista dalla cima era mozzafiato
s We stayed in a cheap hostel = Abbiamo dormito in un ostello economico
s The highlight of the trip was the boat tour = Il momento migliore del viaggio è stato il giro in barca
s We tried lots of local food = Abbiamo assaggiato tanto cibo locale
g We went ___ in the old town. | sightseeing | sightsee, to sightseeing | Go sightseeing.
g The highlight ___ the trip was Rome. | of | in, for | The highlight of.
@ p4 | Aggettivi forti | 💥 | Con gli aggettivi forti (amazing, exhausted) si usa absolutely o really, non very: I'm absolutely exhausted.
w amazing = incredibile
w exhausted = esausto
w furious = furioso
w freezing = gelido
w boiling = bollente
w starving = affamatissimo
w tiny = minuscolo
w huge = enorme
s I'm absolutely exhausted = Sono stanchissimo
s It's freezing outside = Fuori si gela
s The hotel room was tiny = La camera d'albergo era minuscola
s I'm starving, let's eat = Sto morendo di fame, mangiamo
s Their new house is huge = La loro nuova casa è enorme
g The film was ___ amazing. | absolutely | very, much | Con gli aggettivi forti: absolutely.
g It's ___ cold today. | very | absolutely, extremely much | Con gli aggettivi normali: very.
@ p5 | Avverbi di modo | 🏃 | Aggettivo + -ly = avverbio: quick → quickly. Irregolari: good → well, fast → fast, hard → hard.
w quickly = velocemente
w carefully = con attenzione
w well = bene
w badly = male
w hard = sodo
w fast = veloce
w quietly = silenziosamente
w suddenly = all'improvviso
s Drive carefully = Guida con prudenza
s She speaks English very well = Parla inglese molto bene
s He works really hard = Lavora davvero sodo
s The children played quietly = I bambini hanno giocato in silenzio
s Suddenly, the lights went out = All'improvviso è andata via la luce
g She sings very ___. | well | good, goodly | Good → well.
g He drives too ___. | fast | fastly, faster than | Fast resta uguale.
@ p6 | So e such | 🌟 | So + aggettivo (so nice). Such + a + aggettivo + nome (such a nice day). So... that = così... che.
w so = così
w such = così / tale
w so much = così tanto
w so many = così tanti
w such a = un così
w that = che
w lovely = delizioso
w kind = gentile
s It was such a lovely day = È stata una giornata così bella
s The film was so boring that I fell asleep = Il film era così noioso che mi sono addormentato
s You're so kind! = Sei così gentile!
s There were so many people = C'era così tanta gente
s It's such a good idea = È un'idea così buona
g It was ___ a beautiful day. | such | so, so much | Such a + aggettivo + nome.
g The coffee was ___ hot that I couldn't drink it. | so | such, such a | So + aggettivo + that.
@ p7 | Storia: La maratona | 📖 | Due colleghi parlano dopo una lunga preparazione.
t Nick | You look exhausted! What have you been doing? = Sembri esausto! Cosa hai fatto?
t Sara | I've been training for the Venice marathon. I ran thirty kilometres this morning. = Mi sto allenando per la maratona di Venezia. Stamattina ho corso trenta chilometri.
q How far did Sara run this morning? | thirty kilometres | ten kilometres, forty kilometres
t Nick | Wow! How long have you been preparing? = Wow! Da quanto ti prepari?
t Sara | Since June. I had never run more than ten kilometres before. = Da giugno. Prima non avevo mai corso più di dieci chilometri.
q When did Sara start preparing? | in June | in January, last week
t Nick | That's amazing. When is the race? = Incredibile. Quando è la gara?
t Sara | In two weeks. I'm so nervous that I can't sleep! = Tra due settimane. Sono così nervosa che non riesco a dormire!
q How does Sara feel about the race? | nervous | bored, angry
# Futuro e possibilità
> i3
> i7
@ p8 | Starò facendo | 🔭 | Future continuous: will be + -ing per un'azione in corso in un momento futuro: This time tomorrow I'll be flying to London.
w will be working = starò lavorando
w will be flying = starò volando
w this time tomorrow = domani a quest'ora
w at eight = alle otto
w next week = la settimana prossima
w busy = impegnato
w waiting = aspettando
w driving = guidando
s This time tomorrow I'll be flying to London = Domani a quest'ora starò volando verso Londra
s Don't call at eight, I'll be driving = Non chiamare alle otto, starò guidando
s We'll be waiting for you at the station = Ti aspetteremo in stazione
s Will you be using the car tonight? = Userai la macchina stasera?
s Next week I'll be working from home = La settimana prossima lavorerò da casa
g At nine tomorrow I'll ___ a meeting. | be having | have had, having | Will be + -ing.
g ___ you be working on Saturday? | Will | Do, Are | Will you be + -ing?
@ p9 | Probabile o no | 🎲 | Likely / unlikely = probabile / improbabile. Bound to = sicuramente. There's a good chance = è molto probabile.
w likely = probabile
w unlikely = improbabile
w bound to = destinato a
w chance = possibilità
w certainly = certamente
w definitely = sicuramente
w probably = probabilmente
w doubt = dubitare
s It's likely to rain this afternoon = È probabile che piova oggi pomeriggio
s He's unlikely to arrive on time = È improbabile che arrivi in orario
s They're bound to win = Vinceranno di sicuro
s There's a good chance we'll finish early = È molto probabile che finiremo presto
s I doubt she'll come = Dubito che venga
g Prices are ___ to rise next year. | likely | probably, possible | Be likely to + verbo.
g He'll ___ be late, as usual. | probably | probable, likelihood | Probably va dopo will.
@ p10 | Quando, appena, a meno che | ⏱️ | Dopo when, as soon as, unless, until si usa il presente anche per il futuro: I'll call you as soon as I arrive.
w as soon as = non appena
w unless = a meno che non
w until = finché non
w when = quando
w before = prima di
w after = dopo che
w in case = nel caso
w as long as = purché
s I'll call you as soon as I arrive = Ti chiamo appena arrivo
s We'll go to the beach unless it rains = Andremo al mare a meno che non piova
s Wait here until I come back = Aspetta qui finché non torno
s Take an umbrella in case it rains = Prendi l'ombrello nel caso piova
s You can borrow my car as long as you're careful = Puoi prendere la mia macchina purché tu stia attento
g I'll tell you when he ___. | arrives | will arrive, arrive | Dopo when: presente.
g We'll miss the train ___ we hurry. | unless | if, until | Unless = a meno che non.
@ p11 | Organizzarsi | 🗓️ | Reschedule = spostare. Postpone = rinviare. Does Tuesday suit you? = ti va bene martedì?
w arrange = organizzare
w confirm = confermare
w postpone = rinviare
w cancel = annullare
w reschedule = spostare
w fit in = trovare un buco
w suit = andare bene
w available = disponibile
s Can we reschedule the meeting? = Possiamo spostare la riunione?
s Does Thursday suit you? = Ti va bene giovedì?
s I'm afraid I have to cancel = Purtroppo devo annullare
s I can fit you in at four = Posso trovarti un buco alle quattro
s Let's arrange a call next week = Organizziamo una chiamata la settimana prossima
g The concert has been ___ until May. | postponed | postpone, postponing | Passivo: has been + participio.
g Would Friday ___ you? | suit | suits, suiting | Would + verbo base.
@ p12 | Obiettivi di carriera | 🎯 | Aim to = puntare a. Achieve a goal = raggiungere un obiettivo. In the long term = a lungo termine.
w goal = obiettivo
w aim = puntare a
w ambition = ambizione
w achieve = raggiungere
w promotion = promozione
w long-term = a lungo termine
w progress = progressi
w opportunity = opportunità
s My goal is to become a director = Il mio obiettivo è diventare direttore
s I aim to finish the course this year = Punto a finire il corso quest'anno
s She's very ambitious = È molto ambiziosa
s It's a great opportunity for my career = È un'ottima opportunità per la mia carriera
s We're making good progress = Stiamo facendo buoni progressi
g I aim ___ my English this year. | to improve | improving, improve | Aim to + verbo.
g We're making good ___. | progress | progresses, a progress | Progress non ha plurale.
@ p13 | Dovevo, non dovevo | 📜 | Passato di must / have to: had to. Didn't have to = non era necessario. Couldn't = non potevo.
w had to = ho dovuto
w didn't have to = non ho dovuto
w needed to = avevo bisogno di
w could = potevo
w couldn't = non potevo
w was allowed to = mi era permesso
w wasn't allowed to = non mi era permesso
w strict = severo
s I had to work late yesterday = Ieri ho dovuto lavorare fino a tardi
s We didn't have to pay for the tickets = Non abbiamo dovuto pagare i biglietti
s When I was a child, I couldn't stay up late = Da bambino non potevo stare alzato fino a tardi
s We weren't allowed to use phones at school = A scuola non potevamo usare il telefono
s My parents were very strict = I miei genitori erano molto severi
g Yesterday I ___ get up at five. | had to | must, have to | Passato di must: had to.
g The tickets were free, so we ___ pay. | didn't have to | mustn't, hadn't to | Non era necessario: didn't have to.
@ p14 | Permessi | ✅ | Let + persona + verbo = lasciare fare. Make + persona + verbo = obbligare. Be allowed to = avere il permesso.
w let = lasciare
w make = obbligare
w allowed = permesso
w permission = permesso
w may = potere (formale)
w ask = chiedere
w forbid = vietare
w rule = regola
s My parents let me stay out until midnight = I miei mi lasciano stare fuori fino a mezzanotte
s The teacher made us rewrite the essay = L'insegnante ci ha fatto riscrivere il tema
s Are we allowed to park here? = Possiamo parcheggiare qui?
s May I ask a question? = Posso fare una domanda?
s You need permission to film here = Per filmare qui serve un permesso
g My boss let me ___ early. | leave | to leave, leaving | Let + persona + verbo base.
g Are dogs allowed ___ the beach? | on | in, at the | Allowed on the beach.
@ p15 | Storia: Il cambio di programma | 📖 | Una cliente chiama per spostare un appuntamento.
t Ms Grant | Hello, I'm calling about my appointment on Thursday. = Salve, chiamo per il mio appuntamento di giovedì.
t Tom | Yes, Ms Grant. Ten o'clock, isn't it? = Sì, signora Grant. Alle dieci, giusto?
t Ms Grant | That's right. I'm afraid I'll be travelling that day. Can we reschedule? = Esatto. Purtroppo quel giorno sarò in viaggio. Possiamo spostarlo?
q Why does Ms Grant want to reschedule? | She'll be travelling | She's ill, She forgot
t Tom | Of course. Would Monday at three suit you? = Certo. Le andrebbe bene lunedì alle tre?
t Ms Grant | Monday is difficult. Could you fit me in on Tuesday morning? = Lunedì è difficile. Potrebbe trovarmi un posto martedì mattina?
t Tom | Tuesday at nine is available. = Martedì alle nove è libero.
q When is the new appointment? | Tuesday at nine | Monday at three, Thursday at ten
t Ms Grant | Perfect. I'll be there as soon as the office opens. = Perfetto. Sarò lì appena apre l'ufficio.
q What will Ms Grant do? | arrive when the office opens | call again on Monday, cancel the appointment
# Il lavoro
> i9
> i24
@ p16 | Cercare lavoro | 🔍 | Vacancy = posto vacante. Apply for = candidarsi. Cover letter = lettera di presentazione.
w job advert = annuncio di lavoro
w vacancy = posto vacante
w apply for = candidarsi a
w applicant = candidato
w shortlist = rosa dei candidati
w requirements = requisiti
w cover letter = lettera di presentazione
w references = referenze
s I saw a job advert online = Ho visto un annuncio di lavoro online
s There's a vacancy in the sales department = C'è un posto libero nell'ufficio vendite
s Please send your CV with a cover letter = Mandate il curriculum con una lettera di presentazione
s You're on the shortlist = Sei nella rosa dei candidati
s Can you provide two references? = Può fornire due referenze?
g She applied ___ three jobs last month. | for | at, on | Apply for a job.
g Fluent English is one of the ___. | requirements | require, requirings | Requirement = requisito.
@ p17 | Contratti e condizioni | 📑 | Permanent = a tempo indeterminato. Benefits = benefit. Pay rise = aumento di stipendio.
w contract = contratto
w permanent = a tempo indeterminato
w temporary = a tempo determinato
w benefits = benefit
w holiday entitlement = ferie spettanti
w pay rise = aumento
w notice = preavviso
w probation = periodo di prova
s I've got a permanent contract = Ho un contratto a tempo indeterminato
s The job comes with good benefits = Il lavoro offre buoni benefit
s I asked for a pay rise = Ho chiesto un aumento
s The probation period is six months = Il periodo di prova è di sei mesi
s How much notice do I have to give? = Quanto preavviso devo dare?
g I'm ___ a three-month probation period. | on | at, by | Be on probation.
g She got a pay ___. | rise | raise up, rising | Pay rise (UK).
@ p18 | Compiti e responsabilità | 🧩 | Be in charge of = essere responsabile di. Deal with = occuparsi di. Report to = rispondere a (un capo).
w in charge of = responsabile di
w deal with = occuparsi di
w report to = rispondere a
w handle = gestire
w run = dirigere
w oversee = supervisionare
w coordinate = coordinare
w duties = mansioni
s I'm in charge of a team of twelve = Sono responsabile di un team di dodici persone
s She deals with customer complaints = Si occupa dei reclami dei clienti
s I report directly to the CEO = Rispondo direttamente all'amministratore delegato
s He runs three stores in Udine = Dirige tre negozi a Udine
s My main duties include training staff = Tra le mie mansioni principali c'è la formazione del personale
g Who do you report ___? | to | at, for | Report to + persona.
g I deal ___ suppliers every day. | with | at, about | Deal with.
@ p19 | Telefonate di lavoro | 📞 | I'm calling about... = chiamo per... Could you put me through to...? = può passarmi...? I'll get back to you = la richiamo.
w I'm calling about = chiamo per
w put me through = passarmi
w hold the line = resti in linea
w get back to you = ricontattarla
w extension = interno
w bad line = linea disturbata
w voicemail = segreteria
w available = disponibile
s I'm calling about your invoice = Chiamo per la sua fattura
s Could you put me through to accounts? = Può passarmi la contabilità?
s Please hold the line = Resti in linea, per favore
s I'll get back to you this afternoon = La ricontatto oggi pomeriggio
s Sorry, it's a bad line = Scusi, la linea è disturbata
g Could you put me ___ to Mr Bianchi? | through | across, over | Put through.
g I'll get back ___ you tomorrow. | to | at, with | Get back to.
@ p20 | Problemi al lavoro | 😓 | Workload = carico di lavoro. Overtime = straordinari. Understaffed = a corto di personale.
w workload = carico di lavoro
w overtime = straordinari
w stressful = stressante
w understaffed = a corto di personale
w delay = ritardo
w complain = lamentarsi
w solve = risolvere
w pressure = pressione
s My workload has doubled this year = Quest'anno il mio carico di lavoro è raddoppiato
s We're understaffed in December = A dicembre siamo a corto di personale
s It's a very stressful job = È un lavoro molto stressante
s We're under a lot of pressure = Siamo sotto molta pressione
s We need to solve this problem quickly = Dobbiamo risolvere questo problema in fretta
g We're ___ a lot of pressure. | under | on, in | Under pressure.
g I had to work ___ yesterday. | overtime | overtimes, extra time | Work overtime.
@ p21 | Collocazioni del lavoro | 🔗 | Make a decision, do business, take a break, meet a deadline, give a presentation, run a business.
w make a decision = prendere una decisione
w do business = fare affari
w take a break = fare una pausa
w meet a deadline = rispettare una scadenza
w attend a meeting = partecipare a una riunione
w give a presentation = fare una presentazione
w run a business = gestire un'attività
w make progress = fare progressi
s We need to make a decision today = Dobbiamo prendere una decisione oggi
s Let's take a short break = Facciamo una breve pausa
s We managed to meet the deadline = Siamo riusciti a rispettare la scadenza
s I have to give a presentation tomorrow = Domani devo fare una presentazione
s Her family runs a small business = La sua famiglia gestisce una piccola attività
g We ___ business with companies all over Europe. | do | make, have | Do business.
g I'm going to ___ a decision by Friday. | make | do, take a | Make a decision.
@ p22 | I soldi | 💰 | Afford = permettersi. Owe = dovere (soldi). Borrow = prendere in prestito. Lend = prestare.
w earn = guadagnare
w save = risparmiare
w spend = spendere
w afford = permettersi
w borrow = prendere in prestito
w lend = prestare
w owe = dovere (soldi)
w budget = budget
s We can't afford a new car this year = Quest'anno non possiamo permetterci una macchina nuova
s How much do I owe you? = Quanto ti devo?
s Could you lend me twenty euros? = Mi presti venti euro?
s I'm trying to save money for the holidays = Sto cercando di risparmiare per le vacanze
s We spend too much on food = Spendiamo troppo per il cibo
g Can I ___ your car tomorrow? | borrow | lend, owe | Borrow = prendere in prestito.
g We can't afford ___ abroad this year. | to go | going, go | Afford to + verbo.
@ p23 | Storia: Una giornata difficile | 📖 | Una store manager parla con il suo responsabile.
t Paolo | You look stressed, Laura. Is everything okay? = Sembri stressata, Laura. Va tutto bene?
t Laura | Not really. Two people are ill, so we're understaffed today. = Non proprio. Due persone sono malate, quindi oggi siamo a corto di personale.
q Why is the store understaffed? | two people are ill | it's a holiday, someone left
t Paolo | I'll send someone from the other store. Anything else? = Ti mando qualcuno dall'altro negozio. Altro?
t Laura | The delivery is late again. The supplier keeps delaying. = La consegna è di nuovo in ritardo. Il fornitore continua a ritardare.
q What problem is there with the supplier? | the delivery is late | the price is too high, the products are broken
t Paolo | I'll deal with the supplier myself. You focus on the customers. = Con il fornitore me ne occupo io. Tu concentrati sui clienti.
t Laura | Thanks, Paolo. That would really help. = Grazie, Paolo. Mi aiuterebbe davvero.
q Who will deal with the supplier? | Paolo | Laura, a new employee
# Grammatica chiave
> i11
> i12
> i13
> i15
@ p24 | Il passivo in tutti i tempi | 🏗️ | Is being done (adesso), has been done (finora), will be done (futuro), must be done (obbligo).
w is being repaired = è in riparazione
w has been sold = è stato venduto
w will be delivered = sarà consegnato
w must be done = deve essere fatto
w can be used = si può usare
w was being built = era in costruzione
w by = da
w yet = ancora
s The lift is being repaired = L'ascensore è in riparazione
s The house has been sold = La casa è stata venduta
s The parcel will be delivered tomorrow = Il pacco sarà consegnato domani
s This form must be signed by a parent = Questo modulo deve essere firmato da un genitore
s The bridge was being built when we visited = Il ponte era in costruzione quando l'abbiamo visitato
g The road ___ repaired at the moment. | is being | is been, has being | Passivo in corso: is being + participio.
g All the tickets ___ sold. | have been | have being, has been | Plurale + present perfect passivo.
@ p25 | Relative con la virgola | ✏️ | Le frasi relative con le virgole aggiungono informazioni extra: My brother, who lives in Milan, is a doctor. Qui non si usa that.
w who = che (persone)
w which = che (cose)
w whose = il cui
w where = dove
w when = quando
w extra information = informazione aggiuntiva
w comma = virgola
w that = che (senza virgole)
s My brother, who lives in Milan, is a doctor = Mio fratello, che vive a Milano, è medico
s Udine, which is in the north-east, is a lovely city = Udine, che si trova nel nord-est, è una bella città
s Anna, whose husband is French, speaks four languages = Anna, il cui marito è francese, parla quattro lingue
s We visited Venice, where we had a wonderful dinner = Abbiamo visitato Venezia, dove abbiamo fatto una cena splendida
s My car, which is very old, broke down again = La mia macchina, che è molto vecchia, si è guastata di nuovo
g My sister, ___ lives in London, is a lawyer. | who | that, which | Con le virgole: who (persone).
g Our flat, ___ is near the station, is small. | which | that, who | Con le virgole: which (cose).
@ p26 | Farsi fare | 🔧 | Have / get something done = far fare qualcosa a qualcun altro: I had my car serviced.
w had my car serviced = ho fatto fare il tagliando
w get my hair cut = tagliarmi i capelli
w have it repaired = farlo riparare
w get it delivered = farlo consegnare
w painted = dipinto
w checked = controllato
w cleaned = pulito
w installed = installato
s I had my car serviced last week = La settimana scorsa ho fatto fare il tagliando alla macchina
s I need to get my hair cut = Devo tagliarmi i capelli
s We're having the kitchen painted = Stiamo facendo dipingere la cucina
s You should get your eyes checked = Dovresti farti controllare la vista
s We had a new boiler installed = Abbiamo fatto installare una caldaia nuova
g I'm going to have my house ___. | painted | paint, painting | Have + oggetto + participio.
g She got her phone ___. | repaired | repair, to repair | Get + oggetto + participio.
@ p27 | Domande indirette | 🤔 | Nelle domande indirette l'ordine è quello della frase normale: Do you know where the bank is? (non where is the bank).
w do you know = sai
w can you tell me = puoi dirmi
w I wonder = mi chiedo
w I'd like to know = vorrei sapere
w if = se
w whether = se
w where = dove
w what time = a che ora
s Do you know where the station is? = Sai dov'è la stazione?
s Can you tell me what time the shop opens? = Puoi dirmi a che ora apre il negozio?
s I wonder if he's coming = Mi chiedo se verrà
s I'd like to know how much it costs = Vorrei sapere quanto costa
s Do you know whether the museum is open? = Sai se il museo è aperto?
g Can you tell me where the toilets ___? | are | are they, do | Domanda indiretta: ordine normale.
g I wonder ___ it will rain tomorrow. | if | that, what | I wonder if = mi chiedo se.
@ p28 | Verbi con preposizione | 🔩 | Molti verbi vogliono una preposizione fissa: depend on, worry about, listen to, belong to, apply for, look after.
w depend on = dipendere da
w worry about = preoccuparsi per
w listen to = ascoltare
w belong to = appartenere a
w apply for = candidarsi a
w wait for = aspettare
w look after = prendersi cura di
w look for = cercare
s It depends on the weather = Dipende dal tempo
s Don't worry about the money = Non preoccuparti dei soldi
s Who does this bag belong to? = Di chi è questa borsa?
s My mother looks after the kids on Fridays = Il venerdì mia madre si occupa dei bambini
s I'm looking for my glasses = Sto cercando gli occhiali
g We're waiting ___ the bus. | for | to, at | Wait for.
g Who will look ___ the kids while we're away? | after | up, into | Look after = prendersi cura di.
@ p29 | Storia: La nuova casa | 📖 | Due amici parlano della ristrutturazione di una casa.
t Giorgio | How's the new house? = Come va la casa nuova?
t Marta | It's being renovated at the moment. We're having the kitchen redone. = In questo momento è in ristrutturazione. Ci stiamo facendo rifare la cucina.
q What is being redone? | the kitchen | the bathroom, the garden
t Giorgio | When will it be finished? = Quando sarà finita?
t Marta | It depends on the builders. They promised it would be ready by March. = Dipende dagli operai. Hanno promesso che sarebbe stata pronta per marzo.
q When should the house be ready? | by March | by Christmas, next summer
t Giorgio | And where are you living now? = E adesso dove vivete?
t Marta | With my parents, who are very patient! = Dai miei genitori, che sono molto pazienti!
q Where is Marta living now? | with her parents | in a hotel, in the new house
# Opinioni e discussioni
> i5
> i6
@ p30 | D'accordo o no | 🤝 | I totally agree = sono completamente d'accordo. I see what you mean, but... = capisco cosa intendi, ma... That's a good point = giusta osservazione.
w I totally agree = sono completamente d'accordo
w exactly = esatto
w that's a good point = giusta osservazione
w I see what you mean = capisco cosa intendi
w I'm not so sure = non ne sono così sicuro
w I don't think so = non credo
w absolutely = assolutamente
w to be honest = a dire il vero
s I totally agree with you = Sono completamente d'accordo con te
s That's a good point = È una giusta osservazione
s I see what you mean, but it's too expensive = Capisco cosa intendi, ma è troppo caro
s I'm not so sure about that = Non ne sono così sicuro
s To be honest, I don't like the idea = A dire il vero l'idea non mi piace
g I see what you ___, but I disagree. | mean | meaning, means | I see what you mean.
g I'm not so ___ about that. | sure | certainly, secure | Not so sure.
@ p31 | Dare consigli | 💬 | If I were you, I'd... = se fossi in te... You'd better = faresti meglio a. Why don't you...? = perché non...?
w if I were you = se fossi in te
w you'd better = faresti meglio a
w why don't you = perché non
w I'd recommend = consiglierei
w ought to = dovresti
w it's worth = vale la pena
w advice = consiglio
w suggestion = suggerimento
s If I were you, I'd take the job = Se fossi in te, accetterei il lavoro
s You'd better leave now or you'll be late = Faresti meglio a partire ora o farai tardi
s Why don't you ask your boss? = Perché non chiedi al tuo capo?
s It's worth visiting the castle = Vale la pena visitare il castello
s Can I give you some advice? = Posso darti un consiglio?
g You'd better ___ a coat. | take | to take, taking | You'd better + verbo base.
g It's worth ___ the museum. | visiting | to visit, visit | It's worth + -ing.
@ p32 | Convincere | 🗣️ | Persuade = convincere. The main advantage is... = il vantaggio principale è... It's worth it = ne vale la pena.
w convince = convincere
w persuade = persuadere
w advantage = vantaggio
w disadvantage = svantaggio
w benefit = beneficio
w worth it = ne vale la pena
w argue = sostenere
w point = punto
s The main advantage is the price = Il vantaggio principale è il prezzo
s I managed to persuade my wife = Sono riuscito a convincere mia moglie
s It's expensive, but it's worth it = È caro, ma ne vale la pena
s One disadvantage is the distance = Uno svantaggio è la distanza
s He argued that we needed more staff = Ha sostenuto che ci serviva più personale
g She persuaded me ___ the course. | to take | taking, take | Persuade someone to + verbo.
g One of the ___ is the long journey. | disadvantages | disadvantage, disadvantaged | One of the + plurale.
@ p33 | Phrasal verbs di tutti i giorni | 🧩 | Find out = scoprire, turn up = presentarsi, pick up = andare a prendere, set off = partire, carry on = continuare, put up with = sopportare.
w find out = scoprire
w turn up = presentarsi
w pick up = andare a prendere
w set off = partire
w look up = cercare (una parola)
w carry on = continuare
w give back = restituire
w put up with = sopportare
s I'll pick you up at seven = Passo a prenderti alle sette
s We set off early in the morning = Siamo partiti la mattina presto
s He turned up an hour late = Si è presentato con un'ora di ritardo
s Carry on, I'm listening = Continua, ti ascolto
s I can't put up with this noise = Non sopporto questo rumore
g Can you pick the kids ___ from school? | up | on, off | Pick up = andare a prendere.
g Look the word ___ in the dictionary. | up | for, at | Look up = cercare (sul dizionario).
@ p34 | Phrasal verbs del lavoro | 🗂️ | Sort out = sistemare, call off = annullare, fill in = compilare, hand in = consegnare, take over = subentrare, run into = imbattersi in.
w sort out = sistemare
w call off = annullare
w fill in = compilare
w hand in = consegnare
w take over = subentrare
w run into = imbattersi in
w back up = fare il backup
w set up = avviare
s Can you sort out the problem? = Puoi sistemare il problema?
s The meeting was called off = La riunione è stata annullata
s Please fill in this form = Per favore compila questo modulo
s She's taking over my job next month = Il mese prossimo prende il mio posto
s We ran into some problems = Abbiamo incontrato qualche problema
g The match was called ___ because of the rain. | off | out, up | Call off = annullare.
g Please hand ___ your reports by Friday. | in | at, off | Hand in = consegnare.
@ p35 | Preferenze | ⚖️ | I'd rather = preferirei. Do you fancy...? = ti va...? I don't mind = per me è uguale. It's up to you = decidi tu.
w I'd rather = preferirei
w fancy = avere voglia di
w I don't mind = per me è uguale
w it's up to you = decidi tu
w either = l'uno o l'altro
w whichever = qualunque
w I'd prefer = preferirei
w instead = invece
s Do you fancy going out tonight? = Ti va di uscire stasera?
s I'd rather stay in = Preferirei restare a casa
s I don't mind, it's up to you = Per me è uguale, decidi tu
s Either is fine = Va bene l'uno o l'altro
s Let's have fish instead = Prendiamo il pesce invece
g Do you fancy ___ a film? | watching | to watch, watch | Fancy + -ing.
g I'd rather ___ at home. | stay | to stay, staying | Would rather + verbo base.
@ p36 | Deve essere, non può essere | 🕵️ | Deduzioni: must be (sicuro di sì), might / could be (forse), can't be (sicuro di no).
w must be = deve essere
w might be = potrebbe essere
w could be = potrebbe essere
w can't be = non può essere
w sure = sicuro
w guess = indovinare
w evidence = prova
w obviously = ovviamente
s He must be tired, he worked all night = Dev'essere stanco, ha lavorato tutta la notte
s She might be at the gym = Potrebbe essere in palestra
s That can't be true! = Non può essere vero!
s It could be a mistake = Potrebbe essere un errore
s They must be on holiday, the house is dark = Devono essere in vacanza, la casa è al buio
g The lights are off. They ___ be out. | must | can't, mustn't | Deduzione quasi certa: must.
g He's only twenty. He ___ be the director! | can't | mustn't, must | Sicuro di no: can't.
@ p37 | Storia: Dove andiamo in vacanza? | 📖 | Una coppia discute la meta delle vacanze.
t Luca | Do you fancy going to Greece this summer? = Ti va di andare in Grecia quest'estate?
t Elisa | I'd rather go somewhere cooler. It's always boiling in August. = Preferirei andare in un posto più fresco. Ad agosto fa sempre un caldo bestiale.
q Why doesn't Elisa want to go to Greece? | it's too hot | it's too expensive, it's too far
t Luca | I see what you mean. What about Scotland? = Capisco cosa intendi. E la Scozia?
t Elisa | That's a good point. It's beautiful, and the kids would love the castles. = Giusta osservazione. È bellissima, e ai bambini piacerebbero i castelli.
q What would the kids love? | the castles | the beaches, the food
t Luca | The only disadvantage is the rain. = L'unico svantaggio è la pioggia.
t Elisa | I don't mind the rain. Let's look up some flights! = La pioggia non mi dà fastidio. Cerchiamo qualche volo!
q What do they decide to do? | look for flights | go to Greece, stay at home
`);
