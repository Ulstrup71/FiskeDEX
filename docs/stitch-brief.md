# FiskeDEX – designbrief til Google Stitch

Dette dokument beskriver appen FiskeDEX, så Google Stitch kan lave forslag til UI og grafik.
Øverst er der to korte prompts, der kan kopieres direkte ind i Stitch (Stitch forstår engelsk
bedst, men alle tekster i appen skal være på dansk). Resten af dokumentet er den fulde
beskrivelse, som kan indsættes eller uploades som kontekst.

---

## Kort prompt til Stitch (engelsk – anbefalet)

```
Design a light, friendly mobile web app (PWA) called "FiskeDEX" – a field guide and catch
logbook for recreational anglers in Denmark, covering the 73 fish species found in Danish
fjords, lakes and streams. Think "Pokédex for fish": users browse all species, tick off the
ones they have caught and log each catch with place, bait, photos and notes. All UI text must
be in Danish.

Screens: 1) Species overview: search bar, filter chips (water type: Fjord/Sø/Å; status:
Fanget/Mangler), a horizontal row of category tiles (Rovfisk, Laksefisk, Fredfisk, Småfisk,
Ål, Sild, Fladfisk, Torsk, Kyst) and a 2-column grid of species cards. Each card is ONE unit:
a 3:2 painted illustration of the fish on cream paper on top, below it the Danish name, Latin
name in italics, number (#01) and water types. Caught species have a tick; species in closed
season show a small red "Fredet nu" badge. A progress indicator shows "12 / 73 arter fanget".
2) Species detail: large illustration, name, Latin name, group, habitats, description, a
"Regler" section with closed season and minimum size for freshwater and saltwater, the user's
catches of this species, and a primary button "Registrér fangst". 3) Log a catch: form with
species, date/time, angler, water type, fishing spot (choose saved spots or pick on map / use
GPS), bait chips (lures, flies, natural bait), method chips, length/weight, released toggle,
photos and free-text notes; shows minimum size and warns if under size or in closed season.
4) Catch logbook: list of catches with photo, species, date, place and bait. 5) Map
(OpenStreetMap) with pins for catches and fishing spots. 6) Fishing spots list. 7) Backup &
statistics.

Style: light and airy, nature-inspired (Nordic water, reeds, sand), generous white space,
rounded cards, soft shadows, deep teal-green accent (#2F6B5F), warm cream for illustration
backgrounds (#EFE3C8). The fish illustrations are the hero – keep them large and in full
colour. Mobile first (390 px wide), also a desktop layout with a sidebar. Accessible contrast,
large touch targets. Give 3 different visual directions.
```

## Kort prompt til Stitch (dansk)

```
Design en lys og venlig mobil-webapp (PWA) ved navn "FiskeDEX" – en fiskebog og fangstdagbog
for lystfiskere i Danmark med de 73 fiskearter fra danske fjorde, søer og åer. Tænk "Pokédex
for fisk": man ser alle arter, krydser af hvilke man har fanget og registrerer hver fangst
med sted, agn, billeder og noter. Al tekst skal være på dansk.

Skærme: artsoversigt (søgning, filtre, kategori-fliser, gitter med artskort hvor billede og
tekst er ét samlet kort), artsside (stort billede, beskrivelse, regler for fredningstid og
mindstemål, egne fangster, knap "Registrér fangst"), formular til ny fangst, fangstdagbog,
kort med fangster og fiskepladser, liste over fiskepladser, backup og statistik.

Stil: lys og luftig, inspireret af nordisk natur, afrundede kort, bløde skygger,
petroleumsgrøn accent (#2F6B5F) og cremefarvet baggrund bag fiskeillustrationerne (#EFE3C8).
Fiskeillustrationerne er hovedpersonen og skal vises store og i fulde farver. Mobil først,
også en computerudgave med sidemenu. Giv 3 forskellige visuelle retninger.
```

---

## 1. Hvad er FiskeDEX?

FiskeDEX er en **fiskebog og fangstdagbog** for lystfiskere i Danmark. Den indeholder de
**73 fiskearter**, man kan møde i danske **fjorde, søer og åer**. Idéen er som et samlealbum
("Pokédex"): man krydser arterne af, efterhånden som man fanger dem, og registrerer hver
fangst med sted, agn, metode, mål, billeder og en fri beskrivelse.

- **Målgruppe:** lystfiskere – familier, vennepar og fiskeklubber – fra begyndere til
  erfarne. Bruges ofte ude ved vandet på telefonen, i dagslys, nogle gange med våde hænder.
- **Sprog:** dansk.
- **Platform:** webapp (PWA), der kan lægges på telefonens hjemmeskærm og virker offline.
  Mobil først, men skal også se godt ud på computer.
- **Data:** gemmes lokalt på enheden. Ingen login. Backup sker via eksport/import af en fil.

## 2. Funktioner

### Artsoversigt (forside)
- 73 arter med dansk navn, latinsk navn, nummer (#01–#73), gruppe og levesteder.
- **Søgning** på dansk eller latinsk navn.
- **Filtre:** vandtype (Fjord, Sø, Å) og status (Alle, Fanget, Mangler).
- **Kategorier** (fliser med ikon): Alle, Rovfisk (5), Laksefisk (10), Fredfisk (18),
  Småfisk (6), Ål og lampretter (4), Sildefisk (3), Fladfisk (6), Torskefisk (4), Kystfisk (17).
- **Artskort:** billede og tekst samlet i ét kort. Viser navn, latinsk navn, nummer, gruppe,
  levesteder, antal fangster og et flueben, der kan trykkes for at markere arten som fanget.
- **"Fredet nu"-mærke** på arter, der er i fredningstid i dag (fx "Fredet i ferskvand").
- **Fremskridt:** "12 / 73 arter fanget" med en fremdriftslinje.

### Artsside
- Stort billede af arten (illustration), navn, latinsk navn, nummer, gruppe og levesteder.
- Beskrivelse af arten og dens kendetegn.
- **Regler:** fredningstid og mindstemål for ferskvand og saltvand, særregler (fx totalfredning
  i Ringkøbing Fjord, forbud mod ålefiskeri 2026–2028) og kilde (Miljøstyrelsen).
- Status: "Fanget" / "Ikke fanget endnu", og om arten er fredet i dag.
- Liste over egne fangster af arten med billeder.
- Knapper: markér som fanget, og **Registrér fangst** (primær handling).

### Registrér fangst (formular)
- Art, dato, tid, hvem der fangede den (husker navne).
- Vandtype: Fjord / Sø / Å.
- Fiskeplads: vælg blandt gemte pladser eller tilføj ny; position via **GPS** eller ved at
  **trykke på et kort**.
- **Fanget på** (afkrydsning + fri tekst):
  - Kunstagn: Blink, Spinner, Wobler, Gummifisk/softbait, Jig, Spinnerbait, Overfladeagn,
    Kystwobler, Pirk, Sildeforfang
  - Flue: Tørflue, Nymfe, Streamer, Våd flue, Rejeflue
  - Naturligt agn: Regnorm, Sandorm, Børsteorm, Maddiker, Majs, Brød, Boilies, Pellets, Rejer,
    Muslinger, Fiskestykke, Levende agnfisk, Død agnfisk, Dej
- **Metode:** Spinnefiskeri, Fluefiskeri, Medefiskeri, Bundfiskeri, Flådfiskeri, Trolling,
  Pirkefiskeri, Dropshot, Vertikalfiskeri, Isfiskeri.
- Længde (cm), vægt (kg), genudsat (ja/nej).
- Flere billeder (fra kamera eller galleri).
- Fri beskrivelse (vejr, vind, hvad der virkede …).
- Viser artens **mindstemål** og **advarer**, hvis fisken er under mindstemålet eller fanget i
  fredningstiden.

### Fangstdagbog
- Alle fangster, nyeste først: billede (eller artens illustration), art, mål, dato/tid,
  fisker, sted, agn/metode og beskrivelse. Tryk for at redigere.

### Kort (OpenStreetMap)
- Nåle for fangster (farvet efter fiskegruppe) og fiskepladser.
- Filtrér på art; slå fangster/pladser til og fra; "Min position".
- Tryk på en nål: art, mål, dato, sted, billede og "Åbn fangst".

### Fiskepladser
- Liste over gemte pladser med vandtype, antal fangster og hvilke arter der er fanget der.
- Tilføj, omdøb, slet og placér på kortet.

### Backup og statistik
- Eksportér / importér alle data inkl. billeder som én fil (også til at dele med venner).
- Statistik: arter fanget, fangster i alt, billeder, pladser, arter pr. vandtype, oftest
  fanget art, flest fangster pr. fisker.
- Billedkilder.

### Navigation
- I dag: sidemenu (Arter, Fangstdagbog, Kort, Pladser, Ny fangst, Backup & statistik), der
  åbnes med ☰ på mobil og står fast i venstre side på computer. Stitch må gerne foreslå andre
  løsninger, fx en bundmenu på mobil.

## 3. Indhold og eksempeldata

Brug gerne disse realistiske eksempler i designforslagene:

| # | Art | Latinsk navn | Gruppe | Vand | Status |
|---|---|---|---|---|---|
| 01 | Gedde | *Esox lucius* | Rovfisk | Sø · Å · Fjord | Fanget, 3 fangster |
| 02 | Aborre | *Perca fluviatilis* | Rovfisk | Sø · Å · Fjord | Fanget |
| 06 | Havørred | *Salmo trutta (trutta)* | Laksefisk | Fjord · Å | Fredet i ferskvand |
| 09 | Laks | *Salmo salar* | Laksefisk | Å · Fjord | Mangler |
| 26 | Karpe | *Cyprinus carpio* | Fredfisk | Sø | Mangler |
| 48 | Rødspætte | *Pleuronectes platessa* | Fladfisk | Fjord | Mangler |
| 53 | Torsk | *Gadus morhua* | Torskefisk | Fjord | Fredet visse steder |
| 57 | Hornfisk | *Belone belone* | Kystfisk | Fjord | Fanget |

Eksempel på fangst: *Havørred, 58 cm, 18. nov. 2026 kl. 07:40, fanget af Mads, Mariager Fjord
ved Hadsund, kystwobler (spinnefiskeri), genudsat. "Tog lige ved sivkanten i let pålandsvind."*

Eksempel på regler (havørred): Ferskvand – fredningstid 16. november – 28./29. februar,
mindstemål 40 cm. Saltvand – fredningstid 16. november – 15. januar (fisk i gydedragt),
mindstemål 40 cm. Totalfredet i Ringkøbing, Nissum og Stadil Fjorde.

## 4. Billeder

- Hver art har en **illustration** i stil med en klassisk håndkoloreret naturhistorisk tavle
  (akvarel og fin tusch), fisken set fra siden med hovedet mod højre.
- Format **3:2** (1200 × 800 px) på **cremefarvet papirbaggrund (#EFE3C8)**.
- Illustrationerne er appens vigtigste grafik og skal vises **store og i fulde farver** –
  ikke dæmpede eller beskåret, så fisken forsvinder.
- Brugerne tilføjer også egne **fotos** af fangster (vilkårlige formater).

## 5. Nuværende designsystem (kan bruges som udgangspunkt)

| Token | Værdi | Bruges til |
|---|---|---|
| Baggrund | `#F5F8F7` | Sidebaggrund |
| Flade | `#FFFFFF` | Kort, felter |
| Udfyldning | `#E9EFED` | Fliser, pladsholdere |
| Tekst | `#1F2D2A` | Brødtekst, overskrifter |
| Dæmpet tekst | `#879591` | Latinske navne, metadata |
| Primær | `#2F6B5F` | Knapper, valgte filtre, flueben |
| Primær, lys | `#DDE9E5` | Mærker, baggrund på valgte elementer |
| Papir | `#EFE3C8` | Baggrund bag illustrationer |
| Advarsel | `#B5452F` | "Fredet nu", advarsler |
| Hjørner | 22 px (kort), 14 px (knapper/felter) | |
| Skrift | Systemskrift (SF Pro / Segoe UI / Roboto) | |

Ikoner: tynde stregikoner (24 px), fx søg, filter, nål, kalender, lineal, krog, kort, bog.

## 6. Krav og ønsker til designforslagene

- **Lyst UI** – ingen mørk tilstand.
- **Mobil først** (390 × 844), plus en computerudgave (1366 px) med sidemenu.
- Artskort, hvor **billede og tekst er ét samlet kort**.
- Store touch-flader (min. 44 px), god kontrast, læsbart i sollys.
- Venligt og naturligt udtryk, inspireret af nordisk natur – gerne små grafiske detaljer som
  vandlinjer, siv eller papirstruktur, men uden at tage fokus fra fiskene.
- Dansk tekst overalt (æ, ø, å).
- Gerne **3 forskellige visuelle retninger**, fx:
  1. *Naturhistorisk*: papirfarver, serif-overskrifter, inspireret af gamle fiskebøger.
  2. *Moderne og rolig*: hvidt, luftigt, petroleumsgrøn accent (tæt på i dag).
  3. *Legende samlealbum*: tydeligere "Pokédex"-følelse med fremskridt, mærker og små belønninger.

## 7. Skærme der ønskes forslag til

1. Artsoversigt (mobil + computer)
2. Artsside med regler og egne fangster
3. Registrér fangst (formular)
4. Fangstdagbog
5. Kort med fangster og pladser
6. Fiskepladser
7. Backup og statistik
8. Tom tilstand (ingen fangster endnu) og "art fanget"-bekræftelse
