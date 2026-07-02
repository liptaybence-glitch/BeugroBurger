/* =========================================================
   Beugró Burger – étlap adatok
   Új tétel hozzáadásához csak bővítsd a MENU_ITEMS listát.
   Az árak forintban értendők.
   ========================================================= */

const MENU_CATEGORIES = [
  { id: "burgerek",   label: "Burgerek",         icon: "🍔" },
  { id: "gyros",      label: "Gyros",            icon: "🥙" },
  { id: "boxok",      label: "Boxok",            icon: "🥡" },
  { id: "rantott",    label: "Frissensültek",    icon: "🍗" },
  { id: "koretek",    label: "Köretek",          icon: "🍟" },
  { id: "salatak",    label: "Saláták",          icon: "🥗" },
  { id: "palacsinta", label: "Óriás palacsinta", icon: "🥞" },
  { id: "szoszok",    label: "Szószok",          icon: "🥫" },
  { id: "italok",     label: "Italok & Jégkása", icon: "🥤" },
];

const MENU_ITEMS = [
  // ---------- Burgerek ----------
  { id: "hamburger",       cat: "burgerek", name: "Hamburger",             price: 2250, desc: "Frissen sütött marhahúspogácsa, saláta, paradicsom, lilahagyma, csemegeuborka, házi burgerszósz.", art: "burger", popular: false },
  { id: "sajtburger",      cat: "burgerek", name: "Sajtburger",            price: 2490, desc: "A klasszikus, megbolondítva olvadt cheddar sajttal – ennél alap nem is lehetne ütősebb.", art: "burger", popular: true },
  { id: "baconburger",     cat: "burgerek", name: "Baconburger",           price: 2790, desc: "Szaftos húspogácsa, ropogósra sütött bacon, cheddar, friss zöldségek, házi szósz.", art: "burger", popular: true },
  { id: "bbq-burger",      cat: "burgerek", name: "BBQ Burger",            price: 2890, desc: "Füstös BBQ szósz, karamellizált hagyma, bacon és cheddar – a füst szerelmeseinek.", art: "burger", popular: false },
  { id: "chili-burger",    cat: "burgerek", name: "Chili Burger",          price: 2790, desc: "Jalapeño, csípős chili szósz és cheddar – akik szeretik, ha odacsíp.", art: "burger", popular: false },
  { id: "beugro-burger",   cat: "burgerek", name: "Beugró Burger",         price: 3290, desc: "A ház büszkesége: dupla hús, dupla sajt, bacon, tükörtojás és titkos Beugró-szósz.", art: "burger", popular: true },
  { id: "dupla-sajtburger",cat: "burgerek", name: "Dupla Sajtburger",      price: 3190, desc: "Dupla húspogácsa, dupla cheddar – amikor egy kevés lenne.", art: "burger", popular: false },
  { id: "csirkeburger",    cat: "burgerek", name: "Ropogós Csirkeburger",  price: 2590, desc: "Ropogós bundában sült csirkemell, friss saláta, majonézes szósz.", art: "burger", popular: false },
  { id: "falafel-burger",  cat: "burgerek", name: "Falafel Burger (vega)", price: 2450, desc: "Házi falafel pogácsa, friss zöldségek, tzatziki – húsmentesen is ütős.", art: "burger", popular: false },

  // ---------- Gyros ----------
  { id: "gyros-pita",      cat: "gyros", name: "Gyros pita",       price: 2190, desc: "Frissen sütött csirkegyros pitában, friss zöldségekkel és tzatzikivel.", art: "gyros", popular: true },
  { id: "gyros-pita-xl",   cat: "gyros", name: "Gyros pita XL",    price: 2590, desc: "Ugyanaz a kedvenc, csak jóval több hússal – az igazán éheseknek.", art: "gyros", popular: false },
  { id: "gyros-tal",       cat: "gyros", name: "Gyros tál",        price: 2990, desc: "Bőséges gyroshús hasábburgonyával, friss salátával és tzatzikivel tálalva.", art: "bowl", popular: false },

  // ---------- Boxok ----------
  { id: "kebab-box",       cat: "boxok", name: "Kebab box",        price: 2490, desc: "Fűszeres kebabhús hasábburgonyán, friss zöldségekkel és öntettel, praktikus boxban.", art: "box", popular: true },
  { id: "gyros-box",       cat: "boxok", name: "Gyros box",        price: 2490, desc: "Gyroshús, hasábburgonya, saláta és tzatziki – minden egy dobozban.", art: "box", popular: false },
  { id: "falafel-box",     cat: "boxok", name: "Falafel box (vega)", price: 2390, desc: "Ropogós falafel golyók hasábburgonyával, friss zöldségekkel, tzatzikivel.", art: "box", popular: false },

  // ---------- Frissensültek ----------
  { id: "rantott-csirkecsikok", cat: "rantott", name: "Rántott csirkemell csíkok", price: 2290, desc: "Ropogós bundában sült csirkemell csíkok, választható szósszal.", art: "fried", popular: false },
  { id: "chicken-nuggets",      cat: "rantott", name: "Chicken nuggets (9 db)",    price: 1990, desc: "Kilenc darab aranybarnára sült falat, mártogatós szósszal.", art: "fried", popular: false },
  { id: "rantott-sajt",         cat: "rantott", name: "Rántott sajt",              price: 2190, desc: "Kívül ropogós, belül nyúlós – tartármártással az igazi.", art: "fried", popular: false },
  { id: "hagymakarikak",        cat: "rantott", name: "Hagymakarikák (8 db)",      price: 1290, desc: "Ropogós bundás hagymakarikák – burger mellé kötelező.", art: "fried", popular: false },

  // ---------- Köretek ----------
  { id: "hasabburgonya",  cat: "koretek", name: "Hasábburgonya",          price: 890,  desc: "Klasszikus, ropogós hasábburgonya, sóval megbolondítva.", art: "fries", popular: false },
  { id: "steakburgonya",  cat: "koretek", name: "Fűszeres steakburgonya", price: 990,  desc: "Héjas, fűszeres steakburgonya cikkek – a hasáb nagytestvére.", art: "fries", popular: false },
  { id: "edesburgonya",   cat: "koretek", name: "Édesburgonya",           price: 1190, desc: "Ropogósra sült édesburgonya hasábok – édes-sós tökéletesség.", art: "fries", popular: false },

  // ---------- Saláták ----------
  { id: "gorog-salata",   cat: "salatak", name: "Görög saláta",          price: 1890, desc: "Paradicsom, uborka, lilahagyma, olívabogyó és feta sajt, olívaolajjal.", art: "salad", popular: false },
  { id: "cezar-salata",   cat: "salatak", name: "Csirkés Caesar saláta", price: 2290, desc: "Grillezett csirkemell, római saláta, parmezán, krutón, Caesar öntet.", art: "salad", popular: false },

  // ---------- Óriás palacsinta ----------
  { id: "palacsinta-nutella", cat: "palacsinta", name: "Nutellás óriás palacsinta",       price: 1490, desc: "Óriás palacsinta rengeteg Nutellával – a nap legjobb döntése.", art: "pancake", popular: false },
  { id: "palacsinta-turos",   cat: "palacsinta", name: "Túrós-tejfölös óriás palacsinta", price: 1590, desc: "Házi túrókrémmel töltve, tejföllel megkoronázva.", art: "pancake", popular: false },
  { id: "palacsinta-sonkas",  cat: "palacsinta", name: "Sonkás-sajtos óriás palacsinta",  price: 1690, desc: "Sós vonal: sonkával és olvadt sajttal töltött óriás palacsinta.", art: "pancake", popular: false },

  // ---------- Szószok ----------
  { id: "szosz-hazi",      cat: "szoszok", name: "Házi burgerszósz", price: 250, desc: "A titkos receptúra – külön adagban, mártogatáshoz.", art: "sauce", popular: false },
  { id: "szosz-tzatziki",  cat: "szoszok", name: "Tzatziki",         price: 350, desc: "Joghurtos, fokhagymás, uborkás – gyroshoz kötelező.", art: "sauce", popular: false },
  { id: "szosz-bbq",       cat: "szoszok", name: "BBQ szósz",        price: 250, desc: "Füstös-édes barbecue szósz.", art: "sauce", popular: false },
  { id: "szosz-chili",     cat: "szoszok", name: "Chili szósz",      price: 250, desc: "Vigyázat, csíp! Az igazi tűzimádóknak.", art: "sauce", popular: false },
  { id: "szosz-ketchup",   cat: "szoszok", name: "Ketchup / majonéz / mustár", price: 150, desc: "A klasszikus trió – válaszd a kedvenced.", art: "sauce", popular: false },

  // ---------- Italok & Jégkása ----------
  { id: "jegkasa",      cat: "italok", name: "Jégkása (több ízben)", price: 690, desc: "A Jégkása Bár sztárja – kérdezd az aktuális ízeket: eper, kóla, citrom és még sok más!", art: "slush", popular: true },
  { id: "limonade",     cat: "italok", name: "Házi limonádé",        price: 890, desc: "Frissen facsart citromból, menta és rengeteg jég.", art: "drink", popular: false },
  { id: "udito",        cat: "italok", name: "Üdítő (0,5 l)",        price: 590, desc: "Szénsavas üdítők palackban – kóla, narancs, citrom.", art: "drink", popular: false },
  { id: "asvanyviz",    cat: "italok", name: "Ásványvíz (0,5 l)",    price: 390, desc: "Szénsavas vagy mentes.", art: "drink", popular: false },
];
