import { applyProfitMargin } from '../config/store';

export const CATEGORIES = [
  { id: 'todas', label: 'Todas' },
  { id: 'bazar', label: 'Bazar y Cocina' },
  { id: 'electro', label: 'Electrodomésticos' },
  { id: 'hogar', label: 'Hogar y Verano' },
  { id: 'tecnologia', label: 'Tecnología y Audio' },
  { id: 'herramientas', label: 'Herramientas y Jardín' },
  { id: 'termos', label: 'Termos y Conservadoras' },
  { id: 'belleza', label: 'Belleza y Salud' },
  { id: 'rodados', label: 'Bicicletas y Rodados' },
  { id: 'calzado', label: 'Calzado' },
  { id: 'mascotas', label: 'Mascotas' },
  { id: 'libreria', label: 'Librería' },
];

const RAW_PRODUCTS = [
  {
    "id": "img-20261224-wa0005",
    "title": "Manteles Antimanchas Colores Lisos",
    "category": "hogar",
    "costPrice": 10500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 25,
    "sold": "+20 vendidos",
    "badge": "REINGRESO",
    "condition": "Nuevo",
    "stock": 10,
    "image": "/products/IMG-20261224-WA0005.jpg",
    "images": [
      "/products/IMG-20261224-WA0005.jpg",
      "/products/IMG-20261224-WA0007.jpg",
      "/products/IMG-20261224-WA0009.jpg",
      "/products/IMG-20261224-WA0006.jpg",
      "/products/IMG-20261224-WA0008.jpg",
      "/products/IMG-20261224-WA0010.jpg"
    ],
    "description": "Manteles Antimanchas Colores Lisos. Características: 3MTROS.",
    "specs": [
      "3MTROS"
    ]
  },
  {
    "id": "img-20261224-wa0011",
    "title": "Conservadora (22 Litros)",
    "category": "termos",
    "costPrice": 28500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 42,
    "sold": "+35 vendidos",
    "badge": "ÚLTIMAS UNIDADES",
    "condition": "Nuevo",
    "stock": 13,
    "image": "/products/IMG-20261224-WA0011.jpg",
    "images": [
      "/products/IMG-20261224-WA0011.jpg"
    ],
    "description": "Conservadora (22 Litros). Características: 22 LITROS.",
    "specs": [
      "22 LITROS"
    ]
  },
  {
    "id": "img-20261224-wa0012",
    "title": "Set De Cubiertos X 24 Pcs",
    "category": "bazar",
    "costPrice": 12500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 59,
    "sold": "+50 vendidos",
    "badge": null,
    "condition": "Nuevo",
    "stock": 16,
    "image": "/products/IMG-20261224-WA0012.jpg",
    "images": [
      "/products/IMG-20261224-WA0012.jpg"
    ],
    "description": "Set De Cubiertos X 24 Pcs. Características: 6 CUCHILLO, 6 TENEDOR, 6 CUCHARAS, 6 CUCHARITAS.",
    "specs": [
      "6 CUCHILLO",
      "6 TENEDOR",
      "6 CUCHARAS",
      "6 CUCHARITAS"
    ]
  },
  {
    "id": "img-20261224-wa0014",
    "title": "Set De Cubiertos Tramontina X. 24pcs",
    "category": "bazar",
    "costPrice": 16500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 76,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 19,
    "image": "/products/IMG-20261224-WA0014.jpg",
    "images": [
      "/products/IMG-20261224-WA0014.jpg"
    ],
    "description": "Set De Cubiertos Tramontina X. 24pcs. Características: 6 CUCHILLOS, 6 TENEDOR, 6 CUCHARAS, 6 CUCHARITAS.",
    "specs": [
      "6 CUCHILLOS",
      "6 TENEDOR",
      "6 CUCHARAS",
      "6 CUCHARITAS"
    ]
  },
  {
    "id": "img-20261224-wa0015",
    "title": "Conservadora 28 Litro",
    "category": "termos",
    "costPrice": 33000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 93,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 22,
    "image": "/products/IMG-20261224-WA0015.jpg",
    "images": [
      "/products/IMG-20261224-WA0015.jpg"
    ],
    "description": "Conservadora 28 Litro — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261224-wa0016",
    "title": "Copas Labradas X 6",
    "category": "bazar",
    "costPrice": 14500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 110,
    "sold": "+95 vendidos",
    "badge": "REINGRESO",
    "condition": "Nuevo",
    "stock": 25,
    "image": "/products/IMG-20261224-WA0016.jpg",
    "images": [
      "/products/IMG-20261224-WA0016.jpg"
    ],
    "description": "Copas Labradas X 6 — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261224-wa0018",
    "title": "Platos De Porcelana (24cm · Playos)",
    "category": "bazar",
    "costPrice": 28500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 127,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 28,
    "image": "/products/IMG-20261224-WA0018.jpg",
    "images": [
      "/products/IMG-20261224-WA0018.jpg"
    ],
    "description": "Platos De Porcelana (24cm · Playos). Características: 24CM, PLAYOS.",
    "specs": [
      "24CM",
      "PLAYOS"
    ]
  },
  {
    "id": "img-20261224-wa0017",
    "title": "Platos De Porcelana (hondos · 24cm)",
    "category": "bazar",
    "costPrice": 28500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 144,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 11,
    "image": "/products/IMG-20261224-WA0017.jpg",
    "images": [
      "/products/IMG-20261224-WA0017.jpg"
    ],
    "description": "Platos De Porcelana (hondos · 24cm). Características: HONDOS, 24CM.",
    "specs": [
      "HONDOS",
      "24CM"
    ]
  },
  {
    "id": "img-20261224-wa0019",
    "title": "Platos Porcelana (blanco Liso · Playos)",
    "category": "bazar",
    "costPrice": 31500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 41,
    "sold": "+140 vendidos",
    "badge": null,
    "condition": "Nuevo",
    "stock": 14,
    "image": "/products/IMG-20261224-WA0019.jpg",
    "images": [
      "/products/IMG-20261224-WA0019.jpg"
    ],
    "description": "Platos Porcelana (blanco Liso · Playos). Características: BLANCO LISO, PLAYOS, 24CM.",
    "specs": [
      "BLANCO LISO",
      "PLAYOS",
      "24CM"
    ]
  },
  {
    "id": "img-20261224-wa0020",
    "title": "Platos De Porcelana Playos X 6 Unidades",
    "category": "bazar",
    "costPrice": 18500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 58,
    "sold": "+155 vendidos",
    "badge": "ÚLTIMAS UNIDADES",
    "condition": "Nuevo",
    "stock": 17,
    "image": "/products/IMG-20261224-WA0020.jpg",
    "images": [
      "/products/IMG-20261224-WA0020.jpg"
    ],
    "description": "Platos De Porcelana Playos X 6 Unidades — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261224-wa0022",
    "title": "Copas X 6 (vidrio)",
    "category": "bazar",
    "costPrice": 20500,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 75,
    "sold": "+170 vendidos",
    "badge": "REINGRESO",
    "condition": "Nuevo",
    "stock": 20,
    "image": "/products/IMG-20261224-WA0022.jpg",
    "images": [
      "/products/IMG-20261224-WA0022.jpg",
      "/products/IMG-20261224-WA0023.jpg",
      "/products/IMG-20261224-WA0024.jpg",
      "/products/IMG-20261224-WA0025.jpg"
    ],
    "description": "Copas X 6 (vidrio). Características: VIDRIO.",
    "specs": [
      "VIDRIO"
    ]
  },
  {
    "id": "img-20261224-wa0026",
    "title": "Platos Playos 10 Unidades 27cm",
    "category": "bazar",
    "costPrice": 32000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 92,
    "sold": "+185 vendidos",
    "badge": "OFERTA",
    "condition": "Nuevo",
    "stock": 23,
    "image": "/products/IMG-20261224-WA0026.jpg",
    "images": [
      "/products/IMG-20261224-WA0026.jpg"
    ],
    "description": "Platos Playos 10 Unidades 27cm — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261224-wa0029",
    "title": "Bateria Recargable",
    "category": "tecnologia",
    "costPrice": 13500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 109,
    "sold": "+20 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 26,
    "image": "/products/IMG-20261224-WA0029.jpg",
    "images": [
      "/products/IMG-20261224-WA0029.jpg"
    ],
    "description": "Bateria Recargable — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261224-wa0030",
    "title": "Set De Cubiertos X 30 Pcs",
    "category": "bazar",
    "costPrice": 19500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 126,
    "sold": "+35 vendidos",
    "badge": "OFERTA",
    "condition": "Nuevo",
    "stock": 29,
    "image": "/products/IMG-20261224-WA0030.jpg",
    "images": [
      "/products/IMG-20261224-WA0030.jpg"
    ],
    "description": "Set De Cubiertos X 30 Pcs. Características: 6 CUCHILLOS, 6 TENEDOR, 6 CUCHARAS, 6 TENEDOR POSTRE, 6 CUCHARAS POSTRE.",
    "specs": [
      "6 CUCHILLOS",
      "6 TENEDOR",
      "6 CUCHARAS",
      "6 TENEDOR POSTRE",
      "6 CUCHARAS POSTRE"
    ]
  },
  {
    "id": "img-20261224-wa0031",
    "title": "Vasos Choperos",
    "category": "termos",
    "costPrice": 10500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 143,
    "sold": "+50 vendidos",
    "badge": "ÚLTIMAS UNIDADES",
    "condition": "Nuevo",
    "stock": 12,
    "image": "/products/IMG-20261224-WA0031.jpg",
    "images": [
      "/products/IMG-20261224-WA0031.jpg"
    ],
    "description": "Vasos Choperos — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261224-wa0032",
    "title": "Foco Led (panel Solar · Bateria Recargable)",
    "category": "tecnologia",
    "costPrice": 15500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 40,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 15,
    "image": "/products/IMG-20261224-WA0032.jpg",
    "images": [
      "/products/IMG-20261224-WA0032.jpg"
    ],
    "description": "Foco Led (panel Solar · Bateria Recargable). Características: PANEL SOLAR, BATERIA RECARGABLE, ENTRADA USB.",
    "specs": [
      "PANEL SOLAR",
      "BATERIA RECARGABLE",
      "ENTRADA USB"
    ]
  },
  {
    "id": "img-20261224-wa0033",
    "title": "Botella De Agua (termica · Doble Pico)",
    "category": "termos",
    "costPrice": 11800,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 57,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 18,
    "image": "/products/IMG-20261224-WA0033.jpg",
    "images": [
      "/products/IMG-20261224-WA0033.jpg"
    ],
    "description": "Botella De Agua (termica · Doble Pico). Características: TERMICA, DOBLE PICO, 1lt.",
    "specs": [
      "TERMICA",
      "DOBLE PICO",
      "1lt"
    ]
  },
  {
    "id": "img-20261224-wa0059",
    "title": "Vasitos Para Tere Vidrio",
    "category": "termos",
    "costPrice": 7500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 74,
    "sold": "+95 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 21,
    "image": "/products/IMG-20261224-WA0059.jpg",
    "images": [
      "/products/IMG-20261224-WA0059.jpg",
      "/products/IMG-20261224-WA0060.jpg"
    ],
    "description": "Vasitos Para Tere Vidrio — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261224-wa0061",
    "title": "Fibras Dible Punta (48 Pcs)",
    "category": "libreria",
    "costPrice": 11500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 91,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 24,
    "image": "/products/IMG-20261224-WA0061.jpg",
    "images": [
      "/products/IMG-20261224-WA0061.jpg"
    ],
    "description": "Fibras Dible Punta (48 Pcs). Características: 48 Pcs.",
    "specs": [
      "48 Pcs"
    ]
  },
  {
    "id": "img-20261224-wa0062",
    "title": "Vasos Cerveceros (termico · 473ml)",
    "category": "termos",
    "costPrice": 5500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 108,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 27,
    "image": "/products/IMG-20261224-WA0062.jpg",
    "images": [
      "/products/IMG-20261224-WA0062.jpg"
    ],
    "description": "Vasos Cerveceros (termico · 473ml). Características: TERMICO, 473ML.",
    "specs": [
      "TERMICO",
      "473ML"
    ]
  },
  {
    "id": "img-20261224-wa0063",
    "title": "Set De Taper X. 4 Unidades",
    "category": "bazar",
    "costPrice": 8000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 125,
    "sold": "+140 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 10,
    "image": "/products/IMG-20261224-WA0063.jpg",
    "images": [
      "/products/IMG-20261224-WA0063.jpg"
    ],
    "description": "Set De Taper X. 4 Unidades — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261226-wa0029",
    "title": "Hoppy (900ml · Estampados Floreados)",
    "category": "termos",
    "costPrice": 9500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 142,
    "sold": "+155 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 13,
    "image": "/products/IMG-20261226-WA0029.jpg",
    "images": [
      "/products/IMG-20261226-WA0029.jpg",
      "/products/IMG-20261226-WA0030.jpg"
    ],
    "description": "Hoppy (900ml · Estampados Floreados). Características: 900ml, ESTAMPADOS FLOREADOS, TERMICO.",
    "specs": [
      "900ml",
      "ESTAMPADOS FLOREADOS",
      "TERMICO"
    ]
  },
  {
    "id": "img-20261226-wa0031",
    "title": "Galon + Vaso + Bombilla",
    "category": "termos",
    "costPrice": 28500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 39,
    "sold": "+170 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 16,
    "image": "/products/IMG-20261226-WA0031.jpg",
    "images": [
      "/products/IMG-20261226-WA0031.jpg"
    ],
    "description": "Galon + Vaso + Bombilla. Características: 1,900ml.",
    "specs": [
      "1,900ml"
    ]
  },
  {
    "id": "img-20261226-wa0032",
    "title": "Ventilador De Techo 3 Paletas",
    "category": "hogar",
    "costPrice": 40000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 56,
    "sold": "+185 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 19,
    "image": "/products/IMG-20261226-WA0032.jpg",
    "images": [
      "/products/IMG-20261226-WA0032.jpg"
    ],
    "description": "Ventilador De Techo 3 Paletas — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261226-wa0051",
    "title": "Platos Discontinuos X (5 Unidades ▫️)",
    "category": "bazar",
    "costPrice": 15000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 73,
    "sold": "+20 vendidos",
    "badge": "OFERTA",
    "condition": "Nuevo",
    "stock": 22,
    "image": "/products/IMG-20261226-WA0051.jpg",
    "images": [
      "/products/IMG-20261226-WA0051.jpg",
      "/products/IMG-20261226-WA0052.jpg",
      "/products/IMG-20261226-WA0053.jpg",
      "/products/IMG-20261226-WA0054.jpg"
    ],
    "description": "Platos Discontinuos X (5 Unidades ▫️). Características: 5 UNIDADES ▫️.",
    "specs": [
      "5 UNIDADES ▫️"
    ]
  },
  {
    "id": "img-20261226-wa0055",
    "title": "Platos Cuadrado Por Unidades",
    "category": "bazar",
    "costPrice": 4000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 90,
    "sold": "+35 vendidos",
    "badge": "OFERTA",
    "condition": "Nuevo",
    "stock": 25,
    "image": "/products/IMG-20261226-WA0055.jpg",
    "images": [
      "/products/IMG-20261226-WA0055.jpg",
      "/products/IMG-20261226-WA0056.jpg"
    ],
    "description": "Platos Cuadrado Por Unidades — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261226-wa0057",
    "title": "Humidificador",
    "category": "hogar",
    "costPrice": 10500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 107,
    "sold": "+50 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 28,
    "image": "/products/IMG-20261226-WA0057.jpg",
    "images": [
      "/products/IMG-20261226-WA0057.jpg"
    ],
    "description": "Humidificador — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261226-wa0058",
    "title": "Galon + Vaso+ Bombilla",
    "category": "termos",
    "costPrice": 24500,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 124,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 11,
    "image": "/products/IMG-20261226-WA0058.jpg",
    "images": [
      "/products/IMG-20261226-WA0058.jpg",
      "/products/IMG-20261226-WA0059.jpg"
    ],
    "description": "Galon + Vaso+ Bombilla. Características: 1,5Lt.",
    "specs": [
      "1,5Lt"
    ]
  },
  {
    "id": "img-20261226-wa0060",
    "title": "Vasos X 6 Unidades",
    "category": "termos",
    "costPrice": 4500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 141,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 14,
    "image": "/products/IMG-20261226-WA0060.jpg",
    "images": [
      "/products/IMG-20261226-WA0060.jpg"
    ],
    "description": "Vasos X 6 Unidades. Características: VIDRIO.",
    "specs": [
      "VIDRIO"
    ]
  },
  {
    "id": "img-20261226-wa0061",
    "title": "Taper Porcelana X 3",
    "category": "bazar",
    "costPrice": 12700,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 38,
    "sold": "+95 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 17,
    "image": "/products/IMG-20261226-WA0061.jpg",
    "images": [
      "/products/IMG-20261226-WA0061.jpg"
    ],
    "description": "Taper Porcelana X 3 — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261226-wa0062",
    "title": "Escurridor De Platos (2 Niveles · Aceroinoxidable)",
    "category": "bazar",
    "costPrice": 28500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 55,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 20,
    "image": "/products/IMG-20261226-WA0062.jpg",
    "images": [
      "/products/IMG-20261226-WA0062.jpg"
    ],
    "description": "Escurridor De Platos (2 Niveles · Aceroinoxidable). Características: 2 NIVELES, ACEROINOXIDABLE.",
    "specs": [
      "2 NIVELES",
      "ACEROINOXIDABLE"
    ]
  },
  {
    "id": "img-20261226-wa0092",
    "title": "Sillitas Plegable (25cm Alto. · Hasta 80kl)",
    "category": "hogar",
    "costPrice": 10500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 72,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 23,
    "image": "/products/IMG-20261226-WA0092.jpg",
    "images": [
      "/products/IMG-20261226-WA0092.jpg"
    ],
    "description": "Sillitas Plegable (25cm Alto. · Hasta 80kl). Características: 25CM alto., HASTA 80KL.",
    "specs": [
      "25CM alto.",
      "HASTA 80KL"
    ]
  },
  {
    "id": "img-20261226-wa0093",
    "title": "Veladores Led",
    "category": "tecnologia",
    "costPrice": 4500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 89,
    "sold": "+140 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 26,
    "image": "/products/IMG-20261226-WA0093.jpg",
    "images": [
      "/products/IMG-20261226-WA0093.jpg"
    ],
    "description": "Veladores Led — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261228-wa0007",
    "title": "Compresor Portátil",
    "category": "tecnologia",
    "costPrice": 28500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 106,
    "sold": "+155 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 29,
    "image": "/products/IMG-20261228-WA0007.jpg",
    "images": [
      "/products/IMG-20261228-WA0007.jpg"
    ],
    "description": "Compresor Portátil — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261228-wa0008",
    "title": "Saca Pelusas",
    "category": "hogar",
    "costPrice": 10300,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 123,
    "sold": "+170 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 12,
    "image": "/products/IMG-20261228-WA0008.jpg",
    "images": [
      "/products/IMG-20261228-WA0008.jpg"
    ],
    "description": "Saca Pelusas — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261228-wa0009",
    "title": "Nebulizador Portatil (2 Mascarilla · 1 Pipeta)",
    "category": "belleza",
    "costPrice": 9000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 140,
    "sold": "+185 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 15,
    "image": "/products/IMG-20261228-WA0009.jpg",
    "images": [
      "/products/IMG-20261228-WA0009.jpg",
      "/products/IMG-20261228-WA0010.jpg"
    ],
    "description": "Nebulizador Portatil (2 Mascarilla · 1 Pipeta). Características: 2 MASCARILLA, 1 PIPETA.",
    "specs": [
      "2 MASCARILLA",
      "1 PIPETA"
    ]
  },
  {
    "id": "img-20261228-wa0011",
    "title": "Pileta (1500lt · 1,89cm X 1,89cm X 42 Cm)",
    "category": "hogar",
    "costPrice": 81500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 37,
    "sold": "+20 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 18,
    "image": "/products/IMG-20261228-WA0011.jpg",
    "images": [
      "/products/IMG-20261228-WA0011.jpg"
    ],
    "description": "Pileta (1500lt · 1,89cm X 1,89cm X 42 Cm). Características: 1500lt, 1,89cm X 1,89cm x 42 cm.",
    "specs": [
      "1500lt",
      "1,89cm X 1,89cm x 42 cm"
    ]
  },
  {
    "id": "img-20261228-wa0012",
    "title": "Parlante (usb · Bateria Recargable)",
    "category": "tecnologia",
    "costPrice": 28500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 54,
    "sold": "+35 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 21,
    "image": "/products/IMG-20261228-WA0012.jpg",
    "images": [
      "/products/IMG-20261228-WA0012.jpg"
    ],
    "description": "Parlante (usb · Bateria Recargable). Características: USB, BATERIA RECARGABLE.",
    "specs": [
      "USB",
      "BATERIA RECARGABLE"
    ]
  },
  {
    "id": "img-20261228-wa0013",
    "title": "Parlante (bateria Recargable · Usb)",
    "category": "tecnologia",
    "costPrice": 13800,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 71,
    "sold": "+50 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 24,
    "image": "/products/IMG-20261228-WA0013.jpg",
    "images": [
      "/products/IMG-20261228-WA0013.jpg"
    ],
    "description": "Parlante (bateria Recargable · Usb). Características: BATERIA RECARGABLE, USB, FM, LUCES.",
    "specs": [
      "BATERIA RECARGABLE",
      "USB",
      "FM",
      "LUCES"
    ]
  },
  {
    "id": "img-20261228-wa0014",
    "title": "Parlante Luo (bateria Recargable · Porta Celular)",
    "category": "tecnologia",
    "costPrice": 14700,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 88,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 27,
    "image": "/products/IMG-20261228-WA0014.jpg",
    "images": [
      "/products/IMG-20261228-WA0014.jpg"
    ],
    "description": "Parlante Luo (bateria Recargable · Porta Celular). Características: BATERIA RECARGABLE, PORTA CELULAR.",
    "specs": [
      "BATERIA RECARGABLE",
      "PORTA CELULAR"
    ]
  },
  {
    "id": "img-20261228-wa0015",
    "title": "Parlante Luo",
    "category": "tecnologia",
    "costPrice": 38500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 105,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 10,
    "image": "/products/IMG-20261228-WA0015.jpg",
    "images": [
      "/products/IMG-20261228-WA0015.jpg"
    ],
    "description": "Parlante Luo — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261228-wa0016",
    "title": "Parlante Luo (38cm)",
    "category": "tecnologia",
    "costPrice": 37500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 122,
    "sold": "+95 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 13,
    "image": "/products/IMG-20261228-WA0016.jpg",
    "images": [
      "/products/IMG-20261228-WA0016.jpg"
    ],
    "description": "Parlante Luo (38cm). Características: 38Cm.",
    "specs": [
      "38Cm"
    ]
  },
  {
    "id": "img-20261228-wa0018",
    "title": "Vasos Quencher (1,2lt · Pico De Plastico)",
    "category": "termos",
    "costPrice": 11500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 139,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 16,
    "image": "/products/IMG-20261228-WA0018.jpg",
    "images": [
      "/products/IMG-20261228-WA0018.jpg"
    ],
    "description": "Vasos Quencher (1,2lt · Pico De Plastico). Características: 1,2lt, PICO DE PLASTICO.",
    "specs": [
      "1,2lt",
      "PICO DE PLASTICO"
    ]
  },
  {
    "id": "img-20261228-wa0019",
    "title": "Ventilador (5 Paletas)",
    "category": "hogar",
    "costPrice": 38000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 36,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 19,
    "image": "/products/IMG-20261228-WA0019.jpg",
    "images": [
      "/products/IMG-20261228-WA0019.jpg"
    ],
    "description": "Ventilador (5 Paletas). Características: 5 PALETAS.",
    "specs": [
      "5 PALETAS"
    ]
  },
  {
    "id": "img-20261228-wa0027",
    "title": "Botella De Agua (aceroinoxidable · Termico)",
    "category": "termos",
    "costPrice": 8000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 53,
    "sold": "+140 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 22,
    "image": "/products/IMG-20261228-WA0027.jpg",
    "images": [
      "/products/IMG-20261228-WA0027.jpg"
    ],
    "description": "Botella De Agua (aceroinoxidable · Termico). Características: ACEROINOXIDABLE, TERMICO.",
    "specs": [
      "ACEROINOXIDABLE",
      "TERMICO"
    ]
  },
  {
    "id": "img-20261228-wa0114",
    "title": "Sabanas Diseño Americano Torero Premiun Twin 1 1/2 150x23cm 105x200cm 50 X 70 Cm",
    "category": "hogar",
    "costPrice": 21000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 70,
    "sold": "+155 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 25,
    "image": "/products/IMG-20261228-WA0114.jpg",
    "images": [
      "/products/IMG-20261228-WA0114.jpg",
      "/products/IMG-20261228-WA0115.jpg",
      "/products/IMG-20261228-WA0117.jpg",
      "/products/IMG-20261228-WA0116.jpg",
      "/products/IMG-20261228-WA0118.jpg",
      "/products/IMG-20261228-WA0119.jpg",
      "/products/IMG-20261228-WA0120.jpg"
    ],
    "description": "Sabanas Diseño Americano Torero Premiun Twin 1 1/2 150x23cm 105x200cm 50 X 70 Cm. Características: 1 SABANA SUPERIOR, 1 SABANA AJUSTABLE, 1 FUNDA DE ALMOHADAS.",
    "specs": [
      "1 SABANA SUPERIOR",
      "1 SABANA AJUSTABLE",
      "1 FUNDA DE ALMOHADAS"
    ]
  },
  {
    "id": "img-20261228-wa0139",
    "title": "Sabana Diseño Americano Torero Premiun Full 2plaza 200x 230cm 140x200+40cm 50 X 70cm",
    "category": "hogar",
    "costPrice": 23000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 87,
    "sold": "+170 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 28,
    "image": "/products/IMG-20261228-WA0139.jpg",
    "images": [
      "/products/IMG-20261228-WA0139.jpg",
      "/products/IMG-20261228-WA0140.jpg",
      "/products/IMG-20261228-WA0141.jpg",
      "/products/IMG-20261228-WA0142.jpg",
      "/products/IMG-20261228-WA0143.jpg",
      "/products/IMG-20261228-WA0144.jpg",
      "/products/IMG-20261228-WA0145.jpg"
    ],
    "description": "Sabana Diseño Americano Torero Premiun Full 2plaza 200x 230cm 140x200+40cm 50 X 70cm. Características: 1 SABANA SUPERIOR, 1 SABANA AJUSTABLE, 2 FUNDAS DE ALMOHADAS.",
    "specs": [
      "1 SABANA SUPERIOR",
      "1 SABANA AJUSTABLE",
      "2 FUNDAS DE ALMOHADAS"
    ]
  },
  {
    "id": "img-20261228-wa0146",
    "title": "Cabina Para Uñas (led/uv · 48 Wt)",
    "category": "belleza",
    "costPrice": 18800,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 104,
    "sold": "+185 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 11,
    "image": "/products/IMG-20261228-WA0146.jpg",
    "images": [
      "/products/IMG-20261228-WA0146.jpg"
    ],
    "description": "Cabina Para Uñas (led/uv · 48 Wt). Características: LED/UV, 48 WT.",
    "specs": [
      "LED/UV",
      "48 WT"
    ]
  },
  {
    "id": "img-20261228-wa0150",
    "title": "Foco Camara",
    "category": "tecnologia",
    "costPrice": 21000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 121,
    "sold": "+20 vendidos",
    "badge": "REINGRESO",
    "condition": "Nuevo",
    "stock": 14,
    "image": "/products/IMG-20261228-WA0150.jpg",
    "images": [
      "/products/IMG-20261228-WA0150.jpg"
    ],
    "description": "Foco Camara — Producto nuevo disponible para entrega inmediata o envío.",
    "specs": []
  },
  {
    "id": "img-20261228-wa0151",
    "title": "Kit Peluquera (planchita · Buclera)",
    "category": "belleza",
    "costPrice": 26500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 138,
    "sold": "+35 vendidos",
    "badge": "REINGRESO",
    "condition": "Nuevo",
    "stock": 17,
    "image": "/products/IMG-20261228-WA0151.jpg",
    "images": [
      "/products/IMG-20261228-WA0151.jpg"
    ],
    "description": "Kit Peluquera (planchita · Buclera). Características: PLANCHITA, BUCLERA, PEINE, 450°.",
    "specs": [
      "PLANCHITA",
      "BUCLERA",
      "PEINE",
      "450°"
    ]
  },
  {
    "id": "img-20261228-wa0153",
    "title": "Planchita (luo · 950°)",
    "category": "belleza",
    "costPrice": 13000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 35,
    "sold": "+50 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 20,
    "image": "/products/IMG-20261228-WA0153.jpg",
    "images": [
      "/products/IMG-20261228-WA0153.jpg"
    ],
    "description": "Planchita (luo · 950°). Características: LUO, 950°.",
    "specs": [
      "LUO",
      "950°"
    ]
  },
  {
    "id": "obed-img-20261226-wa0006",
    "title": "Set de 3 Moldes para Torta Desmontables (24, 26 y 28 cm)",
    "category": "bazar",
    "costPrice": 14500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 52,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 23,
    "image": "/products/obed_IMG-20261226-WA0006.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0006.jpg"
    ],
    "description": "Set de 3 Moldes para Torta Desmontables (24, 26 y 28 cm). Características: 3 medidas: 24, 26 y 28 cm, Antiadherentes.",
    "specs": [
      "3 medidas: 24, 26 y 28 cm",
      "Antiadherentes"
    ]
  },
  {
    "id": "obed-img-20261226-wa0009",
    "title": "Planchita de Cabello Digital 450°F",
    "category": "belleza",
    "costPrice": 16000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 69,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 26,
    "image": "/products/obed_IMG-20261226-WA0009.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0009.jpg"
    ],
    "description": "Planchita de Cabello Digital 450°F. Características: Temperatura hasta 450°F, Display LED digital.",
    "specs": [
      "Temperatura hasta 450°F",
      "Display LED digital"
    ]
  },
  {
    "id": "obed-img-20261226-wa0010",
    "title": "Cepillo Secador Alisador Dinax",
    "category": "belleza",
    "costPrice": 13000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 86,
    "sold": "+95 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 29,
    "image": "/products/obed_IMG-20261226-WA0010.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0010.jpg"
    ],
    "description": "Cepillo Secador Alisador Dinax. Características: Seca, alisa y da volumen, Cerdas mixtas.",
    "specs": [
      "Seca, alisa y da volumen",
      "Cerdas mixtas"
    ]
  },
  {
    "id": "obed-img-20261226-wa0011",
    "title": "Reposera Plegable Reforzada Apoyabrazos de Madera",
    "category": "hogar",
    "costPrice": 27000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 103,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 12,
    "image": "/products/obed_IMG-20261226-WA0011.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0011.jpg"
    ],
    "description": "Reposera Plegable Reforzada Apoyabrazos de Madera. Características: Estructura reforzada, Apoyabrazos de madera.",
    "specs": [
      "Estructura reforzada",
      "Apoyabrazos de madera"
    ]
  },
  {
    "id": "obed-img-20261226-wa0012",
    "title": "Anafe Eléctrico Doble Hornalla MAST 2000W",
    "category": "bazar",
    "costPrice": 26000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 120,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 15,
    "image": "/products/obed_IMG-20261226-WA0012.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0012.jpg"
    ],
    "description": "Anafe Eléctrico Doble Hornalla MAST 2000W. Características: Potencia 2000W, 2 hornallas espiral regulables.",
    "specs": [
      "Potencia 2000W",
      "2 hornallas espiral regulables"
    ]
  },
  {
    "id": "obed-img-20261226-wa0013",
    "title": "Aspiradora Portátil Inalámbrica DFO",
    "category": "hogar",
    "costPrice": 10500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 137,
    "sold": "+140 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 18,
    "image": "/products/obed_IMG-20261226-WA0013.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0013.jpg"
    ],
    "description": "Aspiradora Portátil Inalámbrica DFO. Características: Función soplado y aspirado, Carga USB.",
    "specs": [
      "Función soplado y aspirado",
      "Carga USB"
    ]
  },
  {
    "id": "obed-img-20261226-wa0014",
    "title": "Multímetro Digital INGCO DM360011 CAT III 600V",
    "category": "herramientas",
    "costPrice": 22000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 34,
    "sold": "+155 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 21,
    "image": "/products/obed_IMG-20261226-WA0014.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0014.jpg"
    ],
    "description": "Multímetro Digital INGCO DM360011 CAT III 600V. Características: 2000 cuentas, Incluye puntas de prueba y pilas.",
    "specs": [
      "2000 cuentas",
      "Incluye puntas de prueba y pilas"
    ]
  },
  {
    "id": "obed-img-20261226-wa0015",
    "title": "Anafe a Gas Chamalux Luana 4 Hornallas Vidrio Templado",
    "category": "electro",
    "costPrice": 130000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 51,
    "sold": "+170 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 24,
    "image": "/products/obed_IMG-20261226-WA0015.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0015.jpg"
    ],
    "description": "Anafe a Gas Chamalux Luana 4 Hornallas Vidrio Templado. Características: 4 hornallas, Mesada de vidrio templado negro.",
    "specs": [
      "4 hornallas",
      "Mesada de vidrio templado negro"
    ]
  },
  {
    "id": "obed-img-20261226-wa0016",
    "title": "Mini Cámara de Seguridad WiFi Dinax Link",
    "category": "tecnologia",
    "costPrice": 13000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 68,
    "sold": "+185 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 27,
    "image": "/products/obed_IMG-20261226-WA0016.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0016.jpg"
    ],
    "description": "Mini Cámara de Seguridad WiFi Dinax Link. Características: Conexión WiFi, Visión nocturna.",
    "specs": [
      "Conexión WiFi",
      "Visión nocturna"
    ]
  },
  {
    "id": "obed-img-20261226-wa0017",
    "title": "Torre de Sonido Ken Brown Boom 10 Bluetooth LED",
    "category": "tecnologia",
    "costPrice": 280000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 85,
    "sold": "+20 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 10,
    "image": "/products/obed_IMG-20261226-WA0017.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0017.jpg"
    ],
    "description": "Torre de Sonido Ken Brown Boom 10 Bluetooth LED. Características: Batería 12V 4500mAh, Entrada guitarra y micrófono, TWS.",
    "specs": [
      "Batería 12V 4500mAh",
      "Entrada guitarra y micrófono, TWS"
    ]
  },
  {
    "id": "obed-img-20261226-wa0018",
    "title": "Set Utensilios de Cocina Silicona + Cuchillos + Tabla 19 Piezas",
    "category": "bazar",
    "costPrice": 29000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 102,
    "sold": "+35 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 13,
    "image": "/products/obed_IMG-20261226-WA0018.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0018.jpg"
    ],
    "description": "Set Utensilios de Cocina Silicona + Cuchillos + Tabla 19 Piezas. Características: 19 piezas con mango de madera, Incluye tabla y cuchillos.",
    "specs": [
      "19 piezas con mango de madera",
      "Incluye tabla y cuchillos"
    ]
  },
  {
    "id": "obed-img-20261226-wa0019",
    "title": "Secador de Pelo Profesional Suono 2000W",
    "category": "belleza",
    "costPrice": 18500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 119,
    "sold": "+50 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 16,
    "image": "/products/obed_IMG-20261226-WA0019.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0019.jpg"
    ],
    "description": "Secador de Pelo Profesional Suono 2000W. Características: Potencia 2000W, Incluye difusor, boquilla y 2 peines.",
    "specs": [
      "Potencia 2000W",
      "Incluye difusor, boquilla y 2 peines"
    ]
  },
  {
    "id": "obed-img-20261226-wa0020",
    "title": "Ventilador de Techo LED Retráctil con Control Remoto",
    "category": "hogar",
    "costPrice": 81999,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 136,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 19,
    "image": "/products/obed_IMG-20261226-WA0020.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0020.jpg"
    ],
    "description": "Ventilador de Techo LED Retráctil con Control Remoto. Características: Aspas retráctiles transparentes, Luz LED 3 tonos + control remoto.",
    "specs": [
      "Aspas retráctiles transparentes",
      "Luz LED 3 tonos + control remoto"
    ]
  },
  {
    "id": "obed-img-20261226-wa0023",
    "title": "Taladro Atornillador Inalámbrico 20V + 2 Baterías + Maletín",
    "category": "herramientas",
    "costPrice": 51000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 33,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 22,
    "image": "/products/obed_IMG-20261226-WA0023.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0023.jpg"
    ],
    "description": "Taladro Atornillador Inalámbrico 20V + 2 Baterías + Maletín. Características: 20V con 2 baterías de litio, Incluye brocas, puntas, dados y maletín.",
    "specs": [
      "20V con 2 baterías de litio",
      "Incluye brocas, puntas, dados y maletín"
    ]
  },
  {
    "id": "obed-img-20261226-wa0024",
    "title": "Silla de Camping Plegable con Apoyabrazos y Posavasos",
    "category": "hogar",
    "costPrice": 19000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 50,
    "sold": "+95 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 25,
    "image": "/products/obed_IMG-20261226-WA0024.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0024.jpg"
    ],
    "description": "Silla de Camping Plegable con Apoyabrazos y Posavasos. Características: Estructura metálica plegable, Posavasos integrado.",
    "specs": [
      "Estructura metálica plegable",
      "Posavasos integrado"
    ]
  },
  {
    "id": "obed-img-20261226-wa0034",
    "title": "Pava Hervidora Eléctrica MAST Acero Inoxidable 2L",
    "category": "bazar",
    "costPrice": 11900,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 67,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 28,
    "image": "/products/obed_IMG-20261226-WA0034.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0034.jpg"
    ],
    "description": "Pava Hervidora Eléctrica MAST Acero Inoxidable 2L. Características: Capacidad 2 litros, Cuerpo de acero inoxidable.",
    "specs": [
      "Capacidad 2 litros",
      "Cuerpo de acero inoxidable"
    ]
  },
  {
    "id": "obed-img-20261226-wa0035",
    "title": "Sillón Director / Reposera Plegable Tejida",
    "category": "hogar",
    "costPrice": 27000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 84,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 11,
    "image": "/products/obed_IMG-20261226-WA0035.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0035.jpg"
    ],
    "description": "Sillón Director / Reposera Plegable Tejida. Características: Cinta tejida reforzada, Apoyabrazos de madera.",
    "specs": [
      "Cinta tejida reforzada",
      "Apoyabrazos de madera"
    ]
  },
  {
    "id": "obed-img-20261226-wa0036",
    "title": "Desmalezadora a Gasolina Energy 52cc 1450W",
    "category": "herramientas",
    "costPrice": 125000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 101,
    "sold": "+140 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 14,
    "image": "/products/obed_IMG-20261226-WA0036.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0036.jpg"
    ],
    "description": "Desmalezadora a Gasolina Energy 52cc 1450W. Características: Motor 52cc 1.45kW, Incluye arnés y accesorios.",
    "specs": [
      "Motor 52cc 1.45kW",
      "Incluye arnés y accesorios"
    ]
  },
  {
    "id": "obed-img-20261226-wa0038",
    "title": "Máquina de Donas Eléctrica Dinax",
    "category": "bazar",
    "costPrice": 23000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 118,
    "sold": "+155 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 17,
    "image": "/products/obed_IMG-20261226-WA0038.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0038.jpg"
    ],
    "description": "Máquina de Donas Eléctrica Dinax. Características: Placas antiadherentes, Cocción rápida.",
    "specs": [
      "Placas antiadherentes",
      "Cocción rápida"
    ]
  },
  {
    "id": "obed-img-20261226-wa0039",
    "title": "Combo Cuidado Personal 3 en 1 Dinax Style",
    "category": "belleza",
    "costPrice": 58000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 135,
    "sold": "+170 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 20,
    "image": "/products/obed_IMG-20261226-WA0039.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0039.jpg"
    ],
    "description": "Combo Cuidado Personal 3 en 1 Dinax Style. Características: 1 afeitadora USB, 2 cortadoras de cabello profesionales USB.",
    "specs": [
      "1 afeitadora USB",
      "2 cortadoras de cabello profesionales USB"
    ]
  },
  {
    "id": "obed-img-20261226-wa0041",
    "title": "Fábrica Raviolera + Cortante de Pastas Waggs",
    "category": "bazar",
    "costPrice": 22000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 32,
    "sold": "+185 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 23,
    "image": "/products/obed_IMG-20261226-WA0041.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0041.jpg"
    ],
    "description": "Fábrica Raviolera + Cortante de Pastas Waggs. Características: Acero inoxidable, Incluye cortante de pastas.",
    "specs": [
      "Acero inoxidable",
      "Incluye cortante de pastas"
    ]
  },
  {
    "id": "obed-img-20261226-wa0042",
    "title": "Dispenser Automático de Agua USB",
    "category": "bazar",
    "costPrice": 8900,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 49,
    "sold": "+20 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 26,
    "image": "/products/obed_IMG-20261226-WA0042.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0042.jpg"
    ],
    "description": "Dispenser Automático de Agua USB. Características: Carga USB-C, Manguera de silicona.",
    "specs": [
      "Carga USB-C",
      "Manguera de silicona"
    ]
  },
  {
    "id": "obed-img-20261226-wa0043",
    "title": "Sierra Caladora Profesional Salkor 800W SKPR8000",
    "category": "herramientas",
    "costPrice": 46000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 66,
    "sold": "+35 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 29,
    "image": "/products/obed_IMG-20261226-WA0043.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0043.jpg"
    ],
    "description": "Sierra Caladora Profesional Salkor 800W SKPR8000. Características: 800W velocidad variable, 4 posiciones pendulares, base aluminio.",
    "specs": [
      "800W velocidad variable",
      "4 posiciones pendulares, base aluminio"
    ]
  },
  {
    "id": "obed-img-20261226-wa0045",
    "title": "Caja de Herramientas Profesional 46 Piezas 1/4\"",
    "category": "herramientas",
    "costPrice": 12800,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 83,
    "sold": "+50 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 12,
    "image": "/products/obed_IMG-20261226-WA0045.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0045.jpg"
    ],
    "description": "Caja de Herramientas Profesional 46 Piezas 1/4\". Características: 46 piezas cromo vanadio, Llave crique, tubos y puntas.",
    "specs": [
      "46 piezas cromo vanadio",
      "Llave crique, tubos y puntas"
    ]
  },
  {
    "id": "obed-img-20261226-wa0047",
    "title": "Juego de 3 Sartenes Antiadherentes Tramontina Linz",
    "category": "bazar",
    "costPrice": 25000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 100,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 15,
    "image": "/products/obed_IMG-20261226-WA0047.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0047.jpg"
    ],
    "description": "Juego de 3 Sartenes Antiadherentes Tramontina Linz. Características: 3 piezas Starflon Max, Mango baquelita antitérmico.",
    "specs": [
      "3 piezas Starflon Max",
      "Mango baquelita antitérmico"
    ]
  },
  {
    "id": "obed-img-20261226-wa0048",
    "title": "Juego Mesa Plegable + 2 Sillas Símil Madera",
    "category": "hogar",
    "costPrice": 65000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 117,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 18,
    "image": "/products/obed_IMG-20261226-WA0048.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0048.jpg"
    ],
    "description": "Juego Mesa Plegable + 2 Sillas Símil Madera. Características: Mesa + 2 sillas plegables, Estructura metálica liviana.",
    "specs": [
      "Mesa + 2 sillas plegables",
      "Estructura metálica liviana"
    ]
  },
  {
    "id": "obed-img-20261226-wa0050",
    "title": "Bordeadora Eléctrica Petri P-35",
    "category": "herramientas",
    "costPrice": 58000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 134,
    "sold": "+95 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 21,
    "image": "/products/obed_IMG-20261226-WA0050.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0050.jpg"
    ],
    "description": "Bordeadora Eléctrica Petri P-35. Características: Industria Argentina, Empuñadura ergonómica.",
    "specs": [
      "Industria Argentina",
      "Empuñadura ergonómica"
    ]
  },
  {
    "id": "obed-img-20261226-wa0075",
    "title": "Lavarropas Semiautomático Drean 5 kg",
    "category": "electro",
    "costPrice": 158000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 31,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 24,
    "image": "/products/obed_IMG-20261226-WA0075.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0075.jpg"
    ],
    "description": "Lavarropas Semiautomático Drean 5 kg. Características: Capacidad 5 kg, 7 programas de lavado.",
    "specs": [
      "Capacidad 5 kg",
      "7 programas de lavado"
    ]
  },
  {
    "id": "obed-img-20261226-wa0076",
    "title": "Smart TV RCA 40 Pulgadas Full HD",
    "category": "electro",
    "costPrice": 344000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 48,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 27,
    "image": "/products/obed_IMG-20261226-WA0076.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0076.jpg"
    ],
    "description": "Smart TV RCA 40 Pulgadas Full HD. Características: Pantalla 40 pulgadas, Google TV / Apps integradas.",
    "specs": [
      "Pantalla 40 pulgadas",
      "Google TV / Apps integradas"
    ]
  },
  {
    "id": "obed-img-20261226-wa0077",
    "title": "Desmalezadora Naftera Lüsqtoff LD52-7 52cc",
    "category": "herramientas",
    "costPrice": 146000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 65,
    "sold": "+140 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 10,
    "image": "/products/obed_IMG-20261226-WA0077.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0077.jpg"
    ],
    "description": "Desmalezadora Naftera Lüsqtoff LD52-7 52cc. Características: Motor 52cc, Uso intensivo.",
    "specs": [
      "Motor 52cc",
      "Uso intensivo"
    ]
  },
  {
    "id": "obed-img-20261226-wa0078",
    "title": "Bicicleta Infantil Rosa Rodado 12 con Rueditas",
    "category": "rodados",
    "costPrice": 68000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 82,
    "sold": "+155 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 13,
    "image": "/products/obed_IMG-20261226-WA0078.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0078.jpg"
    ],
    "description": "Bicicleta Infantil Rosa Rodado 12 con Rueditas. Características: Rodado 12 con rueditas, Incluye canasto.",
    "specs": [
      "Rodado 12 con rueditas",
      "Incluye canasto"
    ]
  },
  {
    "id": "obed-img-20261226-wa0079",
    "title": "Bicicleta Infantil Fireman Rodado 12 con Rueditas",
    "category": "rodados",
    "costPrice": 68000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 99,
    "sold": "+170 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 16,
    "image": "/products/obed_IMG-20261226-WA0079.jpg",
    "images": [
      "/products/obed_IMG-20261226-WA0079.jpg"
    ],
    "description": "Bicicleta Infantil Fireman Rodado 12 con Rueditas. Características: Rodado 12 con rueditas, Canasto delantero.",
    "specs": [
      "Rodado 12 con rueditas",
      "Canasto delantero"
    ]
  },
  {
    "id": "obed-img-20261228-wa0022",
    "title": "Bicicleta Mountain Bike Tigris Rodado 29",
    "category": "rodados",
    "costPrice": 230000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 116,
    "sold": "+185 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 19,
    "image": "/products/obed_IMG-20261228-WA0022.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0022.jpg"
    ],
    "description": "Bicicleta Mountain Bike Tigris Rodado 29. Características: Rodado 29, Frenos a disco y suspensión delantera.",
    "specs": [
      "Rodado 29",
      "Frenos a disco y suspensión delantera"
    ]
  },
  {
    "id": "obed-img-20261228-wa0028",
    "title": "Torno Eléctrico para Uñas Salon Nails",
    "category": "belleza",
    "costPrice": 19000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 133,
    "sold": "+20 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 22,
    "image": "/products/obed_IMG-20261228-WA0028.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0028.jpg"
    ],
    "description": "Torno Eléctrico para Uñas Salon Nails. Características: Recargable, Incluye set de fresas y limas.",
    "specs": [
      "Recargable",
      "Incluye set de fresas y limas"
    ]
  },
  {
    "id": "obed-img-20261228-wa0029",
    "title": "Secador de Pelo Alta Velocidad",
    "category": "belleza",
    "costPrice": 14500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 30,
    "sold": "+35 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 25,
    "image": "/products/obed_IMG-20261228-WA0029.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0029.jpg"
    ],
    "description": "Secador de Pelo Alta Velocidad. Características: Motor alta velocidad, Incluye boquilla concentradora.",
    "specs": [
      "Motor alta velocidad",
      "Incluye boquilla concentradora"
    ]
  },
  {
    "id": "obed-img-20261228-wa0030",
    "title": "Máquina de Algodón de Azúcar OM",
    "category": "bazar",
    "costPrice": 50000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 47,
    "sold": "+50 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 28,
    "image": "/products/obed_IMG-20261228-WA0030.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0030.jpg"
    ],
    "description": "Máquina de Algodón de Azúcar OM. Características: Ideal para eventos y hogar, Incluye cuchara medidora.",
    "specs": [
      "Ideal para eventos y hogar",
      "Incluye cuchara medidora"
    ]
  },
  {
    "id": "obed-img-20261228-wa0031",
    "title": "Máquina de Coser OM SM-505 12 Puntadas",
    "category": "hogar",
    "costPrice": 55000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 64,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 11,
    "image": "/products/obed_IMG-20261228-WA0031.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0031.jpg"
    ],
    "description": "Máquina de Coser OM SM-505 12 Puntadas. Características: 12 tipos de puntadas, Incluye pedal y accesorios.",
    "specs": [
      "12 tipos de puntadas",
      "Incluye pedal y accesorios"
    ]
  },
  {
    "id": "obed-img-20261228-wa0032",
    "title": "Pistola Aplicadora de Silicona Lüsqtoff PASL22-8",
    "category": "herramientas",
    "costPrice": 8500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 81,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 14,
    "image": "/products/obed_IMG-20261228-WA0032.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0032.jpg"
    ],
    "description": "Pistola Aplicadora de Silicona Lüsqtoff PASL22-8. Características: Estructura metálica reforzada.",
    "specs": [
      "Estructura metálica reforzada"
    ]
  },
  {
    "id": "obed-img-20261228-wa0033",
    "title": "Cortapelo 3 en 1 Pro Recargable OM-7213",
    "category": "belleza",
    "costPrice": 20000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 98,
    "sold": "+95 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 17,
    "image": "/products/obed_IMG-20261228-WA0033.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0033.jpg"
    ],
    "description": "Cortapelo 3 en 1 Pro Recargable OM-7213. Características: Pelo, barba y nariz, Batería recargable.",
    "specs": [
      "Pelo, barba y nariz",
      "Batería recargable"
    ]
  },
  {
    "id": "obed-img-20261228-wa0034",
    "title": "Cortapelo Profesional Dragón 805 Pantalla Digital",
    "category": "belleza",
    "costPrice": 13500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 115,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 20,
    "image": "/products/obed_IMG-20261228-WA0034.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0034.jpg"
    ],
    "description": "Cortapelo Profesional Dragón 805 Pantalla Digital. Características: Pantalla LED de batería, Carga USB-C, 120 min autonomía.",
    "specs": [
      "Pantalla LED de batería",
      "Carga USB-C, 120 min autonomía"
    ]
  },
  {
    "id": "obed-img-20261228-wa0035",
    "title": "Cables de Arranque Puente Batería 800AMP con Bolso",
    "category": "herramientas",
    "costPrice": 13500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 132,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 23,
    "image": "/products/obed_IMG-20261228-WA0035.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0035.jpg"
    ],
    "description": "Cables de Arranque Puente Batería 800AMP con Bolso. Características: Capacidad 800AMP, Incluye bolso de transporte.",
    "specs": [
      "Capacidad 800AMP",
      "Incluye bolso de transporte"
    ]
  },
  {
    "id": "obed-img-20261228-wa0036",
    "title": "Parlante Portátil X-2652 Bluetooth",
    "category": "tecnologia",
    "costPrice": 15500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 29,
    "sold": "+140 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 26,
    "image": "/products/obed_IMG-20261228-WA0036.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0036.jpg"
    ],
    "description": "Parlante Portátil X-2652 Bluetooth. Características: Conexión Bluetooth, Carga USB-C.",
    "specs": [
      "Conexión Bluetooth",
      "Carga USB-C"
    ]
  },
  {
    "id": "obed-img-20261228-wa0037",
    "title": "Cortapelo Trimmer Vintage T9 Profesional",
    "category": "belleza",
    "costPrice": 8909,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 46,
    "sold": "+155 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 29,
    "image": "/products/obed_IMG-20261228-WA0037.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0037.jpg"
    ],
    "description": "Cortapelo Trimmer Vintage T9 Profesional. Características: Cuerpo metálico grabado, Carga USB + peines.",
    "specs": [
      "Cuerpo metálico grabado",
      "Carga USB + peines"
    ]
  },
  {
    "id": "obed-img-20261228-wa0038",
    "title": "Bolso Térmico Conservadora Portátil",
    "category": "termos",
    "costPrice": 12500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 63,
    "sold": "+170 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 12,
    "image": "/products/obed_IMG-20261228-WA0038.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0038.jpg"
    ],
    "description": "Bolso Térmico Conservadora Portátil. Características: Interior térmico aislante, Correa regulable.",
    "specs": [
      "Interior térmico aislante",
      "Correa regulable"
    ]
  },
  {
    "id": "obed-img-20261228-wa0039",
    "title": "Botitas Cortas Mujer Beige con Dije",
    "category": "calzado",
    "costPrice": 15000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 80,
    "sold": "+185 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 15,
    "image": "/products/obed_IMG-20261228-WA0039.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0039.jpg"
    ],
    "description": "Botitas Cortas Mujer Beige con Dije. Características: Cierre lateral, Base track antideslizante.",
    "specs": [
      "Cierre lateral",
      "Base track antideslizante"
    ]
  },
  {
    "id": "obed-img-20261228-wa0040",
    "title": "Mini Proyector LED Portátil con Control Remoto",
    "category": "tecnologia",
    "costPrice": 60000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 97,
    "sold": "+20 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 18,
    "image": "/products/obed_IMG-20261228-WA0040.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0040.jpg"
    ],
    "description": "Mini Proyector LED Portátil con Control Remoto. Características: Soporte giratorio 180°, Incluye control remoto y fuente.",
    "specs": [
      "Soporte giratorio 180°",
      "Incluye control remoto y fuente"
    ]
  },
  {
    "id": "obed-img-20261228-wa0042",
    "title": "Depiladora Multifunción 4 en 1 OM-6055",
    "category": "belleza",
    "costPrice": 13500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 114,
    "sold": "+35 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 21,
    "image": "/products/obed_IMG-20261228-WA0042.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0042.jpg"
    ],
    "description": "Depiladora Multifunción 4 en 1 OM-6055. Características: 4 cabezales intercambiables, Carga USB.",
    "specs": [
      "4 cabezales intercambiables",
      "Carga USB"
    ]
  },
  {
    "id": "obed-img-20261228-wa0043",
    "title": "Micrófono Dinámico Netmak con Cable",
    "category": "tecnologia",
    "costPrice": 18500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 131,
    "sold": "+50 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 24,
    "image": "/products/obed_IMG-20261228-WA0043.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0043.jpg"
    ],
    "description": "Micrófono Dinámico Netmak con Cable. Características: Interruptor ON/OFF, Incluye cable.",
    "specs": [
      "Interruptor ON/OFF",
      "Incluye cable"
    ]
  },
  {
    "id": "obed-img-20261228-wa0044",
    "title": "Cortador y Rallador de Verduras Multifunción 16 Piezas",
    "category": "bazar",
    "costPrice": 14500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 28,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 27,
    "image": "/products/obed_IMG-20261228-WA0044.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0044.jpg"
    ],
    "description": "Cortador y Rallador de Verduras Multifunción 16 Piezas. Características: 16 piezas intercambiables, Contenedor transparente.",
    "specs": [
      "16 piezas intercambiables",
      "Contenedor transparente"
    ]
  },
  {
    "id": "obed-img-20261228-wa0046",
    "title": "Parlante Radio Retro Bluetooth Portátil Verde",
    "category": "tecnologia",
    "costPrice": 15000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 45,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 10,
    "image": "/products/obed_IMG-20261228-WA0046.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0046.jpg"
    ],
    "description": "Parlante Radio Retro Bluetooth Portátil Verde. Características: Diseño retro con manija, Bluetooth + Radio FM.",
    "specs": [
      "Diseño retro con manija",
      "Bluetooth + Radio FM"
    ]
  },
  {
    "id": "obed-img-20261228-wa0049",
    "title": "Hidrolavadora Lüsqtoff HL1400-7 1400W",
    "category": "herramientas",
    "costPrice": 102000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 62,
    "sold": "+95 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 13,
    "image": "/products/obed_IMG-20261228-WA0049.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0049.jpg"
    ],
    "description": "Hidrolavadora Lüsqtoff HL1400-7 1400W. Características: Potencia 1400W, Incluye lanza, pistola y manguera.",
    "specs": [
      "Potencia 1400W",
      "Incluye lanza, pistola y manguera"
    ]
  },
  {
    "id": "obed-img-20261228-wa0050",
    "title": "Masajeador Facial y Cuello Antiarrugas LED ES-1081",
    "category": "belleza",
    "costPrice": 13500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 79,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 16,
    "image": "/products/obed_IMG-20261228-WA0050.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0050.jpg"
    ],
    "description": "Masajeador Facial y Cuello Antiarrugas LED ES-1081. Características: Luz pulsada LED, Reductor de arrugas.",
    "specs": [
      "Luz pulsada LED",
      "Reductor de arrugas"
    ]
  },
  {
    "id": "obed-img-20261228-wa0051",
    "title": "Mini Climatizador Enfriador de Aire Portátil USB-C",
    "category": "hogar",
    "costPrice": 24000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 96,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 19,
    "image": "/products/obed_IMG-20261228-WA0051.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0051.jpg"
    ],
    "description": "Mini Climatizador Enfriador de Aire Portátil USB-C. Características: Depósito de agua superior, Alimentación USB-C.",
    "specs": [
      "Depósito de agua superior",
      "Alimentación USB-C"
    ]
  },
  {
    "id": "obed-img-20261228-wa0052",
    "title": "Depiladora Femenina Recargable Lady Shaver",
    "category": "belleza",
    "costPrice": 13500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 113,
    "sold": "+140 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 22,
    "image": "/products/obed_IMG-20261228-WA0052.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0052.jpg"
    ],
    "description": "Depiladora Femenina Recargable Lady Shaver. Características: Doble hoja suave, Recargable por cable.",
    "specs": [
      "Doble hoja suave",
      "Recargable por cable"
    ]
  },
  {
    "id": "obed-img-20261228-wa0053",
    "title": "Perchero Porta Llaves Metálico \"Welcome\"",
    "category": "hogar",
    "costPrice": 5000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 130,
    "sold": "+155 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 25,
    "image": "/products/obed_IMG-20261228-WA0053.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0053.jpg"
    ],
    "description": "Perchero Porta Llaves Metálico \"Welcome\". Características: Metal negro, 7 ganchos.",
    "specs": [
      "Metal negro",
      "7 ganchos"
    ]
  },
  {
    "id": "obed-img-20261228-wa0054",
    "title": "Licuadora Portátil USB Recargable Doble Vaso",
    "category": "bazar",
    "costPrice": 14500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 27,
    "sold": "+170 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 28,
    "image": "/products/obed_IMG-20261228-WA0054.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0054.jpg"
    ],
    "description": "Licuadora Portátil USB Recargable Doble Vaso. Características: Incluye 2 vasos, Carga USB.",
    "specs": [
      "Incluye 2 vasos",
      "Carga USB"
    ]
  },
  {
    "id": "obed-img-20261228-wa0055",
    "title": "Tenaza Pinza Profesional Atlas",
    "category": "herramientas",
    "costPrice": 2000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 44,
    "sold": "+185 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 11,
    "image": "/products/obed_IMG-20261228-WA0055.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0055.jpg"
    ],
    "description": "Tenaza Pinza Profesional Atlas. Características: Cromo vanadio, Mango ergonómico.",
    "specs": [
      "Cromo vanadio",
      "Mango ergonómico"
    ]
  },
  {
    "id": "obed-img-20261228-wa0056",
    "title": "Botas Altas Mujer Marrón con Hebilla y Taco",
    "category": "calzado",
    "costPrice": 30000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 61,
    "sold": "+20 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 14,
    "image": "/products/obed_IMG-20261228-WA0056.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0056.jpg"
    ],
    "description": "Botas Altas Mujer Marrón con Hebilla y Taco. Características: Cierre lateral completo, Taco bloque.",
    "specs": [
      "Cierre lateral completo",
      "Taco bloque"
    ]
  },
  {
    "id": "obed-img-20261228-wa0057",
    "title": "Batidora de Mano Luma Bella 7 Velocidades 180W",
    "category": "bazar",
    "costPrice": 20000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 78,
    "sold": "+35 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 17,
    "image": "/products/obed_IMG-20261228-WA0057.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0057.jpg"
    ],
    "description": "Batidora de Mano Luma Bella 7 Velocidades 180W. Características: 7 velocidades, 180W, Incluye batidores y amasadores.",
    "specs": [
      "7 velocidades, 180W",
      "Incluye batidores y amasadores"
    ]
  },
  {
    "id": "obed-img-20261228-wa0058",
    "title": "Mini Parlante Bluetooth RGB Greatnice GTS-1468",
    "category": "tecnologia",
    "costPrice": 13500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 95,
    "sold": "+50 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 20,
    "image": "/products/obed_IMG-20261228-WA0058.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0058.jpg"
    ],
    "description": "Mini Parlante Bluetooth RGB Greatnice GTS-1468. Características: Anillo de luz RGB, Correa de transporte.",
    "specs": [
      "Anillo de luz RGB",
      "Correa de transporte"
    ]
  },
  {
    "id": "obed-img-20261228-wa0059",
    "title": "Botinetas Mujer Marrón Taco Fino con Hebillas",
    "category": "calzado",
    "costPrice": 25000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 112,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 23,
    "image": "/products/obed_IMG-20261228-WA0059.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0059.jpg"
    ],
    "description": "Botinetas Mujer Marrón Taco Fino con Hebillas. Características: Doble hebilla metálica, Cierre lateral.",
    "specs": [
      "Doble hebilla metálica",
      "Cierre lateral"
    ]
  },
  {
    "id": "obed-img-20261228-wa0060",
    "title": "Horno Eléctrico Lüsqtoff 45 Litros",
    "category": "electro",
    "costPrice": 128000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 129,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 26,
    "image": "/products/obed_IMG-20261228-WA0060.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0060.jpg"
    ],
    "description": "Horno Eléctrico Lüsqtoff 45 Litros. Características: Capacidad 45 litros, Control de temperatura y timer.",
    "specs": [
      "Capacidad 45 litros",
      "Control de temperatura y timer"
    ]
  },
  {
    "id": "obed-img-20261228-wa0061",
    "title": "Hidrolavadora Portátil Inalámbrica a Batería",
    "category": "herramientas",
    "costPrice": 49000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 26,
    "sold": "+95 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 29,
    "image": "/products/obed_IMG-20261228-WA0061.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0061.jpg"
    ],
    "description": "Hidrolavadora Portátil Inalámbrica a Batería. Características: Inalámbrica con batería, Incluye manguera, filtro y rociador.",
    "specs": [
      "Inalámbrica con batería",
      "Incluye manguera, filtro y rociador"
    ]
  },
  {
    "id": "obed-img-20261228-wa0062",
    "title": "Microondas Tramontina Digital 28 Litros",
    "category": "electro",
    "costPrice": 169000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 43,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 12,
    "image": "/products/obed_IMG-20261228-WA0062.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0062.jpg"
    ],
    "description": "Microondas Tramontina Digital 28 Litros. Características: Capacidad 28 litros, Panel digital con cocción rápida.",
    "specs": [
      "Capacidad 28 litros",
      "Panel digital con cocción rápida"
    ]
  },
  {
    "id": "obed-img-20261228-wa0071",
    "title": "Afeitadora Eléctrica Rotativa Dinax Style 3 Cabezales",
    "category": "belleza",
    "costPrice": 13500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 60,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 15,
    "image": "/products/obed_IMG-20261228-WA0071.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0071.jpg"
    ],
    "description": "Afeitadora Eléctrica Rotativa Dinax Style 3 Cabezales. Características: 3 cabezales flotantes, Recargable.",
    "specs": [
      "3 cabezales flotantes",
      "Recargable"
    ]
  },
  {
    "id": "obed-img-20261228-wa0072",
    "title": "Parlante Portátil Bluetooth con Linterna LED Lateral",
    "category": "tecnologia",
    "costPrice": 18500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 77,
    "sold": "+140 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 18,
    "image": "/products/obed_IMG-20261228-WA0072.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0072.jpg"
    ],
    "description": "Parlante Portátil Bluetooth con Linterna LED Lateral. Características: Linterna integrada, Manija rígida de transporte.",
    "specs": [
      "Linterna integrada",
      "Manija rígida de transporte"
    ]
  },
  {
    "id": "obed-img-20261228-wa0073",
    "title": "Comedero Bebedero Doble Elevado para Mascotas Sweetheart",
    "category": "mascotas",
    "costPrice": 12900,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 94,
    "sold": "+155 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 21,
    "image": "/products/obed_IMG-20261228-WA0073.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0073.jpg"
    ],
    "description": "Comedero Bebedero Doble Elevado para Mascotas Sweetheart. Características: 2 bowls de acero inoxidable, Base elevada.",
    "specs": [
      "2 bowls de acero inoxidable",
      "Base elevada"
    ]
  },
  {
    "id": "obed-img-20261228-wa0077",
    "title": "Timbre Inalámbrico Inteligente a Control Remoto",
    "category": "hogar",
    "costPrice": 9000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 111,
    "sold": "+170 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 24,
    "image": "/products/obed_IMG-20261228-WA0077.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0077.jpg"
    ],
    "description": "Timbre Inalámbrico Inteligente a Control Remoto. Características: Fácil instalación sin cables.",
    "specs": [
      "Fácil instalación sin cables"
    ]
  },
  {
    "id": "obed-img-20261228-wa0081",
    "title": "Heladera con Freezer Drean",
    "category": "electro",
    "costPrice": 600000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 128,
    "sold": "+185 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 27,
    "image": "/products/obed_IMG-20261228-WA0081.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0081.jpg"
    ],
    "description": "Heladera con Freezer Drean. Características: Doble puerta con freezer superior.",
    "specs": [
      "Doble puerta con freezer superior"
    ]
  },
  {
    "id": "obed-img-20261228-wa0083",
    "title": "Hidrolavadora Eléctrica Trent",
    "category": "herramientas",
    "costPrice": 84000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 25,
    "sold": "+20 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 10,
    "image": "/products/obed_IMG-20261228-WA0083.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0083.jpg"
    ],
    "description": "Hidrolavadora Eléctrica Trent. Características: Incluye rociador de espuma y lanza.",
    "specs": [
      "Incluye rociador de espuma y lanza"
    ]
  },
  {
    "id": "obed-img-20261228-wa0084",
    "title": "Freezer Horizontal Enova 300 Litros",
    "category": "electro",
    "costPrice": 650000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 42,
    "sold": "+35 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 13,
    "image": "/products/obed_IMG-20261228-WA0084.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0084.jpg"
    ],
    "description": "Freezer Horizontal Enova 300 Litros. Características: Capacidad 300 litros, Ruedas de traslado.",
    "specs": [
      "Capacidad 300 litros",
      "Ruedas de traslado"
    ]
  },
  {
    "id": "obed-img-20261228-wa0085",
    "title": "Bicicleta Paseo Dama Rodado 26 con Canasto",
    "category": "rodados",
    "costPrice": 181000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 59,
    "sold": "+50 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 16,
    "image": "/products/obed_IMG-20261228-WA0085.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0085.jpg"
    ],
    "description": "Bicicleta Paseo Dama Rodado 26 con Canasto. Características: Rodado 26 cuadro M hierro, Canasto y portaequipaje.",
    "specs": [
      "Rodado 26 cuadro M hierro",
      "Canasto y portaequipaje"
    ]
  },
  {
    "id": "obed-img-20261228-wa0088",
    "title": "Bicicleta Infantil Hot Wheels Rodado 16 Benotto",
    "category": "rodados",
    "costPrice": 200000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 76,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 19,
    "image": "/products/obed_IMG-20261228-WA0088.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0088.jpg"
    ],
    "description": "Bicicleta Infantil Hot Wheels Rodado 16 Benotto. Características: Rodado 16, Edad recomendada +5 años.",
    "specs": [
      "Rodado 16",
      "Edad recomendada +5 años"
    ]
  },
  {
    "id": "obed-img-20261228-wa0089",
    "title": "Mesa Plegable Portátil para Notebook / Desayuno",
    "category": "hogar",
    "costPrice": 13500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 93,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 22,
    "image": "/products/obed_IMG-20261228-WA0089.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0089.jpg"
    ],
    "description": "Mesa Plegable Portátil para Notebook / Desayuno. Características: Ranura para tablet/celular, Patas plegables.",
    "specs": [
      "Ranura para tablet/celular",
      "Patas plegables"
    ]
  },
  {
    "id": "obed-img-20261228-wa0090",
    "title": "Bolso Transportador Mochila Cápsula para Mascotas",
    "category": "mascotas",
    "costPrice": 18500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 110,
    "sold": "+95 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 25,
    "image": "/products/obed_IMG-20261228-WA0090.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0090.jpg"
    ],
    "description": "Bolso Transportador Mochila Cápsula para Mascotas. Características: Ventana burbuja acrílica, Orificios de ventilación.",
    "specs": [
      "Ventana burbuja acrílica",
      "Orificios de ventilación"
    ]
  },
  {
    "id": "obed-img-20261228-wa0091",
    "title": "Triciclo Infanti con Capota y Barral",
    "category": "rodados",
    "costPrice": 126000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 127,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 28,
    "image": "/products/obed_IMG-20261228-WA0091.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0091.jpg"
    ],
    "description": "Triciclo Infanti con Capota y Barral. Características: Capota solar y manija direccional, Canasto trasero.",
    "specs": [
      "Capota solar y manija direccional",
      "Canasto trasero"
    ]
  },
  {
    "id": "obed-img-20261228-wa0092",
    "title": "Motosierra Naftera Gardenplus GP",
    "category": "herramientas",
    "costPrice": 112000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 144,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 11,
    "image": "/products/obed_IMG-20261228-WA0092.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0092.jpg"
    ],
    "description": "Motosierra Naftera Gardenplus GP. Características: Motor naftero, Uso jardinería y poda.",
    "specs": [
      "Motor naftero",
      "Uso jardinería y poda"
    ]
  },
  {
    "id": "obed-img-20261228-wa0093",
    "title": "Estante Organizador de Baño Sobre Inodoro 3 Niveles",
    "category": "hogar",
    "costPrice": 24000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 41,
    "sold": "+140 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 14,
    "image": "/products/obed_IMG-20261228-WA0093.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0093.jpg"
    ],
    "description": "Estante Organizador de Baño Sobre Inodoro 3 Niveles. Características: 3 estantes amplios, Aprovecha el espacio sobre el inodoro.",
    "specs": [
      "3 estantes amplios",
      "Aprovecha el espacio sobre el inodoro"
    ]
  },
  {
    "id": "obed-img-20261228-wa0094",
    "title": "Perchero Zapatero Metálico 4 Niveles (30x155x30cm)",
    "category": "hogar",
    "costPrice": 22000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 58,
    "sold": "+155 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 17,
    "image": "/products/obed_IMG-20261228-WA0094.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0094.jpg"
    ],
    "description": "Perchero Zapatero Metálico 4 Niveles (30x155x30cm). Características: Estructura metálica negra, Medidas: 30x155x30 cm.",
    "specs": [
      "Estructura metálica negra",
      "Medidas: 30x155x30 cm"
    ]
  },
  {
    "id": "obed-img-20261228-wa0095",
    "title": "Perchero Esquinero Organizador 3 Estantes",
    "category": "hogar",
    "costPrice": 22000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 75,
    "sold": "+170 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 20,
    "image": "/products/obed_IMG-20261228-WA0095.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0095.jpg"
    ],
    "description": "Perchero Esquinero Organizador 3 Estantes. Características: Diseño esquinero, 3 estantes + ganchos.",
    "specs": [
      "Diseño esquinero",
      "3 estantes + ganchos"
    ]
  },
  {
    "id": "obed-img-20261228-wa0096",
    "title": "Soporte Fijo de Pared para TV 26\" a 63\"",
    "category": "tecnologia",
    "costPrice": 9000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 92,
    "sold": "+185 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 23,
    "image": "/products/obed_IMG-20261228-WA0096.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0096.jpg"
    ],
    "description": "Soporte Fijo de Pared para TV 26\" a 63\". Características: Para TVs de 26\" a 63\", Incluye kit de tornillos.",
    "specs": [
      "Para TVs de 26\" a 63\"",
      "Incluye kit de tornillos"
    ]
  },
  {
    "id": "obed-img-20261228-wa0097",
    "title": "Soporte Articulado Móvil de Pared para TV",
    "category": "tecnologia",
    "costPrice": 11500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 109,
    "sold": "+20 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 26,
    "image": "/products/obed_IMG-20261228-WA0097.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0097.jpg"
    ],
    "description": "Soporte Articulado Móvil de Pared para TV. Características: Brazo articulado extensible, Incluye tornillería.",
    "specs": [
      "Brazo articulado extensible",
      "Incluye tornillería"
    ]
  },
  {
    "id": "obed-img-20261228-wa0098",
    "title": "Estéreo Auto Suono Bluetooth USB FM con Control Remoto",
    "category": "tecnologia",
    "costPrice": 21000,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 126,
    "sold": "+35 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 29,
    "image": "/products/obed_IMG-20261228-WA0098.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0098.jpg"
    ],
    "description": "Estéreo Auto Suono Bluetooth USB FM con Control Remoto. Características: 60Wx4, Bluetooth, USB, SD, FM, Incluye control remoto.",
    "specs": [
      "60Wx4, Bluetooth, USB, SD, FM",
      "Incluye control remoto"
    ]
  },
  {
    "id": "obed-img-20261228-wa0099",
    "title": "Atornillador Inalámbrico USB con Maletín y Puntas",
    "category": "herramientas",
    "costPrice": 18000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 143,
    "sold": "+50 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 12,
    "image": "/products/obed_IMG-20261228-WA0099.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0099.jpg"
    ],
    "description": "Atornillador Inalámbrico USB con Maletín y Puntas. Características: Carga USB, Maletín con puntas, tubos y alargue flexible.",
    "specs": [
      "Carga USB",
      "Maletín con puntas, tubos y alargue flexible"
    ]
  },
  {
    "id": "obed-img-20261228-wa0100",
    "title": "Zapatero Organizador Móvil con Rueditas 4 Niveles",
    "category": "hogar",
    "costPrice": 13500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 40,
    "sold": "+65 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 15,
    "image": "/products/obed_IMG-20261228-WA0100.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0100.jpg"
    ],
    "description": "Zapatero Organizador Móvil con Rueditas 4 Niveles. Características: Medidas: 57x72x19 cm, Con rueditas.",
    "specs": [
      "Medidas: 57x72x19 cm",
      "Con rueditas"
    ]
  },
  {
    "id": "obed-img-20261228-wa0101",
    "title": "Aro de Luz RGB 30cm con Trípode",
    "category": "tecnologia",
    "costPrice": 15000,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 57,
    "sold": "+80 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 18,
    "image": "/products/obed_IMG-20261228-WA0101.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0101.jpg"
    ],
    "description": "Aro de Luz RGB 30cm con Trípode. Características: Diámetro 30 cm, Tonalidades RGB + luz cálida/fría.",
    "specs": [
      "Diámetro 30 cm",
      "Tonalidades RGB + luz cálida/fría"
    ]
  },
  {
    "id": "obed-img-20261228-wa0102",
    "title": "Parlante Portátil Greatnice GTS-1591 12\" RGB + Micrófono",
    "category": "tecnologia",
    "costPrice": 105000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 74,
    "sold": "+95 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 21,
    "image": "/products/obed_IMG-20261228-WA0102.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0102.jpg"
    ],
    "description": "Parlante Portátil Greatnice GTS-1591 12\" RGB + Micrófono. Características: Woofer 12 pulgadas con carrito, Incluye micrófono y control remoto.",
    "specs": [
      "Woofer 12 pulgadas con carrito",
      "Incluye micrófono y control remoto"
    ]
  },
  {
    "id": "obed-img-20261228-wa0104",
    "title": "Triciclo Infanti Azul con Capota y Barral",
    "category": "rodados",
    "costPrice": 165000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 91,
    "sold": "+110 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 24,
    "image": "/products/obed_IMG-20261228-WA0104.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0104.jpg"
    ],
    "description": "Triciclo Infanti Azul con Capota y Barral. Características: Capota plegable y apoya pies, Manija direccional.",
    "specs": [
      "Capota plegable y apoya pies",
      "Manija direccional"
    ]
  },
  {
    "id": "obed-img-20261228-wa0107",
    "title": "Balanza Comercial Digital Parana PA-110 hasta 40kg",
    "category": "tecnologia",
    "costPrice": 32500,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 108,
    "sold": "+125 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 27,
    "image": "/products/obed_IMG-20261228-WA0107.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0107.jpg"
    ],
    "description": "Balanza Comercial Digital Parana PA-110 hasta 40kg. Características: Capacidad máxima 40 kg, Batería recargable y visor doble.",
    "specs": [
      "Capacidad máxima 40 kg",
      "Batería recargable y visor doble"
    ]
  },
  {
    "id": "obed-img-20261228-wa0108",
    "title": "Mixer Hand Blender RAF R789",
    "category": "bazar",
    "costPrice": 15500,
    "installments": 3,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 125,
    "sold": "+140 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 10,
    "image": "/products/obed_IMG-20261228-WA0108.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0108.jpg"
    ],
    "description": "Mixer Hand Blender RAF R789. Características: Batidora de inmersión, Fácil limpieza.",
    "specs": [
      "Batidora de inmersión",
      "Fácil limpieza"
    ]
  },
  {
    "id": "obed-img-20261228-wa0109",
    "title": "Licuadora Eléctrica ProHome KA-2020 1.5L",
    "category": "bazar",
    "costPrice": 24500,
    "installments": 6,
    "freeShipping": false,
    "full": false,
    "rating": 4.8,
    "reviews": 142,
    "sold": "+155 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 13,
    "image": "/products/obed_IMG-20261228-WA0109.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0109.jpg"
    ],
    "description": "Licuadora Eléctrica ProHome KA-2020 1.5L. Características: Jarra 1500ml, 5 velocidades + pulso.",
    "specs": [
      "Jarra 1500ml",
      "5 velocidades + pulso"
    ]
  },
  {
    "id": "obed-img-20261228-wa0112",
    "title": "Ventilador Industrial de Pie y Pared 3 Paletas Eifel",
    "category": "hogar",
    "costPrice": 139000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 39,
    "sold": "+170 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 16,
    "image": "/products/obed_IMG-20261228-WA0112.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0112.jpg"
    ],
    "description": "Ventilador Industrial de Pie y Pared 3 Paletas Eifel. Características: 3 paletas metálicas, Uso de pie o pared.",
    "specs": [
      "3 paletas metálicas",
      "Uso de pie o pared"
    ]
  },
  {
    "id": "obed-img-20261228-wa0113",
    "title": "Aspiradora Tambor Acero Inoxidable Lüsqtoff",
    "category": "herramientas",
    "costPrice": 92000,
    "installments": 6,
    "freeShipping": true,
    "full": true,
    "rating": 4.8,
    "reviews": 56,
    "sold": "+185 vendidos",
    "badge": "NUEVO INGRESO",
    "condition": "Nuevo",
    "stock": 19,
    "image": "/products/obed_IMG-20261228-WA0113.jpg",
    "images": [
      "/products/obed_IMG-20261228-WA0113.jpg"
    ],
    "description": "Aspiradora Tambor Acero Inoxidable Lüsqtoff. Características: Tanque acero inoxidable, Con ruedas y manguera.",
    "specs": [
      "Tanque acero inoxidable",
      "Con ruedas y manguera"
    ]
  }
];

export const PRODUCTS = RAW_PRODUCTS.map((item) => {
  const price = applyProfitMargin(item.costPrice);
  const originalPrice = Math.round((price * 1.15) / 100) * 100;
  return {
    ...item,
    price,
    originalPrice,
  };
});
