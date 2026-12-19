// Percorso Scuola (80 lezioni, 8–13 anni). Formato spiegato in more-1.js.
(() => {
  const c = COURSES.find(x => x.id === 'school');
  COURSES.push({ id: '_old_school', units: c.units });
  c.units = [];
})();

addUnits('school', `
# In classe
> s1
> s2
> s3
> s4
@ s25 | Alfabeto e spelling | 🔤 | How do you spell it? = come si scrive? Le vocali sono a, e, i, o, u. Capital letter = lettera maiuscola.
w letter = lettera
w spell = fare lo spelling
w capital letter = lettera maiuscola
w vowel = vocale
w word = parola
w alphabet = alfabeto
w double = doppia
s How do you spell your name? = Come si scrive il tuo nome?
s It starts with a capital letter = Inizia con la lettera maiuscola
s "Apple" has a double P = "Apple" ha la P doppia
s There are twenty-six letters in the English alphabet = Nell'alfabeto inglese ci sono ventisei lettere
g How do you ___ "elephant"? | spell | spelling, spells | Do + verbo base.
g Names start with a ___ letter. | capital | capitol, big | Capital letter = maiuscola.
@ s26 | Le istruzioni dell'insegnante | 👩‍🏫 | Sit down = sedetevi. Stand up = alzatevi. Work in pairs = lavorate a coppie. Be quiet = fate silenzio.
w sit down = sedersi
w stand up = alzarsi
w listen = ascoltare
w work in pairs = lavorare a coppie
w be quiet = fare silenzio
w put up your hand = alzare la mano
w hand in = consegnare
s Sit down, please = Sedetevi, per favore
s Put up your hand if you know the answer = Alzate la mano se sapete la risposta
s Work in pairs = Lavorate a coppie
s Please hand in your homework = Per favore consegnate i compiti
g Put ___ your hand, please. | up | on, out | Put up your hand.
g Please ___ quiet. | be | are, being | Imperativo: be.
@ s27 | Gli oggetti della classe | 🖥️ | Board = lavagna. Dictionary = dizionario. Calculator = calcolatrice.
w board = lavagna
w computer = computer
w map = cartina
w calculator = calcolatrice
w dictionary = dizionario
w scissors = forbici
w glue stick = colla stick
s Look at the board = Guardate la lavagna
s Can I borrow your calculator? = Posso prendere in prestito la tua calcolatrice?
s Look up the word in the dictionary = Cerca la parola sul dizionario
s There's a map of Europe on the wall = C'è una cartina dell'Europa sul muro
g Can I ___ your scissors? | borrow | lend, borrowing | Borrow = prendere in prestito.
g Look ___ the board. | at | to, on | Look at.
@ s28 | La matematica in inglese | ➗ | Plus = più, minus = meno, times = per, divided by = diviso, equals = fa (uguale).
w plus = più
w minus = meno
w times = per
w divided by = diviso
w equals = uguale
w half = metà
w double = doppio
w answer = risultato
s Two plus three equals five = Due più tre fa cinque
s Ten minus four is six = Dieci meno quattro fa sei
s Three times four is twelve = Tre per quattro fa dodici
s Twenty divided by five is four = Venti diviso cinque fa quattro
g Six ___ two equals twelve. | times | plus, minus | Times = per.
g Half of ten ___ five. | is | are, be | Half of ten is five.
@ s29 | Domande in classe | 🙋 | Can I go to the toilet? What does... mean? I don't understand. I've finished!
w question = domanda
w answer = risposta
w mean = significare
w understand = capire
w finished = finito
w repeat = ripetere
w again = di nuovo
s What does "brave" mean? = Cosa significa "brave"?
s I don't understand the question = Non capisco la domanda
s I've finished! = Ho finito!
s Can you say it again, please? = Puoi ripeterlo, per favore?
g What ___ this word mean? | does | do, is | Domanda con does.
g I don't ___ the exercise. | understand | understanding, understands | Don't + verbo base.
@ s30 | Storia: La nuova compagna | 📖 | Una nuova alunna arriva in classe.
t Teacher | Good morning, everyone. This is Aiko. She's from Japan. = Buongiorno a tutti. Questa è Aiko. Viene dal Giappone.
q Where is Aiko from? | Japan | China, Spain
t Aiko | Hello. Nice to meet you. = Ciao. Piacere di conoscervi.
t Teacher | Sit next to Luca, please. Luca, can you help Aiko? = Siediti vicino a Luca, per favore. Luca, puoi aiutare Aiko?
t Luca | Of course! Do you need a pencil? = Certo! Ti serve una matita?
q What does Luca offer Aiko? | a pencil | a book, a sandwich
t Aiko | Yes, please. Thank you! How do you spell your name? = Sì, grazie! Come si scrive il tuo nome?
t Luca | L-U-C-A. = L-U-C-A.
q Who does Aiko sit next to? | Luca | the teacher, the window
# Io e gli altri
> s5
> s6
> s7
> s8
@ s31 | La famiglia allargata | 👨‍👩‍👧‍👦 | Aunt = zia, uncle = zio, cousin = cugino. Grandparents = nonni. Twins = gemelli.
w aunt = zia
w uncle = zio
w cousin = cugino
w grandparents = nonni
w twins = gemelli
w only child = figlio unico
w niece = nipote (femmina)
s My aunt lives in London = Mia zia vive a Londra
s I have three cousins = Ho tre cugini
s My grandparents are from Canada = I miei nonni vengono dal Canada
s They're twins, but they're very different = Sono gemelli, ma sono molto diversi
g My mum's sister is my ___. | aunt | uncle, cousin | Aunt = zia.
g I'm an only ___. | child | children, son only | Only child = figlio unico.
@ s32 | Gli amici | 🤝 | Make friends = fare amicizia. Share = condividere. Get on well = andare d'accordo.
w best friend = migliore amico
w make friends = fare amicizia
w share = condividere
w help = aiutare
w argue = litigare
w kind = gentile
w secret = segreto
s It's easy to make friends at this school = In questa scuola è facile fare amicizia
s We share our snacks = Condividiamo le merende
s Good friends help each other = I buoni amici si aiutano
s Can you keep a secret? = Sai mantenere un segreto?
g I ___ friends with Tom on the first day. | made | did, got | Make friends.
g We sometimes argue, but we always make ___. | up | out, on | Make up = fare pace.
@ s33 | Mio, tuo, suo | 🔑 | My, your, his, her, its, our, their. Its = suo (di una cosa o un animale).
w my = mio
w your = tuo
w his = suo (di lui)
w her = suo (di lei)
w its = suo (di cosa o animale)
w our = nostro
w their = loro
s This is my school = Questa è la mia scuola
s Her name is Emma = Si chiama Emma
s The dog is eating its food = Il cane sta mangiando il suo cibo
s Their house is very big = La loro casa è molto grande
g The cat is playing with ___ ball. | its | it's, his | Its = suo (animale o cosa).
g Tom and Sara love ___ dog. | their | there, they're | Their = loro.
@ s34 | Io e me | 🙃 | Soggetto: I, you, he, she, it, we, they. Dopo il verbo: me, you, him, her, it, us, them.
w me = me
w him = lui
w her = lei
w us = noi
w them = loro
w with = con
w for = per
s Can you help me? = Puoi aiutarmi?
s I play with him every day = Gioco con lui tutti i giorni
s This present is for her = Questo regalo è per lei
s Come with us! = Vieni con noi!
g Can you come with ___? | us | we, our | Dopo la preposizione: us.
g I like Anna. I see ___ every day. | her | she, hers | Dopo il verbo: her.
@ s35 | Prendersi cura degli animali | 🐾 | Feed = dare da mangiare. Walk the dog = portare fuori il cane. Vet = veterinario.
w feed = dare da mangiare
w walk the dog = portare fuori il cane
w cage = gabbia
w tank = acquario
w vet = veterinario
w look after = prendersi cura di
w clean = pulire
s I feed the cat every morning = Do da mangiare al gatto ogni mattina
s My dad walks the dog after dinner = Mio papà porta fuori il cane dopo cena
s The turtle lives in a tank = La tartaruga vive in un acquario
s We took the rabbit to the vet = Abbiamo portato il coniglio dal veterinario
g Who looks ___ the dog when you're away? | after | up, into | Look after.
g I ___ my fish twice a day. | feed | food, feeds | I + verbo base.
@ s36 | Storia: La festa di Sara | 📖 | Due amici parlano di una festa.
t Max | Are you going to Sara's party on Saturday? = Vai alla festa di Sara sabato?
t Lea | Yes! I bought her a present. It's a book about horses. = Sì! Le ho comprato un regalo. È un libro sui cavalli.
q What present did Lea buy? | a book about horses | a horse, a game
t Max | Cool! Can I come with you? My mum can drive us. = Forte! Posso venire con te? Mia mamma può accompagnarci.
t Lea | Great! Her party starts at four. = Fantastico! La sua festa inizia alle quattro.
q What time does the party start? | at four | at two, at six
t Max | I'll bring my football. We can play in her garden! = Porto il mio pallone. Possiamo giocare nel suo giardino!
q Where will they play football? | in Sara's garden | at school, in the park
# Descrivere
> s9
> s10
> s11
> s12
@ s37 | Il mio aspetto | 🪞 | Freckles = lentiggini. Ponytail = coda di cavallo. Straight hair = capelli lisci.
w freckles = lentiggini
w ponytail = coda di cavallo
w straight hair = capelli lisci
w curly hair = capelli ricci
w dimples = fossette
w brown eyes = occhi castani
w fringe = frangia
s She has freckles and red hair = Ha le lentiggini e i capelli rossi
s I usually wear a ponytail = Di solito porto la coda di cavallo
s He has straight black hair = Ha i capelli lisci e neri
s My brother has brown eyes = Mio fratello ha gli occhi castani
g She has ___ blonde hair. | long | longs, a long | Hair è singolare e senza a.
g He ___ got curly hair. | has | have, is | He has got.
@ s38 | Vestiti e divisa | 👕 | Uniform = divisa. Trainers = scarpe da ginnastica. Hoodie = felpa con cappuccio.
w uniform = divisa
w tie = cravatta
w trainers = scarpe da ginnastica
w hoodie = felpa
w cap = cappellino
w shorts = pantaloncini
w sweater = maglione
s We wear a uniform at school = A scuola portiamo la divisa
s I love my new trainers = Adoro le mie scarpe da ginnastica nuove
s Put on your hoodie, it's cold = Mettiti la felpa, fa freddo
s In summer I wear shorts = D'estate porto i pantaloncini
g I'm wearing ___ new trainers. | my | me, mine | My + nome.
g Take ___ your cap in class. | off | out, of | Take off = togliersi.
@ s39 | Più... di | 📏 | Comparativi: aggettivo corto + -er + than (taller than). Aggettivo lungo: more + aggettivo + than.
w taller = più alto
w older = più grande (età)
w faster = più veloce
w stronger = più forte
w more difficult = più difficile
w more interesting = più interessante
w than = di
s My brother is older than me = Mio fratello è più grande di me
s A cheetah is faster than a lion = Un ghepardo è più veloce di un leone
s Maths is more difficult than art = La matematica è più difficile dell'arte
s My dog is stronger than your dog = Il mio cane è più forte del tuo
g My sister is ___ than me. | younger | more young, youngest | Corto: -er.
g Science is more interesting ___ history. | than | that, then | Comparativo + than.
@ s40 | Il più... | 🏅 | Superlativi: the + aggettivo + -est (the tallest). Lunghi: the most (the most beautiful). Good → the best.
w the tallest = il più alto
w the fastest = il più veloce
w the biggest = il più grande
w the best = il migliore
w the worst = il peggiore
w the most beautiful = il più bello
w in the world = al mondo
s The blue whale is the biggest animal in the world = La balenottera azzurra è l'animale più grande del mondo
s She's the best player in the team = È la migliore giocatrice della squadra
s It's the most beautiful beach I know = È la spiaggia più bella che conosco
s Who is the tallest in your class? = Chi è il più alto della tua classe?
g Mount Everest is the ___ mountain in the world. | highest | higher, most high | Superlativo: the -est.
g This is the ___ day of my life! | best | goodest, better | Good → the best.
@ s41 | Dire cosa ne pensi | 😎 | Brilliant = fantastico. Awful = orribile. Weird = strano. Cool = forte.
w brilliant = fantastico
w cool = forte
w awesome = pazzesco
w awful = orribile
w weird = strano
w boring = noioso
w funny = divertente
s The film was brilliant! = Il film era fantastico!
s That's so cool! = È fortissimo!
s The weather is awful today = Oggi il tempo è orribile
s This food tastes weird = Questo cibo ha un sapore strano
g The match was ___! We won 5–0! | awesome | awful, boring | Awesome = pazzesco.
g I didn't like the book. It was ___. | boring | bored, brilliant | Boring = noioso (cosa).
@ s42 | Storia: Il ritratto | 📖 | In classe di arte gli alunni descrivono un compagno.
t Teacher | Today, describe a friend. Who wants to start? = Oggi descrivete un amico. Chi vuole iniziare?
t Nina | Me! My friend is tall, with curly brown hair and freckles. = Io! Il mio amico è alto, con i capelli castani ricci e le lentiggini.
q What does Nina's friend have? | freckles | glasses, a beard
t Nina | He's the funniest boy in the class. He's taller than me. = È il ragazzo più divertente della classe. È più alto di me.
t Teacher | Is it Tom? = È Tom?
t Nina | Yes! = Sì!
q Who is Nina describing? | Tom | the teacher, herself
q What is Tom like? | funny | shy, boring
# Tempo e routine
> s13
> s14
> s15
> s16
@ s43 | L'orario scolastico | 🕘 | Timetable = orario. Break = intervallo. Assembly = riunione di tutta la scuola. P.E. kit = tuta da ginnastica.
w timetable = orario
w break = intervallo
w lunch = pranzo
w assembly = assemblea
w homework = compiti
w test = verifica
w project = ricerca
s We have break at half past ten = Abbiamo l'intervallo alle dieci e mezza
s What's on the timetable today? = Cosa c'è nell'orario oggi?
s We have a maths test on Friday = Venerdì abbiamo una verifica di matematica
s I'm doing a project about volcanoes = Sto facendo una ricerca sui vulcani
g We have a test ___ Friday. | on | in, at | On + giorno.
g I'm doing a project ___ animals. | about | of, on to | A project about.
@ s44 | Domande al presente | ❓ | Do you...? / Does he...? Risposte brevi: Yes, I do. No, she doesn't.
w do you = (tu)
w does he = (lui)
w yes, I do = sì
w no, I don't = no
w does she = (lei)
w usually = di solito
w every day = ogni giorno
s Do you like school? = Ti piace la scuola?
s Does your brother play football? = Tuo fratello gioca a calcio?
s Yes, he does = Sì
s Where do you live? = Dove abiti?
g ___ your sister like music? | Does | Do, Is | He / she: does.
g Do you speak French? No, I ___. | don't | doesn't, not | Risposta breve: No, I don't.
@ s45 | Club e attività | 🎭 | Practice = allenamento. Match = partita. Team = squadra. Coach = allenatore.
w club = club
w practice = allenamento
w match = partita
w team = squadra
w coach = allenatore
w join = iscriversi
w rehearsal = prova
s I joined the drama club = Mi sono iscritto al club di teatro
s Football practice is on Wednesday = L'allenamento di calcio è il mercoledì
s Our team won the match = La nostra squadra ha vinto la partita
s The coach is very strict = L'allenatore è molto severo
g I'm in the school basketball ___. | team | group, club team | Team = squadra.
g Practice starts ___ four o'clock. | at | on, in | At + ora.
@ s46 | Faccende di casa | 🧹 | Chores = faccende. Tidy your room = metti in ordine la camera. Set the table = apparecchiare.
w chores = faccende
w tidy your room = mettere in ordine la camera
w make the bed = rifare il letto
w set the table = apparecchiare
w wash up = lavare i piatti
w take out the rubbish = portare fuori la spazzatura
w hoover = passare l'aspirapolvere
s I tidy my room on Saturday = Il sabato metto in ordine la camera
s Can you set the table, please? = Puoi apparecchiare, per favore?
s My brother never makes his bed = Mio fratello non rifà mai il letto
s It's your turn to take out the rubbish = Tocca a te portare fuori la spazzatura
g It's your turn ___ wash up. | to | for, at | It's your turn to.
g I ___ the table every evening. | set | put up, lay out of | Set the table.
@ s47 | Adesso o sempre? | ⏰ | Present simple per le abitudini (I play tennis on Monday). Present continuous per adesso (I'm playing tennis now).
w now = adesso
w every day = ogni giorno
w usually = di solito
w at the moment = in questo momento
w today = oggi
w always = sempre
w right now = proprio ora
s I usually walk to school, but today I'm going by bus = Di solito vado a scuola a piedi, ma oggi vado in autobus
s She plays the piano every day = Suona il pianoforte ogni giorno
s Shh! The baby is sleeping = Shh! Il bambino sta dormendo
s What are you reading at the moment? = Cosa stai leggendo in questo momento?
g Look! It ___. | is snowing | snows, snowing | Adesso: present continuous.
g We ___ to the cinema every Friday. | go | are going now, goes | Abitudine: present simple.
@ s48 | Storia: Una settimana piena | 📖 | Due amici confrontano i loro impegni.
t Ella | Do you want to come to the park on Wednesday? = Vuoi venire al parco mercoledì?
t Jack | I can't. I have football practice on Wednesday. = Non posso. Il mercoledì ho allenamento di calcio.
q What does Jack do on Wednesday? | football practice | piano lessons, swimming
t Ella | What about Thursday? = E giovedì?
t Jack | On Thursday I help at home. I tidy my room and wash up. = Il giovedì aiuto a casa. Metto in ordine la camera e lavo i piatti.
q What does Jack do on Thursday? | chores at home | football, homework at school
t Ella | Friday, then? = Venerdì allora?
t Jack | Yes! Friday is perfect. = Sì! Venerdì è perfetto.
q When will they go to the park? | on Friday | on Wednesday, on Thursday
# Nel mondo
> s17
> s18
> s19
> s20
@ s49 | Capitali e bandiere | 🚩 | The capital of Italy is Rome = la capitale dell'Italia è Roma. Flag = bandiera.
w capital = capitale
w flag = bandiera
w country = paese
w continent = continente
w population = popolazione
w border = confine
w language = lingua
s The capital of France is Paris = La capitale della Francia è Parigi
s The Italian flag is green, white and red = La bandiera italiana è verde, bianca e rossa
s Italy is in Europe = L'Italia è in Europa
s They speak Portuguese in Brazil = In Brasile parlano portoghese
g The capital ___ Spain is Madrid. | of | in, from | The capital of.
g Australia is a country and a ___. | continent | contient, continental | Continent = continente.
@ s50 | Animali e habitat | 🐧 | Desert = deserto. Jungle = giungla. Ocean = oceano. Arctic = Artico.
w desert = deserto
w jungle = giungla
w ocean = oceano
w Arctic = Artico
w savannah = savana
w camel = cammello
w polar bear = orso polare
s Camels live in the desert = I cammelli vivono nel deserto
s Polar bears live in the Arctic = Gli orsi polari vivono nell'Artico
s Lions live in the savannah = I leoni vivono nella savana
s Whales live in the ocean = Le balene vivono nell'oceano
g Penguins live ___ Antarctica. | in | on, at | In + luogo.
g Camels can live without water ___ days. | for | since, during the | For + durata.
@ s51 | Il clima nel mondo | 🌡️ | It's hot and dry = è caldo e secco. It's cold and snowy = è freddo e nevoso.
w hot = caldo
w dry = secco
w wet = umido / piovoso
w freezing = gelido
w tropical = tropicale
w climate = clima
w temperature = temperatura
s It's hot and dry in the desert = Nel deserto è caldo e secco
s The climate in Britain is quite wet = Il clima in Gran Bretagna è piuttosto piovoso
s It's freezing in the Arctic = Nell'Artico si gela
s The temperature is thirty degrees = La temperatura è di trenta gradi
g It's ___ cold in Siberia. | very | much, a lot | Very + aggettivo.
g The weather in Thailand is hot and ___. | wet | wetted, water | Wet = umido.
@ s52 | Viaggio in famiglia | ✈️ | We're going on holiday = andiamo in vacanza. Suitcase = valigia. Passport = passaporto.
w holiday = vacanza
w suitcase = valigia
w passport = passaporto
w plane = aereo
w airport = aeroporto
w beach = spiaggia
w souvenir = souvenir
s We're going on holiday to Thailand = Andiamo in vacanza in Thailandia
s Don't forget your passport = Non dimenticare il passaporto
s The plane leaves at six = L'aereo parte alle sei
s I bought a souvenir for my friend = Ho comprato un souvenir per il mio amico
g We're going ___ holiday next week. | on | in, at | On holiday.
g I packed my ___ last night. | suitcase | suitcases of, suitecase | Suitcase = valigia.
@ s53 | Cibo dal mondo | 🍣 | Sushi comes from Japan = il sushi viene dal Giappone. Spicy = piccante.
w sushi = sushi
w curry = curry
w noodles = spaghetti di riso
w tacos = tacos
w spicy = piccante
w sweet = dolce
w taste = assaggiare
s Sushi comes from Japan = Il sushi viene dal Giappone
s Thai food is often spicy = Il cibo thailandese è spesso piccante
s I love noodles with vegetables = Adoro i noodles con le verdure
s Have you ever tasted tacos? = Hai mai assaggiato i tacos?
g Pizza comes ___ Italy. | from | of, by | Come from.
g This curry is too ___ for me! | spicy | spice, spiced up | Spicy = piccante.
@ s54 | Storia: Le vacanze in Vietnam | 📖 | Un'alunna racconta le sue vacanze.
t Teacher | Mai, where did you go on holiday? = Mai, dove sei andata in vacanza?
t Mai | We went to Vietnam. My grandmother lives there. = Siamo andati in Vietnam. Mia nonna vive lì.
q Who lives in Vietnam? | Mai's grandmother | Mai's teacher, Mai's cousin
t Teacher | Wonderful! What was the weather like? = Che bello! Com'era il tempo?
t Mai | It was hot and wet. It rained every afternoon! = Faceva caldo ed era umido. Pioveva ogni pomeriggio!
q What was the weather like? | hot and wet | cold and dry, snowy
t Mai | I ate noodles every day, but the curry was too spicy. = Ho mangiato noodles tutti i giorni, ma il curry era troppo piccante.
q What was too spicy? | the curry | the noodles, the ice cream
# Racconti e progetti
> s21
> s22
> s23
> s24
@ s55 | Domande al passato | 🔍 | Did you...? Where did you go? What did you do? Risposte: Yes, I did. No, I didn't.
w did you = (tu, passato)
w yes, I did = sì
w no, I didn't = no
w where did = dove
w what did = cosa
w when did = quando
w last weekend = lo scorso fine settimana
s Did you have fun? = Ti sei divertito?
s Where did you go last weekend? = Dove sei andato lo scorso fine settimana?
s What did you eat? = Cosa hai mangiato?
s Yes, I did! = Sì!
g Did you ___ the film? | like | liked, likes | Dopo did: verbo base.
g ___ did you go yesterday? To the zoo. | Where | What, Who | Where = dove.
@ s56 | La gita scolastica | 🚌 | School trip = gita. Museum = museo. Guide = guida. Packed lunch = pranzo al sacco.
w school trip = gita scolastica
w museum = museo
w guide = guida
w packed lunch = pranzo al sacco
w coach = pullman
w exhibition = mostra
w gift shop = negozio di souvenir
s We went on a school trip to Venice = Siamo andati in gita a Venezia
s The guide showed us the paintings = La guida ci ha mostrato i quadri
s We had a packed lunch in the park = Abbiamo mangiato il pranzo al sacco al parco
s We travelled by coach = Abbiamo viaggiato in pullman
g We went ___ a school trip. | on | in, to | Go on a trip.
g We travelled ___ coach. | by | with, on the | By + mezzo.
@ s57 | Previsioni sul futuro | 🔮 | Will per le previsioni: I think it will rain. In the future, people will...
w will = (futuro)
w won't = non (futuro)
w in the future = in futuro
w I think = penso
w maybe = forse
w robot = robot
w flying car = macchina volante
s In the future, robots will help us at home = In futuro i robot ci aiuteranno in casa
s I think it will rain tomorrow = Penso che domani pioverà
s Maybe we'll have flying cars = Forse avremo le macchine volanti
s I won't forget your birthday = Non dimenticherò il tuo compleanno
g I think our team ___ win. | will | wills, is | Previsione: will.
g People ___ live on Mars one day. | might | mights, might to | Might + verbo base.
@ s58 | Dare consigli | 💡 | You should = dovresti. You shouldn't = non dovresti.
w should = dovresti
w shouldn't = non dovresti
w advice = consiglio
w study = studiare
w sleep = dormire
w eat fruit = mangiare frutta
w screen = schermo
s You should go to bed early = Dovresti andare a letto presto
s You shouldn't eat so many sweets = Non dovresti mangiare così tante caramelle
s You should study for the test = Dovresti studiare per la verifica
s We shouldn't spend so long on screens = Non dovremmo passare così tanto tempo davanti agli schermi
g You should ___ more water. | drink | drinking, to drink | Should + verbo base.
g You ___ shout in the library. | shouldn't | don't should, not should | Shouldn't = non dovresti.
@ s59 | C'era, c'erano | 🏚️ | There was = c'era. There were = c'erano.
w there was = c'era
w there were = c'erano
w castle = castello
w crowd = folla
w a lot of = tanti
w nobody = nessuno
w old = vecchio
s There was an old castle on the hill = C'era un vecchio castello sulla collina
s There were a lot of people at the concert = C'erano tante persone al concerto
s There wasn't anybody in the park = Non c'era nessuno al parco
s Were there any animals? = C'erano animali?
g There ___ three dogs in the garden. | were | was, is | Plurale al passato: there were.
g There ___ a big storm last night. | was | were, is | Singolare al passato: there was.
@ s60 | Storia: La gita al museo | 📖 | Due compagni parlano della gita.
t Teacher | Did you enjoy the museum? = Vi è piaciuto il museo?
t Omar | Yes! There were dinosaur bones and a huge T-rex! = Sì! C'erano ossa di dinosauro e un enorme tirannosauro!
q What was in the museum? | dinosaur bones | paintings only, cars
t Teacher | What was your favourite part? = Qual è stata la parte preferita?
t Lucy | The gift shop! I bought a dinosaur pencil. = Il negozio di souvenir! Ho comprato una matita a forma di dinosauro.
q What did Lucy buy? | a dinosaur pencil | a T-shirt, a book
t Omar | I think one day I will be a scientist. = Penso che un giorno sarò uno scienziato.
q What does Omar want to be? | a scientist | a teacher, a footballer
# Scienza e natura
@ s61 | Il corpo umano | ❤️ | Heart = cuore. Lungs = polmoni. Bones = ossa. Brain = cervello. Blood = sangue.
w heart = cuore
w lungs = polmoni
w bones = ossa
w muscles = muscoli
w brain = cervello
w blood = sangue
w skeleton = scheletro
s The heart pumps blood = Il cuore pompa il sangue
s We breathe with our lungs = Respiriamo con i polmoni
s Adults have two hundred and six bones = Gli adulti hanno duecentosei ossa
s Exercise makes your muscles strong = L'esercizio rende i muscoli forti
g The ___ pumps blood around the body. | heart | head, hurt | Heart = cuore.
g We think with our ___. | brain | brains of, brian | Brain = cervello.
@ s62 | Le piante | 🌱 | Seed = seme. Root = radice. Leaf = foglia (plurale leaves). Grow = crescere.
w seed = seme
w root = radice
w leaf = foglia
w stem = stelo
w grow = crescere
w sunlight = luce del sole
w water = annaffiare
s Plants need water and sunlight = Le piante hanno bisogno di acqua e luce
s The roots are under the ground = Le radici sono sotto terra
s A tree grows from a small seed = Un albero cresce da un piccolo seme
s The leaves turn yellow in autumn = In autunno le foglie diventano gialle
g One leaf, two ___. | leaves | leafs, leafes | Leaf → leaves.
g Plants grow ___ seeds. | from | of, by | Grow from.
@ s63 | Il sistema solare | 🪐 | Planet = pianeta. Orbit = orbita. The Earth goes round the Sun = la Terra gira intorno al Sole.
w planet = pianeta
w orbit = orbita
w Mars = Marte
w Jupiter = Giove
w the Sun = il Sole
w star = stella
w gravity = gravità
s The Earth goes round the Sun = La Terra gira intorno al Sole
s Jupiter is the biggest planet = Giove è il pianeta più grande
s Mars is called the red planet = Marte è chiamato il pianeta rosso
s The Sun is a star = Il Sole è una stella
g The Moon goes ___ the Earth. | round | about of, in | Go round = girare intorno.
g Jupiter is the ___ planet in our solar system. | biggest | bigest, most big | Big → the biggest.
@ s64 | Solido, liquido, gas | 🧊 | Solid = solido. Liquid = liquido. Gas = gas. Melt = sciogliersi. Freeze = congelarsi. Boil = bollire.
w solid = solido
w liquid = liquido
w gas = gas
w melt = sciogliersi
w freeze = congelarsi
w boil = bollire
w steam = vapore
s Ice is a solid = Il ghiaccio è un solido
s Water boils at one hundred degrees = L'acqua bolle a cento gradi
s Ice melts in the sun = Il ghiaccio si scioglie al sole
s Water freezes at zero degrees = L'acqua gela a zero gradi
g Chocolate ___ when it's hot. | melts | melt, melting | It + verbo + s.
g When water boils, it turns into ___. | steam | ice, stone | Steam = vapore.
@ s65 | Proteggere l'ambiente | 🌍 | Recycle = riciclare. Save energy = risparmiare energia. Rubbish = spazzatura. Plastic = plastica.
w recycle = riciclare
w rubbish = spazzatura
w plastic = plastica
w save energy = risparmiare energia
w turn off = spegnere
w pollution = inquinamento
w planet = pianeta
s We recycle paper and plastic = Ricicliamo carta e plastica
s Turn off the lights when you leave = Spegni le luci quando esci
s Don't throw rubbish on the ground = Non buttare la spazzatura per terra
s We must protect our planet = Dobbiamo proteggere il nostro pianeta
g Please turn ___ the tap. | off | out, down | Turn off = spegnere / chiudere.
g We should use less ___. | plastic | plastics of, plastical | Plastic = plastica.
@ s66 | Esperimenti | 🧪 | Experiment = esperimento. Measure = misurare. Result = risultato. Predict = prevedere.
w experiment = esperimento
w measure = misurare
w result = risultato
w predict = prevedere
w test tube = provetta
w safety glasses = occhiali di protezione
w record = annotare
s Today we're doing an experiment = Oggi facciamo un esperimento
s Measure the water carefully = Misura l'acqua con attenzione
s Write down your results = Scrivi i tuoi risultati
s Wear your safety glasses = Indossa gli occhiali di protezione
g Write ___ the results in your notebook. | down | up, on | Write down = annotare.
g We ___ an experiment in science class. | did | made, had | Do an experiment.
@ s67 | Il tempo come uno scienziato | ⛅ | Thermometer = termometro. Degrees = gradi. Cloud = nuvola. Forecast = previsioni.
w thermometer = termometro
w degrees = gradi
w cloud = nuvola
w forecast = previsioni
w rain gauge = pluviometro
w wind = vento
w storm = temporale
s The thermometer shows twenty degrees = Il termometro segna venti gradi
s Grey clouds mean rain = Le nuvole grigie significano pioggia
s The forecast says it will be windy = Le previsioni dicono che ci sarà vento
s There was a big storm last night = Ieri notte c'è stato un grosso temporale
g It's twenty-five ___ today. | degrees | degree, grades | Plurale: degrees.
g The forecast says it ___ rain. | will | is, does | Previsione: will.
@ s68 | Dinosauri e fossili | 🦴 | Fossil = fossile. Extinct = estinto. Millions of years ago = milioni di anni fa.
w fossil = fossile
w extinct = estinto
w millions of years ago = milioni di anni fa
w meat-eater = carnivoro
w plant-eater = erbivoro
w scientist = scienziato
w discover = scoprire
s Dinosaurs lived millions of years ago = I dinosauri vivevano milioni di anni fa
s Dinosaurs are extinct = I dinosauri sono estinti
s The T-rex was a meat-eater = Il tirannosauro era carnivoro
s Scientists discovered a new fossil = Gli scienziati hanno scoperto un nuovo fossile
g Dinosaurs lived millions of years ___. | ago | before, past | Ago = fa.
g The T-rex ___ a meat-eater. | was | is, were | Passato: was.
@ s69 | Mammiferi, uccelli, rettili | 🦎 | Mammal = mammifero. Bird = uccello. Reptile = rettile. Feathers = piume. Scales = squame.
w mammal = mammifero
w bird = uccello
w reptile = rettile
w feathers = piume
w scales = squame
w fur = pelliccia
w lay eggs = deporre le uova
s A dolphin is a mammal = Il delfino è un mammifero
s Birds have feathers = Gli uccelli hanno le piume
s Snakes and turtles are reptiles = Serpenti e tartarughe sono rettili
s Reptiles lay eggs = I rettili depongono le uova
g Birds are covered in ___. | feathers | fur, scales | Feathers = piume.
g A turtle is a ___. | reptile | mammal, bird | Reptile = rettile.
@ s70 | Storia: L'esperimento del vulcano | 📖 | Due compagni fanno un esperimento a scuola.
t Teacher | Today we're making a volcano. Put on your safety glasses! = Oggi facciamo un vulcano. Mettete gli occhiali di protezione!
t Sam | What do we need? = Cosa ci serve?
t Teacher | Baking soda, vinegar and red paint. = Bicarbonato, aceto e colore rosso.
q What do they need for the volcano? | baking soda and vinegar | ice and water, sand and stones
t Mia | I predict it will explode! = Prevedo che esploderà!
t Sam | Look! It's working! It's bubbling everywhere! = Guarda! Funziona! Fa bolle dappertutto!
q What did Mia predict? | it would explode | nothing would happen, it would freeze
t Teacher | Great! Now write down your results. = Benissimo! Ora scrivete i vostri risultati.
q What must they do at the end? | write down the results | go home, clean the classroom
# Tecnologia e creatività
@ s71 | Internet in sicurezza | 🔒 | Password = password. Never share = non condividere mai. Screen time = tempo davanti allo schermo.
w password = password
w website = sito
w online = in rete
w screen time = tempo davanti allo schermo
w share = condividere
w stranger = sconosciuto
w safe = al sicuro
s Never share your password = Non condividere mai la tua password
s Don't talk to strangers online = Non parlare con sconosciuti online
s Tell an adult if something worries you = Dillo a un adulto se qualcosa ti preoccupa
s I have one hour of screen time a day = Ho un'ora di schermo al giorno
g Never ___ your password with anyone. | share | sharing, shares | Never + verbo base.
g Tell an adult ___ you feel worried. | if | what, which | If = se.
@ s72 | Videogiochi | 🎮 | Level = livello. Score = punteggio. Player = giocatore. Game over = fine partita.
w level = livello
w score = punteggio
w player = giocatore
w win = vincere
w lose = perdere
w game over = fine partita
w controller = joypad
s I'm on level ten! = Sono al livello dieci!
s My high score is five thousand = Il mio record è cinquemila punti
s Can I be player two? = Posso essere il giocatore due?
s Oh no, game over! = Oh no, fine partita!
g I'm ___ level five. | on | in, at the | On level five.
g We ___ the game! Hooray! | won | winned, win | Win → won.
@ s73 | L'arte | 🎨 | Paint = dipingere. Draw = disegnare. Brush = pennello. Picture = quadro, disegno.
w paint = dipingere
w draw = disegnare
w brush = pennello
w picture = quadro
w colour in = colorare
w sculpture = scultura
w artist = artista
s I love painting with watercolours = Adoro dipingere con gli acquerelli
s Draw a picture of your family = Disegna la tua famiglia
s Clean your brush, please = Pulisci il pennello, per favore
s Picasso was a famous artist = Picasso era un artista famoso
g Colour ___ the flower in red. | in | on, at | Colour in = colorare.
g She ___ a beautiful picture yesterday. | drew | drawed, draw | Draw → drew.
@ s74 | Musica e strumenti | 🎻 | Play the violin = suonare il violino. Choir = coro. Practise = esercitarsi.
w violin = violino
w drums = batteria
w flute = flauto
w choir = coro
w practise = esercitarsi
w song = canzone
w concert = concerto
s I play the flute at school = A scuola suono il flauto
s I sing in the school choir = Canto nel coro della scuola
s I practise the piano every day = Mi esercito al pianoforte ogni giorno
s The school concert is in June = Il concerto della scuola è a giugno
g I play ___ drums in a band. | the | an, one | Play the + strumento.
g You need to ___ every day. | practise | practice to, practising | Need to + verbo base.
@ s75 | Teatro e recita | 🎭 | Play = recita. Stage = palco. Costume = costume. Rehearse = provare. Audience = pubblico.
w play = recita
w stage = palco
w costume = costume
w rehearse = fare le prove
w audience = pubblico
w lines = battute
w role = parte
s We're doing a play at Christmas = A Natale facciamo una recita
s I have to learn my lines = Devo imparare le mie battute
s The audience clapped at the end = Alla fine il pubblico ha applaudito
s I'm playing the role of the king = Interpreto la parte del re
g We ___ every afternoon before the show. | rehearse | rehearsal, rehearsing | We + verbo base.
g I'm nervous about going on ___. | stage | stadium, stages of | Go on stage.
@ s76 | Sport a scuola | 🏃 | Race = gara. Medal = medaglia. Sports day = giornata dello sport. Cheer = fare il tifo.
w race = gara
w medal = medaglia
w sports day = giornata dello sport
w cheer = fare il tifo
w finish line = traguardo
w relay = staffetta
w first place = primo posto
s I won a gold medal on sports day = Ho vinto una medaglia d'oro alla giornata dello sport
s Our class won the relay race = La nostra classe ha vinto la staffetta
s Everyone cheered for me = Tutti hanno fatto il tifo per me
s She came first in the race = È arrivata prima nella gara
g She came ___ in the race. | first | the first, one | Come first = arrivare primo.
g We cheered ___ our team. | for | to, at | Cheer for.
@ s77 | Fumetti e libri | 📚 | Comic = fumetto. Hero = eroe. Villain = cattivo. Character = personaggio.
w comic = fumetto
w hero = eroe
w villain = cattivo
w character = personaggio
w author = autore
w chapter = capitolo
w ending = finale
s I love reading comics = Adoro leggere i fumetti
s The villain wants to destroy the city = Il cattivo vuole distruggere la città
s My favourite character is the dragon = Il mio personaggio preferito è il drago
s The ending was a big surprise = Il finale è stato una grande sorpresa
g The ___ always saves the day. | hero | villain, heroes | Hero = eroe.
g I'm reading the last ___ of the book. | chapter | capital, page of | Chapter = capitolo.
@ s78 | Inventare una storia | ✍️ | Once upon a time = c'era una volta. Suddenly = all'improvviso. In the end = alla fine.
w once upon a time = c'era una volta
w suddenly = all'improvviso
w then = poi
w after that = dopo
w in the end = alla fine
w happily ever after = felici e contenti
w adventure = avventura
s Once upon a time, there was a little dragon = C'era una volta un piccolo drago
s Suddenly, the door opened = All'improvviso la porta si aprì
s In the end, they became friends = Alla fine diventarono amici
s They lived happily ever after = Vissero felici e contenti
g ___ upon a time, there was a king. | Once | One, Ones | Once upon a time.
g In the ___, everyone was happy. | end | final, finish | In the end.
@ s79 | Ricerche e presentazioni | 📊 | Poster = cartellone. Present = presentare. Group work = lavoro di gruppo. Research = ricerca.
w poster = cartellone
w present = presentare
w group work = lavoro di gruppo
w research = fare ricerca
w information = informazioni
w slide = diapositiva
w topic = argomento
s We made a poster about the planets = Abbiamo fatto un cartellone sui pianeti
s Our group is presenting tomorrow = Il nostro gruppo presenta domani
s I did some research on the internet = Ho fatto qualche ricerca su internet
s My topic is the rainforest = Il mio argomento è la foresta pluviale
g We need more ___ for our project. | information | informations, an information | Information non ha plurale.
g Our group is presenting ___ Monday. | on | in, at | On + giorno.
@ s80 | Storia: Il gioco della classe | 📖 | La classe inventa un videogioco per un progetto.
t Teacher | For your project, you'll invent a video game in groups. = Per il progetto inventerete un videogioco in gruppo.
t Leo | Cool! Our hero is a girl with a magic brush. = Forte! La nostra eroina è una ragazza con un pennello magico.
q What does the hero have? | a magic brush | a sword, a robot
t Amy | And the villain is a dragon who steals all the colours! = E il cattivo è un drago che ruba tutti i colori!
q What does the villain steal? | the colours | the treasure, the sun
t Leo | Every level she paints a new world. = A ogni livello lei dipinge un mondo nuovo.
t Teacher | Brilliant! Make a poster and present it on Friday. = Fantastico! Fate un cartellone e presentatelo venerdì.
q When will they present the project? | on Friday | on Monday, next month
`);

(() => { COURSES.splice(COURSES.findIndex(c => c.id === '_old_school'), 1); })();
