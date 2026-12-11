# Planterra – felhasználói útmutató

A Planterra egy telefonon és számítógépen is használható ültetéstervező. Felülnézetben, centiméterre pontosan rajzolod meg a kertet. Az alkalmazás közben:

- figyeli a terület szabályait (magasság, mérgező növény, diófa-zóna, tőtáv stb.);
- kiszámolja, hány tő kell és mennyibe kerül;
- megmutatja a kertet minden évszakban;
- elkészíti az ültetési menetrendet.

Minden adat a saját készülékeden marad, nincs regisztráció, és első megnyitás után internet nélkül is működik. (Kivétel, ha te kéred: a névtelen statisztika és a Profi csomag kertészeti katalógusa, lásd a 19–20. fejezetet.)

**Tartalom**

1. [Első indítás](#1-első-indítás)
2. [A képernyő részei](#2-a-képernyő-részei)
3. [Területek](#3-területek)
4. [Rögzített elemek: gyep, burkolat, fal, fa…](#4-rögzített-elemek-gyep-burkolat-fal-fa)
5. [Növények elhelyezése](#5-növények-elhelyezése)
6. [Kijelölés, szerkesztés, csere](#6-kijelölés-szerkesztés-csere)
7. [Növényinformáció és fotó](#7-növényinformáció-és-fotó)
8. [Figyelmeztetések](#8-figyelmeztetések)
9. [Növényadatbázis és szűrők](#9-növényadatbázis-és-szűrők)
10. [Változatok](#10-változatok)
11. [Ötletgenerátor](#11-ötletgenerátor)
12. [Évszaknézet](#12-évszaknézet)
13. [Növénylista, rendelés, költség](#13-növénylista-rendelés-költség)
14. [Ültetési menetrend és gondozás](#14-ültetési-menetrend-és-gondozás)
15. [Mentés, nyomtatás, képek](#15-mentés-nyomtatás-képek)
16. [Látványterv (3D és ChatGPT)](#16-látványterv-3d-és-chatgpt)
17. [Telepítés a telefonra, offline használat](#17-telepítés-a-telefonra-offline-használat)
18. [Tippek és gyakori kérdések](#18-tippek-és-gyakori-kérdések)
19. [Projektek, csomagok, egyszerű mód](#19-projektek-csomagok-egyszerű-mód)
20. [Kertészeti katalógus (Profi)](#20-kertészeti-katalógus-profi)

---

## 1. Első indítás

<img src="img/01-kezdo.png" width="280" align="right" alt="Kezdőképernyő">

Az alkalmazás minden indításkor a **kezdőoldallal** nyílik, és a felső sáv bal szélén lévő **házikó** ikonnal bármikor ide jutsz vissza. A kezdőoldal három, egymástól jól elkülönülő blokkból áll:

1. **Projektjeid**: a készüléken tárolt projektek (egy projekt = egy kert). A blokk fölötti, szaggatott keretes **↩ Folytatás: projekt › terület** sáv nem projekt, hanem gyors gomb: a legutóbb szerkesztett területet nyitja meg. Egy projektre koppintva megnyílik a **projektoldal** (lásd lent). A **+ Új projekt** gomb először a projekt nevét kéri (az ajánlott név „Kertem 2”, „Kertem 3”…, átírható), a **Projekt létrehozása** után pedig a projektoldalára visz. A kezdőoldalon területet nem hozol létre, és területek sem listázódnak: ezek mindig egy projekthez tartoznak.
2. **Példatervek**: tizenegy kész, beültetett terv ötletnek, kis rajzzal: *Mediterrán kert, Kastélykert, Vidéki udvar, Alpesi sziklakert, Angolkert, Japánkert, Prérikert, Árnyékkert, Modern városi kert, Kerek pillangókert, Kanyargó előkerti ágyás* (ez utóbbi szabad alakú). A kezdőoldalon koppintva **új projekt** lesz belőle a beültetett **A tervvel** és a tervezési jegyzettel; ezután szabadon átalakíthatod. Csak a beépített fajokat használják, ajánlott tőtávval; ha egy fajt korábban törölted az adatbázisból, visszakerül.
3. **Minták, sablonok**: üres területek kész méretekkel és elemekkel, növények nélkül:
   - **Házoldali sáv**: 120 × 1200 cm-es kavicsos sáv a ház fala és a járda között, legfeljebb 50 cm magas növényekkel;
   - **Gyepsávos kert**: 500 × 1200 cm, ívelt gyepsáv a közepén, ágyások két oldalt, diófával a szomszédban;
   - és a **saját sablonjaid** (*saját* címkével, lásd a [3. fejezetet](#3-területek)).

   Első indításkor kipipálhatod a beépített sablonokat, és a **Kezdés a kiválasztott sablonokkal** gombbal indulsz. Később egy sablonra koppintva új projekt indul vele.

<img src="img/01b-projektoldal.png" width="280" align="right" alt="Projektoldal területekkel">

**Projektoldal**: a projekt neve (**Átnevezés**), a **Területek** kártyákon (a terv kis képével, mérettel és tőszámmal; koppintásra megnyílik), és alatta az új terület három útja: **+ Új terület** (üres; név, méret, fekvés, napsütés; téglalap, kör vagy szabad alak, lásd [3. fejezet](#3-területek)), **Új terület sablonból** és **Új terület példatervből** (itt a példaterv a projekt új területe lesz). A **‹ Projektek** gomb visz vissza a projektlistához.

A kezdőoldal alján, a felhasználási feltételek alatt látszik az **aktuális verziószám**; rákoppintva megnyílik a **verziótörténet** (mi változott az egyes verziókban).

A kezdőoldal jobb felső sarkában a **?** gombbal megnyithatod ezt az útmutatót, és átválthatsz angol nyelvre és sötét módra; később a felső sáv **⋯** menüjében (**English / Magyar**, **Sötét mód**). Nyelvváltáskor az alkalmazás által adott nevek is átfordulnak (pl. *Kerítés → Fence*, *Házoldali sáv → House-side strip*, *A terv → Plan A*); a saját magad által adott nevek változatlanok. Az alkalmazás alapból angolul indul; a választott nyelvet a készülék megjegyzi.

Első alkalommal egy rövid, háromlépéses bevezető mutatja meg a legfontosabb gombokat. Később a **⋯ → Bevezető újra** gombbal újra megnézheted.

<br clear="right">

## 2. A képernyő részei

<img src="img/03-terv.png" width="280" align="right" alt="A tervezőfelület">

**Felső sáv**

- **Házikó**: vissza a kezdőoldalra (projektek, példatervek, sablonok).
- **Projekt neve: „…” / A terület neve ▾**: felül kis betűvel a projekt neve, alatta a terület neve (telefonon a projekt neve a lenti adatsor elején áll, mert itt nem férne ki); erre koppintva váltasz a területek között, és itt hozol létre újat. Alatta, külön sorban látszik a terület mérete, a tövek száma, a **Fekvés: …** (pl. *Fekvés: dél*) és a **Napsütés: …** (pl. *Napsütés: 13:00-ig* vagy *Napsütés: félárnyék*).
- **↶ / ↷**: visszavonás és újra (100 lépésig). Számítógépen **Ctrl+Z** és **Ctrl+Y** is működik. Visszavonás után néhány másodpercig „*Visszavonva* · **Újra**” sáv jelenik meg, így a lépés egy koppintással visszahozható.
- **◫ Nézet**: felül a **Gyakori** kapcsolók (növények, méretvonalak, rács, figyelmeztetések, mágnes, fotók, növényméret), alatta összecsukva a **Haladó: további rétegek** (háttérkép, tőtáv-körök, rögzített elemek, juglone-zóna, kamera), majd a **tervező mód** (alap vagy koncepcióterv, lásd lent), **megjelenés** (automatikus, világos, sötét), **nyelv**; innen nyílik a növényadatbázis, a rögzített elemek, az ötletgenerátor, valamint a menetrend és gondozás.
- **? Súgó**: ez az útmutató, az alkalmazáson belül, internet nélkül is. Az éppen használt eszközhöz tartozó fejezetnél nyílik meg, panelként: telefonon a képernyő alsó felén, számítógépen jobb oldalt, így olvasás közben a terv látszik és használható. **Esc** vagy **×** zárja be. Felül a **Keresés a súgóban** mezővel szövegre kereshetsz (kis- és nagybetű, ékezet nem számít): a találatok fejezetenként, rövid részlettel jelennek meg, koppintásra odaugrik, a szövegben pedig sárgán ki vannak emelve. Internet nélkül is működik.
- **⋯ Projekt**: mentés, betöltés, képek, nyomtatás. **⋯ Látványterv**: 3D kép és ChatGPT-leírás (lásd a [16. fejezetet](#16-látványterv-3d-és-chatgpt)).
- **Kerek jelvény**: **⚠ és a figyelmeztetések száma** (piros, ha hiba van); ha nincs gond, zöld **✓**. Koppintásra nyílik a lista.

**Tervező mód** (*Nézet → Tervező mód*, vagy a ⚡ gyors műveletek között):

- **Alap**: minden tő színes kör a fajkóddal (pl. bíbor kúpvirág = rózsaszín kör „EC” felirattal). Ezzel számol a lista és a jelmagyarázat.
- **Koncepcióterv** (új projektnél ez az alapértelmezett, minden csomagban elérhető): a tövek helyén a faj felülnézeti rajza látszik, a kifejlett szélesség szerint méretezve; a foltok mellett továbbra is ott a „kód × darab” felirat. A képexport is így készül. Az évszaknézet mindkét módban a havi színeket mutatja. Ha koncepcióterv-módban mégis színes jelek látszanak, a *Nézet és rétegek* ablak megmondja, miért: az Évszak eszköz van bekapcsolva, vagy a növénynek nincs ábrája (saját növény, átírt kód) – neki az adatlap *Piktogram* mezőjében választhatsz egyet.

**Gyors műveletek (⚡)**: a rajz jobb oldalán, a nagyítógombok fölött. Kereshető lista minden funkcióról (pl. „csere”, „kép”, „mentés”), és az **első terv lépései** ellenőrzőlista: terület, rögzített elemek, növények, hibák javítása, változat, lista, mentés. A kereső van legfelül; egy lépés sorára bárhol koppintva elindul. A kész lépések maguktól kipipálódnak. Számítógépen **Ctrl+K** is megnyitja.

**Billentyűparancsok**: *Menü → Billentyűparancsok*, vagy számítógépen a **?** billentyű. A nagyító- és visszavonás-gombok fölé víve az egeret a tipp is kiírja a billentyűt.

**Képernyőolvasóval**: a rajz elemei egyenként nem olvashatók fel, ezért a program a terv mellé szöveges összefoglalót ad (a terület neve, a tövek és fajok száma, fajonként a darabszám); a teljes lista a *Lista* eszközben van.

**A rajz**

- **Nagyítás**: két ujjal széthúzva vagy összecsípve; számítógépen egérgörgővel vagy a jobb alsó **+ / −** gombokkal.
- **Mozgatás**: egy ujjal húzva az üres részen, illetve két ujjal.
- **Illesztés**: dupla koppintás vagy a **⤢** gomb, ez a teljes területet mutatja.
- **Vonalzó**: a szélén méterben. A terület kiterjedése színezett sávként látszik rajta, a területen kívüli beosztás halványabb.
- **Változatgomb**: jobb felül (pl. „A terv ★ ▾”), ez nyitja a változatokat.

**Ablakok**: a beállítások ablakokban nyílnak meg. Bezárás: a fejléc **×** gombjával, a fejléc lehúzásával vagy a háttérre koppintva. A fejléc **?** gombja az ablakhoz tartozó súgófejezetet nyitja meg.

**Alsó eszköztár**

| Eszköz | Mire való |
|---|---|
| **Kijelölés** | elemek kijelölése, mozgatása, szerkesztése |
| **Növény** | egyedi tövek elhelyezése |
| **Folt** | egy terület kitöltése egy fajjal |
| **Sor** | egyenes sor vagy ív mentén ültetés |
| **Felületek** | gyep, térkő/burkolat, járda/ösvény, kavicságy, mulcs |
| **Objektumok** | fal, kerítés, ablak, csap, akna, kút, kerti tó, tároló, komposztáló, esővízgyűjtő, magaságyás, fa, diófa, pad, egyéb |
| **Évszak** | a kert színei hónapról hónapra |
| **Lista** | növénylista, rendelés, költség, menetrend |

<br clear="right">

**Számítógépen (1100 képpontnál szélesebb ablakban)** az elrendezés három oszlopos:

- **bal oldalt** az eszköztár, függőlegesen, a nevekkel;
- **középen** a terv;
- **jobb oldalt** egy állandó panel, amely az eszközt követi: a **Növény**, **Folt** és **Sor** eszköznél a paletta (a növénykártyák sorokban), a **Felületek** és **Objektumok** eszköznél az elemek, az **Évszak** eszköznél az évszakgombok és a havi csúszka, a **Kijelölés** eszköznél pedig a kijelölt elem műveletei (Másolás, Bontás, Csere, Törlés) és az adatai egyben, felugró ablak nélkül. Egy kijelölt rögzített elemnél (fal, gyep, fa…) ugyanitt a típusa, felirata, színe, helye és mérete, valamint a **Törlés** és a **Kész**. Ha nincs kijelölve semmi, a panel a figyelmeztetéseket mutatja.

Az ablakok (Nézet, Projekt, Figyelmeztetések, Súgó…) ebben a jobb oldali oszlopban nyílnak meg, nem takarják a tervet, és mellettük a terv és az eszközök is használhatók; **Esc** vagy **×** zárja be őket. A **Lista** a teljes középső részt használja. Telefonon és keskenyebb ablakban (például álló tableten) minden a fent leírt módon marad.

<img src="img/03b-asztali.png" width="640" alt="Asztali elrendezés: balra az eszközök, középen a terv, jobbra a kijelölt folt műveletei és adatai">

## 3. Területek

<img src="img/11-teruletek.png" width="280" align="right" alt="Területek">

Egy projektben több terület is lehet (pl. előkert, oldalkert, hátsó kert). Új területet mindig egy projekten belül hozol létre: a projektoldalon (lásd [1. fejezet](#1-első-indítás)) vagy a tervezőben. A **terület nevére** koppintva megnyílik a lista:

- **A terület nevére koppintva** erre a területre váltasz.
- **Szerkesztés**: név, méret, égtáj, napsütés, talaj és korlátok.
- **Alak szerkesztése**: a terület sarkait húzhatod a rajzon.
- **+ Gyepsáv**: gyepsáv rajzolása erre a területre (lásd [4. fejezet](#4-rögzített-elemek-gyep-burkolat-fal-fa)).
- **Mentés sablonként**: a kártyán megjelenő mezőben add meg a sablon nevét, majd **Sablon mentése**. A terület mérete, alakja, égtája, napsütése, talaja, korlátai és rögzített elemei (növények nélkül) saját sablonként mentődnek. A saját sablonok ezen a készüléken maradnak, minden projektben elérhetők, új területhez és új projekthez is; a ⋯ menüjükkel átnevezhetők és törölhetők (a belőlük készült területek megmaradnak).
- **Törlés**: visszavonással visszahozható.
- **+ Új terület** vagy **Sablonból** (beépített és saját): új terület hozzáadása ehhez a projekthez.

**Új terület adatai**

- **Név**
- **Alak**:
  - **téglalap**: megadod a szélességet és a hosszt cm-ben;
  - **kör / ellipszis**: a szélesség az átmérő; ha a hosszt eltérőre állítod, ellipszis lesz. Később az *Alak szerkesztése* gombbal szabad alakra alakítható;
  - **szabad alak**: a terven rajzolod meg. Koppints a sarkokra egymás után, majd koppints újra az első pontra, vagy nyomd meg a **Kész** gombot. Rajzolás közben az oldalak hossza cm-ben látszik, a **Vissza** az utolsó pontot veszi el.
- **Égtáj és napsütés**: a napsütést szövegesen adod meg, pl. „13:00-ig”, „délig”, „egész nap”. Ebből számolja a program, hogy a hely napos, félárnyékos vagy árnyékos; a *Napfény a szabályokhoz* mezőben felülírhatod.
- **Területtípus**: évelőágyás, kavicsos/kőkert, árnyékkert, szegély, edényes. A mulcsajánlást és az ötletgenerátort befolyásolja.
- **Talaj**: homokos, vályog, agyagos, meszes, savanyú, tápanyagszegény. Ha megadod, a program jelzi, ha egy növény más talajt kedvel.
- **Részletes feltételek** (összecsukva; a fejléce kiírja, hány van megadva): a *Napfény a szabályokhoz* felülírás, a korlátok és a megjegyzés.
- **Korlátok**:
  - legnagyobb megengedett magasság;
  - *Tüskementes legyen*;
  - *Nem mérgező legyen* (gyerek, háziállat miatt);
  - fák legnagyobb száma;
  - fajonkénti darabkorlát (pl. „LA: 12”);
  - csepegtető öntözés és ágyásfedés (ezek a gondozási tanácsokat befolyásolják).

**Kész alak módosítása**: *Alak szerkesztése*. Húzd a sarkokat. Az oldalak közepén lévő pöttyel új sarkot szúrsz be, a kijelölt sarkot a **Sarok törlése** gomb veszi el.

<br clear="right">

## 4. Rögzített elemek: gyep, burkolat, fal, fa…

<img src="img/10-elemek.png" width="280" align="right" alt="Felületek eszköztár, gyepsáv rajzolása">

A rögzített elemek nem növények, de a terv része: a szabályok és az ötletgenerátor figyelembe veszi őket. Az alsó eszköztáron két csoportban vannak: a **Felületek** és az **Objektumok** gomb egy-egy sort nyit a rajz alatt. (Telefonon a gombok felirata *Felület* és *Objektum*.)

**Felületek**

| Elem | Hogyan rajzolod |
|---|---|
| **Gyepsáv** | Koppints a sarkaira, majd *Kész*. Növény is kerülhet rá (pl. fa vagy hagymások a gyepben), figyelmeztetés nélkül; a gyep nem számít bele az ágyás területébe. |
| **Térkő, burkolat, Kavicságy, Mulcs** | Húzd végig a téglalapot; egy koppintás alapméretű elemet tesz le. |
| **Fa terasz, Betonfelület, Kocsibeálló, Gyeprács, Műfű, Homokozó** | Húzd végig a téglalapot; egy koppintás alapméretű elemet tesz le. |
| **Virágos rét, Sziklakert, Esőkert** | Húzd végig a téglalapot. Ezekbe ültethetsz is. |
| **Járda, ösvény, Lépőkősor** | Húzd végig a vonalat; a hosszabb irányba áll be. |

**Objektumok**

| Elem | Hogyan rajzolod |
|---|---|
| **Kerítés** | Húzd végig a vonalat; a hosszabb irányba áll be. |
| **Kerti tó, Tároló, Magaságyás, Pergola** | Húzd végig a téglalapot (a tó ovális lesz); egy koppintás alapméretű elemet tesz le. |
| **Csap, Akna, Kút, Komposztáló, Esővízgyűjtő, Pad, Kerti asztal székekkel, Tűzrakóhely, grill, Kerti lámpa, Madáritató, Egyéb** | Koppints a rajzra, ahová kerüljön. |

A **kavicságyba**, a **mulcsba**, a **magaságyásba**, a **virágos rétbe**, a **sziklakertbe**, az **esőkertbe** és a **pergola** alá ültethetsz. A burkolatra, járdára, teraszra, betonra, kocsibeállóra, gyeprácsra, műfűre, homokozóra, tóra, kútra, tárolóra, komposztálóra, esővízgyűjtőre, padra, asztalra, tűzrakóhelyre, lámpára, madáritatóra, csapra és aknára tett növényre a program figyelmeztet, az ötletgenerátor és a kitöltés pedig szabadon hagyja őket.

**Fal, Ablak, Fa, Diófa**: a 0.12.0 óta nem tehetők le újként. A régebbi tervekben, sablonokban és példatervekben megmaradnak: látszanak, szerkeszthetők, és a szabályok továbbra is számolnak velük. Fát és diófát **növényként** ültess (pl. *Juglans regia*).

**Lerakás után** az alkalmazás magától a **Kijelölés** eszközre vált, az új elem kijelölve marad: húzhatod, méretezheted, az **Adatok** gombbal szerkesztheted. Újabb elemhez koppints ismét a **Felületek** vagy az **Objektumok** gombra. (Ugyanígy a folt, a sor, az ív és a gyepsáv megrajzolása után is a Kijelölés lesz aktív; egyedi tövek után a Növény eszköz marad, hogy egymás után többet is letehess.)

**Kijelölés és módosítás**

- Bármely elemre koppintva kijelölöd. Alul megjelenik a neve, az **Adatok** és a **Törlés** gomb. Számítógépen, széles ablakban a sáv helyett az adatok rögtön a jobb oldali panelben nyílnak meg.
- A pontszerű elemek (csap, akna, kút, pad, fa…) azonnal húzhatók. A nagy elemek (fal, kerítés, burkolat, gyep, tó, tároló, ösvény, mulcs…) **csak kijelölés után** mozdulnak, így a rajz görgetésekor nem tolod el őket véletlenül.
- A kijelölt elem sarkán lévő **fogantyúval** átméretezed (fánál a korona sugarát).
- Az **Adatok** ablakban a típus, a felirat, a **szín**, a hely és a méret centiméterre megadható. A választott szín a tervben elmentődik, és a rajzon, a képexportban és a 3D látványtervben is látszik; az **Alapszín** gomb visszaállítja a típus saját színét.
- A fáknak csak a törzsére koppintva jelölhetők ki, így a lombkorona alatti elemek is elérhetők.
- A gyep alakja később is módosítható: *Lista → gyepsáv → Alak szerkesztése a rajzon*.
- A **Lista** gomb az összes elemet felsorolja; a gyepnél a területét is m²-ben, ami a fűmag vagy a gyepszőnyeg mennyiségéhez jól jön.

**Diófa és juglone-zóna**

A diófa gyökere juglont termel, ami sok növénynek árt. A zónát a tervre ültetett **diófa növény** (*Juglans*, pl. JG) maga jelöli ki, és egy régi tervben lévő *Diófa* elem is. A *Rögzített elemek* listájában állítható a zóna sugara (alapból 15 m). A zónán belül a program jelzi azokat a fajokat, amelyek juglone-tűrése nem dokumentált vagy érzékeny.

**Háttérkép**

A *Rögzített elemek* listájában **Háttérképet** (fotót vagy tervrajzot) is tehetsz a rajz alá. A méretarányt két ismert pont megjelölésével állítod be. Az átlátszóság állítható, és a *Nézet → Rétegek* alatt ki is kapcsolható.

<br clear="right">

## 5. Növények elhelyezése

<img src="img/02-paletta.png" width="280" align="right" alt="Növénypaletta">

A **Növény**, **Folt** és **Sor** eszköznél alul megjelenik a **növénypaletta**:

- **Keresés** név, latin név vagy kód szerint (pl. „levendula”, „Salvia”, „LA”);
- a **Szűrők** gombbal szűrhetsz mérgezőségre, magasságra, terjedelemre, fényre, talajra (lásd [9. fejezet](#9-növényadatbázis-és-szűrők));
- egérrel rámutatva, telefonon nyomva tartva megjelenik a növény **infókártyája**;
- a **▾** gombbal a paletta becsukható.

Minden növénynek két betűs **kódja** és saját színe van (pl. LA = levendula). A rajzon és a listákban ezzel azonosítod.

**Egyedi tő** (*Növény* eszköz): koppints egy növényre a palettán, majd a rajzra. Úgy is leteheted, hogy a palettáról felhúzod a rajzra. A kártyán a magasság (↕) és a tőtáv (↔) látszik, fáknál méterben; ha a sor jobb széle halványul, oldalra görgetve további növények jönnek.

**Folt** (*Folt* eszköz): válassz növényt, majd húzd körbe ujjal a területet. A program a tőtávval kitölti a foltot, és kiírja a darabszámot. Fent választhatsz **eltolt rács** (természetesebb) és **négyzetes** kiosztás között.

**Sor** (*Sor* eszköz):

- **Egyenes**: húzz egy vonalat, vagy koppints a két végére.
- **Ív**: húzd végig az ujjad a kívánt vonalon.

A tövek egyenletes tőtávval kerülnek a vonalra, a darabszám automatikus.

**Rácsra igazítás** (régebben *Mágnes*): a 10 cm-es rácsra igazít. A gombja fent van, és a *Nézet* menüben is kapcsolható.

<br clear="right">

## 6. Kijelölés, szerkesztés, csere

<img src="img/05-kijeloles.png" width="280" align="right" alt="Kijelölés sáv">

**Kijelölés** eszközzel:

- **Koppintás** egy növényre vagy foltra: kijelöli.
- **Shift/Ctrl + kattintás**: több elem kijelölése számítógépen.
- **Bekerítés** (lasszó): kapcsold be a rajz bal felső sarkában, és húzd körbe a kijelölendő elemeket; amíg be van kapcsolva, egy sor emlékeztet, mit kell tenni.
- **Húzás**: a kijelölt elemek mozgatása.
- **Folt vagy sor sarkai**: egy kijelölt folt vagy sor sarkpontjait húzva alakítod; a darabszám közben frissül.
- **Kiterjedés**: egy kijelölt egyedi tő jobb szélén pötty jelenik meg. Húzással a tő koronáját nagyobbra vagy kisebbre veheted (pl. egy idősebb, nagyobb példánynál); közben a rajz kiírja az átmérőt. A méret az *Adatok* lapon cm-ben is megadható, a **Vissza az alapméretre** gomb pedig visszaállítja. Ez csak arra az egy tőre vonatkozik, a fajt nem változtatja; a tőtáv-szabály az új mérettel számol.

A kijelölés alatt megjelenő sáv gombjai:

- **×** (a sáv elején): kijelölés megszüntetése.
- **Adatok**: faj, állapot (*kell, megrendelve, megvan, beültetve*), megjegyzés. Foltnál és sornál a **tőtáv** és a kívánt **darabszám** is itt állítható; a darabszámból a program kiszámolja a tőtávot.
- **Másolás**: a kijelölt elemek másolata kissé eltolva.
- **Bontás** (foltnál és sornál): a foltot vagy sort egyedi tövekre bontja. A tövek a helyükön maradnak, de ezután egyenként mozgathatók, törölhetők, cserélhetők. Alapból minden folt és sor egyben marad, bontani csak akkor kell, ha egyenként szeretnéd kezelni a töveket.
- **Csere**: az összes ilyen faj cseréje egy másikra (lásd lent).
- **Törlés** (a sáv végén, a többitől elválasztva): törlés után néhány másodpercig „*N elem törölve* · **Visszavonás**” sáv jelenik meg; egy koppintással visszahozza. A **Delete** billentyű ugyanígy működik.

### Növény cseréje mindenhol

Ha egy faj nem tetszik (pl. a sövénynek választott növény), egy lépésben lecserélheted egy másikra. Elérhető a kijelölés sáv **Csere** gombjával, az *Adatok* lapról, vagy a változatoknál a **⇄ Növény cseréje** gombbal.

1. **Ezt cserélem**: a lecserélendő faj (a kijelöltből indítva előre ki van választva).
2. **Erre cserélem (egy vagy több növény)**:
   - koppints egy vagy több fajra; újabb koppintás kiveszi;
   - elöl a **hasonló típusú** fajok állnak (sövény helyett sövény, cserje helyett cserje), azon belül a hasonló magasságúak;
   - ha egy faj nem illik a területhez, a ⚠ jel mutatja, miért.
3. **Több növény esetén** a program véletlenszerűen keveri őket:
   - **arány**: minden kiválasztott fajnál megadható (pl. 2 : 1). A darabszámok pontosan ezt követik, csak a sorrend véletlen;
   - **tövenként**: a foltok és sorok egyedi tövekre bomlanak, és minden tő helyére véletlenszerűen kerül valamelyik faj. Például 100 babérmeggy helyére 50 korallberkenye és 50 aranyvessző kerül, összekeverve. A tövek a régi helyükön maradnak; ha az új növények nagyobbak, a figyelmeztetések jelzik a túl sűrű helyeket;
   - **elemenként**: egy-egy folt vagy sor egészében egy fajt kap.
4. **Hol cseréljem**: csak a szerkesztett változatban, a terület összes változatában, vagy az egész projektben.
5. **Tőtáv**: alapból a megmaradó foltok és sorok az új növény tőtávját kapják, és a darabszám újraszámolódik.
6. Az előnézet megmutatja, mi lesz belőle; a **Csere** gomb elvégzi. Visszavonással visszaállítható.

<br clear="right">

## 7. Növényinformáció és fotó

<img src="img/04-infokartya.png" width="280" align="right" alt="Infókártya">

Vidd az egeret egy növény fölé a rajzon vagy a palettán, telefonon tartsd rajta az ujjad fél másodpercig. Megjelenik az **infókártya** (telefonon a rajz tetején, így az ujjad nem takarja; a következő koppintás bezárja):

- fotó;
- magyar és latin név;
- magasság, szélesség, tőtáv;
- nap-, víz- és talajigény;
- virágzási idő és szín, lombszín, téli díszítőérték;
- mérgezőség, tüske, juglone-tűrés;
- a rajzon azt is, hány tő van abban a foltban vagy sorban, és milyen állapotú.

**A fotók**

- **Bekapcsolás**: alapból ki vannak kapcsolva, mert a lekérdezéskor a Wikimedia látja az IP-címedet. Bekapcsolás: *Nézet → Növényfotók a Wikipédiáról*, vagy a növény adatlapján a **Wikipédia-fotók bekapcsolása** gomb.
- **Forrás**: a program a latin név alapján a Wikipédiáról/Wikimedia Commonsból tölti le őket. A kép alatt ott a szerző és a licenc.
- **Offline**: első betöltés után a fotó a készüléken tárolódik, utána internet nélkül is megjelenik.
- **Fajta helyett faj**: a Wikipédián többnyire a fajról van kép, nem a konkrét fajtáról.
- **Saját fotó**: ha más képet szeretnél, a növény adatlapján feltölthetsz sajátot, vagy megadhatsz egy képlinket.
- **Kikapcsolás**: ugyanott, *Nézet → Növényfotók a Wikipédiáról*.

**„Ellenőrizendő” adat**

Ha a kártyán ez a felirat látszik, a növény valamelyik adata (pl. mérgezőség, juglone-tűrés, ár) bizonytalan forrásból származik. Vásárlás előtt érdemes utánanézni.

<br clear="right">

## 8. Figyelmeztetések

<img src="img/06-figyelmeztetesek.png" width="280" align="right" alt="Figyelmeztetések">

A program folyamatosan ellenőrzi a tervet, és a rajzon ⚠ jellel mutatja a gondot. Ezeket figyeli:

- **magasság**: a növény magasabb, mint a terület korlátja;
- **tüske, mérgező**: ha a terület tüskementes vagy nem mérgező növényt kér;
- **juglone**: érzékeny vagy nem dokumentált faj a diófa zónájában;
- **tőtáv**: túl sűrű folt vagy sor, illetve egymásba érő tövek;
- **határon kívül**: a növény a területen kívül van;
- **gyep**: növény a gyepsávon;
- **csap, akna, burkolat**: a növény elfedi; **ablak**: magas növény az ablak előtt;
- **fajkorlát, fák száma**;
- **nap-, víz- és talajigény**: nem illik a helyhez, vagy eltérő vízigényű növények kerültek egymás mellé.

A felső sáv kerek számára koppintva nyílik a **lista**. Egy figyelmeztetésre koppintva a rajz odaugrik, és kijelöli a növényt. Ha valami szándékos kivétel, az **Elnémítás** gombbal kikapcsolhatod; az elnémítottak a lista alján továbbra is megnézhetők.

<br clear="right">

## 9. Növényadatbázis és szűrők

Az adatbázisban 215 faj van: évelők, díszfüvek, talajtakarók, cserjék, sövénynövények, terülő örökzöldek, fák, gyümölcsök, zöldségek, fűszernövények, hagymás virágok és dézsás mediterrán növények. Megnyitása: *Nézet → Növényadatbázis*, vagy a palettán az **Adatbázis** gomb.

- **Piktogramok**: mind a 215 beépített fajnak van oldalnézeti és felülnézeti rajza. Az oldalnézet a palettán, az adatbázisban, a választókban és az infókártyán látszik (mellette a kód), a felülnézet koncepcióterv-módban a rajzon. Saját növényhez a *Piktogram* mezőben egy hasonló faj rajza választható.
- **Szerkesztés**: egy növényre koppintva minden adata módosítható: név, kód, méret, tőtáv, igények, virágzás, színek, ár, kiszerelés, fotó, piktogram, megjegyzés. Az „ellenőrizendő ✓” címkére koppintva jelölöd, hogy utánanéztél.
- **+ Új növény**: saját növény felvétele; a kódot a név alapján javasolja.
- **Import és export**: JSON és CSV. A CSV Excelben, Google Táblázatban szerkeszthető, és visszatölthető. Az `=`, `+`, `-` vagy `@` jellel kezdődő szövegek elé aposztróf kerül, hogy az Excel ne futtassa őket képletként; visszatöltéskor ez eltűnik.
- **Adatok ellenőrzése**: a növény űrlapján megadhatod az **adatforrást** és az **utolsó ellenőrzés** dátumát; a *Mindent ellenőriztem* gomb levesz minden „ellenőrizendő” jelölést. Az **Ellenőrizendők listája (CSV)** gomb fajonként és adatonként kigyűjti a még ellenőrizendő értékeket egy üres „helyes érték” oszloppal, szakértői átnézéshez.
- **Mérgezőség**: tájékoztató adat, nem orvosi vagy állatorvosi tanács; gyerek vagy háziállat mellé ültetés előtt ellenőrizd megbízható forrásban. A szűrő, az infókártya és a terület „Nem mérgező legyen” korlátja ezt jelzi is.

**Szűrők** (a palettán és az adatbázisban közösek):

- **mérgező**: nem mérgező / mérgező / nem ismert;
- **magasság** és **terjedelem**: cm-től cm-ig;
- **fény**: napos, félárnyékos, árnyékos;
- **talaj**;
- **tüske**, **juglone-tűrés**, **virágszín**.

## 10. Változatok

<img src="img/14-valtozatok.png" width="280" align="right" alt="Változatok fája">

Egy területre több tervet is készíthetsz (A terv, B terv, ötletek), és összehasonlíthatod őket. A rajz jobb felső sarkában a **változatgomb** nyitja meg a változatok **fáját**.

**A rajzon lévő változat a választott (★)**: ebből készül a növénylista, a menetrend, a nyomtatás és a megosztott link. Egy másik változat **megnyitásával** azt választod.

**A fa kezelése**

- <br clear="right">

<img src="img/17-chatgpt.png" width="280" align="right" alt="Látványterv ChatGPT-nek">

**Megnyitás**: az adott változatot szerkeszted.
- **⋯** a sor végén: *Másolás*, *Átnevezés*, *Áthelyezés*, *Törlés*.
- **Másolás**: a másolat az eredeti alá kerül.
- **+ Mappa**: a változatok csoportosítása. Az **Áthelyezés** bármely mappa vagy változat alá, illetve a legfelső szintre visz.
- **▾ / ▸**: ágak összecsukása; csukva kiírja, hány változat van benne.
- Mappa vagy változat törlésekor az alatta lévők egy szinttel feljebb kerülnek.
- **Összehasonlítás**: két változat egymás mellett, a tőszám, a költség és a figyelmeztetések különbségével.

<br clear="right">

## 11. Ötletgenerátor

<img src="img/12-otletgenerator.png" width="280" align="right" alt="Ötletgenerátor">

Ha nem tudod, hol kezdd, kérj ötletet. Megnyitása: változatok → **✦ Ötlet generálása**, vagy *Nézet → Ötletgenerátor*. Fent két mód közül választhatsz:

- **Egész terület → új változat**: a program maga válogat a terület feltételeihez illő fajokból (lásd lent);
- **Kijelölt rész, saját listából**: te adod meg a növényeket, és a rajzon kijelölt részre kerülnek (lásd [Kijelölt rész kitöltése](#kijelölt-rész-kitöltése-saját-listából)).

### Egész terület → új változat

0. **Preferált növények** (nem kötelező): keress rá és koppints a katalógus fajaira. A lista az első néhány találatot mutatja, a **Továbbiak** gomb tölt be többet. Ha választasz, az ötlet **csak ezekből** készül (a magasabbak hátra, az alacsonyabbak előre); a színvilág és a típusok ilyenkor nem számítanak. Ha egy faj kimarad (pl. a diófa juglone-zónájában nem ajánlott, vagy nem fér el), az ötlet leírása megnevezi.
1. **Színvilág**: *Meglepetés*, vagy lila–ezüst, meleg sárga–bordó, fehér–kék–zöld, rózsaszín–lila.
2. **Részletes feltételek: típusok, sűrűség** (összecsukva; a fejléce kiírja, hány beállítást módosítottál): **Milyen növények kerüljenek a tervre** (lásd a táblázatot), és a **Változatosság és sűrűség** rész:
   - **Vegyes ültetés**: foltok helyett tövenként váltakoznak a fajok, és azonos növény nem kerül egymás mellé;
   - **Plusz távolság a tövek között (cm)**: a javasolt tőtávhoz ennyit ad hozzá, így ritkábban ülteti a töveket (0 = a javasolt tőtáv).

   Típusok:

   | Típus | Hová kerül |
   |---|---|
   | Évelők, Díszfüvek, Talajtakarók | ismétlődő foltokban, elöl az alacsonyabbak |
   | Cserjék | egyesével, ritmusban |
   | Sövény | egy sorban a hátsó szélen (a fal vagy kerítés felől) |
   | Fák | egyenletesen elosztva, szabad hellyel körülöttük |

   A típusok mellett a szám mutatja, hány faj jöhet szóba ezen a területen. Amelyikből egy sincs, az nem választható (pl. egy 50 cm-es magassági korlátú sávban a sövény).
3. **Ötlet generálása**: az összeállítás egy új változatba kerül (*Ötletek* mappa), a meglévő terv nem változik.
4. **Újra**: ugyanabba a változatba sorsol újat. **Új ötlet új változatba**: újabbat készít a régi mellé.

**Mire figyel a generátor**

- csak a terület fényéhez, korlátaihoz és talajához illő fajokat használ;
- kerüli a gyepet és a burkolatot;
- a diófa zónájában juglone-tűrő fajt választ;
- vigyáz, hogy a virágzás tavasztól őszig tartson, és télen is legyen díszítő elem.

Az eredményt a szabálymotor rögtön ellenőrzi. Ezután a változatot ugyanúgy szerkesztheted, mint bármelyik másikat.

<br clear="right">

<img src="img/13-otlet-terv.png" width="280" alt="Egy generált ötlet a Gyepsávos kertben">

### Kijelölt rész kitöltése saját listából

1. Az ötletgenerátorban válaszd a **Kijelölt rész, saját listából** fület.
2. **Ezekből a növényekből**: keress rá és koppints a fajokra (akár 12 is lehet). Mindegyiknél megadhatod az **arányt**.
3. **Elrendezés**:
   - **vegyesen**: a fajok tövenként, véletlenszerűen keverednek, mint egy természetes ágyásban vagy réten;
   - **kisebb csoportokban**: egy-egy fajból 5–9 tő kerül egymás mellé, a csoportok véletlenszerűen váltakoznak.
4. **Sűrűség**: *sűrűbb*, *tőtáv szerint* vagy *lazább*.
   - **Azonos növény ne kerüljön egymás mellé** (csak vegyes elrendezésnél): ha a sorsolt faj már ott van a szomszédban, másikat választ.
   - **Plusz távolság a tövek között (cm)**: ritkább ültetéshez.
5. **A kijelölt részen lévő növényeket előtte eltávolítja**: ha bejelölöd, a régi tövek helyére kerül az új kitöltés; ha nem, a program kikerüli a már ültetett töveket.
6. **Rész kijelölése a rajzon**: koppints a rész sarkaira, majd **Kész**. A program azonnal kitölti.

A tövek a tőtávot tartva kerülnek a helyükre; a gyepet, a burkolatot, a csapot és az aknát kikerülik, és a terület szélén belül maradnak. Az eredmény a **szerkesztett változatba** kerül, és fajonként kiírja, hány tő lett.

- **Újra ugyanide**: ugyanazt a részt új véletlen elrendezéssel tölti ki; az előző kitöltés eltűnik.
- **Visszavonás**: minden kitöltés egy lépésben visszavonható.
- **Figyelmeztetések**: a saját listádat nem szűri a terület feltételei szerint, ezért ha egy faj nem illik oda (pl. túl magas, nem napos), azt a figyelmeztetések jelzik.

## 12. Évszaknézet

<img src="img/09-negy-evszak.png" width="280" align="right" alt="Négy évszak egymás mellett">

Az **Évszak** eszközzel a rajz a növények valódi színeit mutatja:

- **Tavasz, Nyár, Ősz, Tél** gomb vagy havi csúszka: látszik, mi virágzik, milyen a lomb, mi marad meg télen. Télen a halvány, kisebb foltok azok a növények, amelyeknek nincs lombjuk vagy visszavágják őket; a rajz alatti sor meg is nevezi őket;
- **4 évszak egymás mellett**: a négy évszak egyszerre, összehasonlításhoz.

Évszaknézetből készített kép (PNG/SVG) az adott hónap színeivel készül.

<br clear="right">

## 13. Növénylista, rendelés, költség

<img src="img/07-lista.png" width="280" align="right" alt="Növénylista">

A **Lista** eszköz azt a tervet összesíti, **amelyik a rajzon látszik** (ez egyben a választott változat; a fejléc ki is írja a nevét). *Összesítve* módban minden terület rajzon lévő változatát adja össze.

- **Ültetés**: hány tő kerül a földbe.
- **Rendelés**: hány darabot rendelj, **tartalékkal**. A tartalék %-a állítható (ennyivel többet rendelsz pótlásra, ha egy tő nem ered meg); a fák nem kapnak tartalékot.
- **Becsült költség**: alapból rejtve. Az árakat a lista tetején lévő **Árak megjelenítése** kapcsoló (vagy a *Menü → Nézet és rétegek → Árak megjelenítése*) kapcsolja be; ekkor a lista, az összesítés, az exportok és a nyomtatás is mutatja őket. A „becsl.” jelölésű árak becslések, a „bolt” jelölésűek valós ajánlatból származnak. A beállítást a böngésző megjegyzi.
- **Rendezés és szűrés**: bármelyik oszlop fejlécére koppintva növekvő, újra koppintva csökkenő sorrend. Az állapot szerinti szűrő (*mind, kell, megrendelve, megvan, beültetve*) az **Állapot** oszlop fejlécében van. Telefonon a kártyák fölött két legördülő: **Rendezés** és **Státusz szűrő**. Felül választhatsz: *Összesítve* vagy területenként.
- **Állapot**: a táblázatban fajonként egyszerre állítható.
- **Másolás szövegként**: üzenetbe, e-mailbe.
- **Exportálás** gomb: alatta van a **Másolás táblázatként (Excel)** (beillesztve helyes oszlopokat ad), a **CSV**, az **XLSX** (fájl letöltése) és a **Megosztás** (telefonon a megosztó menüvel).
- **Telefonon** a táblázat soronként kártyaként jelenik meg, így nem kell oldalra görgetni.
- **← Vissza a tervhez**: a lista fejlécében; a tervhez visz (Kijelölés eszköz), a terv nem változik.

<br clear="right">

## 14. Ültetési menetrend és gondozás

A *Lista* tetején az **Ültetési menetrend és gondozás →** gomb nyitja meg (vagy *Nézet → Menetrend és gondozás*).

- **Menetrend**: a következő őszi ültetési időszakra (október 20. – november 3.) készül, dátumot nem kell megadni; egy régebbi verzióban mentett időszak és a pipák megmaradnak. A program napokra bontja a munkát a terület mérete alapján:
  - talaj-előkészítés;
  - csepegtető és agrotextil, ha a területnél bejelölted;
  - előbb a fák, aztán az évelők fajonként;
  - mulcsozás, beöntözés;
  - tartaléknap esőre vagy késő szállításra.

  A feladatok kipipálhatók, a **Menetrend másolása szövegként** gomb megosztásra kész szöveget ad.
- **Gondozási naptár** a magyarországi éghajlatra (országos átlag; a fagyfigyelmeztetések is ezzel számolnak, kb. április 15. és október 25.): hónapról hónapra a tervben szereplő fajok teendői (pl. levendula visszavágása, díszfüvek kifésülése, fiatal fák öntözése aszályban).
- **Mulcsajánlás**: szárazságtűrő növények köré világos, 4–8 mm-es kavics, máshová fakéreg, a javasolt vastagsággal.

## 15. Mentés, nyomtatás, képek

<img src="img/16-projekt.png" width="280" align="right" alt="Projekt menü">

**Automatikus mentés**: a munka minden módosítás után a készüléken mentődik, nincs „Mentés” gomb.

A felső sáv **⋯** (Menü) gombja → **Projekt: mentés, nyomtatás**:

- **Projekt neve**
- **Teljes mentés (JSON)**: a teljes projekt egy fájlban. Ezzel viheted át másik eszközre, és ez a biztonsági mentés is. Számítógépen (Chrome, Edge) kiválaszthatod a mappát is. Fölötte látszik, mikor mentettél utoljára, és hogy a böngésző tartósan tárolja-e a tervet. **Betöltés JSON-ból**: visszatölti (a mostani terv helyére kerül); a program előbb ellenőrzi a fájlt, és a hibás vagy túl nagy mentést nem tölti be.
- **Mentés-emlékeztető**: ha már van mit elveszíteni, és egy hete (vagy még soha) nem mentettél, a felső sáv alatt és a kezdőoldalon egy sáv szól. **Mentés fájlba** vagy **Később** (3 napig csendben marad). A *Projekt* ablakban a **Mentés és visszatöltés** rész van legfelül; ha a terv veszélyben van, a mentés állapota ⚠ jellel, kiemelve látszik.
- **Névjegy**: verzió, készítő, **Jogi információk és adatvédelem** (felhasználási feltételek, adatvédelmi tájékoztató, adatforrások) és a **nyílt forrású licencek**.
- **Nyomtatás és exportálás** (egy blokkban):
  - **Kép a rajzról**: **PNG** vagy **SVG**, kérésre **jelmagyarázattal** (kód → növény neve, latin neve, darabszám).
  - **Nyomtatás / mentés PDF-be**: A4, álló vagy fekvő tájolásban. Területenként egy oldal: felülnézet, négy évszak, növénylista, figyelmeztetések, a végén összesítés. PDF-be a böngésző nyomtatási ablakában menthetsz („Mentés PDF-ként”).
- **Bevezető újra**

<br clear="right">

## 16. Látványterv (3D és ChatGPT)

<img src="img/18-latvanyterv-3d.png" width="280" align="right" alt="3D látványterv a tervből">

A **Látványterv** ablakban kétféle látványterv készülhet:

- **3D látványterv a tervből**: a **Látványterv készítése** gomb a rajzon látható változatot légi nézetben, a terv adataiból számolva rajzolja meg (nem fotó, nem MI-kép): minden növény a helyén, fajonként saját formával (lombos fa, tűlevelű, díszfű, virágfüzér, párna, bokor) és színnel, kerítéssel a terület szélén, méretvonalakkal és címblokkal. Szabad alakú területen is működik. Letölthető **PNG**-ben (2400 px széles), **PDF**-ben (A4 fekvő: a kép, a fajok összesítése és a teljes növénylista azonosítóval, fajjal és koordinátával), és **manifest.json**-ként (növényenként azonosító, faj, előírt és ténylegesen létrehozott pozíció). Telefonon is működik, internet nélkül is.
- **Látványterv ChatGPT-vel**: a program részletes leírást és rajzot készít, amiből egy képgeneráló mesterséges intelligencia valósághű képet tud rajzolni (lásd lent).

**Megnyitás**: a felső sáv **⋯ → 🖼 Látványterv** menüpontjával, vagy a **Változatok** ablak **🖼 Látványterv** gombjával. A rajzon éppen szerkesztett változatról készül. A ChatGPT-s rész egyetlen blokk (*Látványkép ChatGPT-vel*), három alcímmel: **1. Nézőpont**, **2. Stílus és hangulat**, **3. Kész látványképek**.

1. **Nézőpont a rajzon**: a **📷 Nézőpont a rajzon** gombbal tedd le a kamerát. Nyomd meg ott, ahol állsz (pl. a teraszon), és húzd a nézés irányába. A narancssárga látómező mutatja, mi lesz a képen. Később áthelyezheted vagy törölheted. A rajzon a kamera csak a nézőpont kijelölése közben és a Látványterv ablak nyitva tartásakor látszik; máskor a *Nézet → Rétegek → Látványterv nézőpontja (kamera)* kapcsolóval jelenítheted meg.
2. **Kép**: a kamerából (szemmagasság), madártávlatból, mindkettő (két kép), vagy általános nézet az alsó szélről.
3. **Stílus és hangulat**: fotórealisztikus, akvarell vagy tervezői vázlat; évszak; napszak (reggel, délután, naplemente); időjárás (napos, borús); a leírás nyelve; kifejlett vagy frissen ültetett állapot.
4. **Küldés a ChatGPT-nek**:
   - **telefonon** megnyílik a megosztó menü: válaszd a ChatGPT-t, és a leírás a rajzzal együtt érkezik (a leírás a vágólapra is kerül, ha az app csak a képet venné át);
   - **számítógépen** a leírás a vágólapra kerül, a rajz letöltődik, és új lapon megnyílik a chatgpt.com: illeszd be a szöveget, és húzd mellé a képet.
5. A **Leírás másolása** és a **Rajz PNG-ben** gomb külön is elvégzi a két lépést.

A leírás szerkezete: **1. szerep és cél**, **2. telek** (körvonal-koordináták, méretek, tájolás, kerítés, burkolatok), **3. növénytábla** (minden növény egy sor: azonosító, faj, x és y méterben, magasság, szélesség – ugyanazok az azonosítók, mint a 3D látványterv manifestjében), **4. fajok** (kinézet az évszakban, foltok és sorok), **5. stílus**, **6. kamera és fény**, **7. tiltások** (ne adjon hozzá és ne hagyjon el növényt), **8. ellenőrzés** (a jóváhagyott ellenőrző blokk, a terv tényleges növényszámával). A képgenerálás koordinátát nem mér, ezért ott az ellenőrzés eredménye kódfuttatás nélkül „NEM IGAZOLT”; a valódi ellenőrzést a 3D látványterv végzi.

A leírásban benne vannak a méretek, az elemek, minden folt helye méterben, minden faj színe, formája, magassága az adott évszakban, és a kamerából látható növények és elemek előtér, középtér és háttér szerint (balra, középen, jobbra). A PNG-n a kamera és a látómező is látszik.

**A kész kép visszamentése**: a ChatGPT-ben mentsd le a kapott képet, majd a **Kész látványképek** résznél a **Kép feltöltése** gombbal tedd a változat mellé. A képek a készüléken maradnak (a mentésben is benne vannak, a megosztott linkben nem). A **Változatok** ablakban a 🖼 szám mutatja, hány kép tartozik egy változathoz, az **Összehasonlításban** pedig a látványképek is egymás mellett látszanak.

A leírás arra kéri az MI-t, hogy ne tegyen a képre más növényt vagy tárgyat. Az eredmény mégis csak illusztráció; a pontos tervet a rajz és a lista adja.

<br clear="right">

## 17. Telepítés a telefonra, offline használat

Az alkalmazás telepíthető a kezdőképernyőre, mint egy mobilalkalmazás:

- **Android (Chrome)**: ⋮ menü → *Telepítés* vagy *Hozzáadás a kezdőképernyőhöz*.
- **iPhone (Safari)**: Megosztás gomb → *Főképernyőhöz adás*.
- **Számítógép (Chrome, Edge)**: a címsor végén a telepítés ikon.

Első megnyitás után **internet nélkül is működik**, és a munka a készüléken mentődik. Internet csak a fotók első letöltéséhez kell.

**Frissítés:** az alkalmazás indításkor, előtérbe kerüléskor és félóránként megnézi, van-e új változata, és ha igen, magától újratölt. Hogy melyik változat fut, a **⋯ Projekt → Névjegy** alatt látod (verzió és build ideje). Ha a telefonon mégis a régi látszik, zárd be teljesen az alkalmazást (vagy a böngészőlapot), és nyisd meg újra.

**Ha valami elromlik:** ha a mentett terv sérült, vagy a program hibába fut, a „Valami elromlott” képernyő jelenik meg. Itt először **töltsd le a tervet (JSON)**, aztán próbáld az **Újratöltést**, végül szükség esetén a **Tiszta lap** gombot (ez törli a hibás tervet a készülékről).

**Fontos:** az adatok a böngészőben tárolódnak. Ha törlöd a böngésző adatait, vagy másik készülékre váltasz, a terv nem jön magától. Ezért időnként készíts **Teljes mentést (JSON)**.

## 18. Tippek és gyakori kérdések

**„Új verzió érhető el” üzenetet látok. Elveszett a tervem?**
Nem. Ez akkor jelenik meg, ha a Planterra közben frissült, és a lap még a régi verziót futtatja (az alkalmazás ilyenkor előbb magától egyszer újratölt). Nyomd meg az **Újratöltés** gombot; ha ez sem segít, zárd be az összes Planterra-lapot, és nyisd meg újra. Internet nélkül „Nincs internetkapcsolat” a felirat: ilyenkor a kapcsolat visszatérése után tölts újra.

**Melyik eszközzel ültessek gyorsan sok tövet?**
Foltokkal és sorokkal: egy mozdulat, és a darabszám automatikus. Egyedi tövet csak szoliternek, fának vagy hangsúlynak érdemes letenni.

**Hogyan tervezzek egy egészen új kertet?**
1. Hozz létre egy területet (téglalap vagy rajzolt alak), és add meg az égtájat, a napsütést, a talajt és a korlátokat.
2. A **Felületek** eszközzel rajzold be a gyepet és a burkolatot, az **Objektumok** eszközzel a falat, a kerítést és a meglévő fákat.
3. Kérj egy-két ötletet az **ötletgenerátorral**, vagy ültess kézzel.
4. A figyelmeztetéseket javítsd vagy némítsd el.
5. A legjobb változatot jelöld **★ választottnak**.
6. Nézd meg a **Lista** és a **Menetrend** oldalt, és készíts PDF-et.

**Nem tetszik egy faj, de már sok helyen szerepel. Mit tegyek?**
Használd a **Csere** funkciót ([6. fejezet](#növény-cseréje-mindenhol)); az összes tövét egy lépésben lecseréli, akár több faj véletlenszerű keverékére is.

**Egy ágyásrészt gyorsan szeretnék beültetni pár kedvenc növényemmel.**
Ötletgenerátor → **Kijelölt rész, saját listából**: kiválasztod a növényeket, kijelölöd a részt, és a program véletlenszerűen beülteti ([11. fejezet](#kijelölt-rész-kitöltése-saját-listából)).

**Miért jelez egy növényt, ha az szerintem jó oda?**
A szabályok a megadott korlátokból és a növény adataiból dolgoznak. Ha a növény adata pontatlan, javítsd az adatbázisban; ha szándékos kivétel, használd az **Elnémítás** gombot.

**Telefonon nem látom az ablak × gombját.**
Az ablakok a ténylegesen látható képernyőrészhez igazodnak, így a Safari címsávja nem takarja el a fejlécet. Ha mégis, húzd lefelé az ablak fejlécét, vagy koppints az ablak fölötti sötét háttérre.

**Át tudom állítani angolra?**
Igen: *Nézet → Nyelv → English*. A felület, a figyelmeztetések, a listák és az exportok is angolul jelennek meg, a növényeknek angol nevük is van. A tervek nem változnak, bármikor visszaválthatsz.

**Elrontottam valamit.**
**↶ Visszavonás**, akár 100 lépésig. A törölt terület, változat és csere is visszahozható.

**Hogyan nézhet bele valaki más?**
Küldd el a **Teljes mentés (JSON)** fájlt (*⋯ Projekt*); a *Betöltés JSON-ból* gombbal nyithatja meg. A listát a *Lista → Exportálás → Megosztás* gombbal is elküldheted. Csak olvasható linket a 0.12.0 óta nem készít a program, de a korábban elküldött linkek továbbra is megnyílnak.

**Pontosak a növényadatok?**
A kezdőlista kertészeti alapadatokból készült. A bizonytalan adatok (különösen a mérgezőség, a juglone-tűrés és a becsült ár) **ellenőrizendőként** vannak jelölve; vásárlás előtt nézz utána, és javítsd az adatbázisban.


## 19. Projektek, csomagok, egyszerű mód

**Több projekt**: a kezdőképernyőn a **Projektjeid** lista mutatja a készüléken tárolt terveket (megnyitás, másolás, átnevezés, törlés). A **Folytatás** gomb (kitöltött, mert ez a fő lépés) a legutóbb szerkesztett területet nyitja meg. Frissítés után egyszer egy rövid sáv jelzi az új verziót; a **Mi változott?** megmutatja az újdonságokat, a **Rendben** elrejti. Új projektet a **+ Új projekt** gombbal indíthatsz: először a nevét adod meg (az ajánlott „Kertem 2”, „Kertem 3”… átírható), és azt, hogy **üresen** vagy egy **sablonnal** induljon (sablonnal rögtön a tervezőbe jutsz); később a ⋯ menü **Átnevezés** pontjával módosíthatod. Egy projektre koppintva a projektoldalára jutsz, ahol a területei vannak, és ahol újat hozhatsz létre (lásd az [1. fejezetet](#1-első-indítás)). A képek (háttérkép, saját fotó, látványkép) külön, egyszer tárolódnak, így a projekt mentése gyors marad.

**Menü**: a felső sáv **⋯** gombja alatt van a **Projekt: mentés, nyomtatás**, a **🖼 Látványterv**, a **Sötét mód**, a nyelvváltó (**English / Magyar**), a **Gyors műveletek**, a **Billentyűparancsok** és a **Visszajelzés**.

**Csomagok** (*Projekt* ablak → **Csomag**, koppintásra nyílik le): egy alkalmazás, három szint. Fizetés még nincs, a csomag szabadon választható, és csomagváltáskor egy terv sem vész el.

- **Alap**: kb. 40 gyakori, könnyen tartható faj, 1 projekt, 2 terület, tő és folt. Alapból egyszerű módban indul.
- **Haladó** (alapértelmezett): a teljes alkalmazás a teljes növénylistával – változatok, látványterv, exportok, menetrend.
- **Profi**: a Haladó mellett kertészeti katalógus és árak (lásd a 20. fejezetet), saját fejlécű PDF és ajánlatkérés.

A zárolt funkció is látszik egy lakattal; koppintásra megmondja, melyik csomagban érhető el.

**Egyszerű mód és nagyobb betűk** (*Nézet és rétegek*): az egyszerű mód csak a legfontosabb eszközöket mutatja (kijelölés, tő, folt, lista, ötlet); a többi a **Több** gomb alatt van. A **Nagyobb betűk** az egész felületen nagyobb, jobban olvasható szöveget ad.

**Fák lombkoronája** (*Nézet és rétegek*): körvonal (alapértelmezett), áttetsző vagy kitöltött – a körvonal alatt jól látszanak a fa alatti ültetések.

**Példatervek a saját méretedre**: egy példaterv megnyitásakor megadhatod a saját kerted méretét; a terv arányosan átméreteződik, a tövek száma a területhez igazodik.

**Ehető kert**: a növénylistában rózsák, gyümölcsök, zöldségek és fűszernövények is vannak (szűrők: *Csoport*, valamint *Csak ehető / őshonos / méhbarát*). A gondozási naptár ezeknél a vetést, a kiültetést és a szüretet is mutatja. Az ötletgenerátor ehető növényt csak akkor tesz a tervbe, ha kéred.

**Irányárak**: az árak tájékoztató irányárak a megadott hónapra (pl. 2026-10); boltonként eltérhetnek. A lista jelzi, melyik ár irányár, melyik becslés, és melyik a kertészet saját ára.

**Visszajelzés** (*Menü* → **Visszajelzés**): hibát, ötletet küldhetsz e-mailben. Ha a tervező kertészeti szerverhez kapcsolódik, a visszajelzés oda megy.

**Névtelen statisztika**: az első indításkor megkérdezzük, küldhet-e az alkalmazás névtelen használati statisztikát (pl. hány terület készült, használtad-e az ötletgenerátort). Tervet, növénynevet, helyszínt soha nem küld. Bármikor kikapcsolható a *Nézet és rétegek* ablakban.

## 20. Kertészeti katalógus (Profi)

A Profi csomagban a tervező egy kertészet saját katalógusából dolgozhat: a kertészet fajai, cserépméretei, árai és készlete bekerülnek a növénylistába, és a rendelési lista a kertészet áraival számol.

**Kapcsolódás** (*Projekt* ablak → **Kertészeti katalógus**): írd be a kertészet azonosítóját (pl. *zoldkert*), és koppints a **Kapcsolódás** gombra. A **Szerver** alatt más szervert is megadhatsz (csak https). Ezután:

- a katalógus a készülékre kerül, így **internet nélkül is** használható; indításkor és a **Frissítés** gombbal az alkalmazás csak a legutóbbi változat óta történt változásokat tölti le;
- a meglévő növények megkapják a kertészet árát és készletét (a növény cserépmérete szerinti ajánlatot, ha nincs ilyen, a legolcsóbbat); a kertészet ára felülírja az irányárat;
- a kertészet saját fajai új növényként bekerülnek a listába (a hiányzó adatok „ellenőrizendők”);
- ha a kertészet már nem kínál egy fajt, amely szerepel a tervben, a panel figyelmeztet, hány tőről van szó – cseréld le (*Csere*), vagy kérdezd meg a kertészetet. Növényt a szinkron soha nem töröl.

**Leválasztás**: a kapcsolat megszűnik, a készüléken tárolt katalógus törlődik; a listában lévő árak maradnak, amíg át nem írod őket.

### A kertészet felülete

A kertészet munkatársai a **…/admin.html** oldalon (ugyanazon a szerveren) kezelik a katalógust:

- **Belépés**: kertészet-azonosító és e-mail-cím → a megadott címre 6 jegyű, 10 percig érvényes kód érkezik. Kétlépcsős belépés (hitelesítő alkalmazás) a **Fiók** fülön kapcsolható be.
- **Fajok**: keresés, új faj, szerkesztés (név, latin név, méret, megjegyzés), cserépméretenként ár és készlet. A csillag (*) a még közzé nem tett változást jelöli.
- **Árlista importálása**: CSV vagy XLSX fájl, az első sor a fejléc (kód, cserép, ár, és ha van: készlet, magyar és latin név). Az oszlopokat a program felismeri, de kézzel is párosíthatod. Az előnézet soronként mutatja, mi lesz új, mi változik, mi marad, és mi hibás; a hibás sorok kimaradnak.
- **Közzététel**: a piszkozat változásai (új, változott, törölt) egy új, sorszámozott változatként jelennek meg a tervezőknek.
- **Felhasználók** (tulajdonos): munkatársak hozzáadása szereppel (*tulajdonos*, *szerkesztő*, *megtekintő*), letiltás, törlés. **Napló** (tulajdonos): belépések, sikertelen próbálkozások, változások, importok, közzétételek.

A szerver telepítése és üzemeltetése: [docs/SZERVER.md](SZERVER.md).

---

*Planterra · Készítette: Kiss-Mihály István · © 2026 Kiss-Mihály István. Minden jog fenntartva.*
