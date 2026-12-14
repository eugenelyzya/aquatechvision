const DOCUMENTS = {
  kse: {
    technicalDataSheet: "https://cdn.hayward.fr/production/media/1/2/1/9/1/014e36.pdf",
    productParts: "https://cdn.hayward.fr/production/media/4/6/7/1/45212e.pdf",
    technicalNotice: "https://cdn.hayward.fr/production/media/8/3/0/7/eaa735.pdf"
  },
  ok: {
    technicalDataSheet: "https://cdn.hayward.fr/production/media/1/2/2/0/9/a7993b.pdf",
    productParts: "https://cdn.hayward.fr/production/media/4/6/7/6/2307e2.pdf",
    technicalNotice: "https://cdn.hayward.fr/production/media/8/3/0/3/6258c7.pdf"
  },
  nk: {
    technicalDataSheet: "https://cdn.hayward.fr/production/media/1/2/2/0/7/2ac6fe.pdf",
    productParts: "https://cdn.hayward.fr/production/media/4/6/6/9/87b394.pdf",
    technicalNotice: "https://cdn.hayward.fr/production/media/8/3/0/5/e82852.pdf"
  },
  kng: {
    technicalDataSheet: "https://cdn.hayward.fr/production/media/1/2/2/0/3/b5ea24.pdf",
    productParts: "https://cdn.hayward.fr/production/media/4/6/7/2/b0c58b.pdf",
    technicalNotice: "https://cdn.hayward.fr/production/media/8/3/0/4/f817c0.pdf"
  },
  klx: {
    technicalDataSheet: "https://cdn.hayward.fr/production/media/8/3/6/0/dcdc03.pdf"
  },
  solarShower: {
    technicalNotice: "https://www.starmatrixpool.com/starmatrix-ss0912-18l-bending-tube-solar-shower-with-metal-handle-product/"
  },
  verty: {
    technicalDataSheet: "https://www.dabpumps.com/sites/default/files/document/verty_nova_dab_technical_sheet_en.pdf",
    technicalNotice: "https://dna.dabpumps.com/dat/Docs/DAB/EN/Cod_60122963.pdf"
  },
  skimmerSmall: {
    productParts: "https://gemas.com.tr/en/spare-parts/product/04111E"
  },
  skimmerWide: {
    technicalNotice: "https://atlaspool.com.tr/en/detail/wide-mouth-skimmer-513"
  },
  ultra9000: {
    technicalNotice: "https://www.airsupplyflorida.com/products/ultra-9000/#prettyPhoto"
  },
  fairlandX20: {
    technicalNotice: "https://www.fairland.com.cn/product/x20.html"
  }
};

const STORE_CATALOG = [
  {
    category: "Desinfaction",
    label: "Desinfaction",
    products: [
      {
        name: "Filtreau UV-C Slim",
        image: "assets/Goods/Desinfaction/Filtreau-UV-C-Slim.webp",
        price: 489
      },
      {
        name: "Elektroliza Soli KLX 50 gr/h",
        image: "assets/Goods/Imported/Desinfaction/elektroliza-soli-klx-50-gr-h.png",
        price: null,
        documents: DOCUMENTS.klx
      },
      {
        name: "Elektroliza Soli KLX 33 gr/h",
        image: "assets/Goods/Imported/Desinfaction/elektroliza-soli-klx-50-gr-h.png",
        price: null,
        documents: DOCUMENTS.klx
      },
      {
        name: "Elektroliza Soli KLX 22 gr/h",
        image: "assets/Goods/Imported/Desinfaction/elektroliza-soli-klx-50-gr-h.png",
        price: 1500,
        documents: DOCUMENTS.klx
      },
      {
        name: "Elektroliza Soli KLX 16 gr/h",
        image: "assets/Goods/Imported/Desinfaction/elektroliza-soli-klx-50-gr-h.png",
        price: null,
        documents: DOCUMENTS.klx
      },
      {
        name: "Dozir pumpa sa sondom za RX",
        image: "assets/Goods/Imported/Desinfaction/dozir-pumpa-sa-sondom-za-rx.png",
        price: 570
      },
      {
        name: "Dozir Pumpa sa Sondom za PH",
        image: "assets/Goods/Imported/Desinfaction/dozir-pumpa-sa-sondom-za-ph.png",
        price: 550
      }
    ]
  },
  {
    category: "Filters",
    label: "Filters",
    products: [
      {
        name: "Filter GTV",
        image: "assets/Goods/Filters/Filter GTV.jpg",
        price: null
      },
      {
        name: "Filter S1-900",
        image: "assets/Goods/Filters/Filter S1-900.png",
        price: null
      },
      {
        name: "Filter S2-400",
        image: "assets/Goods/Filters/Filter S2-400.jpg",
        price: null
      },
      {
        name: "Filter GLV - 500",
        image: "assets/Goods/Filters/Fliter GLV-600.png",
        price: 530
      },
      {
        name: "Fliter GLV-600",
        image: "assets/Goods/Filters/Fliter GLV-600.png",
        price: 660
      },
      {
        name: "Filter S1 - 800 SIDE",
        image: "assets/Goods/Filters/Filter S1-900.png",
        price: 1080
      },
      {
        name: "Filter CALIFORNIA D 500",
        image: "assets/Goods/Pumps/Filter CALIFORNIA D 500.JPG",
        price: 340
      },
      {
        name: "Filter CALIFORNIA D 600",
        image: "assets/Goods/Pumps/Filter CALIFORNIA D 500.JPG",
        price: 380
      }
    ]
  },
  {
    category: "Pvc",
    label: "PVC pipes and fittings",
    products: [
      {
        name: "Nepovratni Ventil D63 sa Klapanom Prividni",
        image: "assets/Goods/Imported/Pvc/nepovratni-ventil-d63-sa-klapanom-prividni.webp",
        price: "3.70"
      },
      {
        name: "Nepovratni Ventil D63 sa Mrežicom",
        image: "assets/Goods/Imported/Pvc/nepovratni-ventil-d63-sa-mrezicom.jpg",
        price: null
      },
      {
        name: "Nepovratni Ventil D75",
        image: "assets/Goods/Imported/Pvc/nepovratni-ventil-d75.jpg",
        price: null
      },
      {
        name: "Nepovratni Ventil D63",
        image: "assets/Goods/Imported/Pvc/nepovratni-ventil-d75.jpg",
        price: 40
      },
      {
        name: "Nepovratni Ventil D50",
        image: "assets/Goods/Imported/Pvc/nepovratni-ventil-d75.jpg",
        price: null
      },
      {
        name: "Kugl Ventil D75",
        image: "assets/Goods/Imported/Pvc/kugl-ventil-d75.jpg",
        price: null
      },
      {
        name: "Kugl Ventil D63",
        image: "assets/Goods/Imported/Pvc/kugl-ventil-d75.jpg",
        price: null
      },
      {
        name: "Kugl Ventil D50",
        image: "assets/Goods/Imported/Pvc/kugl-ventil-d75.jpg",
        price: null
      },
      {
        name: "Kugl Ventil D32",
        image: "assets/Goods/Imported/Pvc/kugl-ventil-d75.jpg",
        price: null
      },
      {
        name: "Nepovratni Ventil sa klapnom providni D63",
        image: "assets/Goods/Fittings/Nepovratni Ventil sa klapnom providni D63.JPG",
        price: 90
      },
      {
        name: "Holender + Navoj D50",
        image: "assets/Goods/Fittings/holender.JPG",
        price: 8
      },
      {
        name: "Holender + Navoj D63",
        image: "assets/Goods/Fittings/holender.JPG",
        price: 10
      },
      {
        name: "PVC Cevi sa mufom 32 mm",
        image: "assets/Goods/Imported/Pvc/pvc-cevi-sa-mufom.jpg",
        price: "11.50"
      },
      {
        name: "PVC Cevi sa mufom 50 mm",
        image: "assets/Goods/Imported/Pvc/pvc-cevi-sa-mufom.jpg",
        price: "16.50"
      },
      {
        name: "PVC Cevi sa mufom 63 mm",
        image: "assets/Goods/Imported/Pvc/pvc-cevi-sa-mufom.jpg",
        price: 24
      }
    ]
  },
  {
    category: "ElectricalCabinets",
    label: "Electrical cabinets",
    products: [
      {
        name: "Kontaktor CHINT 11 kW",
        image: "assets/Goods/Imported/ElectricalCabinets/kontaktor-chint-11-kw.webp",
        price: null
      },
      {
        name: "Kontaktor CHINT 5,5 kW",
        image: "assets/Goods/Imported/ElectricalCabinets/kontaktor-chint-5-5-kw.png",
        price: null
      },
      {
        name: "Transformator Kripsol od 600W",
        image: "assets/Goods/Imported/ElectricalCabinets/transformator-kripsol-od-600w.jpg",
        price: null
      },
      {
        name: "Transformator Kripsol od 300W",
        image: "assets/Goods/Imported/ElectricalCabinets/transformator-kripsol-od-600w.jpg",
        price: 140
      },
      {
        name: "Transformator AtlasPool",
        image: "assets/Goods/Imported/ElectricalCabinets/transformator-kripsol-od-600w.jpg",
        price: 75
      },
      {
        name: "Transformator Kripsol od 100W",
        image: "assets/Goods/Imported/ElectricalCabinets/transformator-kripsol-od-600w.jpg",
        price: null
      }
    ]
  },
  {
    category: "Chemicals",
    label: "Pool chemicals",
    products: [
      {
        name: "Tester Hlor i Ph, kapi",
        image: "assets/Goods/Imported/Chemicals/tester-hlor-i-ph-kapi.png",
        price: 20
      },
      {
        name: "Tester za kontrolu vode Bazena",
        image: "assets/Goods/Imported/Chemicals/tester-za-kontrolu-vode-bazena.png",
        price: null
      },
      {
        name: "Šok Hlor Granule",
        image: "assets/Goods/Imported/Chemicals/sok-hlor-granule.jpg",
        price: 50
      },
      {
        name: "pH Decreaser 25 KG 40%",
        image: "assets/Goods/Imported/Chemicals/ph-decreaser-25kg-40.jpg",
        price: 60
      },
      {
        name: "pH Decreaser 20L",
        image: "assets/Goods/Imported/Chemicals/ph 20l.JPG",
        price: 46
      },
      {
        name: "Sodium Hypochlorite 25KG",
        image: "assets/Goods/Imported/Chemicals/hlor 25kg.JPG",
        price: 55
      },
      {
        name: "PH -",
        image: "assets/Goods/Imported/Chemicals/ph.jpg",
        price: null
      },
      {
        name: "Hlor Tablete 5 u 1",
        image: "assets/Goods/Imported/Chemicals/hlor-tablete-5-u-1.jpg",
        price: null
      },
      {
        name: "Flokulant",
        image: "assets/Goods/Imported/Chemicals/flokulant.jpg",
        price: null
      },
      {
        name: "Algicid",
        image: "assets/Goods/Imported/Chemicals/algicid.jpg",
        price: null
      }
    ]
  },
  {
    category: "Pumps",
    label: "Pumps",
    products: [
      {
        name: "Pump Kripsol KSE 300M (34, 0)",
        image: "assets/Goods/Pumps/Pump KSE 300 M.png",
        price: 800,
        documents: DOCUMENTS.kse
      },
      {
        name: "Pump Kripsol KSE 200M (32, 5)",
        image: "assets/Goods/Pumps/Pump KSE 200 M.png",
        price: 680,
        documents: DOCUMENTS.kse
      },
      {
        name: "Pump Kripsol KSE 150M (29, 5)",
        image: "assets/Goods/Pumps/Pump KSE 150 M.png",
        price: 610,
        documents: DOCUMENTS.kse
      },
      {
        name: "Pump Kripsol KSE 100M (21, 6)",
        image: "assets/Goods/Pumps/Pump KSE 100 M.png",
        price: 550,
        documents: DOCUMENTS.kse
      },
      {
        name: "Pump Kripsol KSE 75M (11, 5)",
        image: "assets/Goods/Pumps/Pump KSE 75 M.png",
        price: null,
        documents: DOCUMENTS.kse
      },
      {
        name: "Pump Kripsol KSE 50M (16, 6)",
        image: "assets/Goods/Pumps/Pump KSE 50 M.png",
        price: 470,
        documents: DOCUMENTS.kse
      },
      {
        name: "Pump Hayward Blueocean (12, 1)",
        image: "assets/Goods/Pumps/Pump Blueocean.JPG",
        price: 360
      },
      {
        name: "Pump Hayward CP Red (16, 2)",
        image: "assets/Goods/Pumps/Pump Hayward CP Red.JPG",
        price: 310
      },
      {
        name: "Pump Hayward SP3008 (22, 6)",
        image: "assets/Goods/Pumps/Pump Hayward SP3008.JPG",
        price: 440
      },
      {
        name: "Pump Hayward SP3011 (26, 8)",
        image: "assets/Goods/Pumps/Pump Hayward SP3011.JPG",
        price: 480
      },
      {
        name: "Pump Hayward SP3016 (30, 0)",
        image: "assets/Goods/Pumps/Pump Hayward SP3016.JPG",
        price: 530
      },
      {
        name: "Pump Kripsol KAP 300 (48, 0)",
        image: "assets/Goods/Pumps/Pump Kripsol KAP 300.jpg",
        price: 1550
      },
      {
        name: "Pump Kripsol KRP 250 (39, 2)",
        image: "assets/Goods/Pumps/Pumpa Kripsol KRP 250.png",
        price: 1050
      },
      {
        name: "Pump Kripsol OK 100 (21, 1)",
        image: "assets/Goods/Pumps/Pump OK 100 M.png",
        price: 460,
        documents: DOCUMENTS.ok
      },
      {
        name: "Pump Kripsol OK 75 (16, 8)",
        image: "assets/Goods/Pumps/Pump OK 71 M.png",
        price: 420,
        documents: DOCUMENTS.ok
      },
      {
        name: "Pump Kripsol OK 33 (13, 0)",
        image: "assets/Goods/Pumps/Pump OK 33 M.png",
        price: 370,
        documents: DOCUMENTS.ok
      },
      {
        name: "Pump Kripsol NK 51M (13, 5)",
        image: "assets/Goods/Pumps/Pump NK 51 M.png",
        price: 360,
        documents: DOCUMENTS.nk
      },
      {
        name: "Pump Kripsol NK 33M (8, 4)",
        image: "assets/Goods/Pumps/Pump NK 33 M.png",
        price: null,
        documents: DOCUMENTS.nk
      },
      {
        name: "Pump Kripsol KNG 200M (26, 2)",
        image: "assets/Goods/Pumps/Pumpa KNG 200 M.jpg",
        price: null,
        documents: DOCUMENTS.kng
      },
      {
        name: "Pump Kripsol KNG 150M (29, 2)",
        image: "assets/Goods/Pumps/Pumpa KNG 150 M.jpg",
        price: null,
        documents: DOCUMENTS.kng
      },
      {
        name: "Pump Kripsol KNG 100M (15, 9)",
        image: "assets/Goods/Pumps/Pumpa KNG 100 M.jpg",
        price: null,
        documents: DOCUMENTS.kng
      },
      {
        name: "Pump Kripsol KNG 75M (12, 0)",
        image: "assets/Goods/Pumps/Pumpa KNG 75 M.jpg",
        price: null,
        documents: DOCUMENTS.kng
      }
    ]
  },
  {
    category: "PoolsideEquipment",
    label: "Poolside equipment",
    products: [
      {
        name: "Stepenice INOX Mixta",
        image: "assets/Goods/Imported/PoolsideEquipment/stepenice-inox-mixta.png",
        price: null
      },
      {
        name: "Stepenice INOX Muro",
        image: "assets/Goods/Imported/PoolsideEquipment/stepenice-inox-muro.png",
        price: null
      },
      {
        name: "Uglovi za Rešetke",
        image: "assets/Goods/Imported/PoolsideEquipment/uglovi-za-resetke.jpg",
        price: null
      },
      {
        name: "Ugao za resetke od 20cm",
        image: "assets/Goods/Imported/PoolsideEquipment/uglovi-za-resetke.jpg",
        price: 20
      },
      {
        name: "Ugao za resetke od 25cm",
        image: "assets/Goods/Imported/PoolsideEquipment/uglovi-za-resetke.jpg",
        price: 25
      },
      {
        name: "Rešetka za Bazen",
        image: "assets/Goods/Imported/PoolsideEquipment/resetka-za-bazen.jpg",
        price: null
      },
      {
        name: "Resetka za preliv od 19.5cm",
        image: "assets/Goods/Imported/PoolsideEquipment/resetka-za-bazen.jpg",
        price: 20
      },
      {
        name: "Resetka za preliv od 25 cm",
        image: "assets/Goods/Imported/PoolsideEquipment/resetka-za-bazen.jpg",
        price: 25
      },
      {
        name: "Rukohvat za bazen INOX",
        image: "assets/Goods/Imported/PoolsideEquipment/rukohvat-za-bazen-inox.png",
        price: null
      },
      {
        name: "Solarni tus Starmatrix 20L",
        image: "assets/Goods/Imported/PoolsideEquipment/solarni-tus-starmatrix-20l.jpg",
        price: 280,
        documents: DOCUMENTS.solarShower
      }
    ]
  },
  {
    category: "DrainageEquipment",
    label: "Drainage equipment",
    products: [
      {
        name: "Potopna Pumpa Dab Very 400M",
        image: "assets/Goods/Imported/DrainageEquipment/potopna-pumpa-dab-very-400m.jpg",
        price: 230,
        documents: DOCUMENTS.verty
      }
    ]
  },
  {
    category: "EmbeddedElements",
    label: "Embedded elements",
    products: [
      {
        name: "Skimer mala usta (+10 cm)",
        image: "assets/Goods/Imported/EmbeddedElements/skimer-mala-usta-10-cm.jpg",
        price: 120,
        documents: DOCUMENTS.skimmerSmall
      },
      {
        name: "Skimer veliki usta",
        image: "assets/Goods/Imported/EmbeddedElements/skimer-veliki-usta.jpg",
        price: 110,
        documents: DOCUMENTS.skimmerWide
      },
      {
        name: "Podna mlaznica D63",
        image: "assets/Goods/Fittings/podna mlaznica D63.JPG",
        price: 15
      },
      {
        name: "Zidna mlaznica D50",
        image: "assets/Goods/Fittings/zidna mlaznica.JPG",
        price: 13
      },
      {
        name: "Zidna mlaznica D63",
        image: "assets/Goods/Fittings/zidna mlaznica.JPG",
        price: 15
      },
      {
        name: "Podna mlaznica (Velika) D63",
        image: "assets/Goods/Fittings/Podna mlaznica velika.JPG",
        price: 25
      },
      {
        name: "Podna mlaznica (Velika) D50",
        image: "assets/Goods/Fittings/Podna mlaznica velika.JPG",
        price: 25
      },
      {
        name: "Slivnik Kripsol",
        image: "assets/Goods/Fittings/Slivnik Kripsol.JPG",
        price: 30
      }
    ]
  },
  {
    category: "Lighting",
    label: "Lighting",
    products: [
      {
        name: "Reflektor RGB 36W",
        image: "assets/Goods/Imported/Lighting/reflektor-rgb-36w.jpg",
        price: null
      },
      {
        name: "Reflektor RGB 20W",
        image: "assets/Goods/Imported/Lighting/reflektor-rgb-20w.jpg",
        price: null
      },
      {
        name: "Reflektor LED Bijeli 35W",
        image: "assets/Goods/Imported/Lighting/reflektor-led-bijeli-35w.jpg",
        price: null
      },
      {
        name: "Reflektor LED Bijeli 23W",
        image: "assets/Goods/Imported/Lighting/reflektor-led-bijeli-23w.jpg",
        price: null
      },
      {
        name: "Mini Reflektor Led od 7W",
        image: "assets/Goods/mini reflector.JPG",
        price: 70
      },
      {
        name: "Mini Reflektor Led RGB od 4W",
        image: "assets/Goods/mini reflector.JPG",
        price: 110
      }
    ]
  },
  {
    category: "Cleaning",
    label: "Cleaning",
    products: [
      {
        name: "Vakum Crijevo za čišćenje bazena 9M",
        image: "assets/Goods/Imported/Cleaning/vakum-crijevo-za-ciscenje-bazena-9m.jpg",
        price: 50
      },
      {
        name: "Vakum Crijevo za čišćenje bazena 12M",
        image: "assets/Goods/Imported/Cleaning/vakum-crijevo-za-ciscenje-bazena-9m.jpg",
        price: 68
      },
      {
        name: "Vakum Crijevo za čišćenje bazena 15M",
        image: "assets/Goods/Imported/Cleaning/vakum-crijevo-za-ciscenje-bazena-9m.jpg",
        price: null
      },
      {
        name: "Teleskop šipka za usisnu četku",
        image: "assets/Goods/Imported/Cleaning/teleskop-sipka-za-usisnu-cetku.jpg",
        price: 50
      },
      {
        name: "Mrezica za čišćenje bazena Duboka",
        image: "assets/Goods/Imported/Cleaning/mrezica-za-ciscenje-bazena-duboka.jpg",
        price: 25
      },
      {
        name: "Mrezica za čišćenje bazena Plitka",
        image: "assets/Goods/Imported/Cleaning/mrezica-za-ciscenje-bazena-duboka.jpg",
        price: 25
      },
      {
        name: "Četka za usisivač bazena",
        image: "assets/Goods/Imported/Cleaning/cetka-za-usisivac-bazena.jpg",
        price: 30
      },
      {
        name: "Щетка алюминиевая для пылесоса",
        image: "assets/Goods/Imported/Cleaning/Щетка алюминиевая для пылесоса.png",
        price: 55
      },
      {
        name: "Robot Usivac Kripsol Atlantis Evo",
        image: "assets/Goods/Imported/Cleaning/robot-usivac-kripsol-atlantis-evo.png",
        price: 950
      }
    ]
  },
  {
    category: "Spa",
    label: "Heaters",
    products: [
      {
        name: "Elektricni Grijac",
        image: "assets/Goods/Spa/Elektricni Grijac.png",
        price: 239
      },
      {
        name: "Toplotna Pumpa HAYWARD PRO ENP113T",
        image: "assets/Goods/Imported/Spa/toplotna-pumpa-hayward-pro-enp113t-13kw.jpg",
        price: 2849,
        description: {
          en: "IN-Tech Full Inverter technology combines an inverter CPS compressor and a DC inverter fan. Smart Temp is included. The system adapts power to climate limits and pool energy needs, saves up to 30% in regulation mode, and uses self-adaptive defrosting for optimization.",
          ru: "Технология IN-Tech Full Inverter сочетает инверторный компрессор CPS и DC-инверторный вентилятор. Smart Temp включен. Система адаптирует мощность к погодным условиям и потребностям бассейна, экономит до 30% энергии в режиме регулировки и использует самоадаптивное размораживание для оптимизации.",
          me: "IN-Tech Full Inverter tehnologija kombinuje inverterski CPS kompresor i DC inverterski ventilator. Smart Temp je uključen. Sistem prilagođava snagu klimatskim uslovima i energetskim potrebama bazena, štedi do 30% u režimu regulacije i koristi samoadaptivno odmrzavanje za optimizaciju."
        }
      },
      {
        name: "Fairland X20-32CT 32 kW",
        image: "assets/Goods/Imported/Spa/fairland-x20-32ct-32kw.jpg",
        price: 7700,
        documents: DOCUMENTS.fairlandX20
      },
      {
        name: "NBSPW06 6 kW",
        image: "assets/Goods/Imported/Spa/nobuspw-heat-pump.jpg",
        price: 1200
      },
      {
        name: "NBSPW09 9 kW",
        image: "assets/Goods/Imported/Spa/nobuspw-heat-pump.jpg",
        price: 1300
      },
      {
        name: "NBSPW12 12 kW",
        image: "assets/Goods/Imported/Spa/nobuspw-heat-pump.jpg",
        price: 1500
      },
      {
        name: "NBSPW16 16 kW",
        image: "assets/Goods/Imported/Spa/nobuspw-heat-pump.jpg",
        price: 1800
      },
      {
        name: "NBSPW20 20 kW",
        image: "assets/Goods/Imported/Spa/nobuspw-heat-pump.jpg",
        price: 2200
      },
      {
        name: "NBSPW24 24 kW",
        image: "assets/Goods/Imported/Spa/nobuspw-heat-pump.jpg",
        price: 2450
      },
      {
        name: "NBSPW29 29 kW",
        image: "assets/Goods/Imported/Spa/nobuspw-heat-pump.jpg",
        price: 3100
      },
      {
        name: "NBSPW33 33 kW",
        image: "assets/Goods/Imported/Spa/nobuspw-heat-pump.jpg",
        price: 3500
      }
    ]
  },
  {
    category: "Jacuzzi",
    label: "Jacuzzi",
    products: [
      {
        name: "Compressor ULTRA 9000 2.0HP",
        image: "assets/Goods/Jacuzzi/Compressor Ultra 9000 240V.png",
        price: null,
        documents: DOCUMENTS.ultra9000
      }
    ]
  }
];
