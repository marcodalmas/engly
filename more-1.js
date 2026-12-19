// Lezioni aggiuntive in formato compatto (più facile da scrivere e modificare).
// #  Titolo unità
// @  id | titolo | icona | spiegazione
// w  inglese = italiano | emoji (facoltativa)
// s  frase inglese = frase italiana
// g  frase con ___ | risposta | errata1, errata2 | spiegazione
function addUnits(courseId, txt) {
  const c = COURSES.find(x => x.id === courseId);
  let unit = null, les = null;
  txt.split('\n').forEach(raw => {
    const line = raw.trim();
    if (!line) return;
    const t = line[0], rest = line.slice(1).trim();
    if (t === '#') { unit = { t: rest, lessons: [] }; c.units.push(unit); }
    else if (t === '@') { const [id, title, ic, tip] = rest.split('|').map(s => s.trim()); les = { id, t: title, ic, tip, w: [], s: [], g: [] }; unit.lessons.push(les); }
    else if (t === 'w') { const [pair, em] = rest.split('|').map(s => s.trim()); const [en, it] = pair.split('=').map(s => s.trim()); les.w.push(em ? [en, it, em] : [en, it]); }
    else if (t === 's') { const [en, it] = rest.split('=').map(s => s.trim()); les.s.push([en, it]); }
    else if (t === 'g') { const [q, a, d, tip] = rest.split('|').map(s => s.trim()); les.g.push([q, a, d.split(',').map(s => s.trim()), tip]); }
    // storie: t Personaggio | frase inglese = traduzione ;  q domanda | risposta | errata1, errata2
    else if (t === 't') { const i = rest.indexOf('|'); const who = rest.slice(0, i).trim(); const [en, it] = rest.slice(i + 1).split('=').map(s => s.trim()); (les.st = les.st || []).push({ who, en, it }); }
    else if (t === 'q') { const [q, a, d] = rest.split('|').map(s => s.trim()); (les.st = les.st || []).push({ q, a, d: d.split(',').map(s => s.trim()) }); }
    // > id : sposta qui una lezione già esistente (mantiene i progressi)
    else if (t === '>') {
      for (const cc of COURSES) for (const uu of cc.units) {
        const k = uu.lessons.findIndex(l => l.id === rest);
        if (k >= 0) { unit.lessons.push(uu.lessons.splice(k, 1)[0]); return; }
      }
    }
  });
}

addUnits('junior', `
# Il mondo intorno
@ j9 | Il tempo | ☀️ | Per parlare del tempo si usa it is: it is sunny = c'è il sole.
w sunny = soleggiato | ☀️
w rainy = piovoso | 🌧️
w snowy = nevoso | ❄️
w windy = ventoso | 💨
w cloudy = nuvoloso | ☁️
w rainbow = arcobaleno | 🌈
s It is sunny today = Oggi c'è il sole
s I like snow = Mi piace la neve
s Look, a rainbow! = Guarda, un arcobaleno!
@ j10 | I vestiti | 👕 | Put on your hat = mettiti il cappello.
w t-shirt = maglietta | 👕
w trousers = pantaloni | 👖
w dress = vestito | 👗
w shoes = scarpe | 👟
w hat = cappello | 🧢
w socks = calzini | 🧦
w coat = cappotto | 🧥
s Put on your shoes = Mettiti le scarpe
s I have a blue hat = Ho un cappello blu
s It's cold, wear your coat = Fa freddo, metti il cappotto
@ j11 | La casa | 🏠 | Where is...? = dov'è...? On the bed = sul letto.
w house = casa | 🏠
w door = porta | 🚪
w window = finestra | 🪟
w bed = letto | 🛏️
w sofa = divano | 🛋️
w bath = vasca | 🛁
w lamp = lampada | 💡
s Close the door, please = Chiudi la porta, per favore
s My cat is on the bed = Il mio gatto è sul letto
s Open the window = Apri la finestra
@ j12 | I mezzi | 🚌 | By bus = in autobus. By car = in macchina.
w bus = autobus | 🚌
w train = treno | 🚆
w plane = aereo | ✈️
w boat = barca | ⛵
w truck = camion | 🚚
w helicopter = elicottero | 🚁
w rocket = razzo | 🚀
s I go to school by bus = Vado a scuola in autobus
s The plane is in the sky = L'aereo è nel cielo
s The train is fast = Il treno è veloce
# Le mie giornate
@ j13 | Le emozioni | 😊 | I am happy = sono felice. How are you? = come stai?
w happy = felice | 😊
w sad = triste | 😢
w angry = arrabbiato | 😠
w scared = spaventato | 😱
w tired = stanco | 😴
w surprised = sorpreso | 😮
s How are you? = Come stai?
s I am happy today = Oggi sono felice
s The baby is tired = Il bebè è stanco
@ j14 | Le azioni | 🏃 | Per dire di fare qualcosa basta il verbo: jump! = salta!
w run = correre | 🏃
w jump = saltare | 🦘
w swim = nuotare | 🏊
w sleep = dormire | 💤
w eat = mangiare | 🍽️
w dance = ballare | 💃
w sing = cantare | 🎤
s I can jump = So saltare
s Let's dance = Balliamo
s Fish can swim = I pesci sanno nuotare
@ j15 | Le forme | 🔺 | A circle = un cerchio. Draw a star = disegna una stella.
w circle = cerchio | ⭕
w square = quadrato | 🟥
w triangle = triangolo | 🔺
w star = stella | ⭐
w heart = cuore | ❤️
w diamond = rombo | 🔷
s Draw a star = Disegna una stella
s The window is a square = La finestra è un quadrato
s I love you = Ti voglio bene
@ j16 | Numeri fino a 20 | 🧮 | Da 13 a 19 i numeri finiscono in -teen: thirteen, fourteen, fifteen...
w eleven = undici | 11
w twelve = dodici | 12
w thirteen = tredici | 13
w fifteen = quindici | 15
w eighteen = diciotto | 18
w twenty = venti | 20
s I have twelve crayons = Ho dodici pastelli
s There are twenty children = Ci sono venti bambini
s Count to twenty = Conta fino a venti
# Avventure
@ j17 | Frutta e verdura | 🥕 | Più di uno? Aggiungi -s: one carrot, two carrots.
w orange = arancia | 🍊
w strawberry = fragola | 🍓
w grapes = uva | 🍇
w carrot = carota | 🥕
w tomato = pomodoro | 🍅
w potato = patata | 🥔
w pear = pera | 🍐
s I like strawberries = Mi piacciono le fragole
s Rabbits eat carrots = I conigli mangiano le carote
s The tomato is red = Il pomodoro è rosso
@ j18 | Il mare | 🌊 | Under the sea = sotto il mare. Big = grande, small = piccolo.
w sea = mare | 🌊
w shark = squalo | 🦈
w whale = balena | 🐳
w octopus = polpo | 🐙
w crab = granchio | 🦀
w shell = conchiglia | 🐚
w dolphin = delfino | 🐬
s The whale is very big = La balena è molto grande
s I found a shell = Ho trovato una conchiglia
s Dolphins can jump = I delfini sanno saltare
@ j19 | Lo zoo | 🦁 | Tall = alto. The giraffe is tall = la giraffa è alta.
w lion = leone | 🦁
w elephant = elefante | 🐘
w monkey = scimmia | 🐒
w giraffe = giraffa | 🦒
w zebra = zebra | 🦓
w snake = serpente | 🐍
w penguin = pinguino | 🐧
s The elephant is big = L'elefante è grande
s The monkey eats a banana = La scimmia mangia una banana
s The giraffe is tall = La giraffa è alta
@ j20 | La fattoria | 🐔 | The farmer has a tractor = il contadino ha un trattore.
w pig = maiale | 🐷
w sheep = pecora | 🐑
w chicken = gallina | 🐔
w duck = anatra | 🦆
w goat = capra | 🐐
w farmer = contadino | 🧑‍🌾
w tractor = trattore | 🚜
s The pig is pink = Il maiale è rosa
s The duck can swim = L'anatra sa nuotare
s The farmer has a tractor = Il contadino ha un trattore
# Feste e scoperte
@ j21 | Il compleanno | 🎂 | Happy birthday! = buon compleanno! How old are you? = quanti anni hai?
w birthday = compleanno | 🎂
w present = regalo | 🎁
w balloon = palloncino | 🎈
w party = festa | 🥳
w candle = candelina | 🕯️
w friend = amico | 🧒
s Happy birthday! = Buon compleanno!
s How old are you? = Quanti anni hai?
s This present is for you = Questo regalo è per te
@ j22 | Natale | 🎄 | Merry Christmas! = buon Natale!
w Christmas tree = albero di Natale | 🎄
w Santa = Babbo Natale | 🎅
w snowman = pupazzo di neve | ⛄
w bell = campanella | 🔔
w cookie = biscotto | 🍪
w reindeer = renna | 🦌
s Merry Christmas! = Buon Natale!
s Let's make a snowman = Facciamo un pupazzo di neve
s Santa has a big bag = Babbo Natale ha un sacco grande
@ j23 | Lo spazio | 🪐 | In the sky = nel cielo. We live on Earth = viviamo sulla Terra.
w moon = luna | 🌕
w sun = sole | 🌞
w planet = pianeta | 🪐
w astronaut = astronauta | 👩‍🚀
w alien = alieno | 👽
w telescope = telescopio | 🔭
w Earth = Terra | 🌍
s The moon is in the sky = La luna è nel cielo
s I want to be an astronaut = Voglio fare l'astronauta
s We live on Earth = Viviamo sulla Terra
@ j24 | Il parco | 🌳 | Let's go to the park = andiamo al parco.
w park = parco | 🏞️
w tree = albero | 🌳
w flower = fiore | 🌸
w slide = scivolo | 🛝
w butterfly = farfalla | 🦋
w picnic = picnic | 🧺
s Let's go to the park = Andiamo al parco
s The butterfly is on the flower = La farfalla è sul fiore
s I like the slide = Mi piace lo scivolo
`);

addUnits('school', `
# Descrivere
@ s9 | Come sono | 🧑 | Gli aggettivi vanno prima del nome e non cambiano al plurale: tall boys, tall girls.
w tall = alto
w short = basso
w curly hair = capelli ricci
w glasses = occhiali
w friendly = simpatico
w shy = timido
w funny = divertente
s My sister is tall and funny = Mia sorella è alta e divertente
s He has got curly hair = Lui ha i capelli ricci
s I wear glasses = Porto gli occhiali
g She has got ___ hair. | long brown | brown long, longs brown | Prima la lunghezza, poi il colore: long brown hair.
g They are very ___. | friendly | friendlys, friendlies | Gli aggettivi non prendono la -s al plurale.
@ s10 | Le stagioni | 🍂 | In + stagione: in summer. What's the weather like? = che tempo fa?
w spring = primavera
w summer = estate
w autumn = autunno
w winter = inverno
w hot = caldo
w cold = freddo
w warm = tiepido
s It's hot in summer = D'estate fa caldo
s What's the weather like? = Che tempo fa?
s It snows in winter = D'inverno nevica
g We go skiing ___ winter. | in | on, at | Con le stagioni si usa in.
g What ___ the weather like today? | is | are, does | What is the weather like? = che tempo fa?
@ s11 | Sport e hobby | ⚽ | Play + sport con la palla (play football), go + attività in -ing (go swimming), do + arti marziali (do karate).
w play football = giocare a calcio
w go swimming = andare a nuotare
w do karate = fare karate
w play the piano = suonare il pianoforte
w draw = disegnare
w read = leggere
s I play football on Saturday = Gioco a calcio il sabato
s She goes swimming twice a week = Lei va a nuotare due volte a settimana
s Do you play an instrument? = Suoni uno strumento?
g I ___ swimming every Tuesday. | go | play, do | Go + attività in -ing.
g He plays ___ guitar. | the | a, an | Con gli strumenti si usa the.
@ s12 | Cosa succede adesso | 🎬 | Present continuous: am/is/are + verbo in -ing, per azioni in corso adesso.
w now = adesso
w at the moment = in questo momento
w reading = leggendo
w playing = giocando
w running = correndo
w raining = piovendo
s I am reading a book now = Sto leggendo un libro adesso
s It is raining at the moment = In questo momento sta piovendo
s What are you doing? = Cosa stai facendo?
g Look! The dog ___ in the garden. | is running | runs, are running | Azione in corso: is + -ing.
g They ___ TV right now. | are watching | watch, is watching | Con they: are + -ing.
# Tempo e routine
@ s13 | Che ore sono | ⏰ | Quarter past = e un quarto, half past = e mezza, quarter to = meno un quarto. At + orario.
w o'clock = in punto
w half past = e mezza
w quarter past = e un quarto
w quarter to = meno un quarto
w morning = mattina
w afternoon = pomeriggio
w evening = sera
s What time is it? = Che ore sono?
s It's quarter past eight = Sono le otto e un quarto
s School starts at eight o'clock = La scuola inizia alle otto
g Lunch is ___ one o'clock. | at | in, on | At + orario.
g I do my homework in the ___. | afternoon | at afternoon, on afternoon | In the morning, in the afternoon; ma at night.
@ s14 | Mi piace | 🍕 | Love, like, hate + -ing: I love reading. Con he/she: doesn't like.
w love = adorare
w like = piacere
w don't mind = non dispiacere
w hate = odiare
w favourite = preferito
w delicious = buonissimo
s I love reading comics = Adoro leggere i fumetti
s She doesn't like spiders = A lei non piacciono i ragni
s What's your favourite food? = Qual è il tuo cibo preferito?
g I hate ___ up early. | getting | got, gets | Hate + -ing.
g My brother ___ like fish. | doesn't | don't, isn't | He/she/it: doesn't.
@ s15 | Quanto spesso | 📆 | Always, usually, often, sometimes, never vanno prima del verbo: I often read.
w always = sempre
w usually = di solito
w often = spesso
w sometimes = a volte
w never = mai
w once a week = una volta a settimana
s I always brush my teeth = Mi lavo sempre i denti
s We sometimes eat pizza = A volte mangiamo la pizza
s How often do you go to the cinema? = Quanto spesso vai al cinema?
g She ___ late for school. | is never | never is, never are | Never va dopo il verbo essere.
g How ___ do you play tennis? | often | many, much | How often = quanto spesso.
@ s16 | In città | 🏙️ | Next to = accanto a, between = tra, opposite = di fronte a.
w library = biblioteca
w post office = ufficio postale
w hospital = ospedale
w supermarket = supermercato
w museum = museo
w between = tra
s The library is next to the school = La biblioteca è accanto alla scuola
s Is there a museum in your town? = C'è un museo nella tua città?
s The bank is between the café and the shop = La banca è tra il bar e il negozio
g The park is ___ the school and the church. | between | next, opposite to | Between... and... = tra... e...
# Nel mondo
@ s17 | Paesi e nazionalità | 🌍 | Paesi e nazionalità vogliono la maiuscola: Italy, Italian.
w Italy = Italia
w Italian = italiano
w England = Inghilterra
w English = inglese
w Spain = Spagna
w Spanish = spagnolo
w France = Francia
w French = francese
s I am Italian = Sono italiano
s She is from Spain = Lei viene dalla Spagna
s They speak French = Parlano francese
g Where ___ he from? | is | are, does | Con he si usa is.
g People in Germany speak ___. | German | Germanish, Germany | Germany = Germania, German = tedesco.
@ s18 | Ero, eravamo | 🏰 | Passato di essere: I/he/she/it was; you/we/they were.
w was = ero / era
w were = eri / erano
w yesterday = ieri
w last night = ieri sera
w last summer = l'estate scorsa
w at home = a casa
s I was at home yesterday = Ieri ero a casa
s We were at the beach last summer = L'estate scorsa eravamo al mare
s Were you tired? = Eri stanco?
g They ___ at school yesterday. | were | was, are | Con they: were.
g ___ she happy at the party? | Was | Were, Is | Domanda al passato con she: Was she...?
@ s19 | Il passato regolare | ✍️ | Past simple regolare: verbo + -ed (play → played). Negativo: didn't + verbo base.
w played = ho giocato
w watched = ho guardato
w visited = ho visitato
w cooked = ho cucinato
w walked = ho camminato
w didn't = non (al passato)
s I played with my friends = Ho giocato con i miei amici
s We visited our grandparents = Siamo andati a trovare i nonni
s She didn't watch the film = Lei non ha guardato il film
g Last week I ___ my room. | tidied | tidy, tidyed | Consonante + y: la y diventa ied.
g He didn't ___ his homework. | finish | finished, finishes | Dopo didn't il verbo resta alla forma base.
@ s20 | Il passato irregolare | 🌀 | Alcuni verbi sono irregolari: go → went, eat → ate, see → saw, have → had.
w went = sono andato
w ate = ho mangiato
w saw = ho visto
w had = ho avuto
w made = ho fatto
w came = sono venuto
s We went to the zoo = Siamo andati allo zoo
s I ate an ice cream = Ho mangiato un gelato
s Did you see the lions? = Hai visto i leoni?
g Yesterday I ___ a cake. | made | maked, make | Make → made.
g Did you ___ to the party? | go | went, goes | Dopo did il verbo resta alla forma base.
# Racconti e progetti
@ s21 | Il futuro con going to | 🗓️ | Going to per piani: I am going to visit Rome.
w tomorrow = domani
w next week = la settimana prossima
w going to = avere intenzione di
w holiday = vacanza
w visit = visitare
w learn = imparare
s I'm going to learn to swim = Imparerò a nuotare
s We are going to visit London = Andremo a visitare Londra
s What are you going to do tomorrow? = Cosa farai domani?
g She ___ going to buy a new bike. | is | are, am | She + is going to.
g Are you going to ___ football? | play | playing, plays | Going to + verbo base.
@ s22 | Paragoni | 🐘 | Corti: -er than (bigger than). Lunghi: more... than (more beautiful than). Superlativo: the -est / the most.
w bigger = più grande
w smaller = più piccolo
w faster = più veloce
w more beautiful = più bello
w the tallest = il più alto
w than = di (nei paragoni)
s An elephant is bigger than a dog = Un elefante è più grande di un cane
s Cheetahs are faster than horses = I ghepardi sono più veloci dei cavalli
s She is the tallest in the class = Lei è la più alta della classe
g My bag is ___ than yours. | heavier | heavyer, more heavy | Heavy → heavier.
g This is the ___ book in the library. | most interesting | interestingest, more interesting | Aggettivi lunghi: the most.
@ s23 | Di chi è? | 🔑 | 's indica possesso: Tom's book. Whose? = di chi? Mine, yours, his, hers.
w whose = di chi
w mine = mio
w yours = tuo
w his = suo (di lui)
w hers = suo (di lei)
w ours = nostro
s Whose pencil is this? = Di chi è questa matita?
s It's mine = È mia
s This is my sister's room = Questa è la camera di mia sorella
g This is ___ bike. | Anna's | Annas, of Anna | Possesso: nome + 's.
g Is this your bag? Yes, it's ___. | mine | my, me | Mine sostituisce my + nome.
@ s24 | Regole a scuola | 📏 | Must = devi; mustn't = non devi (divieto). Have to = devi (obbligo).
w must = dovere
w mustn't = non devi
w have to = dovere
w rules = regole
w quiet = silenzioso
w on time = puntuale
s You must be on time = Devi essere puntuale
s We mustn't run in the corridor = Non dobbiamo correre in corridoio
s Do we have to wear a uniform? = Dobbiamo indossare la divisa?
g You ___ use your phone in class. | mustn't | don't must, not must | Divieto: mustn't.
g She ___ to get up early on Mondays. | has | have, must | Con she: has to.
`);
