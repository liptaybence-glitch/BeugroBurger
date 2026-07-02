/* =========================================================
   Beugró Burger – étlap adatok
   Új tétel hozzáadásához csak bővítsd a MENU_ITEMS listát.
   Az árak forintban értendők. Az "img" mező elhagyható –
   ilyenkor a tétel kompakt (kép nélküli) kártyát kap.
   ========================================================= */

const MENU_CATEGORIES = [
  { id: "burgerek",   label: "Burgerek" },
  { id: "gyros",      label: "Gyros" },
  { id: "boxok",      label: "Boxok" },
  { id: "rantott",    label: "Frissensültek" },
  { id: "koretek",    label: "Köretek" },
  { id: "salatak",    label: "Saláták" },
  { id: "palacsinta", label: "Óriás palacsinta" },
  { id: "szoszok",    label: "Szószok" },
  { id: "italok",     label: "Italok & Jégkása" },
];

const MENU_ITEMS = [
  // ---------- Burgerek ----------
  { id: "hamburger",       cat: "burgerek", name: "Hamburger",             price: 2250, img: "img/burger-hamburger.jpg",  desc: "Frissen sütött marhahúspogácsa, saláta, paradicsom, lilahagyma, csemegeuborka, házi burgerszósz." },
  { id: "sajtburger",      cat: "burgerek", name: "Sajtburger",            price: 2490, img: "img/burger-sajtburger.jpg", desc: "A klasszikus, megbolondítva olvadt cheddar sajttal – ennél alap nem is lehetne ütősebb.", popular: true },
  { id: "baconburger",     cat: "burgerek", name: "Baconburger",           price: 2790, img: "img/burger-bacon.jpg",      desc: "Szaftos húspogácsa, ropogósra sütött bacon, cheddar, friss zöldségek, házi szósz.", popular: true },
  { id: "bbq-burger",      cat: "burgerek", name: "BBQ Burger",            price: 2890, img: "img/burger-bbq.jpg",        desc: "Füstös BBQ szósz, karamellizált hagyma, bacon és cheddar – a füst szerelmeseinek." },
  { id: "chili-burger",    cat: "burgerek", name: "Chili Burger",          price: 2790, img: "img/burger-chili.jpg",      desc: "Jalapeño, sült paprika, csípős chili szósz és cheddar – akik szeretik, ha odacsíp." },
  { id: "beugro-burger",   cat: "burgerek", name: "Beugró Burger",         price: 3290, img: "img/burger-beugro.jpg",     desc: "A ház büszkesége: dupla hús, dupla sajt, bacon, tükörtojás és titkos Beugró-szósz.", popular: true },
  { id: "dupla-sajtburger",cat: "burgerek", name: "Dupla Sajtburger",      price: 3190, img: "img/burger-dupla.jpg",      desc: "Dupla húspogácsa, dupla cheddar – amikor egy kevés lenne." },
  { id: "csirkeburger",    cat: "burgerek", name: "Ropogós Csirkeburger",  price: 2590, img: "img/burger-csirke.jpg",     desc: "Ropogós bundában sült csirkemell, friss saláta, majonézes szósz." },
  { id: "falafel-burger",  cat: "burgerek", name: "Falafel Burger (vega)", price: 2450, img: "img/burger-falafel.jpg",    desc: "Házi falafel pogácsa, friss zöldségek, tzatziki – húsmentesen is ütős." },

  // ---------- Gyros ----------
  { id: "gyros-pita",      cat: "gyros", name: "Gyros pita",    price: 2190, img: "img/cut-gyros.png", cutout: true, desc: "Frissen sütött csirkegyros pitában, friss zöldségekkel és tzatzikivel.", popular: true },
  { id: "gyros-pita-xl",   cat: "gyros", name: "Gyros pita XL", price: 2590, img: "img/cut-gyros.png", cutout: true, desc: "Ugyanaz a kedvenc, csak jóval több hússal – az igazán éheseknek." },
  { id: "gyros-tal",       cat: "gyros", name: "Gyros tál",     price: 2990, desc: "Bőséges gyroshús hasábburgonyával, friss salátával és tzatzikivel tálalva." },

  // ---------- Boxok ----------
  { id: "kebab-box",       cat: "boxok", name: "Kebab box",          price: 2490, img: "img/kebab-box.jpg", desc: "Fűszeres kebabhús hasábburgonyán, friss zöldségekkel és öntettel, praktikus boxban.", popular: true },
  { id: "gyros-box",       cat: "boxok", name: "Gyros box",          price: 2490, desc: "Gyroshús, hasábburgonya, saláta és tzatziki – minden egy dobozban." },
  { id: "falafel-box",     cat: "boxok", name: "Falafel box (vega)", price: 2390, desc: "Ropogós falafel golyók hasábburgonyával, friss zöldségekkel, tzatzikivel." },

  // ---------- Frissensültek ----------
  { id: "rantott-csirkecsikok", cat: "rantott", name: "Rántott csirkemell csíkok", price: 2290, img: "img/rantott-csikok.jpg", desc: "Ropogós bundában sült csirkemell csíkok, választható szósszal." },
  { id: "chicken-nuggets",      cat: "rantott", name: "Chicken nuggets (9 db)",    price: 1990, img: "img/nuggets.jpg",        desc: "Kilenc darab aranybarnára sült falat, mártogatós szósszal." },
  { id: "rantott-sajt",         cat: "rantott", name: "Rántott sajt",              price: 2190, desc: "Kívül ropogós, belül nyúlós – tartármártással az igazi." },
  { id: "hagymakarikak",        cat: "rantott", name: "Hagymakarikák (8 db)",      price: 1290, desc: "Ropogós bundás hagymakarikák – burger mellé kötelező." },

  // ---------- Köretek ----------
  { id: "hasabburgonya",  cat: "koretek", name: "Hasábburgonya",          price: 890,  img: "img/cut-krumpli.png", cutout: true, desc: "Klasszikus, ropogós hasábburgonya, sóval megbolondítva.", popular: true },
  { id: "steakburgonya",  cat: "koretek", name: "Fűszeres steakburgonya", price: 990,  desc: "Héjas, fűszeres steakburgonya cikkek – a hasáb nagytestvére." },
  { id: "edesburgonya",   cat: "koretek", name: "Édesburgonya",           price: 1190, desc: "Ropogósra sült édesburgonya hasábok – édes-sós tökéletesség." },

  // ---------- Saláták ----------
  { id: "gorog-salata",   cat: "salatak", name: "Görög saláta",          price: 1890, img: "img/salata-1.jpg", desc: "Paradicsom, uborka, lilahagyma, olívabogyó és feta sajt, olívaolajjal." },
  { id: "cezar-salata",   cat: "salatak", name: "Csirkés Caesar saláta", price: 2290, img: "img/salata-2.jpg", desc: "Grillezett csirkemell, római saláta, parmezán, krutón, Caesar öntet." },

  // ---------- Óriás palacsinta ----------
  { id: "palacsinta-nutella", cat: "palacsinta", name: "Nutellás óriás palacsinta",       price: 1490, img: "img/palacsinta-1.jpg", desc: "Óriás palacsinta rengeteg Nutellával – a nap legjobb döntése." },
  { id: "palacsinta-turos",   cat: "palacsinta", name: "Túrós-tejfölös óriás palacsinta", price: 1590, img: "img/palacsinta-2.jpg", desc: "Házi túrókrémmel töltve, tejföllel megkoronázva." },
  { id: "palacsinta-sonkas",  cat: "palacsinta", name: "Sonkás-sajtos óriás palacsinta",  price: 1690, desc: "Sós vonal: sonkával és olvadt sajttal töltött óriás palacsinta." },

  // ---------- Szószok ----------
  { id: "szosz-hazi",      cat: "szoszok", name: "Házi burgerszósz",             price: 250, desc: "A titkos receptúra – külön adagban, mártogatáshoz." },
  { id: "szosz-tzatziki",  cat: "szoszok", name: "Tzatziki",                     price: 350, desc: "Joghurtos, fokhagymás, uborkás – gyroshoz kötelező." },
  { id: "szosz-bbq",       cat: "szoszok", name: "BBQ szósz",                    price: 250, desc: "Füstös-édes barbecue szósz." },
  { id: "szosz-chili",     cat: "szoszok", name: "Chili szósz",                  price: 250, desc: "Vigyázat, csíp! Az igazi tűzimádóknak." },
  { id: "szosz-ketchup",   cat: "szoszok", name: "Ketchup / majonéz / mustár",   price: 150, desc: "A klasszikus trió – válaszd a kedvenced." },

  // ---------- Italok & Jégkása ----------
  { id: "jegkasa",      cat: "italok", name: "Jégkása (több ízben)", price: 690, img: "img/jegkasa.jpg",   desc: "A Jégkása Bár sztárja – kérdezd az aktuális ízeket: eper, kóla, citrom és még sok más!", popular: true },
  { id: "limonade",     cat: "italok", name: "Házi limonádé",        price: 890, img: "img/limonade.jpg",  desc: "Frissen facsart citromból, mentával és rengeteg jéggel." },
  { id: "udito",        cat: "italok", name: "Üdítő (0,5 l)",        price: 590, desc: "Szénsavas üdítők palackban – kóla, narancs, citrom." },
  { id: "asvanyviz",    cat: "italok", name: "Ásványvíz (0,5 l)",    price: 390, desc: "Szénsavas vagy mentes." },
];

/* A főoldali „kedvencek” sáv: kivágott képes, nagy csempék */
const FAVORITES = [
  { itemId: "sajtburger",    cutout: "img/cut-sajtburger.png",    tag: "A legnagyobb kedvenc" },
  { itemId: "csirkeburger",  cutout: "img/cut-csirkeburger.png",  tag: "Ropogós élmény" },
  { itemId: "gyros-pita",    cutout: "img/cut-gyros.png",         tag: "Görög klasszikus" },
  { itemId: "hasabburgonya", cutout: "img/cut-krumpli.png",       tag: "Mellé kötelező" },
];
