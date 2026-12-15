const HIDDEN_PRODUCTS = new Set([
  "Tester za kontrolu vode Bazena"
]);

const PRODUCT_PRICES = {
  "Filtreau UV-C Slim": 640,
  "Filter S1-900": 1080,
  "Fliter GLV-600": 660,
  "Nepovratni Ventil D63 sa Klapanom Prividni": 90,
  "Nepovratni Ventil D63 sa MreЕѕicom": 38,
  "Nepovratni Ventil D63": 38,
  "Nepovratni Ventil D50": 30,
  "Kugl Ventil D75": 130,
  "Kugl Ventil D63": 33,
  "Kugl Ventil D50": 25,
  "Kugl Ventil D32": 16,
  "Transformator Kripsol od 300W": 75,
  "Tester Hlor i Ph, kapi": 18,
  "Е ok Hlor Granule": 48,
  "PH -": 35,
  "Hlor Tablete 5 u 1": 50,
  "Flokulant": 25,
  "Algicid": 25,
  "Pump Kripsol KSE 300M (34, 0)": 800,
  "Pump Kripsol KSE 200M (32, 5)": 680,
  "Pump Kripsol KSE 150M (29, 5)": 610,
  "Pump Kripsol KSE 100M (21, 6)": 550,
  "Pump Kripsol KSE 50M (16, 6)": 470,
  "Pump Hayward Blueocean (12, 1)": 360,
  "Pump Hayward CP Red (16, 2)": 310,
  "Pump Hayward SP3008 (22, 6)": 440,
  "Pump Hayward SP3011 (26, 8)": 480,
  "Pump Hayward SP3016 (30, 0)": 530,
  "Pump Kripsol KAP 300 (48, 0)": 1550,
  "Pump Kripsol KRP 250 (39, 2)": 1050,
  "Pump Kripsol OK 100 (21, 1)": 460,
  "Pump Kripsol OK 75 (16, 8)": 420,
  "Pump Kripsol OK 33 (13, 0)": 370,
  "Pump Kripsol NK 51M (13, 5)": 360,
  "Pump Kripsol KNG 150M (29, 2)": 560,
  "Stepenice INOX Mixta": 310,
  "Stepenice INOX Muro": 295,
  "Uglovi za ReЕЎetke": 18,
  "ReЕЎetka za Bazen": 18,
  "Reflektor RGB 36W": 230,
  "Reflektor RGB 20W": 150,
  "Reflektor LED Bijeli 35W": 155,
  "Reflektor LED Bijeli 23W": 90,
  "Vakum Crijevo za ДЌiЕЎД‡enje bazena 8M, 12M, 15M": 68,
  "Teleskop ЕЎipka za usisnu ДЌetku": 49,
  "Mrezica za ДЌiЕЎД‡enje bazena Duboka i Plitka": 25,
  "ДЊetka za usisivaДЌ bazena": 28,
  "Robot ДЌistaДЌ Atlantis Evo": 940,
  "Elektricni Grijac": 550
};

const PRODUCT_TRANSLATIONS = {
  "Filtreau UV-C Slim": {
    en: "Filtreau UV-C Slim",
    ru: "УФ-лампа Filtreau UV-C Slim",
    me: "Filtreau UV-C Slim"
  },
  "Filter GTV": {
    en: "Filter GTV",
    ru: "Фильтр GTV",
    me: "Filter GTV"
  },
  "Filter S1-900": {
    en: "Filter S1-900",
    ru: "Фильтр S1-900",
    me: "Filter S1-900"
  },
  "Filter S2-400": {
    en: "Filter S2-400",
    ru: "Фильтр S2-400",
    me: "Filter S2-400"
  },
  "Fliter GLV-600": {
    en: "Filter GLV-600",
    ru: "Фильтр GLV-600",
    me: "Filter GLV-600"
  },
  "Nepovratni Ventil D63 sa Klapanom Prividni": {
    en: "D63 check valve with visible flap",
    ru: "Обратный клапан D63 с видимой заслонкой",
    me: "Nepovratni ventil D63 sa klapnom providni"
  },
  "Nepovratni Ventil D63 sa MreЕѕicom": {
    en: "D63 check valve with strainer",
    ru: "Обратный клапан D63 с сеткой",
    me: "Nepovratni ventil D63 sa mrežicom"
  },
  "Nepovratni Ventil D75": {
    en: "D75 check valve",
    ru: "Обратный клапан D75",
    me: "Nepovratni ventil D75"
  },
  "Nepovratni Ventil D63": {
    en: "D63 check valve",
    ru: "Обратный клапан D63",
    me: "Nepovratni ventil D63"
  },
  "Nepovratni Ventil D50": {
    en: "D50 check valve",
    ru: "Обратный клапан D50",
    me: "Nepovratni ventil D50"
  },
  "Kugl Ventil D75": {
    en: "D75 ball valve",
    ru: "Шаровой кран D75",
    me: "Kugl ventil D75"
  },
  "Kugl Ventil D63": {
    en: "D63 ball valve",
    ru: "Шаровой кран D63",
    me: "Kugl ventil D63"
  },
  "Kugl Ventil D50": {
    en: "D50 ball valve",
    ru: "Шаровой кран D50",
    me: "Kugl ventil D50"
  },
  "Kugl Ventil D32": {
    en: "D32 ball valve",
    ru: "Шаровой кран D32",
    me: "Kugl ventil D32"
  },
  "Kontaktor CHINT 11 kW": {
    en: "CHINT contactor 11 kW",
    ru: "Контактор CHINT 11 кВт",
    me: "Kontaktor CHINT 11 kW"
  },
  "Kontaktor CHINT 5,5 kW": {
    en: "CHINT contactor 5.5 kW",
    ru: "Контактор CHINT 5,5 кВт",
    me: "Kontaktor CHINT 5,5 kW"
  },
  "Transformator Kripsol od 600W": {
    en: "Kripsol transformer 600W",
    ru: "Трансформатор Kripsol 600 Вт",
    me: "Transformator Kripsol od 600W"
  },
  "Transformator Kripsol od 300W": {
    en: "Kripsol transformer 300W",
    ru: "Трансформатор Kripsol 300 Вт",
    me: "Transformator Kripsol od 300W"
  },
  "Transformator Kripsol od 100W": {
    en: "Kripsol transformer 100W",
    ru: "Трансформатор Kripsol 100 Вт",
    me: "Transformator Kripsol od 100W"
  },
  "Tester Hlor i Ph, kapi": {
    en: "Chlorine and pH drop tester",
    ru: "Капельный тестер хлора и pH",
    me: "Tester hlor i pH, kapi"
  },
  "Tester za kontrolu vode Bazena": {
    en: "Pool water control tester",
    ru: "Тестер контроля воды бассейна",
    me: "Tester za kontrolu vode bazena"
  },
  "Е ok Hlor Granule": {
    en: "Shock chlorine granules",
    ru: "Шок-хлор гранулы",
    me: "Šok hlor granule"
  },
  "PH -": {
    en: "pH minus",
    ru: "pH минус",
    me: "pH minus"
  },
  "Hlor Tablete 5 u 1": {
    en: "5-in-1 chlorine tablets",
    ru: "Хлорные таблетки 5 в 1",
    me: "Hlor tablete 5 u 1"
  },
  "Flokulant": {
    en: "Flocculant",
    ru: "Флокулянт",
    me: "Flokulant"
  },
  "Algicid": {
    en: "Algaecide",
    ru: "Альгицид",
    me: "Algicid"
  },
  "Pump Kripsol KSE 300M (34, 0)": {
    en: "Pump Kripsol KSE 300M (34, 0)",
    ru: "Насос Kripsol KSE 300M (34, 0)",
    me: "Pumpa Kripsol KSE 300M (34, 0)"
  },
  "Pump Kripsol KSE 200M (32, 5)": {
    en: "Pump Kripsol KSE 200M (32, 5)",
    ru: "Насос Kripsol KSE 200M (32, 5)",
    me: "Pumpa Kripsol KSE 200M (32, 5)"
  },
  "Pump Kripsol KSE 150M (29, 5)": {
    en: "Pump Kripsol KSE 150M (29, 5)",
    ru: "Насос Kripsol KSE 150M (29, 5)",
    me: "Pumpa Kripsol KSE 150M (29, 5)"
  },
  "Pump Kripsol KSE 100M (21, 6)": {
    en: "Pump Kripsol KSE 100M (21, 6)",
    ru: "Насос Kripsol KSE 100M (21, 6)",
    me: "Pumpa Kripsol KSE 100M (21, 6)"
  },
  "Pump Kripsol KSE 75M (11, 5)": {
    en: "Pump Kripsol KSE 75M (11, 5)",
    ru: "Насос Kripsol KSE 75M (11, 5)",
    me: "Pumpa Kripsol KSE 75M (11, 5)"
  },
  "Pump Kripsol KSE 50M (16, 6)": {
    en: "Pump Kripsol KSE 50M (16, 6)",
    ru: "Насос Kripsol KSE 50M (16, 6)",
    me: "Pumpa Kripsol KSE 50M (16, 6)"
  },
  "Pump Hayward Blueocean (12, 1)": {
    en: "Pump Hayward Blueocean (12, 1)",
    ru: "Насос Hayward Blueocean (12, 1)",
    me: "Pumpa Hayward Blueocean (12, 1)"
  },
  "Pump Hayward CP Red (16, 2)": {
    en: "Pump Hayward CP Red (16, 2)",
    ru: "Насос Hayward CP Red (16, 2)",
    me: "Pumpa Hayward CP Red (16, 2)"
  },
  "Pump Hayward SP3008 (22, 6)": {
    en: "Pump Hayward SP3008 (22, 6)",
    ru: "Насос Hayward SP3008 (22, 6)",
    me: "Pumpa Hayward SP3008 (22, 6)"
  },
  "Pump Hayward SP3011 (26, 8)": {
    en: "Pump Hayward SP3011 (26, 8)",
    ru: "Насос Hayward SP3011 (26, 8)",
    me: "Pumpa Hayward SP3011 (26, 8)"
  },
  "Pump Hayward SP3016 (30, 0)": {
    en: "Pump Hayward SP3016 (30, 0)",
    ru: "Насос Hayward SP3016 (30, 0)",
    me: "Pumpa Hayward SP3016 (30, 0)"
  },
  "Pump Kripsol KAP 300 (48, 0)": {
    en: "Pump Kripsol KAP 300 (48, 0)",
    ru: "Насос Kripsol KAP 300 (48, 0)",
    me: "Pumpa Kripsol KAP 300 (48, 0)"
  },
  "Pump Kripsol KRP 250 (39, 2)": {
    en: "Pump Kripsol KRP 250 (39, 2)",
    ru: "Насос Kripsol KRP 250 (39, 2)",
    me: "Pumpa Kripsol KRP 250 (39, 2)"
  },
  "Pump Kripsol OK 100 (21, 1)": {
    en: "Pump Kripsol OK 100 (21, 1)",
    ru: "Насос Kripsol OK 100 (21, 1)",
    me: "Pumpa Kripsol OK 100 (21, 1)"
  },
  "Pump Kripsol OK 75 (16, 8)": {
    en: "Pump Kripsol OK 75 (16, 8)",
    ru: "Насос Kripsol OK 75 (16, 8)",
    me: "Pumpa Kripsol OK 75 (16, 8)"
  },
  "Pump Kripsol OK 33 (13, 0)": {
    en: "Pump Kripsol OK 33 (13, 0)",
    ru: "Насос Kripsol OK 33 (13, 0)",
    me: "Pumpa Kripsol OK 33 (13, 0)"
  },
  "Pump Kripsol NK 51M (13, 5)": {
    en: "Pump Kripsol NK 51M (13, 5)",
    ru: "Насос Kripsol NK 51M (13, 5)",
    me: "Pumpa Kripsol NK 51M (13, 5)"
  },
  "Pump Kripsol NK 33M (8, 4)": {
    en: "Pump Kripsol NK 33M (8, 4)",
    ru: "Насос Kripsol NK 33M (8, 4)",
    me: "Pumpa Kripsol NK 33M (8, 4)"
  },
  "Pump Kripsol KNG 200M (26, 2)": {
    en: "Pump Kripsol KNG 200M (26, 2)",
    ru: "Насос Kripsol KNG 200M (26, 2)",
    me: "Pumpa Kripsol KNG 200M (26, 2)"
  },
  "Pump Kripsol KNG 150M (29, 2)": {
    en: "Pump Kripsol KNG 150M (29, 2)",
    ru: "Насос Kripsol KNG 150M (29, 2)",
    me: "Pumpa Kripsol KNG 150M (29, 2)"
  },
  "Pump Kripsol KNG 100M (15, 9)": {
    en: "Pump Kripsol KNG 100M (15, 9)",
    ru: "Насос Kripsol KNG 100M (15, 9)",
    me: "Pumpa Kripsol KNG 100M (15, 9)"
  },
  "Pump Kripsol KNG 75M (12, 0)": {
    en: "Pump Kripsol KNG 75M (12, 0)",
    ru: "Насос Kripsol KNG 75M (12, 0)",
    me: "Pumpa Kripsol KNG 75M (12, 0)"
  },
  "Stepenice INOX Mixta": {
    en: "INOX Mixta ladder",
    ru: "Лестница INOX Mixta",
    me: "Stepenice INOX Mixta"
  },
  "Stepenice INOX Muro": {
    en: "INOX Muro ladder",
    ru: "Лестница INOX Muro",
    me: "Stepenice INOX Muro"
  },
  "Stepenice INOX Standard": {
    en: "INOX Standard ladder",
    ru: "Лестница INOX Standard",
    me: "Stepenice INOX Standard"
  },
  "Uglovi za ReЕЎetke": {
    en: "Grating corners",
    ru: "Углы для решетки",
    me: "Uglovi za rešetke"
  },
  "ReЕЎetka za Bazen": {
    en: "Pool grating",
    ru: "Решетка для бассейна",
    me: "Rešetka za bazen"
  },
  "Rukohvat za bazen INOX": {
    en: "INOX pool handrail",
    ru: "Поручень для бассейна INOX",
    me: "Rukohvat za bazen INOX"
  },
  "Reflektor RGB 36W": {
    en: "RGB light 36W",
    ru: "RGB прожектор 36 Вт",
    me: "Reflektor RGB 36W"
  },
  "Reflektor RGB 20W": {
    en: "RGB light 20W",
    ru: "RGB прожектор 20 Вт",
    me: "Reflektor RGB 20W"
  },
  "Reflektor LED Bijeli 35W": {
    en: "White LED light 35W",
    ru: "Белый LED прожектор 35 Вт",
    me: "Reflektor LED bijeli 35W"
  },
  "Reflektor LED Bijeli 23W": {
    en: "White LED light 23W",
    ru: "Белый LED прожектор 23 Вт",
    me: "Reflektor LED bijeli 23W"
  },
  "Vakum Crijevo za ДЌiЕЎД‡enje bazena 8M, 12M, 15M": {
    en: "Vacuum hose for pool cleaning 8M, 12M, 15M",
    ru: "Вакуумный шланг для чистки бассейна 8 м, 12 м, 15 м",
    me: "Vakum crijevo za čišćenje bazena 8M, 12M, 15M"
  },
  "Teleskop ЕЎipka za usisnu ДЌetku": {
    en: "Telescopic pole for vacuum brush",
    ru: "Телескопическая штанга для вакуумной щетки",
    me: "Teleskop šipka za usisnu četku"
  },
  "Mrezica za ДЌiЕЎД‡enje bazena Duboka i Plitka": {
    en: "Deep and shallow pool cleaning net",
    ru: "Сачок для чистки бассейна глубокий и мелкий",
    me: "Mrežica za čišćenje bazena duboka i plitka"
  },
  "ДЊetka za usisivaДЌ bazena": {
    en: "Pool vacuum brush",
    ru: "Щетка для пылесоса бассейна",
    me: "Četka za usisivač bazena"
  },
  "Robot ДЌistaДЌ Atlantis Evo": {
    en: "Atlantis Evo cleaning robot",
    ru: "Робот-очиститель Atlantis Evo",
    me: "Robot čistač Atlantis Evo"
  },
  "Elektricni Grijac": {
    en: "Electric heater",
    ru: "Электрический нагреватель",
    me: "Električni grijač"
  }
};

HIDDEN_PRODUCTS.add("Stepenice INOX Standard");
HIDDEN_PRODUCTS.add("Rešetka za Bazen");
HIDDEN_PRODUCTS.add("Uglovi za Rešetke");
HIDDEN_PRODUCTS.add("Vakum Crijevo za čišćenje bazena 8M, 12M, 15M");
HIDDEN_PRODUCTS.add("Mrezica za čišćenje bazena Duboka i Plitka");
HIDDEN_PRODUCTS.add("Robot čistač Atlantis Evo");

Object.assign(PRODUCT_PRICES, {
  "Filter GTV": null,
  "Filter S1-900": null,
  "Filter S2-400": null,
  "Filter GLV - 500": 530,
  "Fliter GLV-600": 660,
  "Filter S1 - 800 SIDE": 1080,
  "Filter CALIFORNIA D 500": 340,
  "Filter CALIFORNIA D 600": 380,
  "Šok Hlor Granule": 48,
  "Ugao za resetke od 20cm": 18,
  "Ugao za resetke od 25cm": 19,
  "Resetka za preliv od 19.5cm": 18,
  "Resetka za preliv od 25 cm": 19,
  "Vakum Crijevo za čišćenje bazena 9M": 50,
  "Vakum Crijevo za čišćenje bazena 12M": 68,
  "Vakum Crijevo za čišćenje bazena 15M": null,
  "Mrezica za čišćenje bazena Duboka": 25,
  "Mrezica za čišćenje bazena Plitka": 25,
  "Teleskop šipka za usisnu četku": 49,
  "Četka za usisivač bazena": 49,
  "Robot Usivac Kripsol Atlantis Evo": 940,
  "Mini Reflektor Led od 7W": 70,
  "Mini Reflektor Led RGB od 4W": 110
});

Object.assign(PRODUCT_TRANSLATIONS, {
  "Filter GLV - 500": {
    en: "Filter GLV - 500",
    ru: "Фильтр GLV - 500",
    me: "Filter GLV - 500"
  },
  "Filter S1 - 800 SIDE": {
    en: "Filter S1 - 800 SIDE",
    ru: "Фильтр S1 - 800 SIDE",
    me: "Filter S1 - 800 SIDE"
  },
  "Filter CALIFORNIA D 500": {
    en: "Filter CALIFORNIA D 500",
    ru: "Фильтр CALIFORNIA D 500",
    me: "Filter CALIFORNIA D 500"
  },
  "Filter CALIFORNIA D 600": {
    en: "Filter CALIFORNIA D 600",
    ru: "Фильтр CALIFORNIA D 600",
    me: "Filter CALIFORNIA D 600"
  },
  "Reflektor LED Bijeli 23W": {
    en: "White LED light 24W",
    ru: "Белый LED прожектор 24 Вт",
    me: "Reflektor LED bijeli 24W"
  },
  "Šok Hlor Granule": {
    en: "Shock chlorine granules",
    ru: "Шок-хлор гранулы",
    me: "Šok hlor granule"
  },
  "Ugao za resetke od 20cm": {
    en: "Grating corner 20cm",
    ru: "Угол для решетки 20 см",
    me: "Ugao za rešetke od 20cm"
  },
  "Ugao za resetke od 25cm": {
    en: "Grating corner 25cm",
    ru: "Угол для решетки 25 см",
    me: "Ugao za rešetke od 25cm"
  },
  "Resetka za preliv od 19.5cm": {
    en: "Overflow grating 19.5cm",
    ru: "Переливная решетка 19,5 см",
    me: "Rešetka za preliv od 19.5cm"
  },
  "Resetka za preliv od 25 cm": {
    en: "Overflow grating 25cm",
    ru: "Переливная решетка 25 см",
    me: "Rešetka za preliv od 25 cm"
  },
  "Vakum Crijevo za čišćenje bazena 9M": {
    en: "Vacuum hose for pool cleaning 9M",
    ru: "Вакуумный шланг для чистки бассейна 9 м",
    me: "Vakum crijevo za čišćenje bazena 9M"
  },
  "Vakum Crijevo za čišćenje bazena 12M": {
    en: "Vacuum hose for pool cleaning 12M",
    ru: "Вакуумный шланг для чистки бассейна 12 м",
    me: "Vakum crijevo za čišćenje bazena 12M"
  },
  "Vakum Crijevo za čišćenje bazena 15M": {
    en: "Vacuum hose for pool cleaning 15M",
    ru: "Вакуумный шланг для чистки бассейна 15 м",
    me: "Vakum crijevo za čišćenje bazena 15M"
  },
  "Mrezica za čišćenje bazena Duboka": {
    en: "Deep pool cleaning net",
    ru: "Глубокий сачок для чистки бассейна",
    me: "Mrežica za čišćenje bazena duboka"
  },
  "Mrezica za čišćenje bazena Plitka": {
    en: "Shallow pool cleaning net",
    ru: "Плоский сачок для чистки бассейна",
    me: "Mrežica za čišćenje bazena plitka"
  },
  "Teleskop šipka za usisnu četku": {
    en: "Telescopic pole for vacuum brush",
    ru: "Телескопическая штанга для вакуумной щетки",
    me: "Teleskop šipka za usisnu četku"
  },
  "Četka za usisivač bazena": {
    en: "Pool vacuum brush",
    ru: "Щетка для пылесоса бассейна",
    me: "Četka za usisivač bazena"
  },
  "Robot Usivac Kripsol Atlantis Evo": {
    en: "Kripsol Atlantis Evo vacuum robot",
    ru: "Робот-пылесос Kripsol Atlantis Evo",
    me: "Robot usisivač Kripsol Atlantis Evo"
  },
  "Mini Reflektor Led od 7W": {
    en: "Mini LED light 7W",
    ru: "Мини LED прожектор 7 Вт",
    me: "Mini reflektor LED od 7W"
  },
  "Mini Reflektor Led RGB od 4W": {
    en: "Mini RGB LED light 4W",
    ru: "Мини RGB LED прожектор 4 Вт",
    me: "Mini reflektor LED RGB od 4W"
  }
});

Object.assign(PRODUCT_PRICES, {
  "Elektroliza Soli KLX 50 gr/h": null,
  "Elektroliza Soli KLX 33 gr/h": null,
  "Elektroliza Soli KLX 22 gr/h": 1500,
  "Elektroliza Soli KLX 16 gr/h": null,
  "Dozir pumpa sa sondom za RX": 570,
  "Dozir Pumpa sa Sondom za PH": 550,
  "Toplotna Pumpa HAYWARD PRO ENP113T": 2849,
  "Solarni tus Starmatrix 20L": 280,
  "Potopna Pumpa Dab Very 400M": 229,
  "Nepovratni Ventil sa klapnom providni D63": 90,
  "Holender + Navoj D50": 8,
  "Holender + Navoj D63": "8.80",
  "PVC Cevi sa mufom 32 mm": "11.50",
  "PVC Cevi sa mufom 50 mm": "16.50",
  "PVC Cevi sa mufom 63 mm": 24,
  "Skimer mala usta (+10 cm)": 120,
  "Skimer veliki usta": 110,
  "Podna mlaznica D63": 15,
  "Zidna mlaznica D50": 13,
  "Zidna mlaznica D63": 15,
  "Podna mlaznica (Velika) D63": null,
  "Podna mlaznica (Velika) D50": null,
  "Slivnik Kripsol": 27,
  "pH Decreaser 25 KG 40%": 58,
  "pH Decreaser 20L": 46,
  "Sodium Hypochlorite 25KG": 55,
  "Щетка алюминиевая для пылесоса": 55
});

Object.assign(PRODUCT_PRICES, {
  "Nepovratni Ventil D63 sa Klapanom Prividni": "3.70",
  "Nepovratni Ventil D63": 40,
  "Holender + Navoj D63": 10,
  "Transformator Kripsol od 300W": 140,
  "Transformator AtlasPool": 75,
  "Tester Hlor i Ph, kapi": 20,
  "Šok Hlor Granule": 50,
  "pH Decreaser 25 KG 40%": 60,
  "Ugao za resetke od 20cm": 20,
  "Ugao za resetke od 25cm": 25,
  "Resetka za preliv od 19.5cm": 20,
  "Resetka za preliv od 25 cm": 25,
  "Potopna Pumpa Dab Very 400M": 230,
  "Slivnik Kripsol": 30,
  "Podna mlaznica (Velika) D63": 25,
  "Podna mlaznica (Velika) D50": 25,
  "Teleskop šipka za usisnu četku": 50,
  "Četka za usisivač bazena": 30,
  "Robot Usivac Kripsol Atlantis Evo": 950
});

Object.assign(PRODUCT_TRANSLATIONS, {
  "Nepovratni Ventil D63 sa Klapanom Prividni": {
    en: "Elbow 63 mm",
    ru: "Колено 63 мм",
    me: "Koleno 63 mm"
  },
  "Transformator AtlasPool": {
    en: "AtlasPool transformer",
    ru: "Трансформатор AtlasPool",
    me: "Transformator AtlasPool"
  },
  "Toplotna Pumpa HAYWARD PRO ENP113T": {
    en: "Hayward PRO ENP113T 13 kW heat pump",
    ru: "Тепловой насос Hayward PRO ENP113T 13 кВт",
    me: "Toplotna pumpa Hayward PRO ENP113T 13 kW"
  },
  "Fairland X20-32CT 32 kW": {
    en: "Fairland X20-32CT 32 kW",
    ru: "Тепловой насос Fairland X20-32CT 32 кВт",
    me: "Toplotna pumpa Fairland X20-32CT 32 kW"
  },
  "NBSPW06 6 kW": { en: "NBSPW06 6 kW", ru: "Тепловой насос NBSPW06 6 кВт", me: "Toplotna pumpa NBSPW06 6 kW" },
  "NBSPW09 9 kW": { en: "NBSPW09 9 kW", ru: "Тепловой насос NBSPW09 9 кВт", me: "Toplotna pumpa NBSPW09 9 kW" },
  "NBSPW12 12 kW": { en: "NBSPW12 12 kW", ru: "Тепловой насос NBSPW12 12 кВт", me: "Toplotna pumpa NBSPW12 12 kW" },
  "NBSPW16 16 kW": { en: "NBSPW16 16 kW", ru: "Тепловой насос NBSPW16 16 кВт", me: "Toplotna pumpa NBSPW16 16 kW" },
  "NBSPW20 20 kW": { en: "NBSPW20 20 kW", ru: "Тепловой насос NBSPW20 20 кВт", me: "Toplotna pumpa NBSPW20 20 kW" },
  "NBSPW24 24 kW": { en: "NBSPW24 24 kW", ru: "Тепловой насос NBSPW24 24 кВт", me: "Toplotna pumpa NBSPW24 24 kW" },
  "NBSPW29 29 kW": { en: "NBSPW29 29 kW", ru: "Тепловой насос NBSPW29 29 кВт", me: "Toplotna pumpa NBSPW29 29 kW" },
  "NBSPW33 33 kW": { en: "NBSPW33 33 kW", ru: "Тепловой насос NBSPW33 33 кВт", me: "Toplotna pumpa NBSPW33 33 kW" },
  "Compressor ULTRA 9000 2.0HP": {
    en: "Compressor ULTRA 9000 2.0HP",
    ru: "Компрессор ULTRA 9000 2.0 л.с.",
    me: "Kompresor ULTRA 9000 2.0HP"
  },
  "Nepovratni Ventil D63 sa Mrežicom": {
    en: "D63 check valve with strainer",
    ru: "Обратный клапан D63 с сеткой",
    me: "Nepovratni ventil D63 sa mrežicom"
  },
  "Elektroliza Soli KLX 50 gr/h": {
    en: "Salt electrolysis KLX 50 g/h",
    ru: "Солевая электролизная установка KLX 50 г/ч",
    me: "Elektroliza soli KLX 50 gr/h"
  },
  "Elektroliza Soli KLX 33 gr/h": {
    en: "Salt electrolysis KLX 33 g/h",
    ru: "Солевая электролизная установка KLX 33 г/ч",
    me: "Elektroliza soli KLX 33 gr/h"
  },
  "Elektroliza Soli KLX 22 gr/h": {
    en: "Salt electrolysis KLX 22 g/h",
    ru: "Солевая электролизная установка KLX 22 г/ч",
    me: "Elektroliza soli KLX 22 gr/h"
  },
  "Elektroliza Soli KLX 16 gr/h": {
    en: "Salt electrolysis KLX 16 g/h",
    ru: "Солевая электролизная установка KLX 16 г/ч",
    me: "Elektroliza soli KLX 16 gr/h"
  },
  "Dozir pumpa sa sondom za RX": {
    en: "Dosing pump with RX probe",
    ru: "Дозирующий насос с датчиком RX",
    me: "Dozir pumpa sa sondom za RX"
  },
  "Dozir Pumpa sa Sondom za PH": {
    en: "Dosing pump with pH probe",
    ru: "Дозирующий насос с датчиком pH",
    me: "Dozir pumpa sa sondom za pH"
  },
  "Toplotna Pumpa HAYWARD PRO ENP113T": {
    en: "Hayward PRO ENP113T heat pump",
    ru: "Тепловой насос Hayward PRO ENP113T",
    me: "Toplotna pumpa HAYWARD PRO ENP113T"
  },
  "Solarni tus Starmatrix 20L": {
    en: "Starmatrix 20L solar shower",
    ru: "Солнечный душ Starmatrix 20L",
    me: "Solarni tuš Starmatrix 20L"
  },
  "Potopna Pumpa Dab Very 400M": {
    en: "DAB Very 400M submersible pump",
    ru: "Погружной насос DAB Very 400M",
    me: "Potopna pumpa DAB Very 400M"
  },
  "Nepovratni Ventil sa klapnom providni D63": {
    en: "D63 transparent check valve with flap",
    ru: "Прозрачный обратный клапан с заслонкой D63",
    me: "Nepovratni ventil sa klapnom providni D63"
  },
  "Holender + Navoj D50": {
    en: "Union with thread D50",
    ru: "Муфта с резьбой D50",
    me: "Holender + navoj D50"
  },
  "Holender + Navoj D63": {
    en: "Union with thread D63",
    ru: "Муфта с резьбой D63",
    me: "Holender + navoj D63"
  },
  "PVC Cevi sa mufom 32 mm": {
    en: "PVC pipe with socket 32 mm",
    ru: "ПВХ труба с муфтой 32 мм",
    me: "PVC cijev sa mufom 32 mm"
  },
  "PVC Cevi sa mufom 50 mm": {
    en: "PVC pipe with socket 50 mm",
    ru: "ПВХ труба с муфтой 50 мм",
    me: "PVC cijev sa mufom 50 mm"
  },
  "PVC Cevi sa mufom 63 mm": {
    en: "PVC pipe with socket 63 mm",
    ru: "ПВХ труба с муфтой 63 мм",
    me: "PVC cijev sa mufom 63 mm"
  },
  "Skimer mala usta (+10 cm)": {
    en: "Small-mouth skimmer (+10 cm)",
    ru: "Скиммер малое горло (+10 см)",
    me: "Skimer mala usta (+10 cm)"
  },
  "Skimer veliki usta": {
    en: "Wide-mouth skimmer",
    ru: "Скиммер широкое горло",
    me: "Skimer velika usta"
  },
  "Podna mlaznica D63": {
    en: "Floor inlet D63",
    ru: "Донная форсунка D63",
    me: "Podna mlaznica D63"
  },
  "Zidna mlaznica D50": {
    en: "Wall inlet D50",
    ru: "Стеновая форсунка D50",
    me: "Zidna mlaznica D50"
  },
  "Zidna mlaznica D63": {
    en: "Wall inlet D63",
    ru: "Стеновая форсунка D63",
    me: "Zidna mlaznica D63"
  },
  "Podna mlaznica (Velika) D63": {
    en: "Large floor inlet D63",
    ru: "Большая донная форсунка D63",
    me: "Podna mlaznica (velika) D63"
  },
  "Podna mlaznica (Velika) D50": {
    en: "Large floor inlet D50",
    ru: "Большая донная форсунка D50",
    me: "Podna mlaznica (velika) D50"
  },
  "Slivnik Kripsol": {
    en: "Kripsol main drain",
    ru: "Донный слив Kripsol",
    me: "Slivnik Kripsol"
  },
  "pH Decreaser 25 KG 40%": {
    en: "pH Decreaser 25 KG 40%",
    ru: "Понизитель pH 25 кг 40%",
    me: "pH umanjivač 25 kg 40%"
  },
  "pH Decreaser 20L": {
    en: "pH Decreaser 20L",
    ru: "Понизитель pH 20 л",
    me: "pH umanjivač 20 l"
  },
  "Sodium Hypochlorite 25KG": {
    en: "Sodium Hypochlorite 25KG",
    ru: "Гипохлорит натрия 25 кг",
    me: "Natrijum hipohlorit 25 kg"
  },
  "Щетка алюминиевая для пылесоса": {
    en: "Aluminum vacuum brush",
    ru: "Щетка алюминиевая для пылесоса",
    me: "Aluminijumska četka za usisivač"
  }
});

Object.assign(PRODUCT_PRICES, {
  "Compressor ULTRA 9000 2.0HP": 440
});

Object.assign(PRODUCT_TRANSLATIONS, {
  "Toplotna Pumpa HAYWARD PRO ENP113T": {
    en: "AccesLine Hayward HP3131DT3HM 13 kW",
    ru: "AccesLine Hayward HP3131DT3HM 13 кВт",
    me: "AccesLine Hayward HP3131DT3HM 13 kW"
  },
  "Compressor ULTRA 9000 2.0HP": {
    en: "Compressor ULTRA 9000 2.0 HP",
    ru: "Компрессор ULTRA 9000 2.0 HP",
    me: "Kompresor ULTRA 9000 2.0 HP"
  }
});

function productMetaName(product, language) {
  if (language === "en" && product.name_en) return product.name_en;
  return PRODUCT_TRANSLATIONS[product.name]?.[language] || product.name;
}

function productMetaPrice(product) {
  return Object.prototype.hasOwnProperty.call(PRODUCT_PRICES, product.name)
    ? PRODUCT_PRICES[product.name]
    : product.price;
}
