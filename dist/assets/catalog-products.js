// New prices checked against Nigerian listings on 2 December 2026.
const catalogProducts = [
  {
    "id": "aristocrat",
    "name": "Aristocrat",
    "brand": "Almas Perfumes",
    "strength": "Eau de Parfum",
    "size": 200,
    "price": 75000,
    "wearer": "unisex",
    "scents": [
      "fresh",
      "woody"
    ],
    "image": "/assets/aristocrat.webp",
    "width": 186,
    "height": 545
  },
  {
    "id": "tiger",
    "name": "White Tiger",
    "brand": "Ahmed Al Maghribi",
    "strength": "Extrait de Parfum",
    "size": 100,
    "price": 105000,
    "wearer": "unisex",
    "scents": [
      "floral",
      "woody"
    ],
    "image": "/assets/tiger.webp",
    "width": 406,
    "height": 969
  },
  {
    "id": "asad",
    "name": "Asad",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 32500,
    "wearer": "men",
    "scents": [
      "woody"
    ],
    "image": "/assets/asad.webp",
    "width": 308,
    "height": 701
  },
  {
    "id": "reef",
    "name": "Reef 33",
    "brand": "Reef Perfumes",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 90000,
    "wearer": "unisex",
    "scents": [
      "woody"
    ],
    "image": "/assets/reef.webp",
    "width": 329,
    "height": 960
  },
  {
    "id": "khamrah",
    "name": "Khamrah",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 44500,
    "wearer": "unisex",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/khamrah.webp",
    "width": 429,
    "height": 560,
    "priceSource": "https://dscentsation.ng/products/lattafa-khamrah-eau-de-perfume-100ml"
  },
  {
    "id": "yara",
    "name": "Yara",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 30000,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/yara.webp",
    "width": 254,
    "height": 575,
    "priceSource": "https://dscentsation.ng/products/lattafa-yara-edp-100ml"
  },
  {
    "id": "nebras",
    "name": "Nebras",
    "brand": "Lattafa Pride",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 47500,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/catalog/nebras.webp",
    "width": 430,
    "height": 581,
    "priceSource": "https://dscentsation.ng/products/lattafa-nebras-edp-100ml"
  },
  {
    "id": "oud-for-glory",
    "name": "Oud for Glory",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 40500,
    "wearer": "unisex",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/oud-for-glory.webp",
    "width": 316,
    "height": 598,
    "priceSource": "https://dscentsation.ng/products/lattafa-badee-al-oud-oud-for-glory-edp-100ml"
  },
  {
    "id": "afnan-9pm",
    "name": "9 PM",
    "brand": "Afnan",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 53000,
    "wearer": "men",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/catalog/afnan-9pm.webp",
    "width": 286,
    "height": 671,
    "priceSource": "https://perfumesforlessng.com/products/afnan-9pm-edp-for-men-100ml"
  },
  {
    "id": "turathi-blue",
    "name": "Turathi Blue",
    "brand": "Afnan",
    "strength": "Eau de Parfum",
    "size": 90,
    "price": 55000,
    "wearer": "men",
    "scents": [
      "fresh",
      "woody"
    ],
    "image": "/assets/catalog/turathi-blue.webp",
    "width": 431,
    "height": 662,
    "priceSource": "https://www.thescentsstore.com/products/afnan-turathi-blue-edp-90ml"
  },
  {
    "id": "hawas",
    "name": "Hawas for Him",
    "brand": "Rasasi",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 67000,
    "wearer": "men",
    "scents": [
      "fresh",
      "fruity"
    ],
    "image": "/assets/catalog/hawas.webp",
    "width": 253,
    "height": 462,
    "priceSource": "https://perfumesforlessng.com/products/rasasi-hawas-for-him-edp-100ml"
  },
  {
    "id": "hawas-ice",
    "name": "Hawas Ice",
    "brand": "Rasasi",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 65000,
    "wearer": "men",
    "scents": [
      "fresh",
      "fruity"
    ],
    "image": "/assets/catalog/hawas-ice.webp",
    "width": 261,
    "height": 459,
    "priceSource": "https://perfumesforlessng.com/products/hawas-ice-for-him-rasasi-edp-100ml"
  },
  {
    "id": "cdnim",
    "name": "Club de Nuit Intense Man",
    "brand": "Armaf",
    "strength": "Eau de Toilette",
    "size": 105,
    "price": 57000,
    "wearer": "men",
    "scents": [
      "fresh",
      "woody"
    ],
    "image": "/assets/catalog/cdnim.webp",
    "width": 415,
    "height": 662,
    "priceSource": "https://www.thescentsstore.com/products/armaf-club-de-nuit-intense-man-edt-105ml"
  },
  {
    "id": "untold",
    "name": "Club de Nuit Untold",
    "brand": "Armaf",
    "strength": "Eau de Parfum",
    "size": 105,
    "price": 63000,
    "wearer": "unisex",
    "scents": [
      "floral",
      "woody"
    ],
    "image": "/assets/catalog/untold.webp",
    "width": 424,
    "height": 671,
    "priceSource": "https://www.thescentsstore.com/products/armaf-club-de-nuit-untold-edp-105ml"
  },
  {
    "id": "delilah",
    "name": "Delilah",
    "brand": "Maison Alhambra",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 26000,
    "wearer": "women",
    "scents": [
      "floral",
      "fruity"
    ],
    "image": "/assets/catalog/delilah.webp",
    "width": 412,
    "height": 680,
    "priceSource": "https://perfumesforlessng.com/products/alhambra-delilah-pour-femme-edp-100ml"
  },
  {
    "id": "liquid-brun",
    "name": "Liquid Brun",
    "brand": "French Avenue",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 54000,
    "wearer": "men",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/liquid-brun.webp",
    "width": 203,
    "height": 482,
    "priceSource": "https://perfumesforlessng.com/products/liquid-brun-edp-100ml-french-avenue"
  },
  {
    "id": "kaaf",
    "name": "Kaaf",
    "brand": "Ahmed Al Maghribi",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 77000,
    "wearer": "unisex",
    "scents": [
      "fresh",
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/kaaf.webp",
    "width": 210,
    "height": 447,
    "priceSource": "https://www.blackdiamondluxury.ng/products/ahmed-al-maghribi-kaaf-eau-de-parfum-unisex-100-ml"
  },
  {
    "id": "marj",
    "name": "Marj",
    "brand": "Ahmed Al Maghribi",
    "strength": "Extrait de Parfum",
    "size": 60,
    "price": 98000,
    "wearer": "unisex",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/marj.webp",
    "width": 189,
    "height": 617,
    "priceSource": "https://www.thescentsstore.com/products/ahmed-al-maghribi-marj-extrait-de-parfum-60ml"
  },
  {
    "id": "amber-oud-gold",
    "name": "Amber Oud Gold Edition",
    "brand": "Al Haramain",
    "strength": "Eau de Parfum",
    "size": 60,
    "price": 86000,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/catalog/amber-oud-gold.webp",
    "width": 371,
    "height": 680,
    "priceSource": "https://perfumesforlessng.com/products/al-haramain-amber-oud-gold-edition-60ml"
  },
  {
    "id": "island",
    "name": "Island",
    "brand": "Khadlaj",
    "strength": "Extrait de Parfum",
    "size": 100,
    "price": 28500,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/catalog/island.webp",
    "width": 313,
    "height": 680,
    "priceSource": "https://dscentsation.ng/products/khadlaj-island-extrait-de-parfum-100ml"
  },
  {
    "id": "khamrah-qahwa",
    "name": "Khamrah Qahwa",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 44500,
    "wearer": "unisex",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/khamrah-qahwa.webp",
    "width": 455,
    "height": 398,
    "priceSource": "https://dscentsation.ng/products/lattafa-khamrah-qahwa-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/lattafakhamrahqahwa.jpg?v=1730713893"
  },
  {
    "id": "asad-bourbon",
    "name": "Asad Bourbon",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 34500,
    "wearer": "men",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/asad-bourbon.webp",
    "width": 455,
    "height": 438,
    "priceSource": "https://dscentsation.ng/products/lattafa-asad-bourbon-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/LattafaAsadBourbonEauDeParfum100mlSpray.jpg?v=1741163620"
  },
  {
    "id": "opulent-dubai",
    "name": "Opulent Dubai",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 28500,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/catalog/opulent-dubai.webp",
    "width": 400,
    "height": 347,
    "priceSource": "https://dscentsation.ng/products/lattafa-opulent-dubai-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/LattafaOpulentDubaiEDP100ml.jpg?v=1752745937"
  },
  {
    "id": "eclaire",
    "name": "Éclaire",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 47500,
    "wearer": "women",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/eclaire.webp",
    "width": 442,
    "height": 455,
    "priceSource": "https://dscentsation.ng/products/lattafa-eclaire-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/LattafaEclaireEDP100ml.jpg?v=1755685663"
  },
  {
    "id": "angham",
    "name": "Angham",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 40000,
    "wearer": "unisex",
    "scents": [
      "woody",
      "floral"
    ],
    "image": "/assets/catalog/angham.webp",
    "width": 262,
    "height": 455,
    "priceSource": "https://dscentsation.ng/products/lattafa-angham-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/lattafa_angham_edp_100ml-1.jpg?v=1766397033"
  },
  {
    "id": "honour-and-glory",
    "name": "Honour & Glory",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 40500,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/catalog/honour-and-glory.webp",
    "width": 455,
    "height": 428,
    "priceSource": "https://dscentsation.ng/products/lattafa-badee-al-oud-honour-and-glory-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/LattafaBadeealOudHonourandGloryEDP100ml.jpg?v=1761637838"
  },
  {
    "id": "teriaq-intense",
    "name": "Teriaq Intense",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 65000,
    "wearer": "unisex",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/teriaq-intense.webp",
    "width": 435,
    "height": 455,
    "priceSource": "https://dscentsation.ng/products/lattafa-tariaq-intense-edp-1ooml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/LattafaTariaqIntenseEDP100ml.jpg?v=1779711956"
  },
  {
    "id": "ana-abiyedh-passion",
    "name": "Ana Abiyedh Passion",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 60,
    "price": 25000,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/ana-abiyedh-passion.webp",
    "width": 387,
    "height": 439,
    "priceSource": "https://perfumesforlessng.com/products/ana-abiyedh-passion-lattafa-60ml-edp",
    "imageSource": "https://cdn.shopify.com/s/files/1/0993/6725/6434/files/ana-abiyedh-passion-lattafa-60ml-edp.webp?v=1790580962"
  },
  {
    "id": "hayaati-florence",
    "name": "Hayaati Florence",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 28000,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/hayaati-florence.webp",
    "width": 347,
    "height": 369,
    "priceSource": "https://www.thescentsstore.com/products/lattafa-hayaati-florence-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0621/1911/6979/files/Hayyati_Florence_in_Nigeria.jpg?v=1792428748"
  },
  {
    "id": "9am-dive",
    "name": "9 AM Dive",
    "brand": "Afnan",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 59000,
    "wearer": "unisex",
    "scents": [
      "fresh"
    ],
    "image": "/assets/catalog/9am-dive.webp",
    "width": 206,
    "height": 448,
    "priceSource": "https://ng.afnan.com/products/9-am-dive",
    "imageSource": "https://cdn.shopify.com/s/files/1/0972/3677/9374/files/9AM-Dive-01.jpg?v=1768894397"
  },
  {
    "id": "9pm-rebel",
    "name": "9 PM Rebel",
    "brand": "Afnan",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 66000,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/catalog/9pm-rebel.webp",
    "width": 215,
    "height": 454,
    "priceSource": "https://ng.afnan.com/products/9-pm-rebel",
    "imageSource": "https://cdn.shopify.com/s/files/1/0972/3677/9374/files/Untitled_design_51.png?v=1768894491"
  },
  {
    "id": "9am-pour-femme",
    "name": "9 AM Pour Femme",
    "brand": "Afnan",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 59000,
    "wearer": "women",
    "scents": [
      "fruity",
      "fresh"
    ],
    "image": "/assets/catalog/9am-pour-femme.webp",
    "width": 220,
    "height": 414,
    "priceSource": "https://ng.afnan.com/products/9-am-pour-femme",
    "imageSource": "https://cdn.shopify.com/s/files/1/0972/3677/9374/files/9AM-01_1.jpg?v=1768894394"
  },
  {
    "id": "supremacy-not-only-intense",
    "name": "Supremacy Not Only Intense",
    "brand": "Afnan",
    "strength": "Extrait de Parfum",
    "size": 100,
    "price": 79500,
    "wearer": "men",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/catalog/supremacy-not-only-intense.webp",
    "width": 434,
    "height": 455,
    "priceSource": "https://dscentsation.ng/products/afnan-supremacy-not-only-intense-edp-100ml-perfume-for-men",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/AfnanSupremacyNotOnlyIntenseEDP100mlPerfumeForMen.jpg?v=1645522753"
  },
  {
    "id": "supremacy-in-oud",
    "name": "Supremacy In Oud",
    "brand": "Afnan",
    "strength": "Extrait de Parfum",
    "size": 100,
    "price": 79500,
    "wearer": "unisex",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/supremacy-in-oud.webp",
    "width": 434,
    "height": 455,
    "priceSource": "https://dscentsation.ng/products/afnan-supremacy-in-oud-edp-100ml-unisex-perfume",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/AfnanSupremacyInOudEDP100mlUnisexPerfume.jpg?v=1645521563"
  },
  {
    "id": "supremacy-pink",
    "name": "Supremacy Pink",
    "brand": "Afnan",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 68000,
    "wearer": "women",
    "scents": [
      "floral"
    ],
    "image": "/assets/catalog/supremacy-pink.webp",
    "width": 301,
    "height": 396,
    "priceSource": "https://ng.afnan.com/products/supremacy-pink",
    "imageSource": "https://cdn.shopify.com/s/files/1/0972/3677/9374/files/SupremacyPink-Product-01.jpg?v=1768894180"
  },
  {
    "id": "modest-deux",
    "name": "Modest Deux",
    "brand": "Afnan",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 62000,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral",
      "woody"
    ],
    "image": "/assets/catalog/modest-deux.webp",
    "width": 175,
    "height": 451,
    "priceSource": "https://ng.afnan.com/products/modest-deux",
    "imageSource": "https://cdn.shopify.com/s/files/1/0972/3677/9374/files/Modest-Pink-01.jpg?v=1768894237"
  },
  {
    "id": "supremacy-collectors-edition",
    "name": "Supremacy Collector’s Edition",
    "brand": "Afnan",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 107000,
    "wearer": "men",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/supremacy-collectors-edition.webp",
    "width": 239,
    "height": 419,
    "priceSource": "https://ng.afnan.com/products/supremacy-collectors-edition",
    "imageSource": "https://cdn.shopify.com/s/files/1/0972/3677/9374/files/Supremacy_Collections_Edition_Front_1.png?v=1783342905"
  },
  {
    "id": "club-de-nuit-woman",
    "name": "Club de Nuit Woman",
    "brand": "Armaf",
    "strength": "Eau de Parfum",
    "size": 105,
    "price": 54500,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/club-de-nuit-woman.webp",
    "width": 455,
    "height": 412,
    "priceSource": "https://dscentsation.ng/products/armaf-club-de-nuit-woman-edp-105ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/ArmafClubdeNuitWomanEDP105ml.jpg?v=1647956010"
  },
  {
    "id": "club-de-nuit-sillage",
    "name": "Club de Nuit Sillage",
    "brand": "Armaf",
    "strength": "Eau de Parfum",
    "size": 105,
    "price": 63500,
    "wearer": "unisex",
    "scents": [
      "fresh",
      "floral"
    ],
    "image": "/assets/catalog/club-de-nuit-sillage.webp",
    "width": 455,
    "height": 415,
    "priceSource": "https://dscentsation.ng/products/armaf-club-de-nuit-sillage-edp-105ml-perfume-for-men",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/Club-de-Nuit-Sillage-for-Men-EDP-105ml-1.jpg?v=1647952469"
  },
  {
    "id": "club-de-nuit-iconic",
    "name": "Club de Nuit Blue Iconic",
    "brand": "Armaf",
    "strength": "Eau de Parfum",
    "size": 105,
    "price": 59500,
    "wearer": "men",
    "scents": [
      "fresh",
      "woody"
    ],
    "image": "/assets/catalog/club-de-nuit-iconic.webp",
    "width": 240,
    "height": 359,
    "priceSource": "https://dscentsation.ng/products/armaf-club-de-nuit-iconic-blue-edp-105ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/ArmafClubDeNuitIconicBlueEDP105ml.webp?v=1672233936"
  },
  {
    "id": "club-de-nuit-milestone",
    "name": "Club de Nuit Milestone",
    "brand": "Armaf",
    "strength": "Eau de Parfum",
    "size": 105,
    "price": 62500,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "fresh"
    ],
    "image": "/assets/catalog/club-de-nuit-milestone.webp",
    "width": 455,
    "height": 417,
    "priceSource": "https://dscentsation.ng/products/armaf-club-de-nuit-milestone-eau-de-parfum-105ml-spray",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/ArmafClubDeNuitMilestoneEaudeParfum105mlSpray.jpg?v=1646723862"
  },
  {
    "id": "club-de-nuit-maleka",
    "name": "Club de Nuit Maleka",
    "brand": "Armaf",
    "strength": "Eau de Parfum",
    "size": 105,
    "price": 58650,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/club-de-nuit-maleka.webp",
    "width": 455,
    "height": 375,
    "priceSource": "https://dscentsation.ng/products/club-de-nuit-maleka-edp-105ml-for-women",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/Armaf-club-de-nuit-maleka.png?v=1750689291"
  },
  {
    "id": "odyssey-mandarin-sky",
    "name": "Odyssey Mandarin Sky",
    "brand": "Armaf",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 42000,
    "wearer": "men",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/odyssey-mandarin-sky.webp",
    "width": 455,
    "height": 351,
    "priceSource": "https://dscentsation.ng/products/armaf-odyssey-mandarin-sky-limited-edition-edp-100ml-for-men",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/ArmafOdysseyMandarinSkyLimitedEditionEDP100mlForMen.webp?v=1672301577"
  },
  {
    "id": "odyssey-dubai-chocolate",
    "name": "Odyssey Dubai Chocolate",
    "brand": "Armaf",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 48500,
    "wearer": "unisex",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/odyssey-dubai-chocolate.webp",
    "width": 224,
    "height": 177,
    "priceSource": "https://dscentsation.ng/products/armaf-odyssey-dubai-chocolate-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/ArmafOdysseyDubaiChocolateEDP100ml.jpg?v=1750846346"
  },
  {
    "id": "hawas-tropical",
    "name": "Hawas Tropical",
    "brand": "Rasasi",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 67000,
    "wearer": "men",
    "scents": [
      "fresh"
    ],
    "image": "/assets/catalog/hawas-tropical.webp",
    "width": 455,
    "height": 408,
    "priceSource": "https://perfumesforlessng.com/products/hawas-tropical-rasasi-edp-100ml-for-men",
    "imageSource": "https://cdn.shopify.com/s/files/1/0993/6725/6434/files/tropical-hawas-edp-100ml-for-men.jpg?v=1790845348"
  },
  {
    "id": "hawas-reina",
    "name": "Hawas Reina",
    "brand": "Rasasi",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 67000,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/hawas-reina.webp",
    "width": 455,
    "height": 431,
    "priceSource": "https://perfumesforlessng.com/products/hawas-reina-rasasi-edp-100ml-for-women",
    "imageSource": "https://cdn.shopify.com/s/files/1/0993/6725/6434/files/reina-hawas-edp-100ml-for-women.webp?v=1790845341"
  },
  {
    "id": "oud-and-roses-auric",
    "name": "Oud & Roses Auric",
    "brand": "Ahmed Al Maghribi",
    "strength": "Extrait de Parfum",
    "size": 60,
    "price": 108000,
    "wearer": "unisex",
    "scents": [
      "floral",
      "woody"
    ],
    "image": "/assets/catalog/oud-and-roses-auric.webp",
    "width": 252,
    "height": 375,
    "priceSource": "https://perfumesforlessng.com/products/oud-and-roses-auric-60ml-by-ahmed-al-maghribi",
    "imageSource": "https://cdn.shopify.com/s/files/1/0993/6725/6434/files/AhmedalMaghribiOud_RosesAuric.webp?v=1796164216"
  },
  {
    "id": "bin-shaikh",
    "name": "Bin Shaikh",
    "brand": "Ahmed Al Maghribi",
    "strength": "Eau de Parfum",
    "size": 90,
    "price": 129000,
    "wearer": "unisex",
    "scents": [
      "floral",
      "woody"
    ],
    "image": "/assets/catalog/bin-shaikh.webp",
    "width": 380,
    "height": 455,
    "priceSource": "https://perfumesforlessng.com/products/bin-shaikh-90ml-edp-ahmed-al-maghribi",
    "imageSource": "https://cdn.shopify.com/s/files/1/0993/6725/6434/files/Ighraa-Bin-Shaikh-90ml-Ahmed-Al-Maghribi-EDP.png?v=1788788281"
  },
  {
    "id": "island-dreams",
    "name": "Island Dreams",
    "brand": "Khadlaj",
    "strength": "Extrait de Parfum",
    "size": 100,
    "price": 32500,
    "wearer": "unisex",
    "scents": [
      "fresh"
    ],
    "image": "/assets/catalog/island-dreams.webp",
    "width": 455,
    "height": 451,
    "priceSource": "https://dscentsation.ng/products/khadlaj-island-dreams-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/KhadlajIslandDreamsEDP100ml.jpg?v=1762355348"
  },
  {
    "id": "nuha",
    "name": "Nuha",
    "brand": "Khadlaj",
    "strength": "Eau de Parfum",
    "size": 85,
    "price": 26000,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/nuha.webp",
    "width": 365,
    "height": 455,
    "priceSource": "https://perfumesforlessng.com/products/khadlaj-nuha-85ml-edp",
    "imageSource": "https://cdn.shopify.com/s/files/1/0993/6725/6434/files/khadlaj-nuha-85ml-edp.jpg?v=1789807375"
  },
  {
    "id": "sueno",
    "name": "Sueño",
    "brand": "Khadlaj",
    "strength": "Extrait de Parfum",
    "size": 100,
    "price": 40000,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/sueno.webp",
    "width": 414,
    "height": 448,
    "priceSource": "https://perfumesforlessng.com/products/sueno-extrait-de-parfum-100ml-for-women-by-khadlaj",
    "imageSource": "https://cdn.shopify.com/s/files/1/0993/6725/6434/files/KhadlajSueno.webp?v=1794222413"
  },
  {
    "id": "shiyaaka-snow",
    "name": "Shiyaaka Snow",
    "brand": "Khadlaj",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 30500,
    "wearer": "unisex",
    "scents": [
      "fresh",
      "woody"
    ],
    "image": "/assets/catalog/shiyaaka-snow.webp",
    "width": 276,
    "height": 400,
    "priceSource": "https://dscentsation.ng/products/khadlaj-shiyaaka-snow-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/KhadlajShiyaakaSnowEDP100ml.avif?v=1770205855"
  },
  {
    "id": "amethyst-lalique",
    "name": "Amethyst",
    "brand": "Lalique",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 75500,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/amethyst-lalique.webp",
    "width": 334,
    "height": 405,
    "priceSource": "https://dscentsation.ng/products/amethyst-eau-de-parfum-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/amethyst-eau-de-parfum.jpg?v=1601490110"
  },
  {
    "id": "encre-noire-extreme",
    "name": "Encre Noire à l’Extrême",
    "brand": "Lalique",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 79500,
    "wearer": "men",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/encre-noire-extreme.webp",
    "width": 425,
    "height": 356,
    "priceSource": "https://dscentsation.ng/products/lalique-encre-noire-a-lextreme-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/LaliqueEncreNoireAL_ExtremeEDP100ml.jpg?v=1688558344"
  },
  {
    "id": "eros-edp",
    "name": "Eros Eau de Parfum",
    "brand": "Versace",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 119500,
    "wearer": "men",
    "scents": [
      "fresh",
      "woody"
    ],
    "image": "/assets/catalog/eros-edp.webp",
    "width": 455,
    "height": 387,
    "priceSource": "https://dscentsation.ng/products/eros-eau-de-parfum-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/ErosEaudeParfum100ml.jpg?v=1629486844"
  },
  {
    "id": "dylan-blue-femme",
    "name": "Dylan Blue Pour Femme",
    "brand": "Versace",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 179500,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/dylan-blue-femme.webp",
    "width": 455,
    "height": 377,
    "priceSource": "https://dscentsation.ng/products/pour-femme-dylan-blue-eau-de-parfum-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/Versace_Pour_Femme_Dyan_Blue_Eau_de_Parfum_100ml___LabSquared___Best_women_Perfume___Online_Perfume_Store_Nigeria___Designer_Perfumes_for_Women___versace_Perfume_Deals__26103.jpg?v=1580396667"
  },
  {
    "id": "sauvage-edp",
    "name": "Sauvage Eau de Parfum",
    "brand": "Dior",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 252000,
    "wearer": "men",
    "scents": [
      "fresh",
      "woody"
    ],
    "image": "/assets/catalog/sauvage-edp.webp",
    "width": 254,
    "height": 455,
    "priceSource": "https://dscentsation.ng/products/suavage-eau-de-parfum-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/Dior_Sauvage_Eau_de_Parfum_100ml___LabSquared___Best_Men_Perfume___Online_Perfume_Store_in_Nigeria___Designer_Perfumes_for_Men___Dior_Perfume_Deals__LabSquared___Best_Men_Perfume___On.png?v=1580396728"
  },
  {
    "id": "good-girl",
    "name": "Good Girl",
    "brand": "Carolina Herrera",
    "strength": "Eau de Parfum",
    "size": 80,
    "price": 199500,
    "wearer": "women",
    "scents": [
      "floral",
      "woody"
    ],
    "image": "/assets/catalog/good-girl.webp",
    "width": 426,
    "height": 455,
    "priceSource": "https://dscentsation.ng/products/good-girl-eau-de-parfum-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/Carolina_Herrera_Good_Girl_Eau_de_Parfum_100ml___LabSquared___Best_women_Perfume___Online_Perfume_Store_Nigeria___Designer_Perfumes_for_Women___Carolina_Herrera_Perfume_Deals__52489.jpg?v=1601490375"
  },
  {
    "id": "i-want-choo",
    "name": "I Want Choo",
    "brand": "Jimmy Choo",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 115000,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/catalog/i-want-choo.webp",
    "width": 376,
    "height": 455,
    "priceSource": "https://dscentsation.ng/products/jimmy-choo-i-want-choo-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/jimmychooiwantchooedp100mlforwomen.jpg?v=1753111618"
  },
  {
    "id": "prada-paradoxe",
    "name": "Paradoxe",
    "brand": "Prada",
    "strength": "Eau de Parfum",
    "size": 90,
    "price": 270000,
    "wearer": "women",
    "scents": [
      "floral"
    ],
    "image": "/assets/catalog/prada-paradoxe.webp",
    "width": 455,
    "height": 353,
    "priceSource": "https://dscentsation.ng/products/prada-paradoxe-eau-de-parfum-90ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/PradaParadoxeEaudeParfum90ml.jpg?v=1729773999"
  },
  {
    "id": "most-wanted-parfum",
    "name": "The Most Wanted Parfum",
    "brand": "Azzaro",
    "strength": "Parfum",
    "size": 100,
    "price": 145500,
    "wearer": "men",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/most-wanted-parfum.webp",
    "width": 455,
    "height": 443,
    "priceSource": "https://dscentsation.ng/products/azzaro-the-most-wanted-100ml-parfum",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/IMG-4021.webp?v=1781963262"
  },
  {
    "id": "spicebomb-extreme",
    "name": "Spicebomb Extreme",
    "brand": "Viktor & Rolf",
    "strength": "Eau de Parfum",
    "size": 90,
    "price": 179500,
    "wearer": "men",
    "scents": [
      "woody"
    ],
    "image": "/assets/catalog/spicebomb-extreme.webp",
    "width": 455,
    "height": 406,
    "priceSource": "https://dscentsation.ng/products/viktor-rolf-spice-bomb-extreme-edp-90ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/files/Viktor_RolfSpiceBombExtremeEDP90ml.png?v=1690289418"
  },
  {
    "id": "la-nuit-tresor",
    "name": "La Nuit Trésor",
    "brand": "Lancôme",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 199500,
    "wearer": "women",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/catalog/la-nuit-tresor.webp",
    "width": 377,
    "height": 396,
    "priceSource": "https://dscentsation.ng/products/la-nuit-tresor-eau-de-parfum-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/lancometresor.jpg?v=1601490494"
  },
  {
    "id": "toy-boy",
    "name": "Toy Boy",
    "brand": "Moschino",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 104500,
    "wearer": "men",
    "scents": [
      "floral",
      "woody"
    ],
    "image": "/assets/catalog/toy-boy.webp",
    "width": 419,
    "height": 396,
    "priceSource": "https://dscentsation.ng/products/moschino-top-boy-edp-100ml",
    "imageSource": "https://cdn.shopify.com/s/files/1/0322/9106/1899/products/image_49d9f785-d003-45bc-9d22-744674b4d40b.jpg?v=1633078497"
  }
];
