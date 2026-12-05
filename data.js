// Datos de la página. Fuente: Proximos_perfumes_Lucas.docx
// Los acordes son aproximados: se calculan a partir de las notas clave.
window.PERFILES = [
 {
  "id": "01",
  "name": "Coco y texturas cremosas",
  "desc": "Coco, higo y fondos de sándalo o vainilla suave.",
  "nota": "El coco puede ser una impresión: K EDP lo evoca para algunos usuarios; Society y Starwalker Extreme entran por su textura cremosa."
 },
 {
  "id": "02",
  "name": "Frescos limpios y aromáticos",
  "desc": "Jabón, lavanda, azahar y sensación de recién duchado.",
  "nota": "Al Nashama Caprice y Conquer también pueden sentirse cálidos al secar. Se ubican aquí por su limpieza aromática."
 },
 {
  "id": "03",
  "name": "Cítricos, neroli y menta",
  "desc": "Frescura luminosa, cáscaras cítricas y matices refrescantes.",
  "nota": "Amber & Neroli se relaciona con Zielinski & Rozen; Pacific Blue es la referencia a Neroli Portofino."
 },
 {
  "id": "04",
  "name": "Marinos y acuáticos",
  "desc": "Agua fresca, sal, aire costero y matices minerales.",
  "nota": "La sal, las algas y la frescura mineral se perciben de formas muy distintas según la persona."
 },
 {
  "id": "05",
  "name": "Frutales, dulces y verdes",
  "desc": "Desde manzana con menta hasta frutas sobre musgo y maderas.",
  "nota": "En este bloque conviven los frutales frescos y dulces con los fondos más verdes, musgosos o secos."
 },
 {
  "id": "06",
  "name": "Maderas, almizcle y té",
  "desc": "Sándalo, pino, gamuza y texturas más secas o suaves.",
  "nota": "Bleu Noir requiere confirmar EDT, EDP o Parfum: las notas y la sensación cambian entre versiones."
 },
 {
  "id": "07",
  "name": "Cuero, iris y especias",
  "desc": "Cálidos de mayor profundidad, con cuero o facetas empolvadas.",
  "nota": "Distinto tiene orientación de ficha, sin suficientes testimonios. Man in Black corresponde al Parfum de 2024."
 },
 {
  "id": "08",
  "name": "Vainilla, frutos secos y resinas",
  "desc": "Dulzor envolvente, humo y matices licorosos.",
  "nota": "Ron, brandy o ciruela licorosa pueden pesar tanto como la vainilla. Affection aporta frutos secos, flores y textura lechosa."
 }
];
window.ACORDES = {"citrico": {"name": "Cítrico", "color": "#e3c450"}, "aromatico": {"name": "Aromático", "color": "#4f9a85"}, "fresco_esp": {"name": "Especiado fresco", "color": "#8fb562"}, "lavanda": {"name": "Lavanda", "color": "#9a88c6"}, "coco": {"name": "Coco", "color": "#e6dbc6"}, "cremoso": {"name": "Cremoso", "color": "#eadcc0"}, "acuatico": {"name": "Acuático", "color": "#6eb6d4"}, "marino": {"name": "Marino", "color": "#3f7fab"}, "ozonico": {"name": "Ozónico", "color": "#a3c8d9"}, "salado": {"name": "Salado", "color": "#9cb0bb"}, "frutal": {"name": "Frutal", "color": "#e98c55"}, "dulce": {"name": "Dulce", "color": "#d97b8c"}, "vainilla": {"name": "Vainilla", "color": "#dcc195"}, "verde": {"name": "Verde", "color": "#6aa556"}, "floral": {"name": "Floral", "color": "#dd9bb3"}, "floral_bl": {"name": "Floral blanco", "color": "#ecd6dc"}, "atalcado": {"name": "Atalcado", "color": "#c3b2d0"}, "amaderado": {"name": "Amaderado", "color": "#8c6446"}, "almizclado": {"name": "Almizclado", "color": "#cbc2d4"}, "ambar": {"name": "Ámbar", "color": "#c88a3e"}, "esp_calido": {"name": "Especiado cálido", "color": "#b5532f"}, "cuero": {"name": "Cuero", "color": "#6b4433"}, "tabaco": {"name": "Tabaco", "color": "#93683f"}, "balsamico": {"name": "Balsámico", "color": "#a0652f"}, "licoroso": {"name": "Licoroso", "color": "#8b3a2e"}, "terroso": {"name": "Terroso", "color": "#6e5f45"}, "musgoso": {"name": "Musgoso", "color": "#57703f"}, "ahumado": {"name": "Ahumado", "color": "#6d6763"}, "herbal": {"name": "Herbal", "color": "#7aa36a"}, "frutos_secos": {"name": "Frutos secos", "color": "#b78b5c"}, "oud": {"name": "Oud", "color": "#5a3d33"}, "menta": {"name": "Mentolado", "color": "#7fc8b0"}};
window.PERFUMES = [
 {
  "id": "eternity-aromatic-essence-for-men-calvin-klein",
  "n": 1,
  "nombre": "Eternity Aromatic Essence for Men",
  "casa": "Calvin Klein",
  "perfil": "01",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Enebro",
   "Coco",
   "Lavanda",
   "Cardamomo",
   "Cedro",
   "Pachulí"
  ],
  "notasTxt": "Enebro, coco, lavanda, cardamomo, cedro y pachulí.",
  "acordes": [
   {
    "k": "aromatico",
    "v": 100
   },
   {
    "k": "amaderado",
    "v": 80
   },
   {
    "k": "fresco_esp",
    "v": 75
   },
   {
    "k": "terroso",
    "v": 53
   },
   {
    "k": "lavanda",
    "v": 49
   },
   {
    "k": "coco",
    "v": 47
   }
  ],
  "color": "#4f9a85",
  "sensacion": "Ducha azul y coco cremoso con lavanda. Algunas personas evocan protector solar; otras sienten más enebro y especias.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día y tarde",
  "ocasiones": [
   "Trabajo",
   "diario",
   "salidas"
  ],
  "link": "https://www.fragrantica.com/perfume/Calvin-Klein/Eternity-Aromatic-Essence-for-Men-89705.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "silent-surge-maison-asrar",
  "n": 2,
  "nombre": "Silent Surge",
  "casa": "Maison Asrar",
  "perfil": "01",
  "insp": "Comparado con Paradise Garden",
  "inspCasa": "Jean Paul Gaultier",
  "notas": [
   "Bergamota",
   "Mandarina",
   "Coco",
   "Ámbar"
  ],
  "notasTxt": "Bergamota, mandarina, coco y ámbar.",
  "acordes": [
   {
    "k": "citrico",
    "v": 100
   },
   {
    "k": "ambar",
    "v": 56
   },
   {
    "k": "coco",
    "v": 54
   },
   {
    "k": "cremoso",
    "v": 30
   },
   {
    "k": "dulce",
    "v": 28
   }
  ],
  "color": "#e3c450",
  "sensacion": "Gel de ducha azul y loción de coco. Luego queda más limpieza jabonosa; evidencia todavía limitada.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día y tarde",
  "ocasiones": [
   "Diario",
   "trabajo",
   "vacaciones"
  ],
  "link": "https://www.fragrantica.com/perfume/MAISON-ASRAR/Silent-Surge-143084.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "montaigne-coco-maison-alhambra",
  "n": 3,
  "nombre": "Montaigne Coco",
  "casa": "Maison Alhambra",
  "perfil": "01",
  "insp": "Coco Vanille",
  "inspCasa": "Mancera",
  "notas": [
   "Coco",
   "Durazno",
   "Tiaré",
   "Ylang-ylang",
   "Vainilla",
   "Almizcle"
  ],
  "notasTxt": "Coco, durazno, tiaré, ylang-ylang, vainilla y almizcle.",
  "acordes": [
   {
    "k": "floral_bl",
    "v": 100
   },
   {
    "k": "almizclado",
    "v": 53
   },
   {
    "k": "vainilla",
    "v": 52
   },
   {
    "k": "cremoso",
    "v": 52
   },
   {
    "k": "frutal",
    "v": 48
   },
   {
    "k": "coco",
    "v": 47
   }
  ],
  "color": "#ecd6dc",
  "sensacion": "Aceite bronceador y flores tropicales con coco. Para algunos, las flores pesan más que la cremosidad.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Tarde",
  "ocasiones": [
   "Vacaciones",
   "paseos",
   "salidas"
  ],
  "link": "https://www.parfumo.com/Perfumes/maison-alhambra/montaigne-coco",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "musamam-white-intense-lattafa",
  "n": 4,
  "nombre": "Musamam White Intense",
  "casa": "Lattafa",
  "perfil": "01",
  "insp": "Comparado con Stellar Times",
  "inspCasa": "Louis Vuitton; semejanza discutida",
  "notas": [
   "Especias",
   "Bergamota",
   "Coco",
   "Ylang-ylang",
   "Sándalo",
   "Benjuí"
  ],
  "notasTxt": "Especias, bergamota, coco, ylang-ylang, sándalo y benjuí.",
  "acordes": [
   {
    "k": "cremoso",
    "v": 100
   },
   {
    "k": "balsamico",
    "v": 96
   },
   {
    "k": "amaderado",
    "v": 93
   },
   {
    "k": "floral_bl",
    "v": 91
   },
   {
    "k": "coco",
    "v": 88
   },
   {
    "k": "citrico",
    "v": 86
   }
  ],
  "color": "#eadcc0",
  "sensacion": "Sándalo cremoso y floral con coco. Algunas narices sienten protector solar especiado o una frescura mentolada.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Día y tarde",
  "ocasiones": [
   "Trabajo con fresco",
   "citas",
   "salidas"
  ],
  "link": "https://www.parfumo.com/Perfumes/Lattafa/musamam-white-intense-1",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "k-edp-dolce-gabbana",
  "n": 5,
  "nombre": "K EDP",
  "casa": "Dolce & Gabbana",
  "perfil": "01",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Higo",
   "Cítricos",
   "Cardamomo",
   "Lavanda",
   "Cedro",
   "Vetiver"
  ],
  "notasTxt": "Higo, cítricos, cardamomo, lavanda, cedro y vetiver.",
  "acordes": [
   {
    "k": "amaderado",
    "v": 100
   },
   {
    "k": "aromatico",
    "v": 67
   },
   {
    "k": "terroso",
    "v": 66
   },
   {
    "k": "lavanda",
    "v": 62
   },
   {
    "k": "fresco_esp",
    "v": 60
   },
   {
    "k": "citrico",
    "v": 59
   }
  ],
  "color": "#8c6446",
  "sensacion": "Fresco aromático con higo cremoso. Algunas personas perciben un matiz de coco, aunque no esté declarado.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día y tarde",
  "ocasiones": [
   "Trabajo",
   "diario",
   "salidas"
  ],
  "link": "https://www.fragrantica.com/perfume/Dolce-Gabbana/K-by-Dolce-Gabbana-Eau-de-Parfum-62311.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "starwalker-extreme-montblanc",
  "n": 6,
  "nombre": "Starwalker Extreme",
  "casa": "Montblanc",
  "perfil": "01",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Manzana",
   "Ananá",
   "Notas marinas",
   "Sándalo",
   "Tonka"
  ],
  "notasTxt": "Manzana, ananá, notas marinas, sándalo y tonka.",
  "acordes": [
   {
    "k": "frutal",
    "v": 100
   },
   {
    "k": "dulce",
    "v": 59
   },
   {
    "k": "vainilla",
    "v": 56
   },
   {
    "k": "amaderado",
    "v": 55
   },
   {
    "k": "marino",
    "v": 53
   },
   {
    "k": "cremoso",
    "v": 30
   }
  ],
  "color": "#e98c55",
  "sensacion": "Fruta fresca que pasa por una sensación de ducha y termina en madera cremosa, dulce y suave.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Día y tarde",
  "ocasiones": [
   "Diario",
   "trabajo",
   "salidas"
  ],
  "link": "https://www.fragrantica.com/perfume/Montblanc/Starwalker-Extreme-71710.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "gentleman-society-edp-givenchy",
  "n": 7,
  "nombre": "Gentleman Society EDP",
  "casa": "Givenchy",
  "perfil": "01",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Cardamomo",
   "Narciso",
   "Vetiver",
   "Sándalo",
   "Cedro",
   "Vainilla"
  ],
  "notasTxt": "Cardamomo, narciso, vetiver, sándalo, cedro y vainilla.",
  "acordes": [
   {
    "k": "amaderado",
    "v": 100
   },
   {
    "k": "vainilla",
    "v": 41
   },
   {
    "k": "terroso",
    "v": 38
   },
   {
    "k": "floral",
    "v": 37
   },
   {
    "k": "fresco_esp",
    "v": 36
   },
   {
    "k": "dulce",
    "v": 28
   }
  ],
  "color": "#8c6446",
  "sensacion": "Vainilla suave sobre maderas cremosas, con cardamomo aromático. Envolvente y bastante integrado.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Tarde y noche",
  "ocasiones": [
   "Citas",
   "cenas",
   "trabajo con fresco"
  ],
  "link": "https://www.givenchybeauty.com/int/en/p/gentleman-society-P011240.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "kaaf-ahmed-al-maghribi",
  "n": 8,
  "nombre": "Kaaf",
  "casa": "Ahmed Al Maghribi",
  "perfil": "02",
  "insp": "Perfil Fierce / Percival",
  "inspCasa": "Abercrombie & Fitch / PdM",
  "notas": [
   "Lavanda",
   "Sandía",
   "Frutas rojas",
   "Sándalo",
   "Almizcle blanco"
  ],
  "notasTxt": "Lavanda, sandía, frutas rojas, sándalo y almizcle blanco.",
  "acordes": [
   {
    "k": "frutal",
    "v": 100
   },
   {
    "k": "almizclado",
    "v": 54
   },
   {
    "k": "amaderado",
    "v": 53
   },
   {
    "k": "lavanda",
    "v": 47
   },
   {
    "k": "cremoso",
    "v": 29
   },
   {
    "k": "dulce",
    "v": 28
   }
  ],
  "color": "#e98c55",
  "sensacion": "Gel de ducha masculino y frescura deportiva. Para algunos, recuerda a un Axe muy potente.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Diario",
   "trabajo",
   "gimnasio"
  ],
  "link": "https://www.parfumo.com/Perfumes/Ahmed_Al_Maghribi/kaaf",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "dubai-nights-midnight-armaf",
  "n": 9,
  "nombre": "Dubai Nights Midnight",
  "casa": "Armaf",
  "perfil": "02",
  "insp": "MYSLF EDP",
  "inspCasa": "Yves Saint Laurent",
  "notas": [
   "Bergamota",
   "Azahar",
   "Pachulí",
   "Notas amaderadas"
  ],
  "notasTxt": "Bergamota, azahar, pachulí y notas amaderadas.",
  "acordes": [
   {
    "k": "amaderado",
    "v": 100
   },
   {
    "k": "citrico",
    "v": 90
   },
   {
    "k": "terroso",
    "v": 63
   },
   {
    "k": "floral_bl",
    "v": 60
   }
  ],
  "color": "#8c6446",
  "sensacion": "Floral limpio y amaderado, dentro del perfil MYSLF. Sensación de perfume prolijo y de uso cotidiano.",
  "temporada": "todo",
  "temporadaTxt": "Todo el año",
  "momento": "Día y noche",
  "ocasiones": [
   "Trabajo",
   "diario",
   "salidas"
  ],
  "link": "https://www.fragrantica.com/perfume/Armaf/Midnight-98719.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "legend-edt-montblanc",
  "n": 10,
  "nombre": "Legend EDT",
  "casa": "Montblanc",
  "perfil": "02",
  "insp": "Original; perfil cercano a Fierce",
  "inspCasa": "Abercrombie & Fitch",
  "notas": [
   "Lavanda",
   "Bergamota",
   "Hoja de ananá",
   "Manzana",
   "Tonka"
  ],
  "notasTxt": "Lavanda, bergamota, hoja de ananá, manzana y tonka.",
  "acordes": [
   {
    "k": "frutal",
    "v": 100
   },
   {
    "k": "vainilla",
    "v": 67
   },
   {
    "k": "verde",
    "v": 63
   },
   {
    "k": "citrico",
    "v": 61
   },
   {
    "k": "lavanda",
    "v": 59
   },
   {
    "k": "dulce",
    "v": 37
   }
  ],
  "color": "#e98c55",
  "sensacion": "Limpio, aromático y ligeramente frutal. Recuerda a un gel de ducha masculino, suave y familiar.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Trabajo",
   "diario",
   "encuentros"
  ],
  "link": "https://www.fragrantica.com/perfume/Montblanc/Legend-11784.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "legend-edp-montblanc",
  "n": 11,
  "nombre": "Legend EDP",
  "casa": "Montblanc",
  "perfil": "02",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Bergamota",
   "Hoja de violeta",
   "Maderas",
   "Musgo",
   "Cuero"
  ],
  "notasTxt": "Bergamota, hoja de violeta, maderas, musgo y cuero.",
  "acordes": [
   {
    "k": "cuero",
    "v": 100
   },
   {
    "k": "musgoso",
    "v": 97
   },
   {
    "k": "amaderado",
    "v": 93
   },
   {
    "k": "verde",
    "v": 90
   },
   {
    "k": "citrico",
    "v": 87
   },
   {
    "k": "atalcado",
    "v": 50
   }
  ],
  "color": "#6b4433",
  "sensacion": "Limpieza de ducha o crema de afeitar, con una base más amaderada y seria que el EDT.",
  "temporada": "todo",
  "temporadaTxt": "Todo el año",
  "momento": "Día y noche",
  "ocasiones": [
   "Trabajo",
   "diario",
   "cenas"
  ],
  "link": "https://www.fragrantica.com/perfume/Montblanc/Legend-Eau-de-Parfum-62583.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "blue-coach",
  "n": 12,
  "nombre": "Blue",
  "casa": "Coach",
  "perfil": "02",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Lima",
   "Absenta",
   "Notas ozónicas",
   "Pimienta",
   "Cedro",
   "Ámbar"
  ],
  "notasTxt": "Lima, absenta, notas ozónicas, pimienta, cedro y ámbar.",
  "acordes": [
   {
    "k": "ambar",
    "v": 100
   },
   {
    "k": "amaderado",
    "v": 97
   },
   {
    "k": "fresco_esp",
    "v": 95
   },
   {
    "k": "ozonico",
    "v": 92
   },
   {
    "k": "aromatico",
    "v": 90
   },
   {
    "k": "citrico",
    "v": 87
   }
  ],
  "color": "#c88a3e",
  "sensacion": "Agua fresca y gel de ducha con un giro herbal. Limpio y fácil; algunas narices lo sienten sintético.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Trabajo",
   "diario",
   "paseos"
  ],
  "link": "https://www.fragrantica.com/perfume/Coach/Coach-Blue-60332.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "pour-homme-versace",
  "n": 13,
  "nombre": "Pour Homme",
  "casa": "Versace",
  "perfil": "02",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Limón",
   "Bergamota",
   "Neroli",
   "Cedro",
   "Almizcle"
  ],
  "notasTxt": "Limón, bergamota, neroli, cedro y almizcle.",
  "acordes": [
   {
    "k": "citrico",
    "v": 100
   },
   {
    "k": "almizclado",
    "v": 44
   },
   {
    "k": "amaderado",
    "v": 42
   },
   {
    "k": "floral_bl",
    "v": 41
   }
  ],
  "color": "#e3c450",
  "sensacion": "Camisa limpia, jabón y cítricos luminosos. Secado suave, ligeramente floral y almizclado.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Trabajo",
   "diario",
   "vacaciones"
  ],
  "link": "https://www.fragrantica.com/perfume/Versace/Versace-Pour-Homme-2318.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "shiyaaka-snow-khadlaj",
  "n": 14,
  "nombre": "Shiyaaka Snow",
  "casa": "Khadlaj",
  "perfil": "02",
  "insp": "Météore",
  "inspCasa": "Louis Vuitton",
  "notas": [
   "Mandarina",
   "Bergamota",
   "Neroli",
   "Pimienta rosa",
   "Cardamomo",
   "Vetiver"
  ],
  "notasTxt": "Mandarina, bergamota, neroli, pimienta rosa, cardamomo y vetiver.",
  "acordes": [
   {
    "k": "citrico",
    "v": 100
   },
   {
    "k": "fresco_esp",
    "v": 85
   },
   {
    "k": "terroso",
    "v": 44
   },
   {
    "k": "floral_bl",
    "v": 41
   },
   {
    "k": "amaderado",
    "v": 28
   },
   {
    "k": "aromatico",
    "v": 28
   }
  ],
  "color": "#e3c450",
  "sensacion": "Jabón cítrico y toallitas húmedas empolvadas. Algunos perciben un matiz sintético o parecido al látex.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Trabajo",
   "diario",
   "gimnasio"
  ],
  "link": "https://www.fragrantica.com/perfume/Khadlaj-Perfumes/Shiyaaka-Snow-119252.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "conquer-mykonos",
  "n": 15,
  "nombre": "Conquer",
  "casa": "Mykonos",
  "perfil": "02",
  "insp": "MYSLF L’Absolu",
  "inspCasa": "Yves Saint Laurent",
  "notas": [
   "Bergamota",
   "Jengibre",
   "Cardamomo",
   "Iris",
   "Azahar",
   "Vainilla"
  ],
  "notasTxt": "Bergamota, jengibre, cardamomo, iris, azahar y vainilla.",
  "acordes": [
   {
    "k": "fresco_esp",
    "v": 100
   },
   {
    "k": "citrico",
    "v": 77
   },
   {
    "k": "vainilla",
    "v": 55
   },
   {
    "k": "floral_bl",
    "v": 54
   },
   {
    "k": "atalcado",
    "v": 52
   },
   {
    "k": "dulce",
    "v": 30
   }
  ],
  "color": "#8fb562",
  "sensacion": "Fresco, floral y ligeramente empolvado; se vuelve más almizclado, dulce y cálido con las horas.",
  "temporada": "todo",
  "temporadaTxt": "Todo el año",
  "momento": "Día y noche",
  "ocasiones": [
   "Trabajo",
   "citas",
   "salidas"
  ],
  "link": "https://www.parfumo.com/Perfumes/mykonos/conquer",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "al-nashama-caprice-lattafa",
  "n": 16,
  "nombre": "Al Nashama Caprice",
  "casa": "Lattafa",
  "perfil": "02",
  "insp": "La Nuit de L’Homme Bleu Électrique",
  "inspCasa": "Yves Saint Laurent",
  "notas": [
   "Cardamomo",
   "Jengibre",
   "Bergamota",
   "Lavanda",
   "Geranio",
   "Cedro"
  ],
  "notasTxt": "Cardamomo, jengibre, bergamota, lavanda, geranio y cedro.",
  "acordes": [
   {
    "k": "fresco_esp",
    "v": 100
   },
   {
    "k": "aromatico",
    "v": 87
   },
   {
    "k": "amaderado",
    "v": 57
   },
   {
    "k": "floral",
    "v": 55
   },
   {
    "k": "lavanda",
    "v": 54
   },
   {
    "k": "citrico",
    "v": 52
   }
  ],
  "color": "#8fb562",
  "sensacion": "Lavanda y cardamomo suaves. Algunos perciben limpieza empolvada o toallitas húmedas antes del secado aromático.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Tarde y noche",
  "ocasiones": [
   "Citas",
   "cenas",
   "salidas"
  ],
  "link": "https://www.parfumo.com/Perfumes/Lattafa/al-nashama-caprice",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "amazonica-rayhaan",
  "n": 17,
  "nombre": "Amazonica",
  "casa": "Rayhaan",
  "perfil": "03",
  "insp": "Comparado con Vibrato",
  "inspCasa": "Sospiro",
  "notas": [
   "Pomelo",
   "Cítricos",
   "Jengibre",
   "Ambroxan",
   "Maderas"
  ],
  "notasTxt": "Pomelo, cítricos, jengibre, ambroxan y maderas.",
  "acordes": [
   {
    "k": "citrico",
    "v": 100
   },
   {
    "k": "amaderado",
    "v": 56
   },
   {
    "k": "ambar",
    "v": 55
   },
   {
    "k": "fresco_esp",
    "v": 53
   },
   {
    "k": "salado",
    "v": 30
   }
  ],
  "color": "#e3c450",
  "sensacion": "Frescura cítrica limpia y expansiva, emparentada con Tygar y Turathi Blue. Pocas reseñas todavía.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día y tarde",
  "ocasiones": [
   "Diario",
   "trabajo",
   "paseos"
  ],
  "link": "https://www.parfumo.com/Perfumes/rayhaan/amazonica",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "jubilant-vitality-maison-alhambra",
  "n": 18,
  "nombre": "Jubilant Vitality",
  "casa": "Maison Alhambra",
  "perfil": "03",
  "insp": "Eros Energy",
  "inspCasa": "Versace",
  "notas": [
   "Naranja sanguina",
   "Pomelo",
   "Limón",
   "Grosella",
   "Musgo"
  ],
  "notasTxt": "Naranja sanguina, pomelo, limón, grosella y musgo.",
  "acordes": [
   {
    "k": "citrico",
    "v": 100
   },
   {
    "k": "frutal",
    "v": 53
   },
   {
    "k": "musgoso",
    "v": 37
   }
  ],
  "color": "#e3c450",
  "sensacion": "Cítricos muy protagonistas, jugosos y chispeantes; el fondo aporta madera y musgo.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Paseos",
   "vacaciones",
   "diario"
  ],
  "link": "https://www.fragrantica.com/perfume/Maison-Alhambra/Jubilant-Vitality-114788.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "freeze-riiffs",
  "n": 19,
  "nombre": "Freeze",
  "casa": "Riiffs",
  "perfil": "03",
  "insp": "Sin inspiración única confirmada",
  "inspCasa": "",
  "notas": [
   "Cítricos",
   "Hierbabuena",
   "Acorde helado",
   "Ambermax"
  ],
  "notasTxt": "Cítricos, hierbabuena, acorde helado y Ambermax.",
  "acordes": [
   {
    "k": "menta",
    "v": 100
   },
   {
    "k": "ambar",
    "v": 69
   },
   {
    "k": "ozonico",
    "v": 66
   },
   {
    "k": "citrico",
    "v": 60
   },
   {
    "k": "amaderado",
    "v": 38
   },
   {
    "k": "herbal",
    "v": 35
   }
  ],
  "color": "#7fc8b0",
  "sensacion": "Limonada mentolada con una impresión de té. Algunas personas lo sienten más mentolado o limpiador.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Calor",
   "vacaciones",
   "aire libre"
  ],
  "link": "https://www.parfumo.com/Perfumes/riiffs/freeze",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "homme-cologne-dior",
  "n": 20,
  "nombre": "Homme Cologne",
  "casa": "Dior",
  "perfil": "03",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Bergamota",
   "Flor de pomelo",
   "Almizcle blanco"
  ],
  "notasTxt": "Bergamota, flor de pomelo y almizcle blanco.",
  "acordes": [
   {
    "k": "citrico",
    "v": 100
   },
   {
    "k": "almizclado",
    "v": 55
   },
   {
    "k": "floral",
    "v": 28
   }
  ],
  "color": "#e3c450",
  "sensacion": "Limonada helada y frescura muy limpia; después queda un almizcle suave, como algodón limpio.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Calor",
   "trabajo",
   "vacaciones"
  ],
  "link": "https://www.fragrantica.com/perfume/Dior/Dior-Homme-Cologne-2022-72062.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "reflection-mykonos",
  "n": 21,
  "nombre": "Reflection",
  "casa": "Mykonos",
  "perfil": "03",
  "insp": "Symphony",
  "inspCasa": "Louis Vuitton",
  "notas": [
   "Pomelo",
   "Jengibre",
   "Bergamota",
   "Notas marinas",
   "Almizcle"
  ],
  "notasTxt": "Pomelo, jengibre, bergamota, notas marinas y almizcle.",
  "acordes": [
   {
    "k": "citrico",
    "v": 100
   },
   {
    "k": "almizclado",
    "v": 55
   },
   {
    "k": "marino",
    "v": 54
   },
   {
    "k": "fresco_esp",
    "v": 50
   },
   {
    "k": "salado",
    "v": 29
   }
  ],
  "color": "#e3c450",
  "sensacion": "Pomelo chispeante. Una reseña describe un secado de cáscara amarga y laca; faltan más testimonios.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Paseos",
   "diario",
   "vacaciones"
  ],
  "link": "https://www.parfumo.com/Perfumes/mykonos/reflection",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "amber-neroli-fragrance-world",
  "n": 22,
  "nombre": "Amber & Neroli",
  "casa": "Fragrance World",
  "perfil": "03",
  "insp": "Black Pepper, Vetiver, Neroli, Amber",
  "inspCasa": "Zielinski & Rozen",
  "notas": [
   "Neroli",
   "Pimienta negra",
   "Ámbar"
  ],
  "notasTxt": "Neroli, pimienta negra y ámbar.",
  "acordes": [
   {
    "k": "ambar",
    "v": 100
   },
   {
    "k": "fresco_esp",
    "v": 93
   },
   {
    "k": "floral_bl",
    "v": 87
   },
   {
    "k": "esp_calido",
    "v": 51
   },
   {
    "k": "citrico",
    "v": 48
   }
  ],
  "color": "#c88a3e",
  "sensacion": "Orientación de ficha: flor de naranjo fresca, pimienta y fondo ambarado. Pocas reseñas descriptivas.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Día y tarde",
  "ocasiones": [
   "Trabajo",
   "paseos",
   "diario"
  ],
  "link": "https://www.fragrantica.com/perfume/Fragrance-World/Amber-Neroli-105089.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "pacific-blue-porto-neroli-maison-alhambra",
  "n": 23,
  "nombre": "Pacific Blue / Porto Neroli",
  "casa": "Maison Alhambra",
  "perfil": "03",
  "insp": "Neroli Portofino",
  "inspCasa": "Tom Ford",
  "notas": [
   "Neroli",
   "Cítricos",
   "Azahar",
   "Jazmín",
   "Ámbar"
  ],
  "notasTxt": "Neroli, cítricos, azahar, jazmín y ámbar.",
  "acordes": [
   {
    "k": "floral_bl",
    "v": 100
   },
   {
    "k": "citrico",
    "v": 68
   },
   {
    "k": "ambar",
    "v": 36
   }
  ],
  "color": "#ecd6dc",
  "sensacion": "Colonia floral cítrica y limpia. Algunas reseñas sienten Pacific Blue más cítrico que Porto Neroli.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Trabajo",
   "vacaciones",
   "diario"
  ],
  "link": "https://www.parfumo.com/Perfumes/maison-alhambra/pacific-blue-porto-neroli",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "ravine-ice-french-avenue",
  "n": 24,
  "nombre": "Ravine Ice",
  "casa": "French Avenue",
  "perfil": "04",
  "insp": "Pacific Rock Moss",
  "inspCasa": "Goldfield & Banks",
  "notas": [
   "Limón",
   "Geranio",
   "Sal",
   "Salvia",
   "Musgo",
   "Ambroxan"
  ],
  "notasTxt": "Limón, geranio, sal, salvia, musgo y ambroxan.",
  "acordes": [
   {
    "k": "salado",
    "v": 100
   },
   {
    "k": "aromatico",
    "v": 69
   },
   {
    "k": "ambar",
    "v": 68
   },
   {
    "k": "musgoso",
    "v": 66
   },
   {
    "k": "herbal",
    "v": 64
   },
   {
    "k": "floral",
    "v": 61
   }
  ],
  "color": "#9cb0bb",
  "sensacion": "Limón dulce con aire marino y jabón acuático. Algunas reseñas encuentran una suave cremosidad solar.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Vacaciones",
   "trabajo",
   "paseos"
  ],
  "link": "https://www.fragrantica.com/perfume/French-Avenue/Ravine-Ice-122272.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "last-swim-maison-asrar",
  "n": 25,
  "nombre": "Last Swim",
  "casa": "Maison Asrar",
  "perfil": "04",
  "insp": "Pacific Rock Moss",
  "inspCasa": "Goldfield & Banks",
  "notas": [
   "Limón",
   "Bergamota",
   "Acorde ozónico",
   "Salvia",
   "Musgo",
   "Ámbar mineral"
  ],
  "notasTxt": "Limón, bergamota, acorde ozónico, salvia, musgo y ámbar mineral.",
  "acordes": [
   {
    "k": "citrico",
    "v": 100
   },
   {
    "k": "ambar",
    "v": 57
   },
   {
    "k": "musgoso",
    "v": 55
   },
   {
    "k": "herbal",
    "v": 54
   },
   {
    "k": "ozonico",
    "v": 52
   },
   {
    "k": "salado",
    "v": 31
   }
  ],
  "color": "#e3c450",
  "sensacion": "Paseo por la playa en una mañana fresca: cítricos, mar y una sensación mineral. Pocas reseñas todavía.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día y tarde",
  "ocasiones": [
   "Playa",
   "paseos",
   "diario"
  ],
  "link": "https://www.reddit.com/r/fragranceclones/comments/1warbax/maison_asrar_silent_surge_last_swim_first/",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "odyssey-bahamas-armaf",
  "n": 26,
  "nombre": "Odyssey Bahamas",
  "casa": "Armaf",
  "perfil": "04",
  "insp": "Sin inspiración única confirmada",
  "inspCasa": "",
  "notas": [
   "Melón",
   "Sal",
   "Algas",
   "Notas acuáticas",
   "Almizcle",
   "Ámbar"
  ],
  "notasTxt": "Melón, sal, algas, notas acuáticas, almizcle y ámbar.",
  "acordes": [
   {
    "k": "acuatico",
    "v": 100
   },
   {
    "k": "salado",
    "v": 98
   },
   {
    "k": "ambar",
    "v": 70
   },
   {
    "k": "almizclado",
    "v": 68
   },
   {
    "k": "marino",
    "v": 65
   },
   {
    "k": "frutal",
    "v": 61
   }
  ],
  "color": "#6eb6d4",
  "sensacion": "Melón jugoso y champú tropical con aire marino. Algunos sienten más caramelo de frutas que sal.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Vacaciones",
   "gimnasio",
   "diario"
  ],
  "link": "https://www.fragrantica.es/perfume/Armaf/Odyssey-BA-HA-MAS-115127.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "imperial-ocean-french-avenue",
  "n": 27,
  "nombre": "Imperial Ocean",
  "casa": "French Avenue",
  "perfil": "04",
  "insp": "Le Sel d’Issey",
  "inspCasa": "Issey Miyake",
  "notas": [
   "Sal marina",
   "Jengibre",
   "Bergamota",
   "Algas",
   "Vetiver",
   "Cedro"
  ],
  "notasTxt": "Sal marina, jengibre, bergamota, algas, vetiver y cedro.",
  "acordes": [
   {
    "k": "amaderado",
    "v": 100
   },
   {
    "k": "marino",
    "v": 93
   },
   {
    "k": "salado",
    "v": 91
   },
   {
    "k": "terroso",
    "v": 63
   },
   {
    "k": "citrico",
    "v": 60
   },
   {
    "k": "fresco_esp",
    "v": 58
   }
  ],
  "color": "#8c6446",
  "sensacion": "Agua salada y aire marino con jengibre; algunas reseñas lo sienten más cítrico e intenso que el original.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día",
  "ocasiones": [
   "Aire libre",
   "vacaciones",
   "paseos"
  ],
  "link": "https://www.parfumo.com/Perfumes/french-avenue/imperial-ocean",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "daiman-eclipse-zimaya",
  "n": 28,
  "nombre": "Daiman Eclipse",
  "casa": "Zimaya",
  "perfil": "04",
  "insp": "Acqua di Giò Elixir",
  "inspCasa": "Giorgio Armani",
  "notas": [
   "Bergamota",
   "Nuez moscada",
   "Hoja de violeta",
   "Ámbar",
   "Vetiver"
  ],
  "notasTxt": "Bergamota, nuez moscada, hoja de violeta, ámbar y vetiver.",
  "acordes": [
   {
    "k": "terroso",
    "v": 100
   },
   {
    "k": "ambar",
    "v": 97
   },
   {
    "k": "verde",
    "v": 93
   },
   {
    "k": "esp_calido",
    "v": 90
   },
   {
    "k": "citrico",
    "v": 87
   },
   {
    "k": "amaderado",
    "v": 55
   }
  ],
  "color": "#6e5f45",
  "sensacion": "Frescura de Acqua di Giò que se oscurece con un matiz de cuero y madera. Algunas reseñas lo sienten sencillo.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Día y tarde",
  "ocasiones": [
   "Trabajo",
   "cenas informales",
   "diario"
  ],
  "link": "https://www.fragrantica.com/perfume/Zimaya/Daiman-Eclipse-123165.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "versencia-oro-jubilant-oro-maison-alhambra",
  "n": 29,
  "nombre": "Versencia Oro / Jubilant Oro",
  "casa": "Maison Alhambra",
  "perfil": "05",
  "insp": "Eros clásico",
  "inspCasa": "Versace",
  "notas": [
   "Menta",
   "Manzana verde",
   "Limón",
   "Tonka",
   "Vainilla"
  ],
  "notasTxt": "Menta, manzana verde, limón, tonka y vainilla.",
  "acordes": [
   {
    "k": "vainilla",
    "v": 100
   },
   {
    "k": "dulce",
    "v": 55
   },
   {
    "k": "citrico",
    "v": 48
   },
   {
    "k": "frutal",
    "v": 46
   },
   {
    "k": "menta",
    "v": 44
   },
   {
    "k": "verde",
    "v": 28
   }
  ],
  "color": "#dcc195",
  "sensacion": "Manzana y menta sobre vainilla cremosa. Algunas narices encuentran un secado sintético o verde.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Tarde y noche",
  "ocasiones": [
   "Salidas",
   "fiestas",
   "encuentros"
  ],
  "link": "https://www.fragrantica.com/perfume/Maison-Alhambra/Versencia-Oro-89037.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "imperial-blue-riiffs",
  "n": 30,
  "nombre": "Imperial Blue",
  "casa": "Riiffs",
  "perfil": "05",
  "insp": "Eros clásico",
  "inspCasa": "Versace",
  "notas": [
   "Menta",
   "Manzana",
   "Azahar",
   "Sándalo",
   "Incienso",
   "Tonka"
  ],
  "notasTxt": "Menta, manzana, azahar, sándalo, incienso y tonka.",
  "acordes": [
   {
    "k": "vainilla",
    "v": 100
   },
   {
    "k": "ahumado",
    "v": 97
   },
   {
    "k": "amaderado",
    "v": 95
   },
   {
    "k": "floral_bl",
    "v": 92
   },
   {
    "k": "frutal",
    "v": 90
   },
   {
    "k": "menta",
    "v": 87
   }
  ],
  "color": "#dcc195",
  "sensacion": "Manzana fresca y gaseosa de limón con menta; fondo amaderado suave, de dulzor avainillado.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Tarde y noche",
  "ocasiones": [
   "Diario informal",
   "salidas"
  ],
  "link": "https://www.fragrantica.com/perfume/Riiffs-Perfumes/Imperial-Blue-97011.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "eter-arabian-sky-armaf",
  "n": 31,
  "nombre": "Eter Arabian Sky",
  "casa": "Armaf",
  "perfil": "05",
  "insp": "Comparado con el perfil Invictus",
  "inspCasa": "Rabanne",
  "notas": [
   "Ananá",
   "Pomelo",
   "Lavanda",
   "Caramelo",
   "Maderas",
   "Cuero"
  ],
  "notasTxt": "Ananá, pomelo, lavanda, caramelo, maderas y cuero.",
  "acordes": [
   {
    "k": "dulce",
    "v": 100
   },
   {
    "k": "cuero",
    "v": 70
   },
   {
    "k": "amaderado",
    "v": 68
   },
   {
    "k": "lavanda",
    "v": 65
   },
   {
    "k": "citrico",
    "v": 63
   },
   {
    "k": "frutal",
    "v": 61
   }
  ],
  "color": "#d97b8c",
  "sensacion": "Frescura frutal, dulzor llevadero y un toque floral. Familiar, fácil de gustar, dentro del territorio Invictus.",
  "temporada": "verano",
  "temporadaTxt": "Primavera / verano",
  "momento": "Día y tarde",
  "ocasiones": [
   "Diario",
   "paseos",
   "salidas"
  ],
  "link": "https://www.fragrantica.com/perfume/Armaf/Arabian-Sky-92894.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "explorer-edp-montblanc",
  "n": 32,
  "nombre": "Explorer EDP",
  "casa": "Montblanc",
  "perfil": "05",
  "insp": "Original; comparado con Aventus",
  "inspCasa": "Creed",
  "notas": [
   "Bergamota",
   "Pimienta rosa",
   "Vetiver",
   "Cuero",
   "Pachulí"
  ],
  "notasTxt": "Bergamota, pimienta rosa, vetiver, cuero y pachulí.",
  "acordes": [
   {
    "k": "terroso",
    "v": 100
   },
   {
    "k": "amaderado",
    "v": 55
   },
   {
    "k": "cuero",
    "v": 50
   },
   {
    "k": "fresco_esp",
    "v": 47
   },
   {
    "k": "citrico",
    "v": 45
   }
  ],
  "color": "#6e5f45",
  "sensacion": "Salida fresca; después, madera seca, pimienta y una impresión algo ahumada. Masculino y prolijo.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Día y tarde",
  "ocasiones": [
   "Trabajo",
   "diario",
   "viajes"
  ],
  "link": "https://www.montblanc.com/en-us/explorer-eau-de-parfum-100-ml-MB124069VG.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "supremacy-not-only-intense-afnan",
  "n": 33,
  "nombre": "Supremacy Not Only Intense",
  "casa": "Afnan",
  "perfil": "05",
  "insp": "Perfil Aventus / Hacivat",
  "inspCasa": "Creed / Nishane",
  "notas": [
   "Grosella negra",
   "Bergamota",
   "Manzana",
   "Musgo",
   "Pachulí"
  ],
  "notasTxt": "Grosella negra, bergamota, manzana, musgo y pachulí.",
  "acordes": [
   {
    "k": "frutal",
    "v": 100
   },
   {
    "k": "terroso",
    "v": 55
   },
   {
    "k": "musgoso",
    "v": 54
   },
   {
    "k": "citrico",
    "v": 50
   },
   {
    "k": "amaderado",
    "v": 30
   }
  ],
  "color": "#e98c55",
  "sensacion": "Fruta ácida sobre musgo intenso y tierra húmeda. Puede sentirse oscuro y ligeramente ahumado.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Día y tarde",
  "ocasiones": [
   "Trabajo",
   "salidas",
   "aire libre"
  ],
  "link": "https://www.fragrantica.com/perfume/Afnan/Supremacy-Not-Only-Intense-68271.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "vanguard-maison-asrar",
  "n": 34,
  "nombre": "Vanguard",
  "casa": "Maison Asrar",
  "perfil": "05",
  "insp": "Absolu Aventus",
  "inspCasa": "Creed",
  "notas": [
   "Ananá",
   "Grosella",
   "Pomelo",
   "Jengibre",
   "Cardamomo",
   "Maderas"
  ],
  "notasTxt": "Ananá, grosella, pomelo, jengibre, cardamomo y maderas.",
  "acordes": [
   {
    "k": "fresco_esp",
    "v": 100
   },
   {
    "k": "frutal",
    "v": 92
   },
   {
    "k": "amaderado",
    "v": 52
   },
   {
    "k": "citrico",
    "v": 48
   },
   {
    "k": "aromatico",
    "v": 28
   },
   {
    "k": "dulce",
    "v": 28
   }
  ],
  "color": "#8fb562",
  "sensacion": "Fruta fresca que se vuelve más oscura y amaderada, con un matiz ahumado. Hay diferencias respecto del original.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Día y noche",
  "ocasiones": [
   "Trabajo",
   "eventos",
   "salidas"
  ],
  "link": "https://www.parfumo.com/Perfumes/maison-asrar/vanguard",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "risala-autograph-le-falcone",
  "n": 35,
  "nombre": "Risala Autograph",
  "casa": "Le Falconé",
  "perfil": "05",
  "insp": "Isola Blu",
  "inspCasa": "Roja Parfums",
  "notas": [
   "Lima",
   "Grosella",
   "Manzana",
   "Musgo",
   "Coco",
   "Cedro"
  ],
  "notasTxt": "Lima, grosella, manzana, musgo, coco y cedro.",
  "acordes": [
   {
    "k": "frutal",
    "v": 100
   },
   {
    "k": "amaderado",
    "v": 55
   },
   {
    "k": "coco",
    "v": 54
   },
   {
    "k": "musgoso",
    "v": 52
   },
   {
    "k": "citrico",
    "v": 48
   },
   {
    "k": "cremoso",
    "v": 29
   }
  ],
  "color": "#e98c55",
  "sensacion": "Cítrico verde y algo amargo, con una fase cremosa y fondo amaderado seco. Algunas reseñas evocan vetiver cremoso.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Día y tarde",
  "ocasiones": [
   "Trabajo",
   "cenas",
   "salidas"
  ],
  "link": "https://www.parfumo.com/Perfumes/le-falcone/autograph",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "for-him-bleu-noir-narciso-rodriguez",
  "n": 36,
  "nombre": "For Him Bleu Noir",
  "casa": "Narciso Rodriguez",
  "perfil": "06",
  "insp": "Original",
  "inspCasa": "Concentración por definir",
  "notas": [
   "Almizcle",
   "Maderas"
  ],
  "notasTxt": "Almizcle y maderas. EDT: especias; EDP: fondo suave; Parfum: iris.",
  "acordes": [
   {
    "k": "amaderado",
    "v": 100
   },
   {
    "k": "almizclado",
    "v": 87
   }
  ],
  "color": "#8c6446",
  "sensacion": "EDT más especiado; EDP almizclado y cremoso; Parfum más empolvado. Confirmar versión al pedir.",
  "temporada": "todo",
  "temporadaTxt": "Todo el año",
  "momento": "Según versión",
  "ocasiones": [
   "Trabajo",
   "citas",
   "cenas"
  ],
  "link": "https://www.parfumo.com/Perfumes/Narciso_Rodriguez/For_Him_Bleu_Noir_Eau_de_Toilette",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "chrome-parfum-azzaro",
  "n": 37,
  "nombre": "Chrome Parfum",
  "casa": "Azzaro",
  "perfil": "06",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Bergamota",
   "Salvia",
   "Resina de abeto"
  ],
  "notasTxt": "Bergamota, salvia y resina de abeto.",
  "acordes": [
   {
    "k": "balsamico",
    "v": 100
   },
   {
    "k": "herbal",
    "v": 93
   },
   {
    "k": "citrico",
    "v": 87
   },
   {
    "k": "verde",
    "v": 55
   },
   {
    "k": "aromatico",
    "v": 51
   }
  ],
  "color": "#a0652f",
  "sensacion": "Pino y madera verde dentro de un perfume fresco. Para algunos, el abeto tiene una faceta ligeramente quemada.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Día",
  "ocasiones": [
   "Trabajo",
   "paseos",
   "diario"
  ],
  "link": "https://www.fragrantica.com/perfume/Azzaro/Azzaro-Chrome-Parfum-79268.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "stallion-53-emper",
  "n": 38,
  "nombre": "Stallion 53",
  "casa": "Emper",
  "perfil": "06",
  "insp": "Santal 33",
  "inspCasa": "Le Labo",
  "notas": [
   "Cardamomo",
   "Violeta",
   "Iris",
   "Sándalo",
   "Cuero",
   "Papiro"
  ],
  "notasTxt": "Cardamomo, violeta, iris, sándalo, cuero y papiro.",
  "acordes": [
   {
    "k": "amaderado",
    "v": 100
   },
   {
    "k": "atalcado",
    "v": 93
   },
   {
    "k": "cuero",
    "v": 50
   },
   {
    "k": "fresco_esp",
    "v": 45
   },
   {
    "k": "ahumado",
    "v": 28
   },
   {
    "k": "cremoso",
    "v": 28
   }
  ],
  "color": "#8c6446",
  "sensacion": "Madera de sándalo muy protagonista, seca y particular. Algunos lo sienten cercano a Santal 33.",
  "temporada": "todo",
  "temporadaTxt": "Todo el año",
  "momento": "Día y noche",
  "ocasiones": [
   "Trabajo",
   "citas",
   "salidas"
  ],
  "link": "https://www.fragrantica.com/perfume/Emper/Stallion-53-106193.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "game-of-spades-opal-jo-milano-paris",
  "n": 39,
  "nombre": "Game of Spades Opal",
  "casa": "Jo Milano Paris",
  "perfil": "06",
  "insp": "LVERS",
  "inspCasa": "Louis Vuitton",
  "notas": [
   "Bergamota",
   "Pera",
   "Notas verdes",
   "Flores",
   "Sándalo",
   "Almizcle"
  ],
  "notasTxt": "Bergamota, pera, notas verdes, flores, sándalo y almizcle.",
  "acordes": [
   {
    "k": "almizclado",
    "v": 100
   },
   {
    "k": "amaderado",
    "v": 97
   },
   {
    "k": "floral",
    "v": 95
   },
   {
    "k": "verde",
    "v": 92
   },
   {
    "k": "frutal",
    "v": 90
   },
   {
    "k": "citrico",
    "v": 87
   }
  ],
  "color": "#cbc2d4",
  "sensacion": "Madera verde que termina cálida y suave. Algunas narices encuentran pepinillos en la salida.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Día y tarde",
  "ocasiones": [
   "Trabajo",
   "citas",
   "salidas"
  ],
  "link": "https://www.parfumo.com/Perfumes/Jo_Milano/game-of-spades-opal",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "dynasty-lattafa",
  "n": 40,
  "nombre": "Dynasty",
  "casa": "Lattafa",
  "perfil": "06",
  "insp": "Comparado con L Red Tea Vetiver",
  "inspCasa": "Clive Christian",
  "notas": [
   "Bergamota",
   "Frambuesa",
   "Jengibre",
   "Rooibos",
   "Gamuza",
   "Cashmeran"
  ],
  "notasTxt": "Bergamota, frambuesa, jengibre, rooibos, gamuza y cashmeran.",
  "acordes": [
   {
    "k": "amaderado",
    "v": 100
   },
   {
    "k": "almizclado",
    "v": 56
   },
   {
    "k": "dulce",
    "v": 52
   },
   {
    "k": "cuero",
    "v": 50
   },
   {
    "k": "fresco_esp",
    "v": 47
   },
   {
    "k": "frutal",
    "v": 46
   }
  ],
  "color": "#8c6446",
  "sensacion": "Té rojo ligeramente frutal, jengibre y gamuza seca. Algunas personas lo sienten más jabonoso.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Día y tarde",
  "ocasiones": [
   "Trabajo",
   "encuentros",
   "diario"
  ],
  "link": "https://www.fragrantica.com/perfume/Lattafa-Perfumes/Dynasty-112859.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "distinto-tascani",
  "n": 41,
  "nombre": "Distinto",
  "casa": "Tascani",
  "perfil": "07",
  "insp": "Sin inspiración confirmada",
  "inspCasa": "",
  "notas": [
   "Bergamota",
   "Ginebra",
   "Jengibre",
   "Violeta",
   "Pimienta",
   "Cuero"
  ],
  "notasTxt": "Bergamota, ginebra, jengibre, violeta, pimienta y cuero.",
  "acordes": [
   {
    "k": "fresco_esp",
    "v": 100
   },
   {
    "k": "cuero",
    "v": 53
   },
   {
    "k": "atalcado",
    "v": 50
   },
   {
    "k": "aromatico",
    "v": 47
   },
   {
    "k": "citrico",
    "v": 46
   },
   {
    "k": "floral",
    "v": 28
   }
  ],
  "color": "#8fb562",
  "sensacion": "Orientación de la ficha: fresco especiado con fondo cálido y cuero. Faltan reseñas detalladas.",
  "temporada": "entretiempo",
  "temporadaTxt": "Entretiempo",
  "momento": "Tarde y noche",
  "ocasiones": [
   "Salidas",
   "cenas",
   "encuentros"
  ],
  "link": "https://www.tascani.com.ar/perfume-distinto/p",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "ch-men-carolina-herrera",
  "n": 42,
  "nombre": "CH Men",
  "casa": "Carolina Herrera",
  "perfil": "07",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Hierba",
   "Cuero",
   "Azúcar",
   "Vainilla",
   "Gamuza",
   "Maderas"
  ],
  "notasTxt": "Hierba, cuero, azúcar, vainilla, gamuza y maderas.",
  "acordes": [
   {
    "k": "cuero",
    "v": 100
   },
   {
    "k": "dulce",
    "v": 77
   },
   {
    "k": "amaderado",
    "v": 53
   },
   {
    "k": "vainilla",
    "v": 51
   },
   {
    "k": "verde",
    "v": 47
   },
   {
    "k": "almizclado",
    "v": 29
   }
  ],
  "color": "#6b4433",
  "sensacion": "Salida verde sobre cuero suave, azúcar y vainilla. Sensación cálida, dulce y de bordes amables.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Tarde y noche",
  "ocasiones": [
   "Citas",
   "cenas",
   "salidas"
  ],
  "link": "https://basenotes.com/fragrances/ch-men-by-carolina-herrera.26132129/reviews/",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "tiger-rayhaan",
  "n": 43,
  "nombre": "Tiger",
  "casa": "Rayhaan",
  "perfil": "07",
  "insp": "Halfeti",
  "inspCasa": "Penhaligon’s",
  "notas": [
   "Especias",
   "Cedro",
   "Resinas",
   "Cuero"
  ],
  "notasTxt": "Especias, cedro, resinas y cuero; selección de acordes reseñados.",
  "acordes": [
   {
    "k": "cuero",
    "v": 100
   },
   {
    "k": "balsamico",
    "v": 96
   },
   {
    "k": "amaderado",
    "v": 91
   },
   {
    "k": "esp_calido",
    "v": 87
   }
  ],
  "color": "#6b4433",
  "sensacion": "Madera barnizada, sillón de cuero y especias. Algunos encuentran el clavo de olor demasiado presente.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Noche",
  "ocasiones": [
   "Cenas",
   "eventos",
   "salidas"
  ],
  "link": "https://www.fragrantica.com/perfume/Rayhaan/Tiger-112886.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "gentleman-edp-2018-givenchy",
  "n": 44,
  "nombre": "Gentleman EDP (2018)",
  "casa": "Givenchy",
  "perfil": "07",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Pimienta",
   "Lavanda",
   "Iris",
   "Bálsamo de Tolú",
   "Vainilla"
  ],
  "notasTxt": "Pimienta, lavanda, iris, bálsamo de Tolú y vainilla.",
  "acordes": [
   {
    "k": "vainilla",
    "v": 100
   },
   {
    "k": "balsamico",
    "v": 97
   },
   {
    "k": "atalcado",
    "v": 93
   },
   {
    "k": "lavanda",
    "v": 90
   },
   {
    "k": "fresco_esp",
    "v": 87
   },
   {
    "k": "dulce",
    "v": 55
   }
  ],
  "color": "#dcc195",
  "sensacion": "Iris empolvado que se vuelve avainillado y balsámico. Algunas narices perciben un matiz licoroso.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Noche",
  "ocasiones": [
   "Citas",
   "cenas",
   "eventos"
  ],
  "link": "https://www.fragrantica.com/perfume/Givenchy/Gentleman-Eau-de-Parfum-48476.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "man-in-black-parfum-2024-bvlgari",
  "n": 45,
  "nombre": "Man in Black Parfum (2024)",
  "casa": "Bvlgari",
  "perfil": "07",
  "insp": "Original",
  "inspCasa": "",
  "notas": [
   "Especias",
   "Elemí",
   "Iris",
   "Nardo",
   "Maderas oscuras",
   "Benjuí"
  ],
  "notasTxt": "Especias, elemí, iris, nardo, maderas oscuras y benjuí.",
  "acordes": [
   {
    "k": "balsamico",
    "v": 100
   },
   {
    "k": "amaderado",
    "v": 51
   },
   {
    "k": "floral_bl",
    "v": 50
   },
   {
    "k": "atalcado",
    "v": 49
   },
   {
    "k": "esp_calido",
    "v": 46
   },
   {
    "k": "vainilla",
    "v": 29
   }
  ],
  "color": "#a0652f",
  "sensacion": "Maderas oscuras, resinas y especias, con matices empolvados. No confundir con el EDP de perfil más licoroso.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Noche",
  "ocasiones": [
   "Cenas",
   "eventos",
   "citas"
  ],
  "link": "https://www.fragrantica.com/perfume/Bvlgari/Bvlgari-Man-In-Black-Parfum-91103.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "blu-oud-ahmed-al-maghribi",
  "n": 46,
  "nombre": "Blu Oud",
  "casa": "Ahmed Al Maghribi",
  "perfil": "07",
  "insp": "Sin inspiración única consensuada",
  "inspCasa": "",
  "notas": [
   "Bergamota",
   "Ciprés",
   "Cuero",
   "Incienso",
   "Oud",
   "Guayaco"
  ],
  "notasTxt": "Bergamota, ciprés, cuero, incienso, oud y guayaco.",
  "acordes": [
   {
    "k": "amaderado",
    "v": 100
   },
   {
    "k": "ahumado",
    "v": 62
   },
   {
    "k": "oud",
    "v": 40
   },
   {
    "k": "cuero",
    "v": 38
   },
   {
    "k": "citrico",
    "v": 36
   },
   {
    "k": "balsamico",
    "v": 28
   }
  ],
  "color": "#8c6446",
  "sensacion": "Frescura azul con cuero, madera y humo. Algunas narices lo sienten suave; otras, oscuro y ahumado.",
  "temporada": "entretiempo",
  "temporadaTxt": "Entretiempo",
  "momento": "Tarde y noche",
  "ocasiones": [
   "Salidas",
   "cenas",
   "aire libre"
  ],
  "link": "https://www.parfumo.com/Perfumes/Ahmed_Al_Maghribi/blu-oud",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "bad-lad-le-parfum-fragrance-world",
  "n": 47,
  "nombre": "Bad Lad Le Parfum",
  "casa": "Fragrance World",
  "perfil": "07",
  "insp": "Bad Boy Le Parfum",
  "inspCasa": "Carolina Herrera",
  "notas": [
   "Cannabis",
   "Pomelo",
   "Pimienta",
   "Cuero",
   "Vetiver"
  ],
  "notasTxt": "Cannabis, pomelo, pimienta, cuero y vetiver.",
  "acordes": [
   {
    "k": "terroso",
    "v": 100
   },
   {
    "k": "cuero",
    "v": 97
   },
   {
    "k": "fresco_esp",
    "v": 93
   },
   {
    "k": "citrico",
    "v": 90
   },
   {
    "k": "verde",
    "v": 87
   },
   {
    "k": "amaderado",
    "v": 55
   }
  ],
  "color": "#6e5f45",
  "sensacion": "Acorde de cáñamo muy reconocible, con frescura de pomelo y base de cuero. Tiene un carácter particular.",
  "temporada": "entretiempo",
  "temporadaTxt": "Primavera / otoño",
  "momento": "Tarde y noche",
  "ocasiones": [
   "Salidas informales",
   "aire libre"
  ],
  "link": "https://www.fragrantica.com/perfume/Fragrance-World/Bad-Lad-Le-Parfum-110799.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "ansaam-silver-lattafa-pride",
  "n": 48,
  "nombre": "Ansaam Silver",
  "casa": "Lattafa Pride",
  "perfil": "08",
  "insp": "The Most Wanted",
  "inspCasa": "Azzaro",
  "notas": [
   "Cardamomo",
   "Bergamota",
   "Lavanda",
   "Davana",
   "Vainilla",
   "Ámbar"
  ],
  "notasTxt": "Cardamomo, bergamota, lavanda, davana, vainilla y ámbar.",
  "acordes": [
   {
    "k": "ambar",
    "v": 100
   },
   {
    "k": "aromatico",
    "v": 99
   },
   {
    "k": "vainilla",
    "v": 97
   },
   {
    "k": "frutal",
    "v": 95
   },
   {
    "k": "lavanda",
    "v": 92
   },
   {
    "k": "citrico",
    "v": 90
   }
  ],
  "color": "#c88a3e",
  "sensacion": "Vainilla aromática y especiada, a veces con una impresión de caramelos frutales. Dulzor bastante presente.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Tarde y noche",
  "ocasiones": [
   "Citas",
   "salidas",
   "cenas"
  ],
  "link": "https://www.fragrantica.com/perfume/Lattafa-Perfumes/Ansaam-Silver-82788.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "affection-lattafa-pride",
  "n": 49,
  "nombre": "Affection",
  "casa": "Lattafa Pride",
  "perfil": "08",
  "insp": "Yum Pistachio Gelato | 33",
  "inspCasa": "Kayali",
  "notas": [
   "Pistacho",
   "Avellana",
   "Grosella",
   "Lactonas",
   "Vainilla",
   "Tonka"
  ],
  "notasTxt": "Pistacho, avellana, grosella, lactonas, vainilla y tonka.",
  "acordes": [
   {
    "k": "vainilla",
    "v": 100
   },
   {
    "k": "frutos_secos",
    "v": 89
   },
   {
    "k": "dulce",
    "v": 80
   },
   {
    "k": "cremoso",
    "v": 72
   },
   {
    "k": "frutal",
    "v": 47
   }
  ],
  "color": "#dcc195",
  "sensacion": "Frutos secos, flores y crema de vainilla. Para algunos es lechoso y acogedor; para otros, más floral o empolvado.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Tarde y noche",
  "ocasiones": [
   "Casa",
   "citas",
   "salidas tranquilas"
  ],
  "link": "https://www.fragrantica.com/perfume/Lattafa-Perfumes/Affection-92183.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "vanilla-vibe-rayhaan",
  "n": 50,
  "nombre": "Vanilla Vibe",
  "casa": "Rayhaan",
  "perfil": "08",
  "insp": "Comparado con Vanille Antique",
  "inspCasa": "Byredo",
  "notas": [
   "Ciruela",
   "Vainilla",
   "Madera de cachemira",
   "Oud",
   "Ámbar"
  ],
  "notasTxt": "Ciruela, vainilla, madera de cachemira, oud y ámbar.",
  "acordes": [
   {
    "k": "amaderado",
    "v": 100
   },
   {
    "k": "ambar",
    "v": 68
   },
   {
    "k": "oud",
    "v": 66
   },
   {
    "k": "vainilla",
    "v": 62
   },
   {
    "k": "frutal",
    "v": 59
   },
   {
    "k": "almizclado",
    "v": 35
   }
  ],
  "color": "#8c6446",
  "sensacion": "Vainilla oscura, madera y ciruela licorosa. Puede sentirse ahumado o ligeramente polvoriento.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Noche",
  "ocasiones": [
   "Citas",
   "cenas",
   "salidas"
  ],
  "link": "https://www.parfumo.com/Perfumes/rayhaan/vanilla-vibe",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "ameer-al-oudh-intense-oud-lattafa",
  "n": 51,
  "nombre": "Ameer Al Oudh Intense Oud",
  "casa": "Lattafa",
  "perfil": "08",
  "insp": "Comparado con By the Fireplace",
  "inspCasa": "Maison Margiela",
  "notas": [
   "Maderas",
   "Oud",
   "Azúcar",
   "Vainilla",
   "Sándalo"
  ],
  "notasTxt": "Maderas, oud, azúcar, vainilla y sándalo.",
  "acordes": [
   {
    "k": "amaderado",
    "v": 100
   },
   {
    "k": "dulce",
    "v": 62
   },
   {
    "k": "vainilla",
    "v": 41
   },
   {
    "k": "oud",
    "v": 38
   },
   {
    "k": "cremoso",
    "v": 28
   }
  ],
  "color": "#8c6446",
  "sensacion": "Malvaviscos tostados, azúcar quemada y madera ahumada. Dulce, cálido y de sensación acogedora.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Noche",
  "ocasiones": [
   "Casa",
   "salidas",
   "aire libre con frío"
  ],
  "link": "https://www.fragrantica.com/perfume/Lattafa-Perfumes/Ameer-Al-Oudh-Intense-Oud-64947.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "terra-rayhaan",
  "n": 52,
  "nombre": "Terra",
  "casa": "Rayhaan",
  "perfil": "08",
  "insp": "Outlands",
  "inspCasa": "Amouage",
  "notas": [
   "Incienso",
   "Cardamomo",
   "Ámbar",
   "Benjuí",
   "Vainilla"
  ],
  "notasTxt": "Incienso, cardamomo, ámbar, benjuí y vainilla.",
  "acordes": [
   {
    "k": "vainilla",
    "v": 100
   },
   {
    "k": "balsamico",
    "v": 94
   },
   {
    "k": "ambar",
    "v": 61
   },
   {
    "k": "fresco_esp",
    "v": 59
   },
   {
    "k": "ahumado",
    "v": 57
   },
   {
    "k": "dulce",
    "v": 36
   }
  ],
  "color": "#dcc195",
  "sensacion": "Resinas cálidas e incienso. Después aparece una vainilla suave, cremosa y algo ahumada.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Noche",
  "ocasiones": [
   "Salidas",
   "cenas",
   "aire libre"
  ],
  "link": "https://www.fragrantica.com/perfume/Rayhaan/Terra-118549.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "noble-george-privezarah",
  "n": 53,
  "nombre": "Noble George",
  "casa": "Privezarah",
  "perfil": "08",
  "insp": "The Tragedy of Lord George",
  "inspCasa": "Penhaligon’s",
  "notas": [
   "Brandy",
   "Ámbar",
   "Tonka",
   "Notas amaderadas"
  ],
  "notasTxt": "Brandy, ámbar, tonka y notas amaderadas.",
  "acordes": [
   {
    "k": "amaderado",
    "v": 100
   },
   {
    "k": "vainilla",
    "v": 96
   },
   {
    "k": "ambar",
    "v": 91
   },
   {
    "k": "licoroso",
    "v": 87
   },
   {
    "k": "dulce",
    "v": 53
   }
  ],
  "color": "#8c6446",
  "sensacion": "Apertura licorosa cálida; después, madera suave y dulzor de tonka. Pocas reseñas detalladas.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Noche",
  "ocasiones": [
   "Cenas",
   "citas",
   "reuniones"
  ],
  "link": "https://www.fragrantica.com/perfume/Privezarah/Noble-George-86909.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 },
 {
  "id": "phenominal-quatorze-xiv-north-stag-paris-corner",
  "n": 54,
  "nombre": "Phenominal Quatorze XIV",
  "casa": "North Stag / Paris Corner",
  "perfil": "08",
  "insp": "Jazz Club",
  "inspCasa": "Maison Margiela",
  "notas": [
   "Limón",
   "Neroli",
   "Ron",
   "Vetiver",
   "Tabaco",
   "Vainilla",
   "Estoraque"
  ],
  "notasTxt": "Limón, neroli, ron, vetiver, tabaco, vainilla y estoraque.",
  "acordes": [
   {
    "k": "citrico",
    "v": 100
   },
   {
    "k": "dulce",
    "v": 76
   },
   {
    "k": "balsamico",
    "v": 74
   },
   {
    "k": "vainilla",
    "v": 72
   },
   {
    "k": "tabaco",
    "v": 70
   },
   {
    "k": "terroso",
    "v": 69
   }
  ],
  "color": "#e3c450",
  "sensacion": "Cálido, dulce y algo cítrico, con una faceta licorosa. Remite al universo de tabaco y ron de Jazz Club.",
  "temporada": "invierno",
  "temporadaTxt": "Otoño / invierno",
  "momento": "Noche",
  "ocasiones": [
   "Bar",
   "cenas",
   "citas"
  ],
  "link": "https://www.fragrantica.com/perfume/North-Stag/Phenominal-Quatorze-XIV-86871.html",
  "estado": "por-probar",
  "tier": "",
  "puntaje": null,
  "favorito": false,
  "opinion": ""
 }
];
