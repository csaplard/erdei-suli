// Minden szöveg és feladatanyag egy helyen. A LINES kulcsai az audio/ mappa fájlnevei.
const LINES = {
  misi: {
    m_hello: 'Szia! Misi maci vagyok. Gyere, játsszunk együtt!',
    m_menu_line: 'Vonalak.',
    m_menu_write: 'Számírás.',
    m_menu_count: 'Számolás.',
    m_menu_more: 'Több vagy kevesebb.',
    m_menu_pattern: 'Minták.',
    m_menu_sound: 'Szavak eleje.',
    m_menu_where: 'Hol van?',
    m_menu_path: 'Merre menjen?',
    m_menu_build: 'Építsd meg!',
    m_path: 'Vezesd haza a sünit a nyilakkal!',
    m_plan: 'Rakd ki előre az utat nyilakból, aztán nyomd meg a zöld gombot!',
    m_bump: 'Hoppá, arra nem lehet menni!',
    m_notyet: 'Még nem ért haza. Merre kell továbbmennie?',
    m_up: 'Föl.',
    m_down: 'Le.',
    m_left: 'Balra.',
    m_right: 'Jobbra.',
    m_build: 'Húzd a formákat az árnyékukra!',
    m_copy: 'Nézd meg jól a képet, és építsd meg ugyanígy az üres rácson!',
    m_misfit: 'Ez nem oda való. Nézd meg jól, merre áll, és hol a helye!',
    m_built: 'Nézd csak, ugyanolyan lett!',
    m_bee: 'Segíts a méhecskének eljutni a virághoz!',
    m_snail: 'Segíts a csigának eljutni a salátához!',
    m_bunny: 'Segíts a nyuszinak eljutni a répához!',
    m_ladybug: 'Segíts a katicának eljutni a levélhez!',
    m_squirrel: 'Segíts a mókusnak eljutni a mogyoróhoz!',
    m_back: 'Tedd az ujjad a zöld pontra, és onnan folytasd!',
    m_write: 'Írjuk le együtt ezt a számot:',
    m_second: 'Most jön a második vonal.',
    m_count: 'Hány állatot látsz? Koppints mindegyikre, és számoljunk együtt!',
    m_which: 'Melyik szám mutatja, hogy hány van?',
    m_more: 'Hol van több?',
    m_less: 'Hol van kevesebb?',
    m_pattern: 'Nézd meg a sort! Mi jön utána?',
    m_sound: 'Melyik szó kezdődik ugyanúgy, mint ez:',
    m_again: 'Semmi baj! Nézzük meg még egyszer!',
    m_together: 'Számoljuk meg együtt!',
    m_good_line: 'Ügyes vagy, végig a vonalon maradtál!',
    m_good_count: 'Igen, jól megszámoltad!',
    m_good1: 'Így van!',
    m_good2: 'Szuper, nagyon figyeltél!',
    m_good3: 'Pontosan!',
    m_round: 'Kész a kör! Nőtt egy új virág a réteden.',
    m_bye: 'Jaj, de elálmosodtam! Mára ennyi volt. Mutatok egy játékot, amihez nem kell tablet.',
    m_off1: 'Keress a szobában öt piros dolgot!',
    m_off2: 'Rajzolj ceruzával egy nagy csigaházat!',
    m_off3: 'Számold meg, hány lépés az ajtó!',
    m_off4: 'Építs tornyot tíz kockából!',
    m_off5: 'Ugrálj nyolcat, mint a nyuszi!',
    m_off6: 'Bújj az asztal alá, aztán állj a szék mögé!',
    m_off7: 'Lépj kettőt előre, aztán egyet jobbra!',
    m_off8: 'Építs egy tornyot, és kérj meg valakit, hogy építsen ugyanolyat!',
    m_sleep: 'Misi most alszik. Gyere vissza később!'
  },
  // Hol van? p_ = az utasítás, i_ = ahová a gyerek tette
  place: {
    p_table_on: 'Tedd a cicát az asztalra!', p_table_under: 'Tedd a cicát az asztal alá!',
    p_cloud_above: 'Tedd a madarat a felhő fölé!', p_cloud_below: 'Tedd a madarat a felhő alá!',
    p_basket_in: 'Tedd a nyuszit a kosárba!', p_basket_front: 'Tedd a nyuszit a kosár elé!', p_basket_beside: 'Tedd a nyuszit a kosár mellé!',
    p_bush_behind: 'Tedd a mókust a bokor mögé!', p_bush_front: 'Tedd a mókust a bokor elé!',
    p_trees_between: 'Tedd a sünit a két fa közé!',
    p_house_left: 'Tedd a kutyát a ház bal oldalára!', p_house_right: 'Tedd a kutyát a ház jobb oldalára!',
    i_table_on: 'A cica az asztalon van.', i_table_under: 'A cica az asztal alatt van.', i_table_beside: 'A cica az asztal mellett van.',
    i_cloud_above: 'A madár a felhő fölött van.', i_cloud_below: 'A madár a felhő alatt van.', i_cloud_beside: 'A madár a felhő mellett van.',
    i_basket_in: 'A nyuszi a kosárban van.', i_basket_front: 'A nyuszi a kosár előtt van.', i_basket_beside: 'A nyuszi a kosár mellett van.',
    i_bush_behind: 'A mókus a bokor mögött van.', i_bush_front: 'A mókus a bokor előtt van.', i_bush_beside: 'A mókus a bokor mellett van.',
    i_trees_between: 'A süni a két fa között van.', i_trees_beside: 'A süni a fák mellett van.',
    i_house_left: 'A kutya a ház bal oldalán van.', i_house_right: 'A kutya a ház jobb oldalán van.'
  },
  numbers: {
    n0: 'Nulla.', n1: 'Egy.', n2: 'Kettő.', n3: 'Három.', n4: 'Négy.', n5: 'Öt.',
    n6: 'Hat.', n7: 'Hét.', n8: 'Nyolc.', n9: 'Kilenc.', n10: 'Tíz.'
  },
  words: {
    w_maci: 'Maci.', w_malac: 'Malac.', w_motor: 'Motor.', w_mokus: 'Mókus.',
    w_kutya: 'Kutya.', w_korte: 'Körte.', w_kulcs: 'Kulcs.',
    w_lo: 'Ló.', w_labda: 'Labda.', w_lepke: 'Lepke.',
    w_hal: 'Hal.', w_hold: 'Hold.', w_haz: 'Ház.',
    w_sajt: 'Sajt.', w_suni: 'Süni.', w_sarkany: 'Sárkány.',
    w_beka: 'Béka.', w_banan: 'Banán.', w_busz: 'Busz.',
    w_pok: 'Pók.', w_pizza: 'Pizza.', w_pulyka: 'Pulyka.'
  },
  rozi: {
    r_hello: 'Szia! Rozi róka vagyok. Örülök, hogy itt vagy! Mit csináljunk ma?',
    r_times: 'Gyakoroljuk a szorzótáblát! Írd be az eredményt!',
    r_calc: 'Számoljunk százig! Ha elakadsz, megmutatom a számegyenesen.',
    r_story: 'Válassz egy mesét! Olvasd el, és utána kérdezek róla.',
    r_words: 'Játsszunk a szavakkal! Figyelj jól a betűkre!',
    r_good1: 'Így van!',
    r_good2: 'Pontosan!',
    r_good3: 'Ezt már nagyon tudod!',
    r_good4: 'Szépen kiszámoltad!',
    r_show: 'Semmi baj, megmutatom, hogyan lehet kitalálni.',
    r_look: 'Nézzük meg újra a szövegben!',
    r_newtable: 'Ez igen! Jöhet egy új szorzótábla.',
    r_round: 'Kész a kör! Nőtt egy új virág a réteden.',
    r_bye: 'Ez jó munka volt! Most pihenjen a szemed. Van egy ötletem, amihez nem kell tablet.',
    r_off1: 'Meséld el valakinek a mai mesét a saját szavaiddal!',
    r_off2: 'Keress otthon valamit, ami sorokban áll, és számold ki szorzással, hány van belőle!',
    r_off3: 'Írj három mondatot a kedvenc állatodról!',
    r_off4: 'Játssz boltost valakivel, és számold ki, mennyi a visszajáró!',
    r_sleep: 'Rozi most pihen. Gyere vissza később!'
  }
};

const PRAISE = { misi: ['m_good1', 'm_good2', 'm_good3'], rozi: ['r_good1', 'r_good2', 'r_good3', 'r_good4'] };

const SOUND_WORDS = [
  ['m', 'maci', '🐻', 'maci'], ['m', 'malac', '🐷', 'malac'], ['m', 'motor', '🏍️', 'motor'], ['m', 'mokus', '🐿️', 'mókus'],
  ['k', 'kutya', '🐶', 'kutya'], ['k', 'korte', '🍐', 'körte'], ['k', 'kulcs', '🔑', 'kulcs'],
  ['l', 'lo', '🐴', 'ló'], ['l', 'labda', '⚽', 'labda'], ['l', 'lepke', '🦋', 'lepke'],
  ['h', 'hal', '🐟', 'hal'], ['h', 'hold', '🌙', 'hold'], ['h', 'haz', '🏠', 'ház'],
  ['s', 'sajt', '🧀', 'sajt'], ['s', 'suni', '🦔', 'süni'], ['s', 'sarkany', '🐉', 'sárkány'],
  ['b', 'beka', '🐸', 'béka'], ['b', 'banan', '🍌', 'banán'], ['b', 'busz', '🚌', 'busz'],
  ['p', 'pok', '🕷️', 'pók'], ['p', 'pizza', '🍕', 'pizza'], ['p', 'pulyka', '🦃', 'pulyka']
].map(([s, id, pic, text]) => ({ s, id, pic, text }));

// Vonalvezetés: 800×400-as térben. A nehezebbek később jönnek elő.
const poly = pts => 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L');
const range = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const LINE_SHAPES = [
  { id: 'straight', lvl: 1, d: 'M100 200 L700 200' },
  { id: 'slope', lvl: 1, d: 'M100 320 L700 90' },
  { id: 'hill', lvl: 1, d: 'M100 310 C250 30 550 30 700 310' },
  { id: 'wave', lvl: 2, d: 'M90 200 C170 60 230 60 300 200 S430 340 500 200 S640 60 710 200' },
  { id: 'zigzag', lvl: 2, d: 'M90 300 L200 110 L310 300 L420 110 L530 300 L640 110 L710 230' },
  { id: 'steps', lvl: 3, d: 'M90 320 L215 320 L215 240 L340 240 L340 160 L465 160 L465 80 L700 80' },
  { id: 'garland', lvl: 3, d: 'M90 130 C110 330 270 330 290 130 C310 330 470 330 490 130 C510 330 670 330 700 130' },
  { id: 'loops', lvl: 4, d: poly(range(160, t => { const a = t * Math.PI * 8; return [130 + t * 540 - 62 * Math.sin(a), 210 + 85 * Math.cos(a)]; })) },
  { id: 'spiral', lvl: 4, d: poly(range(160, t => { const a = t * Math.PI * 5.5, r = 165 - 135 * t; return [400 + r * 1.2 * Math.cos(a), 200 + r * Math.sin(a)]; })) }
];
const TRAVELLERS = [
  { line: 'm_bee', who: '🐝', goal: '🌻' }, { line: 'm_snail', who: '🐌', goal: '🥬' },
  { line: 'm_bunny', who: '🐰', goal: '🥕' }, { line: 'm_ladybug', who: '🐞', goal: '🍃' },
  { line: 'm_squirrel', who: '🐿️', goal: '🥜' }
];

// Számok írása: 300×400-as térben, vonásonként, a magyar iskolai formával (áthúzott hetes).
const DIGITS = {
  0: ['M150 40 C75 40 60 130 60 200 C60 290 90 360 150 360 C210 360 240 290 240 200 C240 120 222 40 150 40'],
  1: ['M80 150 L175 40 L175 360'],
  2: ['M75 120 C80 45 220 20 225 125 C228 200 120 280 70 358 L235 358'],
  3: ['M80 80 C120 20 225 40 215 120 C208 175 160 190 130 190 C190 190 240 220 235 285 C225 380 100 380 70 310'],
  4: ['M160 40 L60 240 L245 240', 'M185 155 L185 360'],
  5: ['M95 50 L85 180 C140 140 240 165 235 260 C230 370 110 380 65 320', 'M95 50 L225 50'],
  6: ['M205 45 C110 90 60 190 62 270 C65 380 235 385 235 275 C235 180 90 170 64 262'],
  7: ['M65 50 L235 50 L120 360', 'M95 205 L215 205'],
  8: ['M215 100 C200 30 90 30 85 110 C85 190 230 210 230 290 C230 380 70 380 70 290 C70 210 215 190 215 100'],
  9: ['M225 130 C220 30 75 30 75 135 C75 230 215 230 225 135 C232 230 210 320 130 360']
};

const COUNT_PICS = ['🐞', '🦔', '🐸', '🦋', '🐌', '🐰', '🦉', '🐿️'];
const PATTERN_PICS = ['🍄', '🌻', '🍁', '🍎', '🌰', '🐞'];
const PATTERNS = [
  { id: 'AB', lvl: 1, s: 'ABABAB' }, { id: 'AAB', lvl: 2, s: 'AABAABAAB' },
  { id: 'ABB', lvl: 2, s: 'ABBABBABB' }, { id: 'ABC', lvl: 3, s: 'ABCABCABC' }, { id: 'AABB', lvl: 3, s: 'AABBAABBAABB' }
];

// Szójátékok a 2. osztályhoz
const JLY = [
  ['go_ó', 'ly'], ['pá_a', 'ly'], ['kirá_', 'ly'], ['fo_ó', 'ly'], ['bago_', 'ly'], ['he_', 'ly'], ['gó_a', 'ly'],
  ['moso_', 'ly'], ['i_en', 'ly'], ['o_an', 'ly'], ['_uk', 'ly'], ['ba_', 'j'], ['za_', 'j'], ['to_ás', 'j'], ['sa_t', 'j'],
  ['a_tó', 'j'], ['papagá_', 'j'], ['va_', 'j'], ['ha_ó', 'j'], ['_ég', 'j'], ['fá_', 'j'], ['_áték', 'j']
];
const SYLL = ['al-ma', 'ló', 'mó-kus', 'pil-lan-gó', 'ka-ti-ca-bo-gár', 'tek-nős', 'kro-ko-dil', 'e-le-fánt', 'hal', 'med-ve',
  'pa-pa-gáj', 'szar-vas-bo-gár', 'is-ko-la', 'tűz', 'vi-rág', 'szi-ta-kö-tő', 'er-dő', 'csi-ga'];
const SPELL = [
  ['tűz', 'tüz'], ['víz', 'viz'], ['út', 'ut'], ['kígyó', 'kigyó'], ['hűtő', 'hütő'], ['szőlő', 'szölő'],
  ['kettő', 'kető'], ['csillag', 'csilag'], ['hattyú', 'hatyú'], ['könnyű', 'könyű'], ['hosszú', 'hoszú'], ['nyúl', 'nyul']
];

// Mesék: a mondatokból tevődnek össze; a kérdés "at" mezője arra a mondatra mutat, ahol a válasz van.
const STORIES = [
  {
    id: 's1', title: 'A süni és a piros sál', pic: '🦔',
    text: [
      ['Süni Samu egy hideg reggelen piros sálat talált az ösvényen.', 'Puha volt és meleg, Samu rögtön a nyaka köré tekerte.', '„De jó lesz nekem ez a télre!” – gondolta.'],
      ['Ahogy hazafelé ballagott, halk szipogást hallott a bokor mögül.', 'Egy kis nyuszi ült ott, és reszketett.', '– Elveszett a sálam – suttogta. – A nagymamám kötötte nekem.'],
      ['Samu megfogta a sál végét, és nagyot sóhajtott.', 'Aztán levette, és a nyuszi nyakába tette.', 'Másnap kopogtak Samu ajtaján.', 'A küszöbön egy csomag feküdt, benne egy kék sál, és egy cédula: „Köszönöm! A nyuszi nagymamája.”']
    ],
    q: [
      { t: 'pick', q: 'Hol találta Samu a sálat?', o: ['az ösvényen', 'a bokor mögött', 'az ajtaja előtt'], at: 0 },
      { t: 'pick', q: 'Miért volt szomorú a nyuszi?', o: ['mert elveszett a sálja', 'mert eltévedt', 'mert éhes volt'], at: 5 },
      { t: 'pick', q: 'Miért sóhajtott nagyot Samu?', o: ['mert sajnálta odaadni a sálat', 'mert elfáradt a sétában', 'mert megijedt a nyuszitól'], at: 6 },
      { t: 'order', q: 'Mi történt először, azután és végül?', o: ['Samu megtalálta a piros sálat.', 'Samu visszaadta a sálat a nyuszinak.', 'Samu kapott egy kék sálat.'] },
      { t: 'pick', q: 'Mit jelent az, hogy ballagott?', o: ['lassan ment', 'gyorsan futott', 'nagyot ugrott'], at: 3 }
    ]
  },
  {
    id: 's2', title: 'Az elveszett mogyorók', pic: '🐿️',
    text: [
      ['Mókus Málna egész ősszel mogyorót gyűjtött.', 'Mindet elásta, hogy télen legyen mit ennie.', 'Amikor leesett az első hó, megéhezett.', 'Csakhogy nem emlékezett rá, hová rejtette a mogyorókat!'],
      ['Ásott a tölgyfa alatt, de csak egy kavicsot talált.', 'Ásott a patak mellett, de csak egy gyökeret talált.', 'Végül megkérdezte Bagoly bácsit, aki mindent lát.'],
      ['– Három helyre dugtad őket – huhogta a bagoly. – A nagy kő mellé, a fenyő alá és a tuskóhoz.', 'Málna mind a hármat megtalálta.', 'Jövő ősszel térképet rajzolok – határozta el, és egy mogyorót letett a bagoly ágára.']
    ],
    q: [
      { t: 'pick', q: 'Miért ásta el Málna a mogyorókat?', o: ['hogy télen legyen mit ennie', 'hogy fák nőjenek belőlük', 'hogy megtréfálja a baglyot'], at: 1 },
      { t: 'pick', q: 'Mit talált a patak mellett?', o: ['egy gyökeret', 'egy kavicsot', 'egy mogyorót'], at: 5 },
      { t: 'pick', q: 'Hány helyre rejtette a mogyorókat?', o: ['három', 'kettő', 'öt'], at: 7 },
      { t: 'pick', q: 'Miért akar Málna jövőre térképet rajzolni?', o: ['hogy ne felejtse el, hová ásta a mogyorót', 'mert szeret rajzolni', 'mert a bagoly megkérte rá'], at: 9 },
      { t: 'order', q: 'Mi történt először, azután és végül?', o: ['Málna elásta a mogyorókat.', 'Málna a tölgyfa alatt ásott.', 'Málna a bagolytól kért segítséget.'] }
    ]
  },
  {
    id: 's3', title: 'A béka, aki nem tudott brekegni', pic: '🐸',
    text: [
      ['A tóparton minden este hangverseny volt.', 'A békák brekegtek, a tücskök ciripeltek.', 'Csak Béka Bercinek nem jött ki hang a torkán.', 'Ha brekegni próbált, csupán ennyit lehetett hallani: „Pitty.”'],
      ['Berci elbújt a nád között, mert szégyellte magát.', 'Egyik este azonban sűrű köd ereszkedett a tóra.', 'A kiskacsák nem találtak haza, és ijedten sírtak.', 'A sok brekegés között senki sem tudta, merre van a part.'],
      ['Ekkor Berci felugrott egy kőre, és elkezdte: „Pitty! Pitty! Pitty!”', 'Ilyen hangja senki másnak nem volt.', 'A kiskacsák a hang felé úsztak, és mind partot értek.', 'Azóta Berci énekel elöl a hangversenyen.']
    ],
    q: [
      { t: 'pick', q: 'Milyen hangot adott ki Berci?', o: ['„Pitty”', '„Brekeke”', '„Háp-háp”'], at: 3 },
      { t: 'pick', q: 'Miért bújt el Berci?', o: ['mert szégyellte magát', 'mert félt a ködtől', 'mert a kacsák kergették'], at: 4 },
      { t: 'pick', q: 'Miért éppen Berci hangja segített?', o: ['mert más volt, mint a többieké', 'mert a leghangosabb volt', 'mert kacsául beszélt'], at: 9 },
      { t: 'order', q: 'Mi történt először, azután és végül?', o: ['Berci elbújt a nád között.', 'Köd ereszkedett a tóra.', 'A kiskacsák partot értek.'] },
      { t: 'pick', q: 'Melyik mondat illik legjobban a meséhez?', o: ['Jó, ha valaki egy kicsit más.', 'Ködben tilos úszni.', 'A békák nem szeretik a kacsákat.'], at: 11 }
    ]
  },
  {
    id: 's4', title: 'Hogyan telelnek az állatok?', pic: '❄️',
    text: [
      ['Télen hideg van, és kevés az élelem az erdőben.', 'Az állatok különböző módon vészelik át ezt az időt.'],
      ['A sün téli álmot alszik.', 'Ősszel sokat eszik, aztán bebújik egy levélkupacba, és tavaszig pihen.', 'A mókus nem alszik át egész telet.', 'Hideg napokon a fészkében marad, de időnként előjön, és megkeresi az elrejtett magokat.'],
      ['A gólya elrepül Afrikába, mert nálunk télen nem talál elég ennivalót.', 'A róka itt marad, és télen is vadászik.', 'Ősszel vastagabb bundát növeszt, ez védi a hidegtől.'],
      ['Ha télen madarakat etetsz, adj nekik napraforgómagot.', 'Kenyeret ne adj, mert megbetegedhetnek tőle.']
    ],
    q: [
      { t: 'pick', q: 'Hová bújik télre a sün?', o: ['egy levélkupacba', 'egy madárfészekbe', 'a víz alá'], at: 3 },
      { t: 'pick', q: 'Miért repül el a gólya?', o: ['mert télen nem talál elég ennivalót', 'mert fél a rókától', 'mert nem szereti a havat'], at: 6 },
      { t: 'pick', q: 'Igaz vagy hamis? A mókus egész télen alszik.', o: ['hamis', 'igaz'], at: 4 },
      { t: 'pick', q: 'Mi védi a rókát a hidegtől?', o: ['a vastagabb bundája', 'a levélkupac', 'a napraforgómag'], at: 8 },
      { t: 'pick', q: 'Mit adj télen a madaraknak?', o: ['napraforgómagot', 'kenyeret', 'csokoládét'], at: 9 }
    ]
  },
  {
    id: 's5', title: 'Rozi lámpása', pic: '🏮',
    text: [
      ['Rozi róka félt a sötétben.', 'Ezért készített egy lámpást, és minden este magával vitte.', 'Egyszer kinézett az ablakon, és egy apró fényt látott a réten.'],
      ['Kíváncsi lett, és elindult felé.', 'Egy szentjánosbogár ült a fűben.', '– Nem látom a barátaimat – panaszkodta. – A lámpásod túl fényes.', 'Rozi habozott egy kicsit, aztán elfújta a gyertyát.'],
      ['Először csak a sötétséget látta.', 'Aztán itt is, ott is felvillant egy zöldes fény, és hamarosan az egész rét ragyogott.', '– Ezt lámpással sosem láttam volna! – ámult el Rozi.', 'Azóta néha otthon hagyja a lámpását.']
    ],
    q: [
      { t: 'pick', q: 'Miért készített Rozi lámpást?', o: ['mert félt a sötétben', 'mert ajándékba szánta', 'mert elromlott a régi'], at: 0 },
      { t: 'pick', q: 'Kit talált Rozi a réten?', o: ['egy szentjánosbogarat', 'egy tücsköt', 'egy baglyot'], at: 4 },
      { t: 'pick', q: 'Mit jelent az, hogy habozott?', o: ['nem döntött azonnal', 'szappanhabot fújt', 'nagyon sietett'], at: 6 },
      { t: 'order', q: 'Mi történt először, azután és végül?', o: ['Rozi fényt látott a réten.', 'Rozi elfújta a gyertyát.', 'Az egész rét ragyogott.'] },
      { t: 'pick', q: 'Miért hagyja otthon Rozi néha a lámpását?', o: ['mert már nem fél annyira, és látni akarja a fényeket', 'mert elvesztette', 'mert nehéz cipelni'], at: 9 }
    ]
  },
  {
    id: 's6', title: 'A bagoly könyvtára', pic: '🦉',
    text: [
      ['Bagoly bácsi könyvtárat nyitott egy odvas fában.', 'A szabály egyszerű volt: egy könyvet egy hétig lehet kölcsönözni.'],
      ['Hétfőn Borz Benő elvitt egy szakácskönyvet.', 'Eltelt egy hét, de a könyv nem került vissza.', 'Kedden Bagoly bácsi felkereste Benőt.', 'A borz házából finom illat áradt.'],
      ['– Ne haragudj! – mondta Benő pirulva. – A pite receptjét gyakoroltam. Az első három odaégett.', 'Azzal elővette a könyvet, és mellé egy gyönyörű almás pitét.', 'Bagoly bácsi megkóstolta, és elmosolyodott.', '– A könyv késett, de a pite megérte – mondta. – Legközelebb azért szólj!']
    ],
    q: [
      { t: 'pick', q: 'Mennyi ideig lehet kölcsönözni egy könyvet?', o: ['egy hétig', 'egy napig', 'három hétig'], at: 1 },
      { t: 'pick', q: 'Milyen könyvet vitt el Benő?', o: ['szakácskönyvet', 'meséskönyvet', 'térképet'], at: 2 },
      { t: 'pick', q: 'Miért késett a könyvvel?', o: ['mert a pitét gyakorolta', 'mert elvesztette', 'mert elfelejtett olvasni'], at: 6 },
      { t: 'pick', q: 'Hányadik pite sikerült végül?', o: ['a negyedik', 'az első', 'a harmadik'], at: 6 },
      { t: 'pick', q: 'Miért pirult el Benő?', o: ['mert szégyellte, hogy késett', 'mert melege volt a sütőtől', 'mert megharagudott'], at: 6 }
    ]
  }
];

// Hol van? Egy 800×400-as jelenet: back = a tárgy mögötti helyek, front = a tárgy előttiek ([viszony, x, y])
const SCENES = {
  table: { who: '🐱', back: [['under', 400, 300]], front: [['on', 400, 122], ['beside', 645, 300]] },
  cloud: { who: '🐦', back: [], front: [['above', 400, 62], ['below', 400, 325], ['beside', 665, 195]] },
  basket: { who: '🐰', back: [['in', 400, 172]], front: [['front', 400, 332], ['beside', 645, 295]] },
  bush: { who: '🐿️', back: [['behind', 246, 290]], front: [['front', 400, 325], ['beside', 660, 295]] },
  trees: { who: '🦔', back: [], front: [['between', 400, 310], ['beside', 715, 310], ['beside', 85, 310]] },
  house: { who: '🐶', back: [], front: [['left', 160, 305], ['right', 640, 305]] }
};
// [jelenet, viszony, mennyire könnyű]
const PLACES = [['table', 'on', 2.2], ['basket', 'in', 2.2], ['table', 'under', 1.8], ['cloud', 'above', 1.3], ['cloud', 'below', 1.3], ['basket', 'beside', 1],
  ['trees', 'between', 0.8], ['bush', 'behind', 0.7], ['bush', 'front', 0.5], ['basket', 'front', 0.5], ['house', 'left', -0.4], ['house', 'right', -0.4]];
const REL_NAMES = { on: 'rajta', in: 'benne', under: 'alatta', above: 'fölötte', below: 'alatta', beside: 'mellette', between: 'között', behind: 'mögötte', front: 'előtte', left: 'bal', right: 'jobb' };

// Építsd meg! 3×3-as rács, soronként. up = háromszög, sq = négyzet, ci = kör; bl, br, tl, tr = ferdén vágott négyzet, a derékszög sarka szerint
const BUILDS = [
  { id: 'house', g: '. up:r . / . sq:y . / . . .' },
  { id: 'tree', g: '. up:g . / . up:g . / . sq:b .' },
  { id: 'flower', g: '. ci:r . / . sq:g . / . sq:g .' },
  { id: 'boat', g: '. bl:r . / tr:b sq:b tl:b / . . .' },
  { id: 'rocket', g: '. up:r . / . sq:k . / br:y sq:k bl:y' },
  { id: 'gem', g: 'br:k bl:k . / tr:k tl:k . / . . .' },
  { id: 'fish', g: 'br:y bl:y br:r / tr:y tl:y tr:r / . . .' },
  { id: 'castle', g: 'up:r . up:r / sq:y sq:y sq:y / . . .' }
].map(b => ({ id: b.id, cells: b.g.split(/[ /]+/).map(c => c === '.' ? null : c) }));

if (typeof module !== 'undefined') module.exports = { SCENES, PLACES, BUILDS, LINES, SOUND_WORDS, STORIES, JLY, SYLL, SPELL, LINE_SHAPES, DIGITS, PATTERNS, PRAISE, TRAVELLERS };
