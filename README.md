# Beugró Burger Esztergom – modern weboldal

A [beugroburger-esztergom.hu](https://beugroburger-esztergom.hu/) újragondolt, modern
verziója: sötét street food dizájn, kategóriákra bontott étlap, kereső, kosár és
online rendelés – minden egyetlen statikus oldalban, keretrendszer és build lépés nélkül.

## Funkciók

- 🍔 **Modern dizájn** – sötét téma, nagy tipográfia, animációk, teljesen reszponzív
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
| Étlap tételek, árak, kategóriák | `js/menu.js` |
| Színek, betűtípusok, dizájn | `css/style.css` (`:root` változók az elején) |
| Szövegek, elérhetőségek, nyitvatartás | `index.html` és `js/app.js` (`updateOpenStatus`) |

> ⚠️ **Fontos:** az étlap tételei és árai a nyilvánosan elérhető információk alapján
> készült minta-adatok (burgerek 2250 Ft-tól, gyros 2190 Ft-tól). Élesítés előtt
> ellenőrizd és frissítsd őket a tényleges kínálat szerint a `js/menu.js` fájlban.
