import { applyProfitMargin } from '../config/store.js';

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
    "image": "/products/manteles-antimanchas-colores-lisos.webp",
    "images": [
      "/products/manteles-antimanchas-colores-lisos.webp",
      "/products/manteles-antimanchas-colores-lisos-2.webp",
      "/products/manteles-antimanchas-colores-lisos-3.webp",
      "/products/manteles-antimanchas-colores-lisos-4.webp",
      "/products/manteles-antimanchas-colores-lisos-5.webp",
      "/products/manteles-antimanchas-colores-lisos-6.webp"
    ],
    "description": "Manteles Antimanchas Colores Lisos — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: 3mtros. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/conservadora-22-litros.webp",
    "images": [
      "/products/conservadora-22-litros.webp"
    ],
    "description": "Conservadora (22 Litros) — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Características destacadas: 22 litros. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/set-de-cubiertos-x-24-pcs.webp",
    "images": [
      "/products/set-de-cubiertos-x-24-pcs.webp"
    ],
    "description": "Set De Cubiertos X 24 Pcs — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: 6 cuchillo, 6 tenedor, 6 cucharas, 6 cucharitas. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/set-de-cubiertos-tramontina-x-24pcs.webp",
    "images": [
      "/products/set-de-cubiertos-tramontina-x-24pcs.webp"
    ],
    "description": "Set De Cubiertos Tramontina X. 24pcs — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: 6 cuchillos, 6 tenedor, 6 cucharas, 6 cucharitas. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/conservadora-28-litro.webp",
    "images": [
      "/products/conservadora-28-litro.webp"
    ],
    "description": "Conservadora 28 Litro — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/copas-labradas-x-6.webp",
    "images": [
      "/products/copas-labradas-x-6.webp"
    ],
    "description": "Copas Labradas X 6 — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/platos-de-porcelana-24cm-playos.webp",
    "images": [
      "/products/platos-de-porcelana-24cm-playos.webp"
    ],
    "description": "Platos De Porcelana (24cm · Playos) — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: 24cm, Playos. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/platos-de-porcelana-hondos-24cm.webp",
    "images": [
      "/products/platos-de-porcelana-hondos-24cm.webp"
    ],
    "description": "Platos De Porcelana (hondos · 24cm) — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Hondos, 24cm. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/platos-porcelana-blanco-liso-playos.webp",
    "images": [
      "/products/platos-porcelana-blanco-liso-playos.webp"
    ],
    "description": "Platos Porcelana (blanco Liso · Playos) — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Blanco liso, Playos, 24cm. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/platos-de-porcelana-playos-x-6-unidades.webp",
    "images": [
      "/products/platos-de-porcelana-playos-x-6-unidades.webp"
    ],
    "description": "Platos De Porcelana Playos X 6 Unidades — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/copas-x-6-vidrio.webp",
    "images": [
      "/products/copas-x-6-vidrio.webp",
      "/products/copas-x-6-vidrio-2.webp",
      "/products/copas-x-6-vidrio-3.webp",
      "/products/copas-x-6-vidrio-4.webp"
    ],
    "description": "Copas X 6 (vidrio) — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Vidrio. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/platos-playos-10-unidades-27cm.webp",
    "images": [
      "/products/platos-playos-10-unidades-27cm.webp"
    ],
    "description": "Platos Playos 10 Unidades 27cm — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/bateria-recargable.webp",
    "images": [
      "/products/bateria-recargable.webp"
    ],
    "description": "Bateria Recargable — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/set-de-cubiertos-x-30-pcs.webp",
    "images": [
      "/products/set-de-cubiertos-x-30-pcs.webp"
    ],
    "description": "Set De Cubiertos X 30 Pcs — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: 6 cuchillos, 6 tenedor, 6 cucharas, 6 tenedor postre, 6 cucharas postre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/vasos-choperos.webp",
    "images": [
      "/products/vasos-choperos.webp"
    ],
    "description": "Vasos Choperos — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/foco-led-panel-solar-bateria-recargable.webp",
    "images": [
      "/products/foco-led-panel-solar-bateria-recargable.webp"
    ],
    "description": "Foco Led (panel Solar · Bateria Recargable) — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Panel solar, Bateria recargable, Entrada usb. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/botella-de-agua-termica-doble-pico.webp",
    "images": [
      "/products/botella-de-agua-termica-doble-pico.webp"
    ],
    "description": "Botella De Agua (termica · Doble Pico) — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Características destacadas: Termica, Doble pico, 1lt. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/vasitos-para-tere-vidrio.webp",
    "images": [
      "/products/vasitos-para-tere-vidrio.webp",
      "/products/vasitos-para-tere-vidrio-2.webp"
    ],
    "description": "Vasitos Para Tere Vidrio — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/fibras-dible-punta-48-pcs.webp",
    "images": [
      "/products/fibras-dible-punta-48-pcs.webp"
    ],
    "description": "Fibras Dible Punta (48 Pcs) — Producto nuevo de nuestra sección Librería en TiendaLibre. Características destacadas: 48 Pcs. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/vasos-cerveceros-termico-473ml.webp",
    "images": [
      "/products/vasos-cerveceros-termico-473ml.webp"
    ],
    "description": "Vasos Cerveceros (termico · 473ml) — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Características destacadas: Termico, 473ml. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/set-de-taper-x-4-unidades.webp",
    "images": [
      "/products/set-de-taper-x-4-unidades.webp"
    ],
    "description": "Set De Taper X. 4 Unidades — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/hoppy-900ml-estampados-floreados.webp",
    "images": [
      "/products/hoppy-900ml-estampados-floreados.webp",
      "/products/hoppy-900ml-estampados-floreados-2.webp"
    ],
    "description": "Hoppy (900ml · Estampados Floreados) — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Características destacadas: 900ml, Estampados floreados, Termico. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/galon-vaso-bombilla.webp",
    "images": [
      "/products/galon-vaso-bombilla.webp"
    ],
    "description": "Galon + Vaso + Bombilla — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Características destacadas: 1,900ml. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/ventilador-de-techo-3-paletas.webp",
    "images": [
      "/products/ventilador-de-techo-3-paletas.webp"
    ],
    "description": "Ventilador De Techo 3 Paletas — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/platos-discontinuos-x-5-unidades.webp",
    "images": [
      "/products/platos-discontinuos-x-5-unidades.webp",
      "/products/platos-discontinuos-x-5-unidades-2.webp",
      "/products/platos-discontinuos-x-5-unidades-3.webp",
      "/products/platos-discontinuos-x-5-unidades-4.webp"
    ],
    "description": "Platos Discontinuos X (5 Unidades ▫️) — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: 5 unidades ▫️. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/platos-cuadrado-por-unidades.webp",
    "images": [
      "/products/platos-cuadrado-por-unidades.webp",
      "/products/platos-cuadrado-por-unidades-2.webp"
    ],
    "description": "Platos Cuadrado Por Unidades — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/humidificador.webp",
    "images": [
      "/products/humidificador.webp"
    ],
    "description": "Humidificador — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/galon-vaso-bombilla-2.webp",
    "images": [
      "/products/galon-vaso-bombilla-2.webp",
      "/products/galon-vaso-bombilla-3.webp"
    ],
    "description": "Galon + Vaso+ Bombilla — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Características destacadas: 1,5Lt. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/vasos-x-6-unidades.webp",
    "images": [
      "/products/vasos-x-6-unidades.webp"
    ],
    "description": "Vasos X 6 Unidades — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Características destacadas: Vidrio. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/taper-porcelana-x-3.webp",
    "images": [
      "/products/taper-porcelana-x-3.webp"
    ],
    "description": "Taper Porcelana X 3 — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/escurridor-de-platos-2-niveles-aceroinoxidable.webp",
    "images": [
      "/products/escurridor-de-platos-2-niveles-aceroinoxidable.webp"
    ],
    "description": "Escurridor De Platos (2 Niveles · Aceroinoxidable) — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: 2 niveles, Aceroinoxidable. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/sillitas-plegable-25cm-alto-hasta-80kl.webp",
    "images": [
      "/products/sillitas-plegable-25cm-alto-hasta-80kl.webp"
    ],
    "description": "Sillitas Plegable (25cm Alto. · Hasta 80kl) — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: 25CM alto., Hasta 80kl. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/veladores-led.webp",
    "images": [
      "/products/veladores-led.webp"
    ],
    "description": "Veladores Led — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/compresor-portatil.webp",
    "images": [
      "/products/compresor-portatil.webp"
    ],
    "description": "Compresor Portátil — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/saca-pelusas.webp",
    "images": [
      "/products/saca-pelusas.webp"
    ],
    "description": "Saca Pelusas — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/nebulizador-portatil-2-mascarilla-1-pipeta.webp",
    "images": [
      "/products/nebulizador-portatil-2-mascarilla-1-pipeta.webp",
      "/products/nebulizador-portatil-2-mascarilla-1-pipeta-2.webp"
    ],
    "description": "Nebulizador Portatil (2 Mascarilla · 1 Pipeta) — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: 2 mascarilla, 1 pipeta. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/pileta-1500lt-1-89cm-x-1-89cm-x-42-cm.webp",
    "images": [
      "/products/pileta-1500lt-1-89cm-x-1-89cm-x-42-cm.webp"
    ],
    "description": "Pileta (1500lt · 1,89cm X 1,89cm X 42 Cm) — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: 1500lt, 1,89cm X 1,89cm x 42 cm. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/parlante-usb-bateria-recargable.webp",
    "images": [
      "/products/parlante-usb-bateria-recargable.webp"
    ],
    "description": "Parlante (usb · Bateria Recargable) — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Usb, Bateria recargable. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/parlante-bateria-recargable-usb.webp",
    "images": [
      "/products/parlante-bateria-recargable-usb.webp"
    ],
    "description": "Parlante (bateria Recargable · Usb) — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Bateria recargable, Usb, Fm, Luces. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/parlante-luo-bateria-recargable-porta-celular.webp",
    "images": [
      "/products/parlante-luo-bateria-recargable-porta-celular.webp"
    ],
    "description": "Parlante Luo (bateria Recargable · Porta Celular) — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Bateria recargable, Porta celular. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/parlante-luo.webp",
    "images": [
      "/products/parlante-luo.webp"
    ],
    "description": "Parlante Luo — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/parlante-luo-38cm.webp",
    "images": [
      "/products/parlante-luo-38cm.webp"
    ],
    "description": "Parlante Luo (38cm) — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: 38Cm. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/vasos-quencher-1-2lt-pico-de-plastico.webp",
    "images": [
      "/products/vasos-quencher-1-2lt-pico-de-plastico.webp"
    ],
    "description": "Vasos Quencher (1,2lt · Pico De Plastico) — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Características destacadas: 1,2lt, Pico de plastico. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/ventilador-5-paletas.webp",
    "images": [
      "/products/ventilador-5-paletas.webp"
    ],
    "description": "Ventilador (5 Paletas) — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: 5 paletas. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/botella-de-agua-aceroinoxidable-termico.webp",
    "images": [
      "/products/botella-de-agua-aceroinoxidable-termico.webp"
    ],
    "description": "Botella De Agua (aceroinoxidable · Termico) — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Características destacadas: Aceroinoxidable, Termico. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/sabanas-diseno-americano-torero-premiun-twin-1-1-2-150x2.webp",
    "images": [
      "/products/sabanas-diseno-americano-torero-premiun-twin-1-1-2-150x2.webp",
      "/products/sabanas-diseno-americano-torero-premiun-twin-1-1-2-150x2-2.webp",
      "/products/sabanas-diseno-americano-torero-premiun-twin-1-1-2-150x2-3.webp",
      "/products/sabanas-diseno-americano-torero-premiun-twin-1-1-2-150x2-4.webp",
      "/products/sabanas-diseno-americano-torero-premiun-twin-1-1-2-150x2-5.webp",
      "/products/sabanas-diseno-americano-torero-premiun-twin-1-1-2-150x2-6.webp",
      "/products/sabanas-diseno-americano-torero-premiun-twin-1-1-2-150x2-7.webp"
    ],
    "description": "Sabanas Diseño Americano Torero Premiun Twin 1 1/2 150x23cm 105x200cm 50 X 70 Cm — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: 1 sabana superior, 1 sabana ajustable, 1 funda de almohadas. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/sabana-diseno-americano-torero-premiun-full-2plaza-200x-.webp",
    "images": [
      "/products/sabana-diseno-americano-torero-premiun-full-2plaza-200x-.webp",
      "/products/sabana-diseno-americano-torero-premiun-full-2plaza-200x--2.webp",
      "/products/sabana-diseno-americano-torero-premiun-full-2plaza-200x--3.webp",
      "/products/sabana-diseno-americano-torero-premiun-full-2plaza-200x--4.webp",
      "/products/sabana-diseno-americano-torero-premiun-full-2plaza-200x--5.webp",
      "/products/sabana-diseno-americano-torero-premiun-full-2plaza-200x--6.webp",
      "/products/sabana-diseno-americano-torero-premiun-full-2plaza-200x--7.webp"
    ],
    "description": "Sabana Diseño Americano Torero Premiun Full 2plaza 200x 230cm 140x200+40cm 50 X 70cm — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: 1 sabana superior, 1 sabana ajustable, 2 fundas de almohadas. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/cabina-para-unas-led-uv-48-wt.webp",
    "images": [
      "/products/cabina-para-unas-led-uv-48-wt.webp"
    ],
    "description": "Cabina Para Uñas (led/uv · 48 Wt) — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Led/uv, 48 wt. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/foco-camara.webp",
    "images": [
      "/products/foco-camara.webp"
    ],
    "description": "Foco Camara — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/kit-peluquera-planchita-buclera.webp",
    "images": [
      "/products/kit-peluquera-planchita-buclera.webp"
    ],
    "description": "Kit Peluquera (planchita · Buclera) — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Planchita, Buclera, Peine, 450°. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/planchita-luo-950.webp",
    "images": [
      "/products/planchita-luo-950.webp"
    ],
    "description": "Planchita (luo · 950°) — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Luo, 950°. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/set-de-3-moldes-para-torta-desmontables-24-26-y-28-cm.webp",
    "images": [
      "/products/set-de-3-moldes-para-torta-desmontables-24-26-y-28-cm.webp"
    ],
    "description": "Set de 3 Moldes para Torta Desmontables (24, 26 y 28 cm) — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: 3 medidas: 24, 26 y 28 cm, Antiadherentes. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/planchita-de-cabello-digital-450-f.webp",
    "images": [
      "/products/planchita-de-cabello-digital-450-f.webp"
    ],
    "description": "Planchita de Cabello Digital 450°F — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Temperatura hasta 450°F, Display LED digital. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/cepillo-secador-alisador-dinax.webp",
    "images": [
      "/products/cepillo-secador-alisador-dinax.webp"
    ],
    "description": "Cepillo Secador Alisador Dinax — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Seca, alisa y da volumen, Cerdas mixtas. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/reposera-plegable-reforzada-apoyabrazos-de-madera.webp",
    "images": [
      "/products/reposera-plegable-reforzada-apoyabrazos-de-madera.webp"
    ],
    "description": "Reposera Plegable Reforzada Apoyabrazos de Madera — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Estructura reforzada, Apoyabrazos de madera. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/anafe-electrico-doble-hornalla-mast-2000w.webp",
    "images": [
      "/products/anafe-electrico-doble-hornalla-mast-2000w.webp"
    ],
    "description": "Anafe Eléctrico Doble Hornalla MAST 2000W — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Potencia 2000W, 2 hornallas espiral regulables. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/aspiradora-portatil-inalambrica-dfo.webp",
    "images": [
      "/products/aspiradora-portatil-inalambrica-dfo.webp"
    ],
    "description": "Aspiradora Portátil Inalámbrica DFO — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Función soplado y aspirado, Carga USB. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/multimetro-digital-ingco-dm360011-cat-iii-600v.webp",
    "images": [
      "/products/multimetro-digital-ingco-dm360011-cat-iii-600v.webp"
    ],
    "description": "Multímetro Digital INGCO DM360011 CAT III 600V — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: 2000 cuentas, Incluye puntas de prueba y pilas. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/anafe-a-gas-chamalux-luana-4-hornallas-vidrio-templado.webp",
    "images": [
      "/products/anafe-a-gas-chamalux-luana-4-hornallas-vidrio-templado.webp"
    ],
    "description": "Anafe a Gas Chamalux Luana 4 Hornallas Vidrio Templado — Producto nuevo de nuestra sección Electrodomésticos en TiendaLibre. Características destacadas: 4 hornallas, Mesada de vidrio templado negro. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/mini-camara-de-seguridad-wifi-dinax-link.webp",
    "images": [
      "/products/mini-camara-de-seguridad-wifi-dinax-link.webp"
    ],
    "description": "Mini Cámara de Seguridad WiFi Dinax Link — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Conexión WiFi, Visión nocturna. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/torre-de-sonido-ken-brown-boom-10-bluetooth-led.webp",
    "images": [
      "/products/torre-de-sonido-ken-brown-boom-10-bluetooth-led.webp"
    ],
    "description": "Torre de Sonido Ken Brown Boom 10 Bluetooth LED — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Batería 12V 4500mAh, Entrada guitarra y micrófono, TWS. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/set-utensilios-de-cocina-silicona-cuchillos-tabla-19-pie.webp",
    "images": [
      "/products/set-utensilios-de-cocina-silicona-cuchillos-tabla-19-pie.webp"
    ],
    "description": "Set Utensilios de Cocina Silicona + Cuchillos + Tabla 19 Piezas — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: 19 piezas con mango de madera, Incluye tabla y cuchillos. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/secador-de-pelo-profesional-suono-2000w.webp",
    "images": [
      "/products/secador-de-pelo-profesional-suono-2000w.webp"
    ],
    "description": "Secador de Pelo Profesional Suono 2000W — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Potencia 2000W, Incluye difusor, boquilla y 2 peines. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/ventilador-de-techo-led-retractil-con-control-remoto.webp",
    "images": [
      "/products/ventilador-de-techo-led-retractil-con-control-remoto.webp"
    ],
    "description": "Ventilador de Techo LED Retráctil con Control Remoto — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Aspas retráctiles transparentes, Luz LED 3 tonos + control remoto. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/taladro-atornillador-inalambrico-20v-2-baterias-maletin.webp",
    "images": [
      "/products/taladro-atornillador-inalambrico-20v-2-baterias-maletin.webp"
    ],
    "description": "Taladro Atornillador Inalámbrico 20V + 2 Baterías + Maletín — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: 20V con 2 baterías de litio, Incluye brocas, puntas, dados y maletín. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/silla-de-camping-plegable-con-apoyabrazos-y-posavasos.webp",
    "images": [
      "/products/silla-de-camping-plegable-con-apoyabrazos-y-posavasos.webp"
    ],
    "description": "Silla de Camping Plegable con Apoyabrazos y Posavasos — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Estructura metálica plegable, Posavasos integrado. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/pava-hervidora-electrica-mast-acero-inoxidable-2l.webp",
    "images": [
      "/products/pava-hervidora-electrica-mast-acero-inoxidable-2l.webp"
    ],
    "description": "Pava Hervidora Eléctrica MAST Acero Inoxidable 2L — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Capacidad 2 litros, Cuerpo de acero inoxidable. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/sillon-director-reposera-plegable-tejida.webp",
    "images": [
      "/products/sillon-director-reposera-plegable-tejida.webp"
    ],
    "description": "Sillón Director / Reposera Plegable Tejida — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Cinta tejida reforzada, Apoyabrazos de madera. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/desmalezadora-a-gasolina-energy-52cc-1450w.webp",
    "images": [
      "/products/desmalezadora-a-gasolina-energy-52cc-1450w.webp"
    ],
    "description": "Desmalezadora a Gasolina Energy 52cc 1450W — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Motor 52cc 1.45kW, Incluye arnés y accesorios. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/maquina-de-donas-electrica-dinax.webp",
    "images": [
      "/products/maquina-de-donas-electrica-dinax.webp"
    ],
    "description": "Máquina de Donas Eléctrica Dinax — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Placas antiadherentes, Cocción rápida. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/combo-cuidado-personal-3-en-1-dinax-style.webp",
    "images": [
      "/products/combo-cuidado-personal-3-en-1-dinax-style.webp"
    ],
    "description": "Combo Cuidado Personal 3 en 1 Dinax Style — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: 1 afeitadora USB, 2 cortadoras de cabello profesionales USB. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/fabrica-raviolera-cortante-de-pastas-waggs.webp",
    "images": [
      "/products/fabrica-raviolera-cortante-de-pastas-waggs.webp"
    ],
    "description": "Fábrica Raviolera + Cortante de Pastas Waggs — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Acero inoxidable, Incluye cortante de pastas. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/dispenser-automatico-de-agua-usb.webp",
    "images": [
      "/products/dispenser-automatico-de-agua-usb.webp"
    ],
    "description": "Dispenser Automático de Agua USB — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Carga USB-C, Manguera de silicona. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/sierra-caladora-profesional-salkor-800w-skpr8000.webp",
    "images": [
      "/products/sierra-caladora-profesional-salkor-800w-skpr8000.webp"
    ],
    "description": "Sierra Caladora Profesional Salkor 800W SKPR8000 — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: 800W velocidad variable, 4 posiciones pendulares, base aluminio. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/caja-de-herramientas-profesional-46-piezas-1-4.webp",
    "images": [
      "/products/caja-de-herramientas-profesional-46-piezas-1-4.webp"
    ],
    "description": "Caja de Herramientas Profesional 46 Piezas 1/4\" — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: 46 piezas cromo vanadio, Llave crique, tubos y puntas. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/juego-de-3-sartenes-antiadherentes-tramontina-linz.webp",
    "images": [
      "/products/juego-de-3-sartenes-antiadherentes-tramontina-linz.webp"
    ],
    "description": "Juego de 3 Sartenes Antiadherentes Tramontina Linz — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: 3 piezas Starflon Max, Mango baquelita antitérmico. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/juego-mesa-plegable-2-sillas-simil-madera.webp",
    "images": [
      "/products/juego-mesa-plegable-2-sillas-simil-madera.webp"
    ],
    "description": "Juego Mesa Plegable + 2 Sillas Símil Madera — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Mesa + 2 sillas plegables, Estructura metálica liviana. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/bordeadora-electrica-petri-p-35.webp",
    "images": [
      "/products/bordeadora-electrica-petri-p-35.webp"
    ],
    "description": "Bordeadora Eléctrica Petri P-35 — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Industria Argentina, Empuñadura ergonómica. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/lavarropas-semiautomatico-drean-5-kg.webp",
    "images": [
      "/products/lavarropas-semiautomatico-drean-5-kg.webp"
    ],
    "description": "Lavarropas Semiautomático Drean 5 kg — Producto nuevo de nuestra sección Electrodomésticos en TiendaLibre. Características destacadas: Capacidad 5 kg, 7 programas de lavado. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/smart-tv-rca-40-pulgadas-full-hd.webp",
    "images": [
      "/products/smart-tv-rca-40-pulgadas-full-hd.webp"
    ],
    "description": "Smart TV RCA 40 Pulgadas Full HD — Producto nuevo de nuestra sección Electrodomésticos en TiendaLibre. Características destacadas: Pantalla 40 pulgadas, Google TV / Apps integradas. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/desmalezadora-naftera-lusqtoff-ld52-7-52cc.webp",
    "images": [
      "/products/desmalezadora-naftera-lusqtoff-ld52-7-52cc.webp"
    ],
    "description": "Desmalezadora Naftera Lüsqtoff LD52-7 52cc — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Motor 52cc, Uso intensivo. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/bicicleta-infantil-rosa-rodado-12-con-rueditas.webp",
    "images": [
      "/products/bicicleta-infantil-rosa-rodado-12-con-rueditas.webp"
    ],
    "description": "Bicicleta Infantil Rosa Rodado 12 con Rueditas — Producto nuevo de nuestra sección Bicicletas y Rodados en TiendaLibre. Características destacadas: Rodado 12 con rueditas, Incluye canasto. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/bicicleta-infantil-fireman-rodado-12-con-rueditas.webp",
    "images": [
      "/products/bicicleta-infantil-fireman-rodado-12-con-rueditas.webp"
    ],
    "description": "Bicicleta Infantil Fireman Rodado 12 con Rueditas — Producto nuevo de nuestra sección Bicicletas y Rodados en TiendaLibre. Características destacadas: Rodado 12 con rueditas, Canasto delantero. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/bicicleta-mountain-bike-tigris-rodado-29.webp",
    "images": [
      "/products/bicicleta-mountain-bike-tigris-rodado-29.webp"
    ],
    "description": "Bicicleta Mountain Bike Tigris Rodado 29 — Producto nuevo de nuestra sección Bicicletas y Rodados en TiendaLibre. Características destacadas: Rodado 29, Frenos a disco y suspensión delantera. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/torno-electrico-para-unas-salon-nails.webp",
    "images": [
      "/products/torno-electrico-para-unas-salon-nails.webp"
    ],
    "description": "Torno Eléctrico para Uñas Salon Nails — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Recargable, Incluye set de fresas y limas. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/secador-de-pelo-alta-velocidad.webp",
    "images": [
      "/products/secador-de-pelo-alta-velocidad.webp"
    ],
    "description": "Secador de Pelo Alta Velocidad — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Motor alta velocidad, Incluye boquilla concentradora. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/maquina-de-algodon-de-azucar-om.webp",
    "images": [
      "/products/maquina-de-algodon-de-azucar-om.webp"
    ],
    "description": "Máquina de Algodón de Azúcar OM — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Ideal para eventos y hogar, Incluye cuchara medidora. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/maquina-de-coser-om-sm-505-12-puntadas.webp",
    "images": [
      "/products/maquina-de-coser-om-sm-505-12-puntadas.webp"
    ],
    "description": "Máquina de Coser OM SM-505 12 Puntadas — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: 12 tipos de puntadas, Incluye pedal y accesorios. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/pistola-aplicadora-de-silicona-lusqtoff-pasl22-8.webp",
    "images": [
      "/products/pistola-aplicadora-de-silicona-lusqtoff-pasl22-8.webp"
    ],
    "description": "Pistola Aplicadora de Silicona Lüsqtoff PASL22-8 — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Estructura metálica reforzada. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/cortapelo-3-en-1-pro-recargable-om-7213.webp",
    "images": [
      "/products/cortapelo-3-en-1-pro-recargable-om-7213.webp"
    ],
    "description": "Cortapelo 3 en 1 Pro Recargable OM-7213 — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Pelo, barba y nariz, Batería recargable. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/cortapelo-profesional-dragon-805-pantalla-digital.webp",
    "images": [
      "/products/cortapelo-profesional-dragon-805-pantalla-digital.webp"
    ],
    "description": "Cortapelo Profesional Dragón 805 Pantalla Digital — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Pantalla LED de batería, Carga USB-C, 120 min autonomía. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/cables-de-arranque-puente-bateria-800amp-con-bolso.webp",
    "images": [
      "/products/cables-de-arranque-puente-bateria-800amp-con-bolso.webp"
    ],
    "description": "Cables de Arranque Puente Batería 800AMP con Bolso — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Capacidad 800AMP, Incluye bolso de transporte. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/parlante-portatil-x-2652-bluetooth.webp",
    "images": [
      "/products/parlante-portatil-x-2652-bluetooth.webp"
    ],
    "description": "Parlante Portátil X-2652 Bluetooth — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Conexión Bluetooth, Carga USB-C. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/cortapelo-trimmer-vintage-t9-profesional.webp",
    "images": [
      "/products/cortapelo-trimmer-vintage-t9-profesional.webp"
    ],
    "description": "Cortapelo Trimmer Vintage T9 Profesional — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Cuerpo metálico grabado, Carga USB + peines. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/bolso-termico-conservadora-portatil.webp",
    "images": [
      "/products/bolso-termico-conservadora-portatil.webp"
    ],
    "description": "Bolso Térmico Conservadora Portátil — Producto nuevo de nuestra sección Termos y Conservadoras en TiendaLibre. Características destacadas: Interior térmico aislante, Correa regulable. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/botitas-cortas-mujer-beige-con-dije.webp",
    "images": [
      "/products/botitas-cortas-mujer-beige-con-dije.webp"
    ],
    "description": "Botitas Cortas Mujer Beige con Dije — Producto nuevo de nuestra sección Calzado en TiendaLibre. Características destacadas: Cierre lateral, Base track antideslizante. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/mini-proyector-led-portatil-con-control-remoto.webp",
    "images": [
      "/products/mini-proyector-led-portatil-con-control-remoto.webp"
    ],
    "description": "Mini Proyector LED Portátil con Control Remoto — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Soporte giratorio 180°, Incluye control remoto y fuente. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/depiladora-multifuncion-4-en-1-om-6055.webp",
    "images": [
      "/products/depiladora-multifuncion-4-en-1-om-6055.webp"
    ],
    "description": "Depiladora Multifunción 4 en 1 OM-6055 — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: 4 cabezales intercambiables, Carga USB. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/microfono-dinamico-netmak-con-cable.webp",
    "images": [
      "/products/microfono-dinamico-netmak-con-cable.webp"
    ],
    "description": "Micrófono Dinámico Netmak con Cable — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Interruptor ON/OFF, Incluye cable. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/cortador-y-rallador-de-verduras-multifuncion-16-piezas.webp",
    "images": [
      "/products/cortador-y-rallador-de-verduras-multifuncion-16-piezas.webp"
    ],
    "description": "Cortador y Rallador de Verduras Multifunción 16 Piezas — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: 16 piezas intercambiables, Contenedor transparente. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/parlante-radio-retro-bluetooth-portatil-verde.webp",
    "images": [
      "/products/parlante-radio-retro-bluetooth-portatil-verde.webp"
    ],
    "description": "Parlante Radio Retro Bluetooth Portátil Verde — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Diseño retro con manija, Bluetooth + Radio FM. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/hidrolavadora-lusqtoff-hl1400-7-1400w.webp",
    "images": [
      "/products/hidrolavadora-lusqtoff-hl1400-7-1400w.webp"
    ],
    "description": "Hidrolavadora Lüsqtoff HL1400-7 1400W — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Potencia 1400W, Incluye lanza, pistola y manguera. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/masajeador-facial-y-cuello-antiarrugas-led-es-1081.webp",
    "images": [
      "/products/masajeador-facial-y-cuello-antiarrugas-led-es-1081.webp"
    ],
    "description": "Masajeador Facial y Cuello Antiarrugas LED ES-1081 — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Luz pulsada LED, Reductor de arrugas. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/mini-climatizador-enfriador-de-aire-portatil-usb-c.webp",
    "images": [
      "/products/mini-climatizador-enfriador-de-aire-portatil-usb-c.webp"
    ],
    "description": "Mini Climatizador Enfriador de Aire Portátil USB-C — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Depósito de agua superior, Alimentación USB-C. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/depiladora-femenina-recargable-lady-shaver.webp",
    "images": [
      "/products/depiladora-femenina-recargable-lady-shaver.webp"
    ],
    "description": "Depiladora Femenina Recargable Lady Shaver — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: Doble hoja suave, Recargable por cable. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/perchero-porta-llaves-metalico-welcome.webp",
    "images": [
      "/products/perchero-porta-llaves-metalico-welcome.webp"
    ],
    "description": "Perchero Porta Llaves Metálico \"Welcome\" — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Metal negro, 7 ganchos. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/licuadora-portatil-usb-recargable-doble-vaso.webp",
    "images": [
      "/products/licuadora-portatil-usb-recargable-doble-vaso.webp"
    ],
    "description": "Licuadora Portátil USB Recargable Doble Vaso — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Incluye 2 vasos, Carga USB. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/tenaza-pinza-profesional-atlas.webp",
    "images": [
      "/products/tenaza-pinza-profesional-atlas.webp"
    ],
    "description": "Tenaza Pinza Profesional Atlas — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Cromo vanadio, Mango ergonómico. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/botas-altas-mujer-marron-con-hebilla-y-taco.webp",
    "images": [
      "/products/botas-altas-mujer-marron-con-hebilla-y-taco.webp"
    ],
    "description": "Botas Altas Mujer Marrón con Hebilla y Taco — Producto nuevo de nuestra sección Calzado en TiendaLibre. Características destacadas: Cierre lateral completo, Taco bloque. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/batidora-de-mano-luma-bella-7-velocidades-180w.webp",
    "images": [
      "/products/batidora-de-mano-luma-bella-7-velocidades-180w.webp"
    ],
    "description": "Batidora de Mano Luma Bella 7 Velocidades 180W — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: 7 velocidades, 180W, Incluye batidores y amasadores. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/mini-parlante-bluetooth-rgb-greatnice-gts-1468.webp",
    "images": [
      "/products/mini-parlante-bluetooth-rgb-greatnice-gts-1468.webp"
    ],
    "description": "Mini Parlante Bluetooth RGB Greatnice GTS-1468 — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Anillo de luz RGB, Correa de transporte. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/botinetas-mujer-marron-taco-fino-con-hebillas.webp",
    "images": [
      "/products/botinetas-mujer-marron-taco-fino-con-hebillas.webp"
    ],
    "description": "Botinetas Mujer Marrón Taco Fino con Hebillas — Producto nuevo de nuestra sección Calzado en TiendaLibre. Características destacadas: Doble hebilla metálica, Cierre lateral. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/horno-electrico-lusqtoff-45-litros.webp",
    "images": [
      "/products/horno-electrico-lusqtoff-45-litros.webp"
    ],
    "description": "Horno Eléctrico Lüsqtoff 45 Litros — Producto nuevo de nuestra sección Electrodomésticos en TiendaLibre. Características destacadas: Capacidad 45 litros, Control de temperatura y timer. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/hidrolavadora-portatil-inalambrica-a-bateria.webp",
    "images": [
      "/products/hidrolavadora-portatil-inalambrica-a-bateria.webp"
    ],
    "description": "Hidrolavadora Portátil Inalámbrica a Batería — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Inalámbrica con batería, Incluye manguera, filtro y rociador. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/microondas-tramontina-digital-28-litros.webp",
    "images": [
      "/products/microondas-tramontina-digital-28-litros.webp"
    ],
    "description": "Microondas Tramontina Digital 28 Litros — Producto nuevo de nuestra sección Electrodomésticos en TiendaLibre. Características destacadas: Capacidad 28 litros, Panel digital con cocción rápida. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/afeitadora-electrica-rotativa-dinax-style-3-cabezales.webp",
    "images": [
      "/products/afeitadora-electrica-rotativa-dinax-style-3-cabezales.webp"
    ],
    "description": "Afeitadora Eléctrica Rotativa Dinax Style 3 Cabezales — Producto nuevo de nuestra sección Belleza y Salud en TiendaLibre. Características destacadas: 3 cabezales flotantes, Recargable. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/parlante-portatil-bluetooth-con-linterna-led-lateral.webp",
    "images": [
      "/products/parlante-portatil-bluetooth-con-linterna-led-lateral.webp"
    ],
    "description": "Parlante Portátil Bluetooth con Linterna LED Lateral — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Linterna integrada, Manija rígida de transporte. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/comedero-bebedero-doble-elevado-para-mascotas-sweetheart.webp",
    "images": [
      "/products/comedero-bebedero-doble-elevado-para-mascotas-sweetheart.webp"
    ],
    "description": "Comedero Bebedero Doble Elevado para Mascotas Sweetheart — Producto nuevo de nuestra sección Mascotas en TiendaLibre. Características destacadas: 2 bowls de acero inoxidable, Base elevada. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/timbre-inalambrico-inteligente-a-control-remoto.webp",
    "images": [
      "/products/timbre-inalambrico-inteligente-a-control-remoto.webp"
    ],
    "description": "Timbre Inalámbrico Inteligente a Control Remoto — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Fácil instalación sin cables. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/heladera-con-freezer-drean.webp",
    "images": [
      "/products/heladera-con-freezer-drean.webp"
    ],
    "description": "Heladera con Freezer Drean — Producto nuevo de nuestra sección Electrodomésticos en TiendaLibre. Características destacadas: Doble puerta con freezer superior. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/hidrolavadora-electrica-trent.webp",
    "images": [
      "/products/hidrolavadora-electrica-trent.webp"
    ],
    "description": "Hidrolavadora Eléctrica Trent — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Incluye rociador de espuma y lanza. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/freezer-horizontal-enova-300-litros.webp",
    "images": [
      "/products/freezer-horizontal-enova-300-litros.webp"
    ],
    "description": "Freezer Horizontal Enova 300 Litros — Producto nuevo de nuestra sección Electrodomésticos en TiendaLibre. Características destacadas: Capacidad 300 litros, Ruedas de traslado. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/bicicleta-paseo-dama-rodado-26-con-canasto.webp",
    "images": [
      "/products/bicicleta-paseo-dama-rodado-26-con-canasto.webp"
    ],
    "description": "Bicicleta Paseo Dama Rodado 26 con Canasto — Producto nuevo de nuestra sección Bicicletas y Rodados en TiendaLibre. Características destacadas: Rodado 26 cuadro M hierro, Canasto y portaequipaje. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/bicicleta-infantil-hot-wheels-rodado-16-benotto.webp",
    "images": [
      "/products/bicicleta-infantil-hot-wheels-rodado-16-benotto.webp"
    ],
    "description": "Bicicleta Infantil Hot Wheels Rodado 16 Benotto — Producto nuevo de nuestra sección Bicicletas y Rodados en TiendaLibre. Características destacadas: Rodado 16, Edad recomendada +5 años. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/mesa-plegable-portatil-para-notebook-desayuno.webp",
    "images": [
      "/products/mesa-plegable-portatil-para-notebook-desayuno.webp"
    ],
    "description": "Mesa Plegable Portátil para Notebook / Desayuno — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Ranura para tablet/celular, Patas plegables. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/bolso-transportador-mochila-capsula-para-mascotas.webp",
    "images": [
      "/products/bolso-transportador-mochila-capsula-para-mascotas.webp"
    ],
    "description": "Bolso Transportador Mochila Cápsula para Mascotas — Producto nuevo de nuestra sección Mascotas en TiendaLibre. Características destacadas: Ventana burbuja acrílica, Orificios de ventilación. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/triciclo-infanti-con-capota-y-barral.webp",
    "images": [
      "/products/triciclo-infanti-con-capota-y-barral.webp"
    ],
    "description": "Triciclo Infanti con Capota y Barral — Producto nuevo de nuestra sección Bicicletas y Rodados en TiendaLibre. Características destacadas: Capota solar y manija direccional, Canasto trasero. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/motosierra-naftera-gardenplus-gp.webp",
    "images": [
      "/products/motosierra-naftera-gardenplus-gp.webp"
    ],
    "description": "Motosierra Naftera Gardenplus GP — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Motor naftero, Uso jardinería y poda. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/estante-organizador-de-bano-sobre-inodoro-3-niveles.webp",
    "images": [
      "/products/estante-organizador-de-bano-sobre-inodoro-3-niveles.webp"
    ],
    "description": "Estante Organizador de Baño Sobre Inodoro 3 Niveles — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: 3 estantes amplios, Aprovecha el espacio sobre el inodoro. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/perchero-zapatero-metalico-4-niveles-30x155x30cm.webp",
    "images": [
      "/products/perchero-zapatero-metalico-4-niveles-30x155x30cm.webp"
    ],
    "description": "Perchero Zapatero Metálico 4 Niveles (30x155x30cm) — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Estructura metálica negra, Medidas: 30x155x30 cm. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/perchero-esquinero-organizador-3-estantes.webp",
    "images": [
      "/products/perchero-esquinero-organizador-3-estantes.webp"
    ],
    "description": "Perchero Esquinero Organizador 3 Estantes — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Diseño esquinero, 3 estantes + ganchos. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/soporte-fijo-de-pared-para-tv-26-a-63.webp",
    "images": [
      "/products/soporte-fijo-de-pared-para-tv-26-a-63.webp"
    ],
    "description": "Soporte Fijo de Pared para TV 26\" a 63\" — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Para TVs de 26\" a 63\", Incluye kit de tornillos. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/soporte-articulado-movil-de-pared-para-tv.webp",
    "images": [
      "/products/soporte-articulado-movil-de-pared-para-tv.webp"
    ],
    "description": "Soporte Articulado Móvil de Pared para TV — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Brazo articulado extensible, Incluye tornillería. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/estereo-auto-suono-bluetooth-usb-fm-con-control-remoto.webp",
    "images": [
      "/products/estereo-auto-suono-bluetooth-usb-fm-con-control-remoto.webp"
    ],
    "description": "Estéreo Auto Suono Bluetooth USB FM con Control Remoto — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: 60Wx4, Bluetooth, USB, SD, FM, Incluye control remoto. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/atornillador-inalambrico-usb-con-maletin-y-puntas.webp",
    "images": [
      "/products/atornillador-inalambrico-usb-con-maletin-y-puntas.webp"
    ],
    "description": "Atornillador Inalámbrico USB con Maletín y Puntas — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Carga USB, Maletín con puntas, tubos y alargue flexible. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/zapatero-organizador-movil-con-rueditas-4-niveles.webp",
    "images": [
      "/products/zapatero-organizador-movil-con-rueditas-4-niveles.webp"
    ],
    "description": "Zapatero Organizador Móvil con Rueditas 4 Niveles — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: Medidas: 57x72x19 cm, Con rueditas. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/aro-de-luz-rgb-30cm-con-tripode.webp",
    "images": [
      "/products/aro-de-luz-rgb-30cm-con-tripode.webp"
    ],
    "description": "Aro de Luz RGB 30cm con Trípode — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Diámetro 30 cm, Tonalidades RGB + luz cálida/fría. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/parlante-portatil-greatnice-gts-1591-12-rgb-microfono.webp",
    "images": [
      "/products/parlante-portatil-greatnice-gts-1591-12-rgb-microfono.webp"
    ],
    "description": "Parlante Portátil Greatnice GTS-1591 12\" RGB + Micrófono — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Woofer 12 pulgadas con carrito, Incluye micrófono y control remoto. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/triciclo-infanti-azul-con-capota-y-barral.webp",
    "images": [
      "/products/triciclo-infanti-azul-con-capota-y-barral.webp"
    ],
    "description": "Triciclo Infanti Azul con Capota y Barral — Producto nuevo de nuestra sección Bicicletas y Rodados en TiendaLibre. Características destacadas: Capota plegable y apoya pies, Manija direccional. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/balanza-comercial-digital-parana-pa-110-hasta-40kg.webp",
    "images": [
      "/products/balanza-comercial-digital-parana-pa-110-hasta-40kg.webp"
    ],
    "description": "Balanza Comercial Digital Parana PA-110 hasta 40kg — Producto nuevo de nuestra sección Tecnología y Audio en TiendaLibre. Características destacadas: Capacidad máxima 40 kg, Batería recargable y visor doble. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/mixer-hand-blender-raf-r789.webp",
    "images": [
      "/products/mixer-hand-blender-raf-r789.webp"
    ],
    "description": "Mixer Hand Blender RAF R789 — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Batidora de inmersión, Fácil limpieza. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 3 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/licuadora-electrica-prohome-ka-2020-1-5l.webp",
    "images": [
      "/products/licuadora-electrica-prohome-ka-2020-1-5l.webp"
    ],
    "description": "Licuadora Eléctrica ProHome KA-2020 1.5L — Producto nuevo de nuestra sección Bazar y Cocina en TiendaLibre. Características destacadas: Jarra 1500ml, 5 velocidades + pulso. Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/ventilador-industrial-de-pie-y-pared-3-paletas-eifel.webp",
    "images": [
      "/products/ventilador-industrial-de-pie-y-pared-3-paletas-eifel.webp"
    ],
    "description": "Ventilador Industrial de Pie y Pared 3 Paletas Eifel — Producto nuevo de nuestra sección Hogar y Verano en TiendaLibre. Características destacadas: 3 paletas metálicas, Uso de pie o pared. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
    "image": "/products/aspiradora-tambor-acero-inoxidable-lusqtoff.webp",
    "images": [
      "/products/aspiradora-tambor-acero-inoxidable-lusqtoff.webp"
    ],
    "description": "Aspiradora Tambor Acero Inoxidable Lüsqtoff — Producto nuevo de nuestra sección Herramientas y Jardín en TiendaLibre. Características destacadas: Tanque acero inoxidable, Con ruedas y manguera. Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco. Podés pagarlo en hasta 6 cuotas sin interés, efectivo o transferencia. Pedilo directo por WhatsApp con atención personalizada.",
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
