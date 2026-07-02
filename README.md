# Beugró Burger Esztergom – modern weboldal

A [beugroburger-esztergom.hu](https://beugroburger-esztergom.hu/) újragondolt, modern
verziója: sárga-fekete street food dizájn valódi ételfotókkal, kategóriákra bontott
étlap, kereső, kosár és online rendelés – minden egyetlen statikus oldalban,
keretrendszer és build lépés nélkül.

## Funkciók

- 🍔 **Modern, fotóközpontú dizájn** – sárga-fekete arculat, nagy tipográfia,
  valódi burgerfotók minden ételkártyán, teljesen reszponzív
- 🗂️ **Kategorizált étlap** – burgerek, gyros, boxok, frissensültek, köretek, saláták,
  óriás palacsinta, szószok, italok & jégkása; szűrés kategóriapirulákkal + kereső
- 🛒 **Kosár** – tételek hozzáadása/mennyiség módosítása, ár összesítés,
  `localStorage`-ban megmarad frissítés után is
- 📨 **Rendelésleadás** – az összeállított rendelés e-mailben küldhető (mailto),
  vágólapra másolható telefonos diktáláshoz, vagy közvetlen linkek a
  Falatozz.hu / foodora oldalakra
- 🕒 **Élő nyitvatartás** – kiemeli a mai napot és mutatja, hogy éppen nyitva van-e az üzlet

## Futtatás

Nincs szükség buildre – nyisd meg az `index.html`-t, vagy indíts egy statikus szervert:

```bash
python3 -m http.server 8000
# majd böngészőben: http://localhost:8000
```

## Szerkesztés

| Mit? | Hol? |
|---|---|
| Étlap tételek, árak, kategóriák, képek | `js/menu.js` |
| Színek, betűtípusok, dizájn | `css/style.css` (`:root` változók az elején) |
| Szövegek, elérhetőségek, nyitvatartás | `index.html` és `js/app.js` (`updateOpenStatus`) |
| Ételfotók | `img/` mappa – egy tétel képét a `js/menu.js` `img` mezője köti hozzá |

Ha egy tételnek nincs `img` mezője, automatikusan kompakt (kép nélküli) kártyát kap –
ez a kis tételekhez (szószok, üdítők) való.

## Képek forrása és licence

A fotók szabadon felhasználható forrásokból származnak:

- Burger-, palacsinta- és jégkása-fotók: [Foodish](https://github.com/surhud004/Foodish)
  (MIT licenc, a képek CC0/szabad felhasználású beküldések)
- Kivágott (cutout) ételképek és CTA-háttér: [Feane sablon](https://github.com/themewagon/feane) (ingyenes sablon)
- További ételfotók: [Foodie](https://github.com/codewithsadee/foodie) („free to use”),
  [Eatery](https://github.com/themewagon/eatery), [Vegefoods](https://github.com/themewagon/vegefoods),
  [Foodee](https://github.com/themewagon/foodee) (ingyenes sablonok)

Élesítés előtt érdemes saját, valódi ételfotókra cserélni őket – ehhez csak a fájlokat
kell kicserélni az `img/` mappában, vagy az útvonalakat átírni a `js/menu.js`-ben.

> ⚠️ **Fontos:** az étlap tételei és árai a nyilvánosan elérhető információk alapján
> készült minta-adatok (burgerek 2250 Ft-tól, gyros 2190 Ft-tól). Élesítés előtt
> ellenőrizd és frissítsd őket a tényleges kínálat szerint a `js/menu.js` fájlban.
