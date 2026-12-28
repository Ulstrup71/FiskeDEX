// Størrelse og vægt for arterne.
// Kilde: FishBase (www.fishbase.se), artssiderne "Max length", "common length" og
// "max. published weight", hentet 28. december 2026.
//  - max/common: længde i cm; maxType/commonType: TL = totallængde, SL = standardlængde
//    (uden halefinne), FL = gaffellængde (til halens kløft), NG = ikke angivet.
//  - weightG: største publicerede vægt i gram. weightEst=true: ingen publiceret vægt, så den er
//    beregnet ved maksimal længde med FishBase' længde-vægt-forhold W = a·L^b ("Bayesian length-weight").
// Maksimumværdierne er de største kendte eksemplarer i hele udbredelsen – danske fisk er
// som regel mindre.
export const SIZE_SOURCE = "FishBase";
export const SIZE_CHECKED = "28. december 2026";
export const SIZES = {
 "gedde": {
  "latin": "Esox lucius",
  "src": "https://www.fishbase.se/summary/Esox-lucius.html",
  "max": 150.0,
  "maxType": "TL",
  "common": 40.0,
  "commonType": "TL",
  "weightG": 28400.0
 },
 "aborre": {
  "latin": "Perca fluviatilis",
  "src": "https://www.fishbase.se/summary/Perca-fluviatilis.html",
  "max": 60.0,
  "maxType": "SL",
  "common": 25.0,
  "commonType": "TL",
  "weightG": 4800.0
 },
 "sandart": {
  "latin": "Sander lucioperca",
  "src": "https://www.fishbase.se/summary/Sander-lucioperca.html",
  "max": 100.0,
  "maxType": "SL",
  "common": 50.0,
  "commonType": "TL",
  "weightG": 20000.0
 },
 "malle": {
  "latin": "Silurus glanis",
  "src": "https://www.fishbase.se/summary/Silurus-glanis.html",
  "max": 273.0,
  "maxType": "TL",
  "weightG": 130000.0
 },
 "knude": {
  "latin": "Lota lota",
  "src": "https://www.fishbase.se/summary/Lota-lota.html",
  "max": 152.0,
  "maxType": "TL",
  "common": 40.0,
  "commonType": "TL",
  "weightG": 34000.0
 },
 "havorred": {
  "latin": "Salmo trutta",
  "src": "https://www.fishbase.se/summary/Salmo-trutta.html",
  "max": 140.0,
  "maxType": "SL",
  "common": 72.0,
  "commonType": "TL",
  "weightG": 50000.0,
  "note": "Tallene gælder for ørred (Salmo trutta) samlet, dvs. hav-, sø- og bækørred. Havørred og søørred bliver typisk størst."
 },
 "baekorred": {
  "latin": "Salmo trutta",
  "src": "https://www.fishbase.se/summary/Salmo-trutta.html",
  "max": 140.0,
  "maxType": "SL",
  "weightG": 50000.0,
  "note": "Tallene gælder for ørred (Salmo trutta) samlet, dvs. hav-, sø- og bækørred. FishBase' almindelige længde for arten (72 cm) passer på havørred og er derfor udeladt for bækørred."
 },
 "soorred": {
  "latin": "Salmo trutta",
  "src": "https://www.fishbase.se/summary/Salmo-trutta.html",
  "max": 140.0,
  "maxType": "SL",
  "common": 72.0,
  "commonType": "TL",
  "weightG": 50000.0,
  "note": "Tallene gælder for ørred (Salmo trutta) samlet, dvs. hav-, sø- og bækørred. Havørred og søørred bliver typisk størst."
 },
 "laks": {
  "latin": "Salmo salar",
  "src": "https://www.fishbase.se/summary/Salmo-salar.html",
  "max": 150.0,
  "maxType": "TL",
  "common": 38.0,
  "commonType": "TL",
  "weightG": 46800.0
 },
 "regnbueorred": {
  "latin": "Oncorhynchus mykiss",
  "src": "https://www.fishbase.se/summary/Oncorhynchus-mykiss.html",
  "max": 123.0,
  "maxType": "TL",
  "common": 60.0,
  "commonType": "TL",
  "weightG": 25900.0
 },
 "baekrodding": {
  "latin": "Salvelinus fontinalis",
  "src": "https://www.fishbase.se/summary/Salvelinus-fontinalis.html",
  "max": 86.0,
  "maxType": "SL",
  "common": 26.4,
  "commonType": "TL",
  "weightG": 8000.0
 },
 "stalling": {
  "latin": "Thymallus thymallus",
  "src": "https://www.fishbase.se/summary/Thymallus-thymallus.html",
  "max": 60.0,
  "maxType": "TL",
  "common": 30.0,
  "commonType": "TL",
  "weightG": 6700.0
 },
 "helt": {
  "latin": "Coregonus maraena",
  "src": "https://www.fishbase.se/summary/Coregonus-maraena.html",
  "max": 130.0,
  "maxType": "TL",
  "weightG": 10000.0
 },
 "snaebel": {
  "latin": "Coregonus oxyrinchus",
  "src": "https://www.fishbase.se/summary/Coregonus-oxyrinchus.html",
  "max": 50.0,
  "maxType": "TL",
  "weightG": 2000.0
 },
 "smelt": {
  "latin": "Osmerus eperlanus",
  "src": "https://www.fishbase.se/summary/Osmerus-eperlanus.html",
  "max": 45.0,
  "maxType": "TL",
  "common": 16.5,
  "commonType": "TL",
  "weightG": 178.0
 },
 "skalle": {
  "latin": "Rutilus rutilus",
  "src": "https://www.fishbase.se/summary/Rutilus-rutilus.html",
  "max": 50.2,
  "maxType": "TL",
  "common": 25.0,
  "commonType": "TL",
  "weightG": 1800.0
 },
 "rudskalle": {
  "latin": "Scardinius erythrophthalmus",
  "src": "https://www.fishbase.se/summary/Scardinius-erythrophthalmus.html",
  "max": 61.7,
  "maxType": "TL",
  "common": 20.0,
  "commonType": "TL",
  "weightG": 3530.0,
  "weightEst": true,
  "lwr": "a=0.00776, b=3.16 (total length)"
 },
 "brasen": {
  "latin": "Abramis brama",
  "src": "https://www.fishbase.se/summary/Abramis-brama.html",
  "max": 82.0,
  "maxType": "TL",
  "common": 25.0,
  "commonType": "TL",
  "weightG": 6000.0
 },
 "flire": {
  "latin": "Blicca bjoerkna",
  "src": "https://www.fishbase.se/summary/Blicca-bjoerkna.html",
  "max": 45.5,
  "maxType": "TL",
  "common": 20.0,
  "commonType": "TL",
  "weightG": 1000.0
 },
 "rimte": {
  "latin": "Leuciscus idus",
  "src": "https://www.fishbase.se/summary/Leuciscus-idus.html",
  "max": 85.0,
  "maxType": "SL",
  "common": 30.0,
  "commonType": "TL",
  "weightG": 4000.0
 },
 "stromskalle": {
  "latin": "Leuciscus leuciscus",
  "src": "https://www.fishbase.se/summary/Leuciscus-leuciscus.html",
  "max": 40.0,
  "maxType": "TL",
  "common": 15.0,
  "commonType": "TL",
  "weightG": 1000.0
 },
 "dobel": {
  "latin": "Squalius cephalus",
  "src": "https://www.fishbase.se/summary/Squalius-cephalus.html",
  "max": 60.0,
  "maxType": "SL",
  "common": 30.0,
  "commonType": "TL",
  "weightG": 8000.0
 },
 "suder": {
  "latin": "Tinca tinca",
  "src": "https://www.fishbase.se/summary/Tinca-tinca.html",
  "max": 70.0,
  "maxType": "SL",
  "common": 20.0,
  "commonType": "TL",
  "weightG": 7500.0
 },
 "karusse": {
  "latin": "Carassius carassius",
  "src": "https://www.fishbase.se/summary/Carassius-carassius.html",
  "max": 64.0,
  "maxType": "TL",
  "common": 15.0,
  "commonType": "TL",
  "weightG": 3000.0
 },
 "solvkarusse": {
  "latin": "Carassius gibelio",
  "src": "https://www.fishbase.se/summary/Carassius-gibelio.html",
  "max": 46.6,
  "maxType": "TL",
  "common": 20.0,
  "commonType": "TL",
  "weightG": 4800.0
 },
 "karpe": {
  "latin": "Cyprinus carpio",
  "src": "https://www.fishbase.se/summary/Cyprinus-carpio.html",
  "max": 129.0,
  "maxType": "TL",
  "common": 31.0,
  "commonType": "TL",
  "weightG": 40100.0
 },
 "graeskarpe": {
  "latin": "Ctenopharyngodon idella",
  "src": "https://www.fishbase.se/summary/Ctenopharyngodon-idella.html",
  "max": 150.0,
  "maxType": "TL",
  "weightG": 45000.0,
  "note": "FishBase' almindelige længde for græskarpe bygger på ungfisk og er udeladt."
 },
 "loje": {
  "latin": "Alburnus alburnus",
  "src": "https://www.fishbase.se/summary/Alburnus-alburnus.html",
  "max": 30.0,
  "maxType": "SL",
  "common": 15.0,
  "commonType": "TL",
  "weightG": 60.0
 },
 "regnloje": {
  "latin": "Leucaspius delineatus",
  "src": "https://www.fishbase.se/summary/Leucaspius-delineatus.html",
  "max": 9.0,
  "maxType": "SL",
  "common": 6.0,
  "commonType": "TL",
  "weightG": 7.0,
  "weightEst": true,
  "lwr": "a=0.00724, b=3.13 (total length)"
 },
 "grundling": {
  "latin": "Gobio gobio",
  "src": "https://www.fishbase.se/summary/Gobio-gobio.html",
  "max": 21.0,
  "maxType": "TL",
  "common": 12.0,
  "commonType": "TL",
  "weightG": 220.0
 },
 "elritse": {
  "latin": "Phoxinus phoxinus",
  "src": "https://www.fishbase.se/summary/Phoxinus-phoxinus.html",
  "max": 14.0,
  "maxType": "TL",
  "common": 7.0,
  "commonType": "TL",
  "weightG": 28,
  "weightEst": true,
  "lwr": "a=0.00708, b=3.14 (total length)"
 },
 "bitterling": {
  "latin": "Rhodeus amarus",
  "src": "https://www.fishbase.se/summary/Rhodeus-amarus.html",
  "max": 11.2,
  "maxType": "TL",
  "common": 5.0,
  "commonType": "TL",
  "weightG": 18,
  "weightEst": true,
  "lwr": "a=0.01047, b=3.09 (total length)"
 },
 "hork": {
  "latin": "Gymnocephalus cernua",
  "src": "https://www.fishbase.se/summary/Gymnocephalus-cernua.html",
  "max": 29.0,
  "maxType": "TL",
  "common": 12.0,
  "commonType": "TL",
  "weightG": 400.0
 },
 "smerling": {
  "latin": "Barbatula barbatula",
  "src": "https://www.fishbase.se/summary/Barbatula-barbatula.html",
  "max": 21.0,
  "maxType": "TL",
  "common": 12.0,
  "commonType": "SL",
  "weightG": 200.0
 },
 "pigsmerling": {
  "latin": "Cobitis taenia",
  "src": "https://www.fishbase.se/summary/Cobitis-taenia.html",
  "max": 13.5,
  "maxType": "TL",
  "common": 5.0,
  "commonType": "TL",
  "weightG": 15,
  "weightEst": true,
  "lwr": "a=0.00417, b=3.14 (total length)"
 },
 "dyndsmerling": {
  "latin": "Misgurnus fossilis",
  "src": "https://www.fishbase.se/summary/Misgurnus-fossilis.html",
  "max": 30.7,
  "maxType": "TL",
  "common": 15.0,
  "commonType": "TL",
  "weightG": 166,
  "weightEst": true,
  "lwr": "a=0.00407, b=3.1 (total length)"
 },
 "trepigget": {
  "latin": "Gasterosteus aculeatus",
  "src": "https://www.fishbase.se/summary/Gasterosteus-aculeatus.html",
  "max": 11.0,
  "maxType": "TL",
  "common": 5.1,
  "commonType": "TL",
  "weightG": 16,
  "weightEst": true,
  "lwr": "a=0.00977, b=3.08 (total length)"
 },
 "nipigget": {
  "latin": "Pungitius pungitius",
  "src": "https://www.fishbase.se/summary/Pungitius-pungitius.html",
  "max": 9.0,
  "maxType": "TL",
  "common": 6.5,
  "commonType": "NG",
  "weightG": 3.7,
  "weightEst": true,
  "lwr": "a=0.0049, b=3.01 (total length)"
 },
 "ferskvandsulk": {
  "latin": "Cottus perifretum",
  "src": "https://www.fishbase.se/summary/Cottus-perifretum.html",
  "max": 13.4,
  "maxType": "TL",
  "weightG": 36,
  "weightEst": true,
  "lwr": "a=0.00955, b=3.17 (total length)"
 },
 "aal": {
  "latin": "Anguilla anguilla",
  "src": "https://www.fishbase.se/summary/Anguilla-anguilla.html",
  "max": 133.0,
  "maxType": "TL",
  "common": 35.0,
  "commonType": "TL",
  "weightG": 6600.0
 },
 "flodlampret": {
  "latin": "Lampetra fluviatilis",
  "src": "https://www.fishbase.se/summary/Lampetra-fluviatilis.html",
  "max": 50.0,
  "maxType": "TL",
  "common": 35.0,
  "commonType": "TL",
  "weightG": 150.0
 },
 "baeklampret": {
  "latin": "Lampetra planeri",
  "src": "https://www.fishbase.se/summary/Lampetra-planeri.html",
  "max": 20.5,
  "maxType": "TL",
  "common": 16.0,
  "commonType": "TL",
  "weightG": 11,
  "weightEst": true,
  "lwr": "a=0.00155, b=2.93 (total length)"
 },
 "havlampret": {
  "latin": "Petromyzon marinus",
  "src": "https://www.fishbase.se/summary/Petromyzon-marinus.html",
  "max": 120.0,
  "maxType": "TL",
  "common": 60.0,
  "commonType": "TL",
  "weightG": 2500.0
 },
 "sild": {
  "latin": "Clupea harengus",
  "src": "https://www.fishbase.se/summary/Clupea-harengus.html",
  "max": 45.0,
  "maxType": "SL",
  "common": 30.0,
  "commonType": "SL",
  "weightG": 1100.0
 },
 "brisling": {
  "latin": "Sprattus sprattus",
  "src": "https://www.fishbase.se/summary/Sprattus-sprattus.html",
  "max": 25.1,
  "maxType": "SL",
  "common": 12.0,
  "commonType": "SL",
  "weightG": 120,
  "weightEst": true,
  "lwr": "a=0.0055, b=3.1 (total length)"
 },
 "stavsild": {
  "latin": "Alosa fallax",
  "src": "https://www.fishbase.se/summary/Alosa-fallax.html",
  "max": 60.0,
  "maxType": "SL",
  "common": 40.0,
  "commonType": "SL",
  "weightG": 1500.0
 },
 "skrubbe": {
  "latin": "Platichthys flesus",
  "src": "https://www.fishbase.se/summary/Platichthys-flesus.html",
  "max": 60.0,
  "maxType": "TL",
  "common": 50.0,
  "commonType": "TL",
  "weightG": 2900.0
 },
 "rodspaette": {
  "latin": "Pleuronectes platessa",
  "src": "https://www.fishbase.se/summary/Pleuronectes-platessa.html",
  "max": 100.0,
  "maxType": "SL",
  "common": 40.0,
  "commonType": "TL",
  "weightG": 7000.0
 },
 "ising": {
  "latin": "Limanda limanda",
  "src": "https://www.fishbase.se/summary/Limanda-limanda.html",
  "max": 40.0,
  "maxType": "SL",
  "weightG": 1000.0
 },
 "pighvar": {
  "latin": "Scophthalmus maximus",
  "src": "https://www.fishbase.se/summary/Scophthalmus-maximus.html",
  "max": 100.0,
  "maxType": "SL",
  "common": 50.0,
  "commonType": "TL",
  "weightG": 25000.0
 },
 "slethvar": {
  "latin": "Scophthalmus rhombus",
  "src": "https://www.fishbase.se/summary/Scophthalmus-rhombus.html",
  "max": 75.0,
  "maxType": "TL",
  "common": 30.0,
  "commonType": "TL",
  "weightG": 8000.0
 },
 "tunge": {
  "latin": "Solea solea",
  "src": "https://www.fishbase.se/summary/Solea-solea.html",
  "max": 70.0,
  "maxType": "SL",
  "common": 35.0,
  "commonType": "SL",
  "weightG": 3000.0
 },
 "torsk": {
  "latin": "Gadus morhua",
  "src": "https://www.fishbase.se/summary/Gadus-morhua.html",
  "max": 200.0,
  "maxType": "TL",
  "common": 100.0,
  "commonType": "TL",
  "weightG": 96000.0
 },
 "hvilling": {
  "latin": "Merlangius merlangus",
  "src": "https://www.fishbase.se/summary/Merlangius-merlangus.html",
  "max": 91.5,
  "maxType": "TL",
  "common": 23.5,
  "commonType": "TL",
  "weightG": 3100.0
 },
 "lubbe": {
  "latin": "Pollachius pollachius",
  "src": "https://www.fishbase.se/summary/Pollachius-pollachius.html",
  "max": 130.0,
  "maxType": "TL",
  "common": 75.0,
  "commonType": "TL",
  "weightG": 18100.0
 },
 "sej": {
  "latin": "Pollachius virens",
  "src": "https://www.fishbase.se/summary/Pollachius-virens.html",
  "max": 130.0,
  "maxType": "TL",
  "common": 60.0,
  "commonType": "TL",
  "weightG": 32000.0
 },
 "hornfisk": {
  "latin": "Belone belone",
  "src": "https://www.fishbase.se/summary/Belone-belone.html",
  "max": 104.0,
  "maxType": "TL",
  "common": 45.0,
  "commonType": "SL",
  "weightG": 1400.0
 },
 "makrel": {
  "latin": "Scomber scombrus",
  "src": "https://www.fishbase.se/summary/Scomber-scombrus.html",
  "max": 60.0,
  "maxType": "FL",
  "common": 30.0,
  "commonType": "FL",
  "weightG": 3400.0
 },
 "hestemakrel": {
  "latin": "Trachurus trachurus",
  "src": "https://www.fishbase.se/summary/Trachurus-trachurus.html",
  "max": 70.0,
  "maxType": "TL",
  "common": 22.0,
  "commonType": "FL",
  "weightG": 2000.0
 },
 "multe": {
  "latin": "Chelon labrosus",
  "src": "https://www.fishbase.se/summary/Chelon-labrosus.html",
  "max": 75.0,
  "maxType": "SL",
  "common": 32.0,
  "commonType": "SL",
  "weightG": 4500.0
 },
 "havbars": {
  "latin": "Dicentrarchus labrax",
  "src": "https://www.fishbase.se/summary/Dicentrarchus-labrax.html",
  "max": 103.0,
  "maxType": "TL",
  "common": 50.0,
  "commonType": "TL",
  "weightG": 12000.0
 },
 "aalekvabbe": {
  "latin": "Zoarces viviparus",
  "src": "https://www.fishbase.se/summary/Zoarces-viviparus.html",
  "max": 52.0,
  "maxType": "TL",
  "common": 30.0,
  "commonType": "TL",
  "weightG": 510.0
 },
 "ulk": {
  "latin": "Myoxocephalus scorpius",
  "src": "https://www.fishbase.se/summary/Myoxocephalus-scorpius.html",
  "max": 78.0,
  "maxType": "TL",
  "common": 24.0,
  "commonType": "SL",
  "weightG": 7950.0,
  "weightEst": true,
  "lwr": "a=0.00871, b=3.15 (total length)"
 },
 "savgylte": {
  "latin": "Symphodus melops",
  "src": "https://www.fishbase.se/summary/Symphodus-melops.html",
  "max": 28.0,
  "maxType": "SL",
  "common": 20.0,
  "commonType": "SL",
  "weightG": 267,
  "weightEst": true,
  "lwr": "a=0.00871, b=3.1 (total length)"
 },
 "havkarusse": {
  "latin": "Ctenolabrus rupestris",
  "src": "https://www.fishbase.se/summary/Ctenolabrus-rupestris.html",
  "max": 18.0,
  "maxType": "TL",
  "common": 11.0,
  "commonType": "TL",
  "weightG": 71,
  "weightEst": true,
  "lwr": "a=0.01023, b=3.06 (total length)"
 },
 "tobis": {
  "latin": "Ammodytes tobianus",
  "src": "https://www.fishbase.se/summary/Ammodytes-tobianus.html",
  "max": 20.0,
  "maxType": "SL",
  "weightG": 20,
  "weightEst": true,
  "lwr": "a=0.00234, b=3.02 (total length)"
 },
 "faesing": {
  "latin": "Trachinus draco",
  "src": "https://www.fishbase.se/summary/Trachinus-draco.html",
  "max": 53.0,
  "maxType": "TL",
  "common": 25.0,
  "commonType": "SL",
  "weightG": 1900.0
 },
 "stenbider": {
  "latin": "Cyclopterus lumpus",
  "src": "https://www.fishbase.se/summary/Cyclopterus-lumpus.html",
  "max": 61.0,
  "maxType": "TL",
  "weightG": 9500.0
 },
 "tangsprael": {
  "latin": "Pholis gunnellus",
  "src": "https://www.fishbase.se/summary/Pholis-gunnellus.html",
  "max": 25.0,
  "maxType": "SL",
  "weightG": 56,
  "weightEst": true,
  "lwr": "a=0.00209, b=3.17 (total length)"
 },
 "tangnaal": {
  "latin": "Syngnathus typhle",
  "src": "https://www.fishbase.se/summary/Syngnathus-typhle.html",
  "max": 35.0,
  "maxType": "TL",
  "weightG": 22,
  "weightEst": true,
  "lwr": "a=0.00025, b=3.2 (total length)"
 },
 "sandkutling": {
  "latin": "Pomatoschistus minutus",
  "src": "https://www.fishbase.se/summary/Pomatoschistus-minutus.html",
  "max": 11.0,
  "maxType": "TL",
  "weightG": 9.9,
  "weightEst": true,
  "lwr": "a=0.00631, b=3.07 (total length)"
 },
 "sortmundet": {
  "latin": "Neogobius melanostomus",
  "src": "https://www.fishbase.se/summary/Neogobius-melanostomus.html",
  "max": 35.0,
  "maxType": "TL",
  "weightG": 381.4
 },
 "knurhane": {
  "latin": "Eutrigla gurnardus",
  "src": "https://www.fishbase.se/summary/Eutrigla-gurnardus.html",
  "max": 60.0,
  "maxType": "TL",
  "common": 30.0,
  "commonType": "TL",
  "weightG": 956.0
 }
};
