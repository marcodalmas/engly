// Percorso Junior (60 lezioni, 6–8 anni). Formato spiegato in more-1.js.
// Ogni unità: 4 lezioni esistenti + 5 nuove + 1 storia. Le domande delle storie sono in italiano.
(() => {
  const c = COURSES.find(x => x.id === 'junior');
  COURSES.push({ id: '_old_junior', units: c.units });
  c.units = [];
})();

addUnits('junior', `
# Primi passi
> j1
> j2
> j3
> j4
@ j25 | Chi sono? | 🧒 | I am a boy = sono un bambino. She is a teacher = lei è una maestra.
w boy = bambino | 👦
w girl = bambina | 👧
w friend = amico | 🧑‍🤝‍🧑
w teacher = maestra | 🧑‍🏫
w doctor = dottore | 🧑‍⚕️
w king = re | 🤴
w queen = regina | 👸
s I am a boy = Sono un bambino
s She is my friend = Lei è mia amica
s The queen has a crown = La regina ha una corona
@ j26 | Altri colori | 🌈 | Pink = rosa, brown = marrone, grey = grigio.
w pink = rosa | 🩷
w brown = marrone | 🟤
w grey = grigio | 🩶
w light blue = azzurro | 🩵
w gold = oro | 🥇
w silver = argento | 🥈
s The pig is pink = Il maiale è rosa
s My dog is brown = Il mio cane è marrone
s I have a gold star = Ho una stella d'oro
@ j27 | In classe | ✏️ | Open your book = apri il libro. Take your pencil = prendi la matita.
w pencil = matita | ✏️
w book = libro | 📕
w schoolbag = zaino | 🎒
w scissors = forbici | ✂️
w crayon = pastello | 🖍️
w paper = foglio | 📄
w glue = colla | 🧴
s Open your book = Apri il libro
s Take your pencil = Prendi la matita
s I have a red crayon = Ho un pastello rosso
@ j28 | Le buone maniere | 🙏 | Please = per favore. Sorry = scusa. Thank you = grazie.
w please = per favore | 🙏
w sorry = scusa | 😔
w thank you = grazie | 💐
w excuse me = permesso | 🙋
w you're welcome = prego | 🤗
w help = aiuto | 🆘
s Can I have some water, please? = Posso avere dell'acqua, per favore?
s Sorry, Mum = Scusa, mamma
s Thank you, Grandma = Grazie, nonna
@ j29 | I contrari | ↔️ | Big e small sono contrari: grande e piccolo. Hot e cold: caldo e freddo.
w big = grande | 🐘
w small = piccolo | 🐭
w fast = veloce | 🐆
w slow = lento | 🐌
w hot = caldo | 🔥
w cold = freddo | 🧊
w tall = alto | 🦒
s The elephant is big = L'elefante è grande
s The snail is slow = La lumaca è lenta
s The ice cream is cold = Il gelato è freddo
@ j30 | Storia: Il primo giorno di scuola | 📖 | Mia conosce un nuovo amico a scuola. Ascolta e rispondi.
t Mia | Hello! I'm Mia. What's your name? = Ciao! Sono Mia. Come ti chiami?
t Leo | Hi, Mia! I'm Leo. = Ciao, Mia! Sono Leo.
q Come si chiama il bambino? | 👦 Leo | 👧 Mia, 🧑‍🏫 Tom
t Mia | How old are you? = Quanti anni hai?
t Leo | I'm six. = Ho sei anni.
q Quanti anni ha Leo? | 6️⃣ six | 8️⃣ eight, 🔟 ten
t Mia | Look, I have a red crayon! = Guarda, ho un pastello rosso!
t Leo | Wow! Thank you, Mia! = Wow! Grazie, Mia!
q Di che colore è il pastello? | 🔴 red | 🔵 blue, 🟢 green
# La mia casa
> j5
> j6
> j7
> j8
@ j31 | In cucina | 🍳 | Spoon = cucchiaio. Fork = forchetta. Cup = tazza.
w spoon = cucchiaio | 🥄
w fork = forchetta | 🍴
w knife = coltello | 🔪
w cup = tazza | ☕
w plate = piatto | 🍽️
w bowl = ciotola | 🥣
w pan = padella | 🍳
s Can I have a spoon, please? = Posso avere un cucchiaio, per favore?
s The plate is on the table = Il piatto è sul tavolo
s Don't touch the knife! = Non toccare il coltello!
@ j32 | La colazione | 🥞 | I have milk for breakfast = a colazione bevo il latte.
w milk = latte | 🥛
w egg = uovo | 🥚
w toast = pane tostato | 🍞
w juice = succo | 🧃
w honey = miele | 🍯
w butter = burro | 🧈
w pancakes = frittelle | 🥞
s I have milk for breakfast = A colazione bevo il latte
s I like pancakes with honey = Mi piacciono le frittelle con il miele
s Do you want juice? = Vuoi del succo?
@ j33 | Il bagno | 🛁 | Wash your hands = lavati le mani. Brush your teeth = lavati i denti.
w soap = sapone | 🧼
w toothbrush = spazzolino | 🪥
w bath = vasca | 🛁
w shower = doccia | 🚿
w toilet = gabinetto | 🚽
w sponge = spugna | 🧽
w mirror = specchio | 🪞
s Wash your hands with soap = Lavati le mani con il sapone
s Brush your teeth, please = Lavati i denti, per favore
s The duck is in the bath = La paperella è nella vasca
@ j34 | La mia camera | 🛏️ | My room = la mia camera. It's time for bed = è ora di andare a letto.
w bed = letto | 🛏️
w teddy bear = orsetto | 🧸
w clock = sveglia | ⏰
w lamp = lampada | 💡
w window = finestra | 🪟
w door = porta | 🚪
w books = libri | 📚
s This is my room = Questa è la mia camera
s My teddy bear is on the bed = Il mio orsetto è sul letto
s It's time for bed = È ora di andare a letto
@ j35 | Animali di casa | 🐕 | A dog, a cat... I have a turtle = ho una tartaruga.
w dog = cane | 🐕
w cat = gatto | 🐈
w fish = pesciolino | 🐠
w hamster = criceto | 🐹
w parrot = pappagallo | 🦜
w turtle = tartaruga | 🐢
w rabbit = coniglio | 🐇
s I have a turtle = Ho una tartaruga
s My dog likes to run = Al mio cane piace correre
s The parrot can talk = Il pappagallo sa parlare
@ j36 | Storia: La cena in famiglia | 📖 | È ora di cena a casa di Sam.
t Mum | Sam, dinner is ready! = Sam, la cena è pronta!
t Sam | Yummy! What is it? = Che buono! Cos'è?
t Mum | Pizza and salad. = Pizza e insalata.
q Cosa c'è per cena? | 🍕 pizza | 🍝 pasta, 🍔 burger
t Sam | Can I have some water, please? = Posso avere dell'acqua, per favore?
t Dad | Here you are. Wash your hands first! = Ecco qui. Prima lavati le mani!
q Cosa chiede Sam? | 💧 water | 🥛 milk, 🧃 juice
t Sam | Thank you, Dad! = Grazie, papà!
q Cosa deve fare Sam prima di mangiare? | 🧼 wash his hands | 🛏️ go to bed, 📺 watch TV
# Il mondo intorno
> j9
> j10
> j11
> j12
@ j37 | Le stagioni | 🍂 | In summer = d'estate. In winter = d'inverno.
w spring = primavera | 🌷
w summer = estate | 🏖️
w autumn = autunno | 🍂
w winter = inverno | ☃️
w leaves = foglie | 🍁
w sunshine = sole | 🌞
s I love summer = Adoro l'estate
s It's cold in winter = D'inverno fa freddo
s The leaves are orange in autumn = D'autunno le foglie sono arancioni
@ j38 | In città | 🏙️ | Let's go to the park = andiamo al parco. Where is the school? = dov'è la scuola?
w shop = negozio | 🏪
w park = parco | 🏞️
w school = scuola | 🏫
w hospital = ospedale | 🏥
w supermarket = supermercato | 🛒
w playground = parco giochi | 🛝
w library = biblioteca | 📚
s Let's go to the playground = Andiamo al parco giochi
s The school is big = La scuola è grande
s We buy food at the supermarket = Compriamo il cibo al supermercato
@ j39 | Per strada | 🚦 | Stop! = fermati! Look left and right = guarda a sinistra e a destra.
w car = macchina | 🚗
w bike = bici | 🚲
w traffic light = semaforo | 🚦
w bus stop = fermata | 🚏
w road = strada | 🛣️
w walk = camminare | 🚶
s Stop at the red light = Fermati al rosso
s Look left and right = Guarda a sinistra e a destra
s We walk to school = Andiamo a scuola a piedi
@ j40 | I mestieri | 👩‍🚒 | I want to be a pilot = da grande voglio fare il pilota.
w firefighter = pompiere | 🧑‍🚒
w police officer = poliziotto | 👮
w cook = cuoco | 🧑‍🍳
w farmer = contadino | 🧑‍🌾
w pilot = pilota | 🧑‍✈️
w artist = artista | 🧑‍🎨
w builder = muratore | 👷
s I want to be a pilot = Da grande voglio fare il pilota
s The cook makes pizza = Il cuoco fa la pizza
s The firefighter is brave = Il pompiere è coraggioso
@ j41 | I cinque sensi | 👀 | I see with my eyes = vedo con gli occhi. I hear with my ears = sento con le orecchie.
w see = vedere | 👀
w hear = sentire | 👂
w smell = annusare | 👃
w taste = assaggiare | 👅
w touch = toccare | ✋
s I see a bird = Vedo un uccello
s I can hear music = Sento la musica
s The flowers smell nice = I fiori profumano
@ j42 | Storia: Al parco giochi | 📖 | Due amici giocano al parco.
t Ben | Look! The sun is out. Let's go to the playground! = Guarda! C'è il sole. Andiamo al parco giochi!
t Lily | Yes! I love the slide. = Sì! Adoro lo scivolo.
q Che tempo fa? | ☀️ sunny | 🌧️ rainy, ❄️ snowy
t Ben | I want to go on the swings. = Io voglio andare sull'altalena.
t Lily | Wait! Let's stop at the traffic light. = Aspetta! Fermiamoci al semaforo.
q Dove si fermano? | 🚦 at the traffic light | 🏫 at school, 🏪 at the shop
t Ben | Green light! Let's go! = Verde! Andiamo!
q Cosa piace a Lily? | 🛝 the slide | 🚲 the bike, 🐕 the dog
# Le mie giornate
> j13
> j14
> j15
> j16
@ j43 | La mia giornata | 🌅 | I wake up = mi sveglio. I go to school = vado a scuola. I go to bed = vado a letto.
w wake up = svegliarsi | ⏰
w brush teeth = lavarsi i denti | 🪥
w eat breakfast = fare colazione | 🥣
w go to school = andare a scuola | 🏫
w play = giocare | ⚽
w go to bed = andare a letto | 🛌
s I wake up at seven = Mi sveglio alle sette
s I brush my teeth = Mi lavo i denti
s I go to bed at eight = Vado a letto alle otto
@ j44 | I giorni della settimana | 📅 | Monday = lunedì... I go swimming on Monday = il lunedì vado in piscina.
w Monday = lunedì | 1️⃣
w Tuesday = martedì | 2️⃣
w Wednesday = mercoledì | 3️⃣
w Thursday = giovedì | 4️⃣
w Friday = venerdì | 5️⃣
w Saturday = sabato | 6️⃣
w Sunday = domenica | 7️⃣
s Today is Monday = Oggi è lunedì
s I play football on Saturday = Il sabato gioco a calcio
s Sunday is my favourite day = La domenica è il mio giorno preferito
@ j45 | Che ore sono? | 🕐 | It's one o'clock = è l'una. It's three o'clock = sono le tre.
w one o'clock = l'una | 🕐
w two o'clock = le due | 🕑
w three o'clock = le tre | 🕒
w six o'clock = le sei | 🕕
w nine o'clock = le nove | 🕘
w twelve o'clock = mezzogiorno | 🕛
s What time is it? = Che ore sono?
s It's three o'clock = Sono le tre
s Lunch is at twelve o'clock = Il pranzo è a mezzogiorno
@ j46 | Mi piace, non mi piace | 👍 | I like = mi piace. I don't like = non mi piace. Yummy! = buonissimo! Yuck! = che schifo!
w like = piacere | 👍
w don't like = non piacere | 👎
w love = adorare | ❤️
w yummy = buonissimo | 😋
w yuck = che schifo | 🤢
w favourite = preferito | ⭐
s I like apples = Mi piacciono le mele
s I don't like broccoli = Non mi piacciono i broccoli
s Pizza is my favourite = La pizza è la mia preferita
@ j47 | Gli sport | ⚽ | I play football = gioco a calcio. I can swim = so nuotare.
w football = calcio | ⚽
w basketball = basket | 🏀
w tennis = tennis | 🎾
w swimming = nuoto | 🏊
w cycling = ciclismo | 🚴
w skiing = sci | ⛷️
w karate = karate | 🥋
s I play football with my friends = Gioco a calcio con i miei amici
s I go swimming on Tuesday = Il martedì vado a nuoto
s Do you like tennis? = Ti piace il tennis?
@ j48 | Storia: Una giornata con Sam | 📖 | Sam racconta la sua giornata.
t Sam | I wake up at seven o'clock. = Mi sveglio alle sette.
t Sam | I eat breakfast. I love pancakes! = Faccio colazione. Adoro le frittelle!
q Cosa mangia Sam a colazione? | 🥞 pancakes | 🍕 pizza, 🍎 an apple
t Sam | Then I go to school by bus. = Poi vado a scuola in autobus.
q Come va a scuola Sam? | 🚌 by bus | 🚗 by car, 🚲 by bike
t Sam | After school, I play football. = Dopo la scuola gioco a calcio.
t Sam | I go to bed at eight. Good night! = Vado a letto alle otto. Buonanotte!
q A che ora va a letto Sam? | 🕗 at eight | 🕖 at seven, 🕘 at nine
# Avventure
> j17
> j18
> j19
> j20
@ j49 | Gli insetti | 🐞 | Look, a bee! = guarda, un'ape! The ant is small = la formica è piccola.
w bee = ape | 🐝
w ant = formica | 🐜
w butterfly = farfalla | 🦋
w ladybird = coccinella | 🐞
w spider = ragno | 🕷️
w snail = lumaca | 🐌
w worm = verme | 🪱
s Look, a ladybird! = Guarda, una coccinella!
s The bee likes flowers = All'ape piacciono i fiori
s The spider has eight legs = Il ragno ha otto zampe
@ j50 | I dinosauri | 🦖 | Dinosaurs lived a long time ago = i dinosauri vivevano tanto tempo fa.
w dinosaur = dinosauro | 🦕
w T-rex = tirannosauro | 🦖
w egg = uovo | 🥚
w volcano = vulcano | 🌋
w bones = ossa | 🦴
w footprint = impronta | 👣
s The T-rex is very big = Il tirannosauro è molto grande
s Look at the dinosaur bones! = Guarda le ossa del dinosauro!
s The volcano is hot = Il vulcano è caldo
@ j51 | La giungla | 🌴 | In the jungle = nella giungla. The tiger is orange and black = la tigre è arancione e nera.
w tiger = tigre | 🐯
w crocodile = coccodrillo | 🐊
w gorilla = gorilla | 🦍
w parrot = pappagallo | 🦜
w palm tree = palma | 🌴
w leopard = leopardo | 🐆
s The tiger is orange and black = La tigre è arancione e nera
s The crocodile has big teeth = Il coccodrillo ha i denti grandi
s The parrot is in the tree = Il pappagallo è sull'albero
@ j52 | In campeggio | ⛺ | We sleep in a tent = dormiamo in tenda. Look at the stars! = guarda le stelle!
w tent = tenda | ⛺
w campfire = fuoco | 🔥
w torch = torcia | 🔦
w map = mappa | 🗺️
w backpack = zaino | 🎒
w stars = stelle | ✨
w forest = bosco | 🌲
s We sleep in a tent = Dormiamo in tenda
s Look at the stars! = Guarda le stelle!
s Where is my torch? = Dov'è la mia torcia?
@ j53 | I pirati | 🏴‍☠️ | The pirate has a ship = il pirata ha una nave. Where is the treasure? = dov'è il tesoro?
w pirate = pirata | 🏴‍☠️
w ship = nave | 🚢
w treasure = tesoro | 💰
w island = isola | 🏝️
w gold coin = moneta d'oro | 🪙
w parrot = pappagallo | 🦜
w sea = mare | 🌊
s The pirate has a big ship = Il pirata ha una grande nave
s Where is the treasure? = Dov'è il tesoro?
s The island is small = L'isola è piccola
@ j54 | Storia: La caccia al tesoro | 📖 | Due piccoli pirati cercano un tesoro.
t Captain | Ahoy! I'm Captain Max. Look, a map! = Ehilà! Sono il capitano Max. Guarda, una mappa!
t Zoe | Where is the treasure? = Dov'è il tesoro?
t Captain | On the island, under a palm tree! = Sull'isola, sotto una palma!
q Dove è il tesoro? | 🌴 under a palm tree | 🏠 in a house, 🚗 in a car
t Zoe | Let's go! I have a torch. = Andiamo! Ho una torcia.
q Cosa ha Zoe? | 🔦 a torch | 🗺️ a map, 🍕 a pizza
t Captain | Look! Gold coins! = Guarda! Monete d'oro!
t Zoe | Hooray! We are rich! = Evviva! Siamo ricchi!
q Cosa trovano? | 🪙 gold coins | 🐚 shells, 🍎 apples
# Feste e scoperte
> j21
> j22
> j23
> j24
@ j55 | Halloween | 🎃 | Trick or treat! = dolcetto o scherzetto! The ghost says boo! = il fantasma fa bu!
w pumpkin = zucca | 🎃
w ghost = fantasma | 👻
w witch = strega | 🧙
w bat = pipistrello | 🦇
w sweets = caramelle | 🍬
w costume = costume | 🦸
s Trick or treat! = Dolcetto o scherzetto!
s The pumpkin is orange = La zucca è arancione
s I'm a ghost. Boo! = Sono un fantasma. Bu!
@ j56 | Pasqua e primavera | 🐣 | Happy Easter! = buona Pasqua!
w Easter egg = uovo di Pasqua | 🥚
w bunny = coniglietto | 🐰
w chick = pulcino | 🐣
w flower = fiore | 🌸
w chocolate = cioccolato | 🍫
w basket = cestino | 🧺
s Happy Easter! = Buona Pasqua!
s The bunny has a basket = Il coniglietto ha un cestino
s I love chocolate eggs = Adoro le uova di cioccolato
@ j57 | La musica | 🎵 | I play the drum = suono il tamburo. Let's sing! = cantiamo!
w drum = tamburo | 🥁
w guitar = chitarra | 🎸
w piano = pianoforte | 🎹
w trumpet = tromba | 🎺
w violin = violino | 🎻
w microphone = microfono | 🎤
s I play the drum = Suono il tamburo
s My sister plays the piano = Mia sorella suona il pianoforte
s Let's sing a song! = Cantiamo una canzone!
@ j58 | Le fiabe | 🏰 | Once upon a time = c'era una volta.
w castle = castello | 🏰
w dragon = drago | 🐉
w princess = principessa | 👸
w prince = principe | 🤴
w unicorn = unicorno | 🦄
w fairy = fata | 🧚
w wizard = mago | 🧙
s Once upon a time, there was a princess = C'era una volta una principessa
s The dragon lives in a castle = Il drago vive in un castello
s The unicorn is white = L'unicorno è bianco
@ j59 | I supereroi | 🦸 | I can fly = so volare. I am very strong = sono molto forte.
w superhero = supereroe | 🦸
w fly = volare | 🦅
w strong = forte | 💪
w fast = veloce | ⚡
w mask = maschera | 🎭
w shield = scudo | 🛡️
s I am a superhero = Sono un supereroe
s I can fly! = So volare!
s My dad is very strong = Il mio papà è fortissimo
@ j60 | Storia: La festa di compleanno | 📖 | Oggi è il compleanno di Emma.
t Emma | It's my birthday today! I'm seven! = Oggi è il mio compleanno! Ho sette anni!
q Quanti anni compie Emma? | 7️⃣ seven | 6️⃣ six, 8️⃣ eight
t Tom | Happy birthday, Emma! This present is for you. = Buon compleanno, Emma! Questo regalo è per te.
t Emma | Thank you! Oh, a unicorn! I love unicorns! = Grazie! Oh, un unicorno! Adoro gli unicorni!
q Cosa c'è nel regalo? | 🦄 a unicorn | 🐉 a dragon, 🚗 a car
t Tom | Look! A big chocolate cake! = Guarda! Una grande torta al cioccolato!
t Emma | Yummy! Let's sing and dance! = Che buona! Cantiamo e balliamo!
q Che torta c'è? | 🍫 chocolate | 🍓 strawberry, 🍋 lemon
`);

(() => { COURSES.splice(COURSES.findIndex(c => c.id === '_old_junior'), 1); })();
