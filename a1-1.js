// Livello A1 (parte 1: unità 1–5). Formato spiegato in more-1.js.
// Crea i percorsi per livello A1 e A2 al posto del vecchio "Principiante".
(() => {
  const i = COURSES.findIndex(c => c.id === 'basic');
  COURSES.splice(i, 0,
    { id: 'a1', name: 'A1', age: 'Principiante', level: 1, color: '#13a37f', desc: 'Le basi: presentarsi, numeri, famiglia, cibo, giornata, città.', units: [] },
    { id: 'a2', name: 'A2', age: 'Elementare', level: 2, color: '#0b8a8f', desc: 'Passato, esperienze, futuro, salute, servizi, lavoro e racconti.', units: [] });
})();

addUnits('a1', `
# Primi passi
> b1
@ k1 | Saluti | 👋 | Hello è neutro, hi è informale. Good morning fino a mezzogiorno, good afternoon nel pomeriggio, good evening la sera. Good night solo quando si va a dormire.
w hello = ciao / salve
w hi = ciao
w goodbye = arrivederci
w bye = ciao (congedo)
w good morning = buongiorno
w good afternoon = buon pomeriggio
w good evening = buonasera
w see you later = a dopo
s Hello, how are you? = Ciao, come stai?
s I'm fine, thank you = Sto bene, grazie
s Good morning, Mr Brown = Buongiorno, signor Brown
s Goodbye, see you tomorrow = Arrivederci, a domani
s Have a nice day! = Buona giornata!
g ___ are you? I'm fine, thanks. | How | What, Who | How are you? = come stai?
g Good ___! It's eight o'clock in the morning. | morning | night, evening | Good morning si usa fino a mezzogiorno.
@ k2 | Numeri da 0 a 10 | 🔢 | Nei numeri di telefono lo zero si dice spesso "oh". What's your phone number? = qual è il tuo numero?
w zero = zero
w one = uno
w two = due
w three = tre
w four = quattro
w five = cinque
w eight = otto
w ten = dieci
s My phone number is three four five two = Il mio numero di telefono è tre quattro cinque due
s I have two brothers = Ho due fratelli
s Room number eight = Camera numero otto
s What's your phone number? = Qual è il tuo numero di telefono?
s I have ten euros = Ho dieci euro
g I have two ___. | sisters | sister, sisteres | Plurale: si aggiunge -s.
g What ___ your phone number? | is | are, am | What is = qual è.
@ k3 | Io sono, tu sei | 🙋 | Verbo essere: I am (I'm), you are (you're), he is (he's), she is (she's), it is (it's), we are, they are.
w I am = io sono
w you are = tu sei
w he is = lui è
w she is = lei è
w it is = esso è
w we are = noi siamo
w they are = loro sono
w not = non
s I am Italian = Sono italiano
s She is a teacher = Lei è un'insegnante
s We are friends = Siamo amici
s They are not here = Non sono qui
s It is a nice day = È una bella giornata
g He ___ my brother. | is | are, am | He / she / it + is.
g We ___ tired. | are | is, am | We / you / they + are.
g I ___ not hungry. | am | is, are | I + am.
@ k4 | Domande con essere | ❓ | Nelle domande il verbo va prima: Are you Italian? Risposte brevi: Yes, I am. No, I'm not.
w are you...? = sei...?
w is he...? = è (lui)...?
w yes = sì
w no = no
w ready = pronto
w married = sposato
w at home = a casa
w here = qui
s Are you ready? = Sei pronto?
s Is she at home? = È a casa?
s Yes, I am = Sì, lo sono
s No, he isn't = No, non lo è
s Are they married? = Sono sposati?
g ___ you a student? | Are | Is, Am | Domanda con you: Are you...?
g Is he Spanish? No, he ___. | isn't | aren't, not | Risposta breve negativa: No, he isn't.
@ k5 | Paesi e nazionalità | 🌍 | Paesi e nazionalità hanno sempre la maiuscola: Italy, Italian. I'm from... = vengo da...
w Italy = Italia
w Italian = italiano
w the UK = il Regno Unito
w British = britannico
w the USA = gli Stati Uniti
w American = americano
w Germany = Germania
w German = tedesco
s I'm from Italy = Vengo dall'Italia
s She is British = Lei è britannica
s Where are you from? = Di dove sei?
s They are American = Sono americani
s My wife is German = Mia moglie è tedesca
g I'm ___ Italy. | from | of, by | Essere di un paese: be from.
g Mario is ___. | Italian | Italy, Italia | Italy è il paese, Italian la nazionalità.
@ k6 | Le parole delle domande | 🕵️ | What = cosa / quale, where = dove, who = chi, when = quando, how = come, why = perché.
w what = cosa / quale
w where = dove
w who = chi
w when = quando
w how = come
w why = perché
w how old = quanti anni
w which = quale (tra pochi)
s What's your name? = Come ti chiami?
s Where do you live? = Dove abiti?
s Who is that man? = Chi è quell'uomo?
s How old are you? = Quanti anni hai?
s When is your birthday? = Quando è il tuo compleanno?
g ___ is the station? | Where | Who, When | Where = dove.
g ___ is your favourite colour? | What | Who, Where | What = quale (per domande aperte).
@ k7 | Oggetti personali | 🎒 | A davanti a consonante (a bag), an davanti a vocale (an umbrella). This = questo (vicino), that = quello (lontano).
w bag = borsa
w phone = telefono
w keys = chiavi
w wallet = portafoglio
w umbrella = ombrello
w watch = orologio da polso
w glasses = occhiali
w book = libro
s This is my phone = Questo è il mio telefono
s Is that your bag? = Quella è la tua borsa?
s I have an umbrella = Ho un ombrello
s Where are my keys? = Dove sono le mie chiavi?
s That's a nice watch = È un bell'orologio
g I have ___ umbrella. | an | a, two | An davanti a vocale.
g ___ is my wallet, here in my hand. | This | That, These | This = questo, vicino a te.
@ k8 | Colori e aggettivi | 🎨 | L'aggettivo va prima del nome e non cambia: a red car, two red cars.
w red = rosso
w blue = blu
w green = verde
w black = nero
w white = bianco
w big = grande
w small = piccolo
w new = nuovo
s I have a red car = Ho una macchina rossa
s The house is big = La casa è grande
s My phone is new = Il mio telefono è nuovo
s She has two black cats = Ha due gatti neri
s The bag is small and blue = La borsa è piccola e blu
g I have a ___. | new car | car new, news car | L'aggettivo va prima del nome.
g They are ___ shoes. | white | whites, a white | L'aggettivo non prende la -s.
@ k9 | Storia: I nuovi vicini | 📖 | Due vicini si conoscono per la prima volta. Tocca una frase per vedere la traduzione.
t Anna | Hi! I'm Anna. I live next door. = Ciao! Sono Anna. Abito qui accanto.
t Tom | Hello, Anna! I'm Tom. Nice to meet you. = Ciao, Anna! Sono Tom. Piacere.
t Anna | Nice to meet you too. Are you English? = Piacere mio. Sei inglese?
t Tom | No, I'm not. I'm from Canada. = No. Vengo dal Canada.
q Where is Tom from? | Canada | England, Italy
t Anna | Oh, nice! Is this your dog? = Che bello! È tuo questo cane?
t Tom | Yes, he is. His name is Max. = Sì. Si chiama Max.
q What is the dog's name? | Max | Tom, Anna
t Anna | He's very friendly! See you later, Tom. = È molto socievole! A dopo, Tom.
t Tom | Bye, Anna! = Ciao, Anna!
q Who lives next door? | Anna | Max, Tom's brother
# Famiglia e casa
> b9
> b10
@ k10 | Mio, tuo, suo | 👪 | My = mio, your = tuo, his = suo (di lui), her = suo (di lei), our = nostro, their = loro.
w my = mio
w your = tuo
w his = suo (di lui)
w her = suo (di lei)
w our = nostro
w their = loro
w name = nome
w car = macchina
s My name is Luca = Mi chiamo Luca
s Her name is Sara = Si chiama Sara
s This is our house = Questa è la nostra casa
s Their children are at school = I loro figli sono a scuola
s Is this your car? = Questa è la tua macchina?
g Paul is my friend. ___ wife is French. | His | Her, Their | His = suo (di lui).
g Anna and Luca love ___ dog. | their | his, our | Their = loro.
@ k11 | Have got | 🎁 | Have got = avere. I have got (I've got), he has got (he's got). Domanda: Have you got...?
w have got = avere
w has got = ha
w a brother = un fratello
w a dog = un cane
w a garden = un giardino
w a car = una macchina
w a sister = una sorella
w children = figli
s I've got two children = Ho due figli
s She's got a big garden = Lei ha un grande giardino
s Have you got a car? = Hai la macchina?
s He hasn't got a dog = Lui non ha un cane
s We've got a new flat = Abbiamo un appartamento nuovo
g She ___ got a sister. | has | have, is | Con he / she / it: has got.
g ___ you got any brothers? | Have | Has, Do | Domanda: Have you got...?
@ k12 | Numeri fino a 100 | 💯 | 20 twenty, 30 thirty, 40 forty (senza u!), 50 fifty. 21 = twenty-one.
w twenty = venti
w thirty = trenta
w forty = quaranta
w fifty = cinquanta
w sixty = sessanta
w seventy = settanta
w ninety = novanta
w a hundred = cento
s I'm forty years old = Ho quarant'anni
s It costs fifty euros = Costa cinquanta euro
s My grandmother is ninety = Mia nonna ha novant'anni
s There are thirty students = Ci sono trenta studenti
s The bus number is twenty-one = Il numero dell'autobus è il ventuno
g Quaranta si scrive ___. | forty | fourty, fourteen | Forty si scrive senza u.
g I'm thirty years ___. | old | age, years | Per l'età: I'm thirty years old.
@ k13 | Dove sono le cose | 🛏️ | In = dentro, on = sopra, under = sotto, next to = accanto a, behind = dietro, in front of = davanti a.
w in = dentro
w on = sopra
w under = sotto
w next to = accanto a
w behind = dietro
w in front of = davanti a
w table = tavolo
w chair = sedia
s The keys are on the table = Le chiavi sono sul tavolo
s The cat is under the bed = Il gatto è sotto il letto
s My bag is next to the door = La mia borsa è accanto alla porta
s The car is in front of the house = La macchina è davanti alla casa
s The garden is behind the house = Il giardino è dietro la casa
g The book is ___ the table. | on | of, from | On = sopra una superficie.
g The dog is ___ the sofa. | under | down, below of | Under = sotto.
@ k14 | Animali domestici | 🐕 | Pet = animale domestico. Cani e gatti si chiamano spesso he / she, non it.
w pet = animale domestico
w dog = cane
w cat = gatto
w fish = pesce
w bird = uccello
w rabbit = coniglio
w turtle = tartaruga
w hamster = criceto
s Have you got any pets? = Hai animali domestici?
s Our dog is called Rex = Il nostro cane si chiama Rex
s My son wants a rabbit = Mio figlio vuole un coniglio
s The fish are in the water = I pesci sono nell'acqua
s The cat sleeps all day = Il gatto dorme tutto il giorno
g We've got two ___. | cats | cat, cates | Plurale regolare: -s.
g I've got three ___. | fish | fishs, fishies | Fish non cambia al plurale.
@ k15 | Plurali irregolari | 👥 | Alcuni plurali sono irregolari: man → men, woman → women, child → children, person → people.
w man = uomo
w men = uomini
w woman = donna
w women = donne
w child = bambino
w children = bambini
w person = persona
w people = persone
s There are three men in the room = Ci sono tre uomini nella stanza
s The children are in the garden = I bambini sono in giardino
s Many people live here = Molte persone vivono qui
s Two women work in the shop = Due donne lavorano nel negozio
s One child, two children = Un bambino, due bambini
g I have two ___. | children | childs, childrens | Child → children.
g There are ten ___ at the party. | people | persons, peoples | Person → people.
@ k16 | Età e compleanni | 🎂 | Per l'età si usa essere: I'm 40. When's your birthday? My birthday is in May.
w birthday = compleanno
w age = età
w January = gennaio
w March = marzo
w May = maggio
w July = luglio
w October = ottobre
w December = dicembre
s How old is your son? = Quanti anni ha tuo figlio?
s He's eight = Ha otto anni
s My birthday is in July = Il mio compleanno è a luglio
s When is your birthday? = Quando è il tuo compleanno?
s Happy birthday, Dad! = Buon compleanno, papà!
g My daughter ___ six years old. | is | has, have | Per l'età si usa il verbo essere.
g My birthday is ___ October. | in | on, at | In + mese.
@ k17 | Storia: La foto di famiglia | 📖 | Sara mostra una foto della sua famiglia a un collega.
t Sara | Look, this is a photo of my family. = Guarda, questa è una foto della mia famiglia.
t Ben | Oh, nice! Who's this? = Che bella! Chi è questo?
t Sara | That's my husband, Paul. He's a doctor. = È mio marito, Paul. È un medico.
q What is Paul's job? | doctor | teacher, cook
t Ben | And the children? = E i bambini?
t Sara | That's Emma. She's seven. And that's Leo. He's four. = Lei è Emma, ha sette anni. E lui è Leo, ha quattro anni.
q How old is Leo? | four | seven, ten
t Ben | Have you got a pet? = Avete un animale?
t Sara | Yes, we've got a cat. Her name is Luna. = Sì, abbiamo una gatta. Si chiama Luna.
q What pet has Sara got? | a cat | a dog, a rabbit
# Il cibo
> b3
@ k18 | Frutta e verdura | 🍎 | Plurali: apple → apples, ma tomato → tomatoes, potato → potatoes.
w apple = mela
w orange = arancia
w banana = banana
w strawberry = fragola
w tomato = pomodoro
w potato = patata
w carrot = carota
w onion = cipolla
s I eat an apple every day = Mangio una mela ogni giorno
s These tomatoes are very good = Questi pomodori sono molto buoni
s I don't like onions = Non mi piacciono le cipolle
s The bananas are yellow = Le banane sono gialle
s Strawberries are my favourite fruit = Le fragole sono il mio frutto preferito
g I need three ___. | tomatoes | tomatos, tomato | Tomato → tomatoes.
g I eat ___ orange every morning. | an | a, some | An davanti a vocale.
@ k19 | La colazione | 🥐 | Have breakfast = fare colazione. Have si usa anche per mangiare e bere: have a coffee.
w breakfast = colazione
w coffee = caffè
w tea = tè
w milk = latte
w bread = pane
w butter = burro
w jam = marmellata
w egg = uovo
s I have breakfast at seven = Faccio colazione alle sette
s I'd like a coffee with milk = Vorrei un caffè con latte
s Do you want an egg? = Vuoi un uovo?
s Bread and jam, please = Pane e marmellata, per favore
s We don't eat much for breakfast = A colazione non mangiamo molto
g I ___ breakfast at eight. | have | make, take | Fare colazione = have breakfast.
g She drinks tea ___ milk. | with | by, at | With = con.
@ k20 | Le bevande | 🥤 | A glass of = un bicchiere di, a cup of = una tazza di, a bottle of = una bottiglia di.
w water = acqua
w juice = succo
w beer = birra
w wine = vino
w glass = bicchiere
w cup = tazza
w bottle = bottiglia
w sparkling = frizzante
s A glass of water, please = Un bicchiere d'acqua, per favore
s Still or sparkling? = Naturale o frizzante?
s A bottle of red wine = Una bottiglia di vino rosso
s Would you like a cup of tea? = Vuoi una tazza di tè?
s I don't drink beer = Non bevo birra
g Can I have a cup ___ coffee? | of | with, for | A cup of = una tazza di.
g I'm thirsty. I'd like some ___. | water | bread, cheese | Thirsty = assetato.
@ k21 | Al supermercato | 🛒 | Some nelle frasi affermative (some milk), any nelle negative e nelle domande (any eggs?).
w supermarket = supermercato
w cheese = formaggio
w meat = carne
w chicken = pollo
w rice = riso
w pasta = pasta
w sugar = zucchero
w salt = sale
s We need some milk = Ci serve del latte
s Have we got any eggs? = Abbiamo delle uova?
s There isn't any sugar = Non c'è zucchero
s I'm going to the supermarket = Vado al supermercato
s Can you buy some chicken? = Puoi comprare del pollo?
g We haven't got ___ cheese. | any | some, a | Any nelle frasi negative.
g I'd like ___ rice, please. | some | any, a | Some nelle richieste e nelle affermative.
@ k22 | In cucina | 🍳 | Per le istruzioni basta il verbo: Cut the onion = taglia la cipolla.
w kitchen = cucina
w cook = cucinare
w cut = tagliare
w wash = lavare
w boil = bollire
w knife = coltello
w pan = padella
w plate = piatto
s Wash the vegetables = Lava le verdure
s Cut the onion = Taglia la cipolla
s My husband cooks very well = Mio marito cucina molto bene
s Put the pasta in the water = Metti la pasta nell'acqua
s Can you pass me a plate? = Mi passi un piatto?
g ___ the potatoes for twenty minutes. | Boil | Boils, Boiling | Istruzioni: verbo base.
g She ___ dinner every evening. | cooks | cook, cooking | He / she / it: verbo + s.
@ k23 | Mi piace | 😋 | I like + nome: I like pizza. Do you like...? Yes, I do. / No, I don't.
w like = piacere
w love = adorare
w hate = odiare
w don't like = non piacere
w favourite = preferito
w delicious = buonissimo
w sweet = dolce
w spicy = piccante
s I love Italian food = Adoro il cibo italiano
s Do you like spicy food? = Ti piace il cibo piccante?
s I don't like fish = Non mi piace il pesce
s This cake is delicious = Questa torta è buonissima
s What's your favourite dish? = Qual è il tuo piatto preferito?
g Do you like chocolate? Yes, I ___. | do | like, am | Risposta breve: Yes, I do.
g My son ___ like vegetables. | doesn't | don't, isn't | He / she: doesn't.
@ k24 | Quantità e prezzi | ⚖️ | How much per cose che non si contano e per i prezzi; how many per cose che si contano.
w how much = quanto
w how many = quanti
w a kilo of = un chilo di
w a piece of = un pezzo di
w a lot of = molto
w a little = un po'
w euro = euro
w price = prezzo
s How much is it? = Quanto costa?
s How many apples do you want? = Quante mele vuoi?
s A kilo of potatoes, please = Un chilo di patate, per favore
s Just a little milk = Solo un po' di latte
s We eat a lot of pasta = Mangiamo molta pasta
g How ___ eggs do we need? | many | much, lot | Eggs si contano: how many.
g How ___ sugar do you want? | much | many, lot | Sugar non si conta: how much.
@ k25 | Al bar | ☕ | Can I have...? è il modo più comune per ordinare. Take away = da portare via.
w café = bar
w sandwich = panino
w croissant = cornetto
w cake = torta
w take away = da portare via
w eat in = consumare sul posto
w small = piccolo
w large = grande
s Can I have a cappuccino, please? = Posso avere un cappuccino, per favore?
s Eat in or take away? = Qui o da portare via?
s A large tea and a croissant = Un tè grande e un cornetto
s How much is a sandwich? = Quanto costa un panino?
s Anything else? = Altro?
g Can I ___ a sandwich, please? | have | having, has | Can I have...?
g Eat in or ___ away? | take | taking, took | Take away = da portare via.
@ k26 | Storia: Pizza per tutti | 📖 | Kate ordina la pizza al telefono.
t Waiter | Hello, Luigi's Pizza. Can I help you? = Pronto, Pizzeria Luigi. Posso aiutarla?
t Kate | Hi! Can I have two pizzas, please? = Salve! Posso avere due pizze, per favore?
t Waiter | Sure. Which pizzas would you like? = Certo. Quali pizze desidera?
t Kate | A margherita and a pizza with mushrooms. = Una margherita e una pizza ai funghi.
q How many pizzas does Kate order? | two | one, three
t Waiter | Anything to drink? = Qualcosa da bere?
t Kate | Yes, a big bottle of water. = Sì, una bottiglia d'acqua grande.
q What does Kate want to drink? | water | beer, juice
t Waiter | That's twenty euros. It's ready in thirty minutes. = Sono venti euro. È pronta tra trenta minuti.
t Kate | Great, thank you! = Perfetto, grazie!
q How much does it cost? | twenty euros | thirty euros, ten euros
# La giornata
> b2
> b7
@ k27 | La routine | ⏰ | Present simple per le abitudini: I get up at seven. Con I, you, we, they il verbo non cambia.
w get up = alzarsi
w wake up = svegliarsi
w have a shower = fare la doccia
w get dressed = vestirsi
w go to work = andare al lavoro
w come home = tornare a casa
w have dinner = cenare
w go to bed = andare a letto
s I get up at half past six = Mi alzo alle sei e mezza
s We have dinner at eight = Ceniamo alle otto
s I go to work by car = Vado al lavoro in macchina
s They come home at five = Tornano a casa alle cinque
s I go to bed at eleven = Vado a letto alle undici
g I ___ a shower every morning. | have | make, do | Fare la doccia = have a shower.
g We go ___ bed late. | to | at, in | Go to bed.
@ k28 | Lui e lei: la -s | ✍️ | Con he, she, it il verbo prende -s: she works, he goes, it finishes. Have → has.
w works = lavora
w goes = va
w watches = guarda
w finishes = finisce
w has = ha
w does = fa
w lives = abita
w studies = studia
s My wife works in a bank = Mia moglie lavora in banca
s He goes to the gym on Monday = Lui va in palestra il lunedì
s The shop opens at nine = Il negozio apre alle nove
s She studies English = Lei studia inglese
s The film finishes at ten = Il film finisce alle dieci
g My brother ___ in London. | lives | live, living | He / she / it: verbo + s.
g She ___ TV in the evening. | watches | watchs, watch | Verbi in -ch: + es.
g He ___ a big house. | has | have, haves | Have → has.
@ k29 | Non lo faccio | 🚫 | Negativo: I don't work, she doesn't work. Dopo doesn't il verbo perde la -s.
w don't = non
w doesn't = non (lui / lei)
w drink = bere
w smoke = fumare
w work = lavorare
w drive = guidare
w eat = mangiare
w meat = carne
s I don't drink coffee = Non bevo caffè
s She doesn't eat meat = Lei non mangia carne
s We don't work on Sunday = La domenica non lavoriamo
s He doesn't drive = Lui non guida
s They don't smoke = Non fumano
g She doesn't ___ coffee. | like | likes, liking | Dopo doesn't: verbo base.
g I ___ live in Rome. | don't | doesn't, not | Con I: don't.
@ k30 | Domande con do | 🤔 | Domande: Do you work? Does she work? Risposte brevi: Yes, I do. No, she doesn't.
w do you...? = (tu) ...?
w does she...? = (lei) ...?
w live = abitare
w speak = parlare
w play = giocare
w know = sapere
w understand = capire
w need = avere bisogno di
s Do you speak English? = Parli inglese?
s Does he play tennis? = Lui gioca a tennis?
s Where do you live? = Dove abiti?
s What time does the train leave? = A che ora parte il treno?
s Do you need help? = Ti serve aiuto?
g ___ she work on Saturday? | Does | Do, Is | He / she / it: Does.
g Where ___ they live? | do | does, are | I / you / we / they: do.
@ k31 | I giorni della settimana | 📅 | On + giorno: on Monday. Every day = ogni giorno. At the weekend = nel fine settimana.
w Monday = lunedì
w Tuesday = martedì
w Wednesday = mercoledì
w Thursday = giovedì
w Friday = venerdì
w Saturday = sabato
w Sunday = domenica
w every day = ogni giorno
s I play football on Wednesday = Gioco a calcio il mercoledì
s The shop is closed on Sunday = Il negozio è chiuso la domenica
s See you on Friday! = Ci vediamo venerdì!
s I work every day except Sunday = Lavoro tutti i giorni tranne la domenica
s What do you do at the weekend? = Cosa fai nel fine settimana?
g The meeting is ___ Tuesday. | on | in, at | On + giorno.
g I go swimming ___ day. | every | all, each of | Every day = ogni giorno.
@ k32 | In, on, at nel tempo | 🕰️ | At + ora (at 8), on + giorno o data (on Monday), in + mese, anno, stagione (in May, in 2026).
w at = a (con le ore)
w on = (con giorni e date)
w in = (con mesi e anni)
w at night = di notte
w in the morning = la mattina
w in summer = d'estate
w at the weekend = nel fine settimana
w on time = puntuale
s The class starts at nine = La lezione inizia alle nove
s My birthday is on the tenth of May = Il mio compleanno è il dieci maggio
s We go to the sea in August = Andiamo al mare ad agosto
s I read at night = Leggo di notte
s He was born in 1985 = È nato nel 1985
g I start work ___ eight o'clock. | at | in, on | At + ora.
g We go skiing ___ winter. | in | on, at | In + stagione.
@ k33 | Il tempo libero quotidiano | 🛋️ | Often, sometimes, usually vanno prima del verbo: I often read.
w relax = rilassarsi
w read = leggere
w listen to music = ascoltare musica
w go for a walk = fare una passeggiata
w meet friends = vedere gli amici
w play video games = giocare ai videogiochi
w often = spesso
w sometimes = a volte
s I often read in the evening = La sera leggo spesso
s We sometimes go for a walk after dinner = A volte facciamo una passeggiata dopo cena
s My children play video games at the weekend = I miei figli giocano ai videogiochi nel fine settimana
s I usually meet friends on Friday = Di solito vedo gli amici il venerdì
s I listen to music in the car = Ascolto musica in macchina
g I ___ to music every day. | listen | hear, listening | Listen to = ascoltare.
g We ___ go out on Monday. | never | ever, not never | Never = mai.
@ k34 | Storia: Una giornata di Tom | 📖 | Tom racconta la sua giornata a una nuova collega.
t Lisa | What time do you start work, Tom? = A che ora inizi a lavorare, Tom?
t Tom | I start at nine, but I get up at six. = Inizio alle nove, ma mi alzo alle sei.
t Lisa | Six? That's early! Why? = Alle sei? È presto! Perché?
t Tom | I go running in the park before work. = Vado a correre al parco prima del lavoro.
q What does Tom do before work? | He goes running | He goes swimming, He reads
t Lisa | And what do you do after work? = E cosa fai dopo il lavoro?
t Tom | I cook dinner and I watch TV with my wife. = Cucino la cena e guardo la TV con mia moglie.
q Who cooks dinner? | Tom | Lisa, Tom's wife
t Lisa | Do you work on Saturday? = Lavori il sabato?
t Tom | No, I don't. On Saturday I sleep until ten! = No. Il sabato dormo fino alle dieci!
q What time does Tom get up on Saturday? | at ten | at six, at nine
# Le persone
> b11
@ k35 | Il corpo | 🧍 | My head hurts = mi fa male la testa. Hair è singolare: her hair is long.
w head = testa
w face = viso
w eyes = occhi
w hair = capelli
w arm = braccio
w leg = gamba
w hand = mano
w back = schiena
s She has blue eyes = Lei ha gli occhi azzurri
s My back hurts = Mi fa male la schiena
s He has short hair = Lui ha i capelli corti
s Wash your hands = Lavati le mani
s I broke my arm = Mi sono rotto il braccio
g She has ___ hair. | long | longs, a long | Hair è singolare e non vuole a.
g My legs ___. | hurt | hurts, hurting | Legs è plurale: hurt.
@ k36 | I vestiti | 👔 | Wear = indossare. Put on = mettersi. Take off = togliersi.
w shirt = camicia
w jumper = maglione
w jeans = jeans
w skirt = gonna
w jacket = giacca
w shoes = scarpe
w boots = stivali
w wear = indossare
s I wear a suit at work = Al lavoro indosso un completo
s Put on your jacket, it's cold = Mettiti la giacca, fa freddo
s She's wearing a red skirt = Indossa una gonna rossa
s Take off your shoes, please = Togliti le scarpe, per favore
s These jeans are new = Questi jeans sono nuovi
g ___ on your coat. | Put | Take, Wear | Put on = mettersi.
g These shoes ___ too small. | are | is, be | Shoes è plurale.
@ k37 | Il carattere | 😄 | Very = molto, quite = abbastanza, a bit = un po'.
w kind = gentile
w funny = divertente
w friendly = socievole
w shy = timido
w clever = intelligente
w quiet = tranquillo
w lazy = pigro
w nice = simpatico
s My boss is very kind = Il mio capo è molto gentile
s Your son is really funny = Tuo figlio è davvero divertente
s She's a bit shy = È un po' timida
s He's quite clever = È piuttosto intelligente
s Our neighbours are very friendly = I nostri vicini sono molto socievoli
g She is ___ nice. | very | much, many | Very + aggettivo.
g He is a ___ person. | quiet | quietly, quiets | L'aggettivo va prima del nome.
@ k38 | I lavori | 👩‍⚕️ | Per dire il lavoro si usa a / an: I'm a teacher, she's an engineer.
w teacher = insegnante
w doctor = medico
w nurse = infermiere
w engineer = ingegnere
w shop assistant = commesso
w manager = dirigente
w cook = cuoco
w police officer = poliziotto
s What do you do? = Che lavoro fai?
s I'm a manager = Sono un dirigente
s My wife is a nurse = Mia moglie è un'infermiera
s He works as a cook in a restaurant = Lavora come cuoco in un ristorante
s She's an engineer = Lei è un ingegnere
g She's ___ engineer. | an | a, one | An davanti a vocale.
g I'm ___ teacher. | a | an, the | Per il lavoro si usa a / an.
@ k39 | Come stai | 😊 | Per gli stati d'animo si usa essere: I'm tired. Attenzione: I'm hungry = ho fame, I'm cold = ho freddo.
w happy = felice
w sad = triste
w tired = stanco
w hungry = affamato
w thirsty = assetato
w cold = infreddolito
w bored = annoiato
w worried = preoccupato
s I'm very tired today = Oggi sono molto stanco
s Are you hungry? = Hai fame?
s The children are bored = I bambini si annoiano
s I'm cold, close the window = Ho freddo, chiudi la finestra
s Why are you sad? = Perché sei triste?
g I ___ hungry. | am | have, do | Avere fame = to be hungry.
g Are you ___? Have some water. | thirsty | hungry, tired | Thirsty = assetato.
@ k40 | Saper fare: can | 💪 | Can = sapere / potere. Dopo can il verbo resta semplice: she can swim. Negativo: can't.
w can = sapere / potere
w can't = non sapere / non potere
w swim = nuotare
w drive = guidare
w cook = cucinare
w ski = sciare
w play the guitar = suonare la chitarra
w speak = parlare
s I can speak three languages = So parlare tre lingue
s Can you drive? = Sai guidare?
s My daughter can swim very well = Mia figlia sa nuotare molto bene
s I can't cook = Non so cucinare
s Can you help me? = Puoi aiutarmi?
g She can ___ the piano. | play | plays, to play | Dopo can: verbo base.
g ___ you ski? Yes, I can. | Can | Do, Are | Domanda: Can you...?
@ k41 | Descrivere un amico | 🧑‍🤝‍🧑 | He's tall, he's got dark hair, he's very funny.
w best friend = migliore amico
w tall = alto
w short = basso
w dark hair = capelli scuri
w blond = biondo
w beard = barba
w young = giovane
w old = anziano
s My best friend is called Luca = Il mio migliore amico si chiama Luca
s He's tall and he's got dark hair = È alto e ha i capelli scuri
s She's young and very friendly = È giovane e molto socievole
s My grandfather has a white beard = Mio nonno ha la barba bianca
s We are good friends = Siamo buoni amici
g He's ___ blue eyes. | got | get, have | He's got = he has got.
g My grandmother is very ___. | old | olds, an old | L'aggettivo dopo essere non cambia.
@ k42 | Molto e troppo | 🔊 | Very = molto, too = troppo (indica un problema), not very = non molto.
w very = molto
w too = troppo
w not very = non molto
w really = davvero
w quite = abbastanza
w a bit = un po'
w expensive = caro
w difficult = difficile
s This exercise is very easy = Questo esercizio è molto facile
s The coffee is too hot = Il caffè è troppo caldo
s English is not very difficult = L'inglese non è molto difficile
s The hotel is really nice = L'hotel è davvero bello
s It's a bit expensive = È un po' caro
g I can't buy it. It's ___ expensive. | too | very, much | Too = troppo, è un problema.
g The film was ___ good. I loved it! | really | too, much | Really = davvero.
@ k43 | Storia: Il nuovo collega | 📖 | Due colleghe parlano del nuovo responsabile.
t Mia | Have you met the new manager? = Hai conosciuto il nuovo responsabile?
t Jo | Yes! His name is David. He's from Ireland. = Sì! Si chiama David. È irlandese.
q Where is David from? | Ireland | England, Scotland
t Mia | What's he like? = Com'è di carattere?
t Jo | He's very friendly and quite funny. = È molto socievole e piuttosto divertente.
t Mia | What does he look like? = Com'è fisicamente?
t Jo | He's tall, with short dark hair and glasses. = È alto, con i capelli corti scuri e gli occhiali.
q What does David wear? | glasses | a hat, a tie
t Mia | Can he speak Italian? = Sa parlare italiano?
t Jo | Yes, a little. His wife is Italian! = Sì, un po'. Sua moglie è italiana!
q Who is Italian? | David's wife | David, Jo
`);
