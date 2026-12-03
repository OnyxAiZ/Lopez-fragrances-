// Prices supplied by Lopez Fragrances or researched on 3 December 2026.
// International price references converted to naira are marked as estimates.
const catalogProducts = [
  {
    "id": "oud-ameeri",
    "name": "Oud Ameeri",
    "brand": "Surrati",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 65000,
    "wearer": "unisex",
    "scents": [
      "floral",
      "woody"
    ],
    "image": "/assets/stock/oud-ameeri.webp",
    "width": 465,
    "height": 1150,
    "photoSource": "https://cdn.shopify.com/s/files/1/0985/0113/2620/files/OudAmeeri-Surrati-ProductPhoto_2.jpg?v=1762528874"
  },
  {
    "id": "fabulous-marudhai",
    "name": "Fabulous Marudhaï",
    "brand": "Salvador Dalí",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 150000,
    "wearer": "unisex",
    "scents": [
      "floral",
      "woody"
    ],
    "image": "/assets/stock/fabulous-marudhai.webp",
    "width": 622,
    "height": 805,
    "photoSource": "https://cdn.shopify.com/s/files/1/0798/5722/1929/products/salvador-dali-fragrances-unisex-default-title-salvador-dali-fabulous-marudhai-100ml-e-d-p-43480084119849.jpg?v=1749023601"
  },
  {
    "id": "aristocrat",
    "name": "Aristocrat",
    "brand": "Almas Perfumes",
    "strength": "Eau de Parfum",
    "size": 200,
    "price": 98500,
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
    "id": "wealthy-club",
    "name": "Wealthy Club",
    "brand": "Fariis",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 40000,
    "wearer": "men",
    "scents": [
      "fresh",
      "woody"
    ],
    "image": "/assets/stock/wealthy-club.webp",
    "width": 361,
    "height": 769,
    "photoSource": "https://europarfums.nl/wp-content/uploads/2024/06/fariis-wealthy-club-edp-100-ml.png"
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
    "image": "/assets/stock/tiger.webp",
    "width": 406,
    "height": 969,
    "photoSource": "https://adminom.ahmedalmaghribi.com/public/storage/epdnew/white-tiger-bottle.jpg"
  },
  {
    "id": "reef-19",
    "name": "Reef 19",
    "brand": "Reef Perfumes",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 95000,
    "wearer": "unisex",
    "scents": [
      "floral",
      "fresh"
    ],
    "image": "/assets/stock/reef-19-bottle.webp",
    "width": 382,
    "height": 1148,
    "photoSource": "https://cdn.shopify.com/s/files/1/0642/3294/7912/files/Reef-Perfumes-19_cb02567d-e86c-4b35-ac3e-f09dee2d5cb6.jpg?v=1771073567"
  },
  {
    "id": "reef",
    "name": "Reef 33",
    "brand": "Reef Perfumes",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 95000,
    "wearer": "unisex",
    "scents": [
      "woody"
    ],
    "image": "/assets/reef.webp",
    "width": 329,
    "height": 960
  },
  {
    "id": "intoxicate",
    "name": "La Fede Intoxicate",
    "brand": "Khadlaj",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 90000,
    "wearer": "men",
    "scents": [
      "woody"
    ],
    "image": "/assets/stock/intoxicate-bottle.webp",
    "width": 594,
    "height": 925,
    "photoSource": "https://cdn.shopify.com/s/files/1/0839/6321/6212/files/intoxicate___240126_1.webp?v=1776934438"
  },
  {
    "id": "legend-gold",
    "name": "Legend Gold",
    "brand": "Oud Khaleeji",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 105000,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/stock/legend-gold.webp",
    "width": 739,
    "height": 1150,
    "photoSource": "https://www.oudkhaleeji.com/wp-content/uploads/2024/10/Legend-Gold-1-copy.png"
  },
  {
    "id": "madawi",
    "name": "Madawi",
    "brand": "Arabian Oud",
    "strength": "Eau de Parfum",
    "size": 90,
    "price": 185000,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "floral",
      "woody"
    ],
    "image": "/assets/stock/madawi.webp",
    "width": 289,
    "height": 705,
    "photoSource": "https://cdn.salla.sa/doPqe/592c3653-e7a7-4c3f-ab23-bd4093459d01-1000x1000-lRgHwg6Stp51HZitKPxXvKxBsqB8FRRv3s6sPvUf.png"
  },
  {
    "id": "bara",
    "name": "Bara",
    "brand": "Adyan",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 90000,
    "wearer": "unisex",
    "scents": [
      "woody"
    ],
    "image": "/assets/stock/bara.webp",
    "width": 471,
    "height": 1126,
    "photoSource": "https://cdn.shopify.com/s/files/1/0822/9699/6064/files/Bara_6479adec-212d-4a1a-9366-3cbb4cd00531.jpg?v=1789114026"
  },
  {
    "id": "crystal-rouge",
    "name": "Crystal Rouge",
    "brand": "White Oud",
    "strength": "Eau de Parfum",
    "size": 115,
    "price": 100000,
    "wearer": "unisex",
    "scents": [],
    "image": "/assets/stock/crystal-rouge.webp",
    "width": 604,
    "height": 785,
    "photoSource": "https://senkathir.net/wp-content/uploads/2022/02/Crystal-Rouge-Eau-De-Perfume-Dubai-UAE.jpg"
  },
  {
    "id": "amber-oud",
    "name": "Amber Oud",
    "brand": "Al Haramain",
    "strength": "Eau de Parfum",
    "size": 60,
    "price": 128000,
    "wearer": "unisex",
    "scents": [
      "fresh",
      "woody"
    ],
    "image": "/assets/stock/amber-oud.webp",
    "width": 540,
    "height": 948,
    "photoSource": "https://us.alharamainperfumes.com/media/catalog/product/cache/7836f2f2fc7ebf447684856e0d3cb600/a/h/ahp1170_solo.jpg",
    "priceSource": "https://scents.ffstudios.io/products/amber-oud"
  },
  {
    "id": "khaltaat-delight",
    "name": "Khaltaat Al Arabia Royal Delight",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 25000,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/stock/khaltaat-delight-bottle.webp",
    "width": 314,
    "height": 923,
    "photoSource": "https://islamboekhandel.nl/cdn/shop/files/lattafa-khaltaat-arbia-silver-edp-eau-parfum-338.webp?v=1787758100&width=3840",
    "priceSource": "https://www.thescentsstore.com/products/lattafa-khaltaat-al-arabia-royal-delight-edp-100ml-unisex-perfume"
  },
  {
    "id": "desert-rose",
    "name": "Desert Rose",
    "brand": "Zaharat",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 84500,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/stock/desert-rose.webp",
    "width": 422,
    "height": 880,
    "photoSource": "https://www.oudkhaleeji.com/wp-content/uploads/2024/05/Desert-Rose-1.png",
    "priceSource": "https://www.oudkhaleeji.com/product/desert-rose/",
    "priceEstimated": true
  },
  {
    "id": "khumar-sugar",
    "name": "Khumar Suger",
    "brand": "Wadi Al Khaleej",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 34500,
    "wearer": "unisex",
    "scents": [
      "floral",
      "woody"
    ],
    "image": "/assets/stock/khumar-sugar.webp",
    "width": 473,
    "height": 761,
    "photoSource": "https://cdn.shopify.com/s/files/1/0717/4779/7130/files/IMG-3290.webp?v=1772837344",
    "priceSource": "https://myavalove.com/products/khumar-sugar",
    "priceEstimated": true
  },
  {
    "id": "silk-musk",
    "name": "Silk Musk",
    "brand": "Wadi Al Khaleej",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 23000,
    "wearer": "unisex",
    "scents": [
      "fresh",
      "floral",
      "woody"
    ],
    "image": "/assets/stock/silk-musk.webp",
    "width": 313,
    "height": 1017,
    "photoSource": "https://res.cloudinary.com/hyyoarxb/image/upload/f_auto,q_auto/v1/library/fuvongqjzhfvpvdt3zyu?_a=BAMAAAkS0",
    "priceSource": "https://www.noon.com/saudi-en/silk-musk-perfume-100ml/Z9CCA01DF03637EF3D75FZ/p/",
    "priceEstimated": true
  },
  {
    "id": "norah-amour",
    "name": "Norah Amour",
    "brand": "Adyan",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 22500,
    "wearer": "women",
    "scents": [
      "fruity",
      "floral"
    ],
    "image": "/assets/stock/norah-amour.webp",
    "width": 382,
    "height": 617,
    "photoSource": "https://cdn.notinoimg.com/social/adyan/6292257642940_01-o/norah-amour___260112.jpg",
    "priceSource": "https://oudhalanfar.com/products/norah-amour-by-adyan",
    "priceEstimated": true
  },
  {
    "id": "mira-coco",
    "name": "Mirá Coco",
    "brand": "Le Bonheur",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 51000,
    "wearer": "unisex",
    "scents": [
      "fruity",
      "woody"
    ],
    "image": "/assets/stock/mira-coco.webp",
    "width": 578,
    "height": 1150,
    "photoSource": "https://cdn.shopify.com/s/files/1/0288/5228/9622/files/A8381267-3F8A-42EA-9387-158CA7300C07.jpg?v=1777584350",
    "priceSource": "https://lebonheurperfumes.com/en/mira-coco-perfume/p1727649427",
    "priceEstimated": true
  },
  {
    "id": "black-cavalier-royalty",
    "name": "Black Cavalier Royalty",
    "brand": "Le Bonheur",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 55000,
    "wearer": "men",
    "scents": [
      "fresh",
      "woody"
    ],
    "image": "/assets/stock/black-cavalier-royalty.webp",
    "width": 540,
    "height": 965,
    "photoSource": "https://oscarfragrance.com/images/products/le-bonheur-black-cavalier-royalty-1.webp",
    "priceSource": "https://lebonheurperfumes.com/en/black-cavalier-royalty-perfume/p1315631060",
    "priceEstimated": true
  },
  {
    "id": "simply-oud",
    "name": "Simply Oud",
    "brand": "Lattafa",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 29000,
    "wearer": "unisex",
    "scents": [
      "floral",
      "woody"
    ],
    "image": "/assets/stock/simply-oud.webp",
    "width": 578,
    "height": 943,
    "photoSource": "https://cdn.shopify.com/s/files/1/1023/5743/4710/files/rn-image_picker_lib_temp_a4b9df87-38f9-4959-a106-c34a602ea64a.jpg?v=1794227297",
    "priceSource": "https://perfumesforlessng.com/products/lattafa-simply-oud-edp-100ml-perfume"
  },
  {
    "id": "fiza-birke-gold",
    "name": "Fiza Birke Gold",
    "brand": "Zak Perfumes",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 21000,
    "wearer": "women",
    "scents": [
      "fresh",
      "woody"
    ],
    "image": "/assets/stock/fiza-birke-gold.webp",
    "width": 993,
    "height": 1150,
    "photoSource": "https://cdn.shopify.com/s/files/1/0941/1546/3450/files/p-8906149311699-1-fe687856-8366-48f3-9b24-916084cdc973.jpg?v=1776294671",
    "priceSource": "https://alishaperfumes.cl/products/fiza-birke-gold-edp-100ml",
    "priceEstimated": true
  },
  {
    "id": "arabisc",
    "name": "Arabisc",
    "brand": "Almas Perfumes",
    "strength": "Eau de Parfum",
    "size": 100,
    "price": 58000,
    "wearer": "unisex",
    "scents": [
      "floral"
    ],
    "image": "/assets/stock/arabisc.webp",
    "width": 539,
    "height": 1150,
    "photoSource": "https://cdn.shopify.com/s/files/1/0837/4832/3607/files/arabisc.png?v=1701333260",
    "priceSource": "https://www.konga.com/category/unisex-fragrances-3759?is_free_shipping=1&konga_fulfilment_type=SHQ&mobile_menu=open"
  },
  {
    "id": "ambre-noir",
    "name": "Ambre Noir",
    "brand": "Surrati",
    "strength": "Extrait de Parfum",
    "size": 100,
    "price": 32500,
    "wearer": "unisex",
    "scents": [
      "woody"
    ],
    "image": "/assets/stock/ambre-noir.webp",
    "width": 553,
    "height": 1150,
    "photoSource": "https://cdn.shopify.com/s/files/1/0985/0113/2620/files/AmbreNoir-Surrati-Black-ProductPhoto-_5.jpg?v=1761503122",
    "priceSource": "https://uksurrati.com/products/ambre-noir-extrait-de-parfum-100ml",
    "priceEstimated": true
  }
];
