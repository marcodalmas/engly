// Contenuti dei corsi. Ogni lezione:
// id, t (titolo), ic (icona), tip (spiegazione in italiano)
// w: parole  [inglese, italiano, emoji opzionale]
// s: frasi   [inglese, italiano]
// g: grammatica [frase con ___, risposta, [errate], spiegazione]
// Per aggiungere lezioni basta seguire lo stesso schema.

const COURSES = [
{
  id: "junior", name: "Junior", age: "6–8 anni", kids: true, color: "#ff8a3d",
  desc: "Parole con immagini e audio, niente da scrivere.",
  units: [
    { t: "Primi passi", lessons: [
      { id: "j1", t: "Ciao!", ic: "👋",
        tip: "Per salutare si dice hello. Al mattino good morning, la sera good night. Per ringraziare thank you.",
        w: [["hello","ciao","👋"],["good morning","buongiorno","🌅"],["good night","buonanotte","🌙"],["thank you","grazie","🙏"],["yes","sì","👍"],["no","no","👎"]],
        s: [["Hello, my name is Tom","Ciao, mi chiamo Tom"],["Good morning, Mum","Buongiorno, mamma"],["Thank you, Dad","Grazie, papà"]] },
      { id: "j2", t: "I colori", ic: "🎨",
        tip: "In inglese il colore va prima della cosa: a red apple = una mela rossa.",
        w: [["red","rosso","🔴"],["blue","blu","🔵"],["green","verde","🟢"],["yellow","giallo","🟡"],["orange","arancione","🟠"],["purple","viola","🟣"],["black","nero","⚫"],["white","bianco","⚪"]],
        s: [["The apple is red","La mela è rossa"],["I like blue","Mi piace il blu"],["The sun is yellow","Il sole è giallo"]] },
      { id: "j3", t: "I numeri", ic: "🔢",
        tip: "Per dire l'età si usa il verbo essere: I am six = ho sei anni.",
        w: [["one","uno","1️⃣"],["two","due","2️⃣"],["three","tre","3️⃣"],["four","quattro","4️⃣"],["five","cinque","5️⃣"],["six","sei","6️⃣"],["seven","sette","7️⃣"],["eight","otto","8️⃣"],["nine","nove","9️⃣"],["ten","dieci","🔟"]],
        s: [["I am six","Ho sei anni"],["I have two cats","Ho due gatti"],["Three red apples","Tre mele rosse"]] },
      { id: "j4", t: "Gli animali", ic: "🐶",
        tip: "Davanti a un animale si mette a: a dog, a cat. Se sono tanti si aggiunge -s: two dogs.",
        w: [["dog","cane","🐶"],["cat","gatto","🐱"],["fish","pesce","🐟"],["bird","uccello","🐦"],["horse","cavallo","🐴"],["cow","mucca","🐮"],["turtle","tartaruga","🐢"],["rabbit","coniglio","🐰"]],
        s: [["I have a dog","Ho un cane"],["The turtle is green","La tartaruga è verde"],["The cat is black","Il gatto è nero"]] }
    ]},
    { t: "La mia casa", lessons: [
      { id: "j5", t: "La famiglia", ic: "🏡",
        tip: "My vuol dire mio o mia: my mum, my dad, my sister.",
        w: [["mum","mamma","👩"],["dad","papà","👨"],["brother","fratello","👦"],["sister","sorella","👧"],["grandma","nonna","👵"],["grandpa","nonno","👴"],["baby","bebè","👶"]],
        s: [["This is my mum","Questa è la mia mamma"],["I love my grandma","Voglio bene alla mia nonna"],["My brother is big","Mio fratello è grande"]] },
      { id: "j6", t: "Il cibo", ic: "🍎",
        tip: "Per dire che una cosa ti piace: I like pizza. Per chiedere: I want milk, please.",
        w: [["apple","mela","🍎"],["banana","banana","🍌"],["bread","pane","🍞"],["milk","latte","🥛"],["pizza","pizza","🍕"],["cake","torta","🍰"],["water","acqua","💧"],["ice cream","gelato","🍦"]],
        s: [["I like pizza","Mi piace la pizza"],["I want milk, please","Voglio il latte, per favore"],["The cake is yummy","La torta è buonissima"]] },
      { id: "j7", t: "Il corpo", ic: "👀",
        tip: "Touch your nose = tocca il naso. Your vuol dire tuo.",
        w: [["eyes","occhi","👀"],["ear","orecchio","👂"],["nose","naso","👃"],["mouth","bocca","👄"],["hand","mano","✋"],["foot","piede","🦶"],["tooth","dente","🦷"]],
        s: [["Touch your nose","Tocca il naso"],["I have two hands","Ho due mani"],["Open your mouth","Apri la bocca"]] },
      { id: "j8", t: "I giochi", ic: "🧸",
        tip: "Let's play! vuol dire giochiamo! Where is...? vuol dire dov'è...?",
        w: [["ball","palla","⚽"],["teddy bear","orsetto","🧸"],["car","macchinina","🚗"],["kite","aquilone","🪁"],["robot","robot","🤖"],["book","libro","📚"],["bike","bici","🚲"]],
        s: [["Let's play","Giochiamo"],["Where is my ball?","Dov'è la mia palla?"],["I have a red bike","Ho una bici rossa"]] }
    ]}
  ]
},
{
  id: "school", name: "Scuola", age: "8–13 anni", color: "#7b5cff",
  desc: "L'inglese della scuola primaria e media.",
  units: [
    { t: "In classe", lessons: [
      { id: "s1", t: "In classe", ic: "🏫",
        tip: "This e that per una cosa sola, these e those per più cose. Your = tuo o vostro.",
        w: [["pencil","matita","✏️"],["pen","penna","🖊️"],["rubber","gomma"],["ruler","righello","📏"],["schoolbag","zaino","🎒"],["desk","banco"],["teacher","insegnante"],["notebook","quaderno","📓"]],
        s: [["Open your books, please","Aprite i libri, per favore"],["Can I go to the toilet?","Posso andare in bagno?"],["I don't understand","Non capisco"],["Can you repeat, please?","Puoi ripetere, per favore?"]],
        g: [["___ is my pencil.","This",["These","Those"],"This si usa per una cosa sola vicina a te."],["Open ___ book, please.","your",["you","yours"],"Your va davanti a un nome: your book."]] },
      { id: "s2", t: "Le materie", ic: "📚",
        tip: "Con i giorni della settimana si usa on: on Monday. Favourite = preferito.",
        w: [["maths","matematica"],["science","scienze"],["history","storia"],["geography","geografia"],["art","arte"],["music","musica"],["PE","educazione fisica"],["English","inglese"]],
        s: [["My favourite subject is art","La mia materia preferita è arte"],["We have maths on Monday","Abbiamo matematica il lunedì"],["I'm good at music","Sono brava in musica"]],
        g: [["We have science ___ Tuesday.","on",["in","at"],"Con i giorni della settimana si usa on."],["She is good ___ maths.","at",["in","on"],"Essere bravo in qualcosa: good at."]] },
      { id: "s3", t: "Giorni e mesi", ic: "📅",
        tip: "Giorni e mesi in inglese si scrivono sempre con la maiuscola. Con i mesi si usa in: in May.",
        w: [["Monday","lunedì"],["Tuesday","martedì"],["Wednesday","mercoledì"],["Thursday","giovedì"],["Friday","venerdì"],["Saturday","sabato"],["Sunday","domenica"],["weekend","fine settimana"]],
        s: [["Today is Friday","Oggi è venerdì"],["My birthday is in May","Il mio compleanno è a maggio"],["See you on Monday","Ci vediamo lunedì"]],
        g: [["My birthday is ___ June.","in",["on","at"],"Con i mesi si usa in."],["See you ___ Saturday!","on",["in","at"],"Con i giorni si usa on."]] },
      { id: "s4", t: "Il verbo essere", ic: "🙋",
        tip: "I am, you are, he/she/it is, we are, they are. Nelle domande il verbo va prima: Are you ready? Attenzione: avere fame si dice to be hungry.",
        w: [["I am","io sono"],["you are","tu sei"],["he is","lui è"],["she is","lei è"],["we are","noi siamo"],["they are","loro sono"]],
        s: [["I am ten years old","Ho dieci anni"],["She is my best friend","Lei è la mia migliore amica"],["We are at school","Siamo a scuola"]],
        g: [["They ___ my friends.","are",["is","am"],"Con they si usa are."],["I ___ hungry.","am",["have","are"],"Avere fame = to be hungry: I am hungry."],["___ you ready?","Are",["Is","Am"],"Nelle domande il verbo essere va prima del soggetto."]] }
    ]},
    { t: "Io e gli altri", lessons: [
      { id: "s5", t: "Have got", ic: "🎒",
        tip: "Have got vuol dire avere (possedere). Con he, she, it diventa has got.",
        w: [["a sister","una sorella"],["blue eyes","occhi azzurri"],["long hair","capelli lunghi"],["a pet","un animale domestico"],["a new bike","una bici nuova"],["a cold","il raffreddore"]],
        s: [["I have got a brother","Ho un fratello"],["She has got long hair","Lei ha i capelli lunghi"],["Have you got a pet?","Hai un animale domestico?"]],
        g: [["He ___ got a new bike.","has",["have","is"],"Con he, she, it si usa has got."],["___ you got a pencil?","Have",["Has","Do"],"Nelle domande: Have you got...?"]] },
      { id: "s6", t: "Can", ic: "🤸",
        tip: "Can = sapere o potere. Dopo can il verbo resta semplice, senza -s: she can swim. Negativo: can't.",
        w: [["swim","nuotare"],["run","correre"],["jump","saltare"],["sing","cantare"],["dance","ballare"],["ride a bike","andare in bici"],["climb","arrampicarsi"]],
        s: [["I can swim","So nuotare"],["Can you ride a bike?","Sai andare in bici?"],["My dog can't climb","Il mio cane non sa arrampicarsi"]],
        g: [["She can ___ very fast.","run",["runs","running"],"Dopo can il verbo resta alla forma base."],["I ___ sing, but I can dance.","can't",["can","don't"],"Can't è il negativo di can."]] },
      { id: "s7", t: "La mia giornata", ic: "🔁",
        tip: "Present simple: con he, she, it si aggiunge -s (she plays). Negativo con don't / doesn't, domande con do / does.",
        w: [["get up","alzarsi"],["have breakfast","fare colazione"],["go to school","andare a scuola"],["do homework","fare i compiti"],["watch TV","guardare la TV"],["go to bed","andare a letto"]],
        s: [["I get up at seven","Mi alzo alle sette"],["She goes to school by bus","Lei va a scuola in autobus"],["We don't watch TV in the morning","Non guardiamo la TV la mattina"]],
        g: [["He ___ football every day.","plays",["play","playing"],"Con he, she, it si aggiunge -s."],["I ___ like broccoli.","don't",["doesn't","not"],"Con I, you, we, they il negativo è don't."],["___ she like music?","Does",["Do","Is"],"Con he, she, it la domanda inizia con Does."]] },
      { id: "s8", t: "La casa", ic: "🏠",
        tip: "There is = c'è (una cosa), there are = ci sono (più cose). Preposizioni: in, on, under, next to.",
        w: [["kitchen","cucina"],["bedroom","camera da letto"],["bathroom","bagno"],["garden","giardino"],["living room","soggiorno"],["table","tavolo"],["chair","sedia"]],
        s: [["There is a cat in the garden","C'è un gatto in giardino"],["There are two bedrooms","Ci sono due camere da letto"],["Is there a park near your house?","C'è un parco vicino a casa tua?"]],
        g: [["There ___ three chairs.","are",["is","be"],"Con più cose si usa there are."],["The ball is ___ the table.","under",["of","to"],"Under = sotto."]] }
    ]}
  ]
},
{
  id: "basic", name: "Principiante", age: "A1–A2", color: "#13a37f",
  desc: "Le basi per presentarsi, viaggiare e cavarsela.",
  units: [
    { t: "Primi contatti", lessons: [
      { id: "b1", t: "Presentarsi", ic: "🤝",
        tip: "I'm è la forma breve di I am. Per dire da dove vieni: I'm from Italy. Per la domanda: Where are you from?",
        w: [["name","nome"],["surname","cognome"],["nice to meet you","piacere di conoscerti"],["I live in","abito a"],["job","lavoro"],["married","sposato"]],
        s: [["My name is Anna","Mi chiamo Anna"],["I'm from Italy","Vengo dall'Italia"],["I live in Udine","Abito a Udine"],["Nice to meet you","Piacere di conoscerti"]],
        g: [["Where ___ you from?","are",["is","do"],"Where are you from? = di dove sei?"],["I ___ from Italy.","am",["is","are"],"Con I si usa am."]] },
      { id: "b2", t: "Numeri e orari", ic: "🕐",
        tip: "Half past seven = sette e mezza; quarter to eight = otto meno un quarto. Con gli orari si usa at.",
        w: [["twelve","dodici"],["twenty","venti"],["thirty","trenta"],["hundred","cento"],["o'clock","in punto"],["half past","e mezza"],["quarter to","meno un quarto"]],
        s: [["It's half past seven","Sono le sette e mezza"],["What time is it?","Che ore sono?"],["The train leaves at ten o'clock","Il treno parte alle dieci in punto"]],
        g: [["The meeting is ___ nine o'clock.","at",["on","in"],"Con gli orari si usa at."]] },
      { id: "b3", t: "Al ristorante", ic: "🍽️",
        tip: "I'd like (I would like) è il modo gentile per dire vorrei. An si usa davanti a vocale: an apple, ma a glass.",
        w: [["menu","menù"],["bill","conto"],["a table for two","un tavolo per due"],["starter","antipasto"],["main course","piatto principale"],["dessert","dolce"]],
        s: [["Can I have the bill, please?","Posso avere il conto, per favore?"],["A table for two, please","Un tavolo per due, per favore"],["I'd like a coffee","Vorrei un caffè"]],
        g: [["I'd like ___ glass of water.","a",["an","any"],"A davanti a consonante, an davanti a vocale."],["Could I ___ the menu, please?","have",["having","has"],"Dopo could il verbo resta alla forma base."]] },
      { id: "b4", t: "Fare shopping", ic: "🛍️",
        tip: "How much is...? per una cosa, How much are...? per più cose. Si dice pay by card ma pay in cash.",
        w: [["how much","quanto"],["size","taglia"],["cheap","economico"],["expensive","caro"],["receipt","scontrino"],["cash","contanti"]],
        s: [["How much is this?","Quanto costa questo?"],["Can I pay by card?","Posso pagare con la carta?"],["It's too expensive","È troppo caro"]],
        g: [["How much ___ these shoes?","are",["is","does"],"Shoes è plurale: How much are...?"],["Can I pay ___ cash?","in",["on","at"],"Pay in cash, pay by card."]] }
    ]},
    { t: "In giro", lessons: [
      { id: "b5", t: "In viaggio", ic: "✈️",
        tip: "Delayed = in ritardo. Reservation = prenotazione. Per chiedere dove si trova qualcosa: Where is...?",
        w: [["airport","aeroporto"],["ticket","biglietto"],["passport","passaporto"],["luggage","bagagli"],["platform","binario"],["delay","ritardo"]],
        s: [["Where is the station?","Dov'è la stazione?"],["My flight is delayed","Il mio volo è in ritardo"],["I have a reservation","Ho una prenotazione"]],
        g: [["Is there a bus ___ the airport?","to",["at","in"],"Per indicare la destinazione si usa to."]] },
      { id: "b6", t: "Indicazioni", ic: "🗺️",
        tip: "Turn left / turn right = gira a sinistra / a destra. Go straight on = vai dritto. Opposite = di fronte a (senza of).",
        w: [["left","sinistra"],["right","destra"],["straight on","dritto"],["near","vicino"],["far","lontano"],["next to","accanto a"],["opposite","di fronte a"]],
        s: [["Turn left at the bank","Gira a sinistra alla banca"],["Go straight on","Vai dritto"],["Is it far from here?","È lontano da qui?"]],
        g: [["The bank is ___ the supermarket.","opposite",["of","to"],"Opposite non vuole preposizioni: opposite the supermarket."]] },
      { id: "b7", t: "La giornata", ic: "🌞",
        tip: "Gli avverbi di frequenza (always, usually, never) vanno prima del verbo, ma dopo il verbo essere: I am never late.",
        w: [["wake up","svegliarsi"],["shower","doccia"],["lunch","pranzo"],["dinner","cena"],["usually","di solito"],["always","sempre"],["never","mai"]],
        s: [["I usually have lunch at one","Di solito pranzo all'una"],["She always works on Saturday","Lei lavora sempre il sabato"],["I never drink coffee at night","Non bevo mai caffè la sera"]],
        g: [["He ___ to work by car.","goes",["go","going"],"Con he, she, it: goes."],["I ___ late.","am never",["never am","never is"],"Never va dopo il verbo essere."]] },
      { id: "b8", t: "Il passato", ic: "🕰️",
        tip: "Past simple: molti verbi aggiungono -ed (worked), altri sono irregolari (go → went, buy → bought). Domande con did.",
        w: [["yesterday","ieri"],["last week","la settimana scorsa"],["went","sono andato"],["saw","ho visto"],["bought","ho comprato"],["ago","fa"]],
        s: [["I went to London last year","Sono andato a Londra l'anno scorso"],["We bought a new car","Abbiamo comprato una macchina nuova"],["It was a great day","È stata una giornata fantastica"]],
        g: [["Yesterday I ___ my friends.","met",["meet","meeted"],"Meet è irregolare: meet → met."],["___ you see the film?","Did",["Do","Were"],"Le domande al passato iniziano con did."]] }
    ]}
  ]
},
{
  id: "inter", name: "Intermedio", age: "B1–B2", color: "#2f6bff",
  desc: "Tempi verbali, ipotesi, opinioni e phrasal verbs.",
  units: [
    { t: "Esperienze", lessons: [
      { id: "i1", t: "Present perfect", ic: "✅",
        tip: "Si usa per esperienze e azioni che arrivano fino a oggi. Since + momento (since 2015), for + durata (for ten years). Yet nelle negative e domande.",
        w: [["ever","mai (domande)"],["already","già"],["yet","ancora"],["just","appena"],["since","da (un momento)"],["for","da (una durata)"]],
        s: [["Have you ever been to New York?","Sei mai stato a New York?"],["I've already finished the report","Ho già finito il report"],["We have lived here for ten years","Viviamo qui da dieci anni"]],
        g: [["I have worked here ___ 2015.","since",["for","from"],"Since + momento preciso; for + durata."],["She hasn't called ___.","yet",["already","just"],"Yet nelle frasi negative, a fine frase."],["I ___ to Paris three times.","have been",["have gone","am been"],"Have been = ci sono stato e sono tornato."]] },
      { id: "i2", t: "Passato in corso", ic: "⏳",
        tip: "Past continuous (was/were + -ing) per un'azione in corso nel passato, interrotta da una al past simple: I was driving when you called.",
        w: [["while","mentre"],["when","quando"],["suddenly","all'improvviso"],["happened","è successo"],["meanwhile","nel frattempo"]],
        s: [["I was driving when you called","Stavo guidando quando hai chiamato"],["It was raining all day","Ha piovuto tutto il giorno"],["What happened?","Cos'è successo?"]],
        g: [["While I ___ dinner, the phone rang.","was cooking",["cook","am cooking"],"Azione in corso nel passato: was + -ing."],["She ___ when I arrived.","was sleeping",["is sleeping","sleeps"],"Azione in corso interrotta da un'altra."]] },
      { id: "i3", t: "Il futuro", ic: "🔮",
        tip: "Will per decisioni prese sul momento e previsioni; going to per piani e previsioni basate su ciò che vedi; present continuous per appuntamenti fissati.",
        w: [["plan","piano"],["probably","probabilmente"],["definitely","sicuramente"],["tomorrow","domani"],["next year","l'anno prossimo"]],
        s: [["I'm going to visit my parents","Andrò a trovare i miei genitori"],["It will probably rain tomorrow","Domani probabilmente pioverà"],["I'm meeting Sarah at eight","Vedo Sarah alle otto"]],
        g: [["Look at those clouds! It ___ rain.","is going to",["will to","goes to"],"Going to per previsioni basate su ciò che vedi."],["I'm tired. I think I ___ go to bed.","will",["am","going"],"Will per decisioni prese sul momento."]] }
    ]},
    { t: "Ipotesi e opinioni", lessons: [
      { id: "i4", t: "Condizionali", ic: "🤔",
        tip: "Zero: verità generali (if you heat ice, it melts). Primo: possibile (if it rains, we'll stay). Secondo: ipotetico (if I had time, I would travel). Con I si usa were: if I were you.",
        w: [["if","se"],["unless","a meno che"],["would","-rei (condizionale)"],["in case","nel caso"],["otherwise","altrimenti"]],
        s: [["If it rains, we'll stay at home","Se piove, restiamo a casa"],["If I had more time, I would travel more","Se avessi più tempo, viaggerei di più"],["I wouldn't do that if I were you","Non lo farei se fossi in te"]],
        g: [["If I ___ rich, I would buy a boat.","were",["am","will be"],"Secondo condizionale: if + past simple (were)."],["If you heat ice, it ___.","melts",["would melt","melted"],"Zero conditional: presente + presente."]] },
      { id: "i5", t: "Phrasal verbs", ic: "🧩",
        tip: "Verbo + particella cambia significato: give up = rinunciare, put off = rimandare, run out of = finire. Look forward to vuole -ing.",
        w: [["give up","rinunciare"],["look forward to","non vedere l'ora di"],["find out","scoprire"],["put off","rimandare"],["run out of","finire (esaurire)"],["turn down","rifiutare"]],
        s: [["I'm looking forward to seeing you","Non vedo l'ora di vederti"],["We've run out of milk","Abbiamo finito il latte"],["Don't give up","Non mollare"]],
        g: [["They put the meeting ___ until Friday.","off",["out","up"],"Put off = rimandare."],["I get on well ___ my colleagues.","with",["to","at"],"Get on with = andare d'accordo con."]] },
      { id: "i6", t: "Dare opinioni", ic: "💬",
        tip: "Agree with someone. Although + frase intera; however inizia una nuova frase; despite + nome.",
        w: [["in my opinion","secondo me"],["I agree","sono d'accordo"],["I disagree","non sono d'accordo"],["however","tuttavia"],["although","sebbene"],["it depends","dipende"]],
        s: [["In my opinion, it's a good idea","Secondo me è una buona idea"],["I see your point, but I disagree","Capisco il tuo punto, ma non sono d'accordo"],["It depends on the price","Dipende dal prezzo"]],
        g: [["I agree ___ you.","with",["to","at"],"Agree with someone."],["___ it was expensive, we bought it.","Although",["However","Despite"],"Although + frase intera."]] },
      { id: "i7", t: "Verbi modali", ic: "⚖️",
        tip: "Mustn't = è vietato; don't have to = non è necessario. Should = consiglio. Might = possibilità. Must anche per deduzioni.",
        w: [["must","dovere"],["have to","dovere (obbligo)"],["should","dovresti"],["might","potrebbe"],["mustn't","non devi"],["don't have to","non è necessario"]],
        s: [["You should see a doctor","Dovresti andare dal medico"],["We don't have to wear a tie","Non è necessario mettere la cravatta"],["It might be late","Potrebbe essere tardi"]],
        g: [["You ___ smoke here. It's forbidden.","mustn't",["don't have to","shouldn't to"],"Mustn't = divieto."],["She ___ be at home, the lights are on.","must",["should to","has"],"Must per una deduzione quasi certa."]] },
      { id: "i8", t: "Paragoni", ic: "📏",
        tip: "Aggettivi corti: -er / the -est (cheaper, the cheapest). Lunghi: more / the most. Irregolari: good, better, the best; bad, worse, the worst.",
        w: [["bigger","più grande"],["more expensive","più caro"],["the best","il migliore"],["worse","peggiore"],["than","di (nei paragoni)"],["as tall as","alto quanto"]],
        s: [["This hotel is cheaper than the other one","Questo hotel è più economico dell'altro"],["It's the best pizza in town","È la pizza migliore della città"],["He is as tall as his father","È alto quanto suo padre"]],
        g: [["Today is ___ than yesterday.","hotter",["more hot","hoter"],"Hot → hotter (raddoppia la consonante)."],["This is the ___ film I've ever seen.","worst",["baddest","worse"],"Bad, worse, the worst."]] }
    ]}
  ]
},
{
  id: "work", name: "Lavoro", age: "Business English", color: "#0f4c81",
  desc: "Email, call, riunioni, retail, KPI, negoziazione e colloqui.",
  units: [
    { t: "Comunicare in ufficio", lessons: [
      { id: "w1", t: "Small talk", ic: "☕",
        tip: "Catch up = aggiornarsi. By the way = a proposito. Busy = impegnato. How was...? per chiedere com'è andato qualcosa.",
        w: [["colleague","collega"],["catch up","aggiornarsi"],["busy","impegnato"],["by the way","a proposito"],["trip","viaggio"],["nice to see you again","che piacere rivederti"]],
        s: [["How was your trip?","Com'è andato il viaggio?"],["Let's catch up next week","Aggiorniamoci la prossima settimana"],["It's been a busy month","È stato un mese impegnativo"]],
        g: [["How ___ your weekend?","was",["were","did"],"Weekend è singolare: How was...?"]] },
      { id: "w2", t: "Email", ic: "📧",
        tip: "Look forward to + -ing. By = entro (scadenza), until = fino a (durata). Please find attached = in allegato trova.",
        w: [["regarding","riguardo a"],["attached","in allegato"],["kind regards","cordiali saluti"],["follow up","dare seguito"],["reminder","promemoria"],["as soon as possible","il prima possibile"]],
        s: [["Please find attached the report","In allegato trova il report"],["I'm writing regarding your order","Le scrivo riguardo al suo ordine"],["I look forward to hearing from you","Resto in attesa di un suo riscontro"]],
        g: [["I look forward to ___ from you.","hearing",["hear","heard"],"Look forward to + forma in -ing."],["Could you send me the file ___ Friday?","by",["until","since"],"By = entro una scadenza."]] },
      { id: "w3", t: "Telefonate e call", ic: "📞",
        tip: "You're on mute = sei in muto. Speak up = parla più forte. Put someone through = passare qualcuno al telefono.",
        w: [["hold on","attenda"],["you're on mute","sei in muto"],["call back","richiamare"],["share my screen","condividere lo schermo"],["connection","connessione"],["put you through","passarle la chiamata"]],
        s: [["Sorry, you're on mute","Scusa, sei in muto"],["Can I call you back later?","Posso richiamarti più tardi?"],["Let me share my screen","Fammi condividere lo schermo"]],
        g: [["I'll put you ___ to the sales manager.","through",["across","over"],"Put through = passare la chiamata."],["Could you speak ___, please? I can't hear you.","up",["out","on"],"Speak up = parlare più forte."]] },
      { id: "w4", t: "Riunioni", ic: "🗓️",
        tip: "Agenda = ordine del giorno, minutes = verbale, action points = cose da fare. Responsible for qualcosa.",
        w: [["agenda","ordine del giorno"],["minutes","verbale"],["action points","azioni da fare"],["deadline","scadenza"],["postpone","rinviare"],["wrap up","concludere"]],
        s: [["Let's go through the agenda","Vediamo l'ordine del giorno"],["Can we move the meeting to Thursday?","Possiamo spostare la riunione a giovedì?"],["Let's wrap up","Concludiamo"]],
        g: [["Who is responsible ___ the minutes?","for",["of","to"],"Responsible for qualcosa."],["The meeting has been postponed ___ next week.","until",["since","for"],"Until = fino a."]] }
    ]},
    { t: "Retail e numeri", lessons: [
      { id: "w5", t: "Il negozio", ic: "🏬",
        tip: "Footfall = ingressi in negozio. Conversion rate = acquirenti diviso visitatori. Out of stock = esaurito. Go up / go down = salire / scendere.",
        w: [["store manager","responsabile del punto vendita"],["footfall","ingressi"],["conversion rate","tasso di conversione"],["average ticket","scontrino medio"],["stock","giacenza"],["shelf","scaffale"],["checkout","cassa"]],
        s: [["Footfall was up ten percent this week","Gli ingressi sono aumentati del dieci per cento questa settimana"],["This item is out of stock","Questo articolo è esaurito"],["The average ticket is thirty euros","Lo scontrino medio è di trenta euro"]],
        g: [["Sales went ___ by five percent.","up",["on","over"],"Go up = aumentare."],["Conversion rate is buyers divided ___ visitors.","by",["for","to"],"Divided by = diviso."]] },
      { id: "w6", t: "Franchising", ic: "🤝",
        tip: "Franchisor = affiliante, franchisee = affiliato. Each + verbo al singolare: each franchisee has.",
        w: [["franchisor","affiliante"],["franchisee","affiliato"],["royalties","royalty"],["entry fee","diritto d'ingresso"],["network","rete"],["territory","territorio"],["operations manual","manuale operativo"]],
        s: [["The franchisee pays a monthly royalty","L'affiliato paga una royalty mensile"],["We are expanding the network in Spain","Stiamo espandendo la rete in Spagna"],["The contract lasts five years","Il contratto dura cinque anni"]],
        g: [["Each franchisee ___ to follow the operations manual.","has",["have","having"],"Each + verbo al singolare."],["We opened ten new stores ___ 2026.","in",["on","at"],"Con gli anni si usa in."]] },
      { id: "w7", t: "Numeri e KPI", ic: "📈",
        tip: "Rise / increase by + variazione (by 3%). From... to... per valore iniziale e finale. Like-for-like = a parità di perimetro.",
        w: [["revenue","fatturato"],["margin","margine"],["profit","utile"],["forecast","previsione"],["year on year","anno su anno"],["like-for-like","a parità di perimetro"],["ahead of budget","sopra il budget"]],
        s: [["Revenue increased by eight percent","Il fatturato è aumentato dell'otto per cento"],["Like-for-like sales are flat","Le vendite a parità di perimetro sono stabili"],["We are ahead of budget","Siamo sopra il budget"]],
        g: [["Sales rose ___ 3% compared to last year.","by",["of","at"],"Rise by + percentuale di variazione."],["Margins fell ___ 12% to 10%.","from",["of","at"],"From... to... = da... a..."]] }
    ]},
    { t: "Leadership e carriera", lessons: [
      { id: "w8", t: "Presentazioni", ic: "📊",
        tip: "Let's move on = passiamo oltre. To sum up = per riassumere. Start by + -ing.",
        w: [["overview","panoramica"],["as you can see","come potete vedere"],["to sum up","per riassumere"],["key takeaway","messaggio chiave"],["chart","grafico"],["any questions?","domande?"]],
        s: [["Let me give you a quick overview","Vi do una rapida panoramica"],["As you can see from this chart","Come potete vedere da questo grafico"],["To sum up, we need more staff","Per riassumere, ci serve più personale"]],
        g: [["Let's move ___ to the next slide.","on",["in","at"],"Move on = passare oltre."],["I'd like to start ___ thanking you all.","by",["to","of"],"Start by + -ing."]] },
      { id: "w9", t: "Negoziazione", ic: "🧾",
        tip: "Willing to = disposto a. Deal = accordo. Could you do a better price? è un modo gentile per chiedere uno sconto.",
        w: [["offer","offerta"],["discount","sconto"],["terms","condizioni"],["compromise","compromesso"],["deal","accordo"],["counteroffer","controfferta"]],
        s: [["That's our best offer","È la nostra migliore offerta"],["Could you do a better price?","Può farci un prezzo migliore?"],["We have a deal","Abbiamo un accordo"]],
        g: [["If you order more, we ___ offer a discount.","can",["would to","are"],"Primo condizionale: if + presente, can/will."],["We are willing ___ compromise.","to",["for","at"],"Willing to + verbo."]] },
      { id: "w10", t: "Colloqui di lavoro", ic: "💼",
        tip: "For + durata (for ten years). Interested in. Notice period = preavviso. Responsible for = responsabile di.",
        w: [["strengths","punti di forza"],["weakness","punto debole"],["achievement","risultato raggiunto"],["background","percorso"],["notice period","preavviso"],["responsible for","responsabile di"]],
        s: [["I've been responsible for a network of stores","Sono stato responsabile di una rete di negozi"],["My main strength is problem solving","Il mio principale punto di forza è risolvere i problemi"],["My notice period is three months","Il mio preavviso è di tre mesi"]],
        g: [["I have managed teams ___ over ten years.","for",["since","from"],"For + durata."],["I'm interested ___ this role.","in",["on","for"],"Interested in."]] }
    ]}
  ]
},
{
  id: "adv", name: "Avanzato", age: "C1", color: "#c2185b",
  desc: "Modi di dire, falsi amici, registro formale ed enfasi.",
  units: [
    { t: "Parlare come un madrelingua", lessons: [
      { id: "a1", t: "Modi di dire", ic: "🎭",
        tip: "Gli idiomi non si traducono parola per parola: a piece of cake = una passeggiata.",
        w: [["a piece of cake","una passeggiata"],["break the ice","rompere il ghiaccio"],["hit the nail on the head","centrare il punto"],["cost an arm and a leg","costare un occhio della testa"],["under the weather","poco bene"],["once in a blue moon","una volta ogni morte di papa"]],
        s: [["The exam was a piece of cake","L'esame è stato una passeggiata"],["That car cost an arm and a leg","Quella macchina è costata un occhio della testa"],["You've hit the nail on the head","Hai centrato il punto"]],
        g: [["Let's play a game to break the ___.","ice",["glass","snow"],"Break the ice = rompere il ghiaccio."]] },
      { id: "a2", t: "Falsi amici", ic: "🪤",
        tip: "Actually = in realtà (non attualmente). Eventually = alla fine (non eventualmente). Library = biblioteca. Sensible = assennato.",
        w: [["actually","in realtà"],["eventually","alla fine"],["sensible","assennato"],["library","biblioteca"],["argument","litigio"],["factory","fabbrica"],["sympathetic","comprensivo"]],
        s: [["Actually, I think you're right","In realtà penso che tu abbia ragione"],["Eventually we found a solution","Alla fine abbiamo trovato una soluzione"],["She's a very sensible person","È una persona molto assennata"]],
        g: [["I borrowed this book from the ___.","library",["bookshop","libreria"],"Library = biblioteca; in libreria si compra."],["After months of work, they ___ signed the deal.","eventually",["eventual","possibly"],"Eventually = alla fine."]] },
      { id: "a3", t: "Collocazioni", ic: "🔗",
        tip: "Alcuni verbi vanno con certi nomi: make a decision, take a risk, do business, pay attention, meet a deadline.",
        w: [["make a decision","prendere una decisione"],["take a risk","correre un rischio"],["do business","fare affari"],["pay attention","fare attenzione"],["raise a question","sollevare una questione"],["meet a deadline","rispettare una scadenza"]],
        s: [["We need to make a decision today","Dobbiamo prendere una decisione oggi"],["Please pay attention","Per favore, fate attenzione"],["We managed to meet the deadline","Siamo riusciti a rispettare la scadenza"]],
        g: [["Good managers aren't afraid to ___ risks.","take",["make","do"],"Take a risk."],["Can I ___ a suggestion?","make",["do","take"],"Make a suggestion."]] }
    ]},
    { t: "Stile ed enfasi", lessons: [
      { id: "a4", t: "Registro formale", ic: "🎩",
        tip: "Should you need... = qualora avesse bisogno (inversione formale). I would be grateful if... per richieste cortesi.",
        w: [["I would be grateful if","le sarei grato se"],["in light of","alla luce di"],["prior to","prima di"],["to address","affrontare"],["to clarify","chiarire"],["should you need","qualora avesse bisogno"]],
        s: [["I would be grateful if you could reply","Le sarei grato se potesse rispondere"],["Should you need any further information, let me know","Qualora avesse bisogno di ulteriori informazioni, me lo faccia sapere"],["In light of recent events, we have changed our plans","Alla luce dei recenti avvenimenti abbiamo cambiato i nostri piani"]],
        g: [["___ you have any questions, please contact us.","Should",["Would","Shall"],"Should + soggetto = qualora."]] },
      { id: "a5", t: "Inversioni ed enfasi", ic: "❗",
        tip: "Dopo espressioni negative a inizio frase (never, rarely, not only) si inverte soggetto e ausiliare: Never have I seen...",
        w: [["not only","non solo"],["never before","mai prima"],["hardly","a malapena"],["no sooner","non appena"],["rarely","raramente"],["what I need is","ciò di cui ho bisogno è"]],
        s: [["Not only is it cheap, but it's also good","Non solo è economico, ma è anche buono"],["Never have I seen such a mess","Non ho mai visto un tale disordine"],["What we need is more time","Ciò di cui abbiamo bisogno è più tempo"]],
        g: [["No sooner had we arrived ___ it started to rain.","than",["when","then"],"No sooner... than."],["Rarely ___ he arrive on time.","does",["do","is"],"Inversione con l'ausiliare does."]] },
      { id: "a6", t: "Rimpianti e ipotesi", ic: "🌀",
        tip: "Terzo condizionale: if + had + participio, would have + participio. Wish + past simple per il presente, wish + past perfect per il passato.",
        w: [["I wish","vorrei"],["if only","se solo"],["regret","rimpiangere"],["would have","avrei"],["should have","avrei dovuto"],["could have","avrei potuto"]],
        s: [["I wish I had studied harder","Vorrei aver studiato di più"],["If I had taken that job, I would be in London now","Se avessi accettato quel lavoro, ora sarei a Londra"],["You should have told me","Avresti dovuto dirmelo"]],
        g: [["If I had left earlier, I ___ missed the train.","wouldn't have",["won't have","didn't"],"Terzo condizionale: would have + participio."],["I wish I ___ more free time.","had",["have","will have"],"Wish + past simple per desideri sul presente."]] }
    ]}
  ]
}
];
