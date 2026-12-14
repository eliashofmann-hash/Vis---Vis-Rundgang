window.rundgang = {
  "iteration": 60,
  "breite": 8192,
  "plan": {
    "version": "EG, UG und Terrassen",
    "datei": "plaene/Restaurant_vis-a-vis_Grundriss_Abgabe_mit_Terrassen.pdf"
  },
  "orte": [
    {
      "id": "bar",
      "name": "Bar",
      "position": [
        17.1,
        -10.1
      ],
      "bild": "bilder/bar.jpg",
      "ebene": "EG",
      "bereich": "Gästebereich",
      "weiter": [
        {
          "ziel": "eg_schritt_01",
          "yaw": 28.13627,
          "pitch": -52.1350471225236,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": 28.13627,
            "depth": 1.23,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": 141.0623160100722,
      "blick": 17,
      "neigung": -12,
      "sichtfeld": 101,
      "neigungSchmal": -12,
      "bildRevision": "59-klang"
    },
    {
      "id": "restaurant",
      "name": "Restaurant",
      "position": [
        19.72,
        -10.41
      ],
      "bild": "bilder/restaurant.jpg",
      "ebene": "EG",
      "bereich": "Gästebereich",
      "weiter": [
        {
          "ziel": "eg_gaestetreppe",
          "yaw": -96.56000006177318,
          "pitch": -39.806,
          "ground": {
            "yaw": -96.56000006177318,
            "depth": 1.92,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_01",
          "yaw": -120.50183,
          "pitch": -59.48573042474477,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": -120.50183,
            "depth": 0.9324,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_02",
          "yaw": 8.54531,
          "pitch": -58.593586621223444,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": 8.54531,
            "depth": 0.9659,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_03",
          "yaw": 121.2781,
          "pitch": -59.88518283496585,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": 121.2781,
            "depth": 0.9176,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_05",
          "yaw": -169.37126,
          "pitch": -59.054888367858354,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": -169.37126,
            "depth": 0.9485,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": -9.577558938226819,
      "bildRevision": "59-klang"
    },
    {
      "id": "pass",
      "name": "Offener Pass",
      "position": [
        23.94,
        -12.27
      ],
      "bild": "bilder/pass.jpg",
      "ebene": "EG",
      "bereich": "Gästebereich",
      "weiter": [
        {
          "ziel": "sitznische",
          "yaw": -134.38,
          "pitch": -33.471,
          "ground": {
            "yaw": -134.38,
            "depth": 2.42,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_04",
          "yaw": -162.52523,
          "pitch": -67.97414682355559,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": -162.52523,
            "depth": 0.64,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": 90.0,
      "blick": -11,
      "neigung": -7,
      "neigungSchmal": -6,
      "sichtfeld": 107,
      "bildRevision": "59-klang"
    },
    {
      "id": "gang",
      "name": "Verbindungsgang",
      "position": [
        16.74,
        -21.96
      ],
      "bild": "bilder/gang.jpg",
      "ebene": "EG",
      "bereich": "Gästebereich",
      "weiter": [
        {
          "ziel": "eg_schritt_09",
          "yaw": 95.66519,
          "pitch": -59.655369518016585,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": 95.66519,
            "depth": 0.9261,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_10",
          "yaw": -22.1396,
          "pitch": -60.21418201399152,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": -22.1396,
            "depth": 0.9055,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_25",
          "yaw": 138.56157,
          "pitch": -67.97414682355559,
          "label": "Zurück · Personalweg",
          "ground": {
            "yaw": 138.56157,
            "depth": 0.64,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": -70.06300306054322,
      "bildRevision": "59-klang"
    },
    {
      "id": "wein",
      "name": "Weinschränke",
      "position": [
        11.51,
        -22.65
      ],
      "bild": "bilder/wein.jpg",
      "ebene": "EG",
      "bereich": "Gästebereich",
      "weiter": [
        {
          "ziel": "lager",
          "yaw": -4.33,
          "pitch": -33.471,
          "ground": {
            "yaw": -4.33,
            "depth": 2.42,
            "height": -1.5999999925494195
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_11",
          "yaw": 63.10376,
          "pitch": -66.95150462980226,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": 63.10376,
            "depth": 0.6731,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_12",
          "yaw": -43.43065,
          "pitch": -60.405506107308376,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": -43.43065,
            "depth": 0.8985,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": 0.0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "bankett",
      "name": "Bankettsaal",
      "position": [
        4.3,
        -18.9
      ],
      "bild": "bilder/bankett.jpg",
      "ebene": "EG",
      "bereich": "Gästebereich",
      "weiter": [
        {
          "ziel": "eg_schritt_14",
          "yaw": 127.85352,
          "pitch": -58.414528682856705,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": 127.85352,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_15",
          "yaw": -73.5171,
          "pitch": -58.725684453334274,
          "label": "Richtung Bankett",
          "ground": {
            "yaw": -73.5171,
            "depth": 0.9609,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_bankett_sued",
          "yaw": -179.01637,
          "pitch": -58.414528682856705,
          "label": "Richtung Bankett · Südseite",
          "ground": {
            "yaw": -179.01637,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": -11.288473381573008,
      "bildRevision": "59-klang"
    },
    {
      "id": "office",
      "name": "Office / Abwasch",
      "position": [
        22.1,
        -21.7
      ],
      "bild": "bilder/office.jpg",
      "ebene": "EG",
      "bereich": "Back of House",
      "weiter": [
        {
          "ziel": "waren",
          "yaw": 149.73000015135108,
          "pitch": -62.582,
          "ground": {
            "yaw": 149.73000015135108,
            "depth": 0.83,
            "height": -1.600000011175871
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_24",
          "yaw": -21.9409,
          "pitch": -58.828978311266724,
          "label": "Zurück · Office",
          "ground": {
            "yaw": -21.9409,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": -68.05910015135109,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "waren",
      "name": "Wareneingang",
      "position": [
        24.15,
        -21.4
      ],
      "bild": "bilder/waren.jpg",
      "ebene": "EG",
      "bereich": "Back of House",
      "weiter": [
        {
          "ziel": "office",
          "yaw": -98.70000006184708,
          "pitch": -33.471,
          "ground": {
            "yaw": -98.70000006184708,
            "depth": 2.42,
            "height": -1.6000000037252904
          },
          "cross_level": false
        },
        {
          "ziel": "buero",
          "yaw": 90.88999993815293,
          "pitch": -33.471,
          "ground": {
            "yaw": 90.88999993815293,
            "depth": 2.42,
            "height": -1.5999999962747098
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_27",
          "yaw": 31.05992,
          "pitch": -59.88518283496585,
          "label": "Richtung Küche",
          "ground": {
            "yaw": 31.05992,
            "depth": 0.9176,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_22",
          "yaw": -24.59739,
          "pitch": -58.908588767499346,
          "label": "Zurück · Warenannahme",
          "ground": {
            "yaw": -24.59739,
            "depth": 0.954,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": 0.3696450618470818,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "kueche",
      "name": "Küche",
      "position": [
        26.6,
        -10.48
      ],
      "bild": "bilder/kueche.jpg",
      "ebene": "EG",
      "bereich": "Back of House",
      "weiter": [
        {
          "ziel": "eg_schritt_30",
          "yaw": 48.31225,
          "pitch": -58.26758393411115,
          "label": "Zurück · Küche",
          "ground": {
            "yaw": 48.31225,
            "depth": 0.9783,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_31",
          "yaw": -136.78991,
          "pitch": -59.2925795975411,
          "label": "Richtung Küche",
          "ground": {
            "yaw": -136.78991,
            "depth": 0.9396,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": 136.7899106082461,
      "bildRevision": "59-klang"
    },
    {
      "id": "lager",
      "name": "Lager / Reinigung",
      "position": [
        11.2,
        -18.56
      ],
      "bild": "bilder/lager.jpg",
      "ebene": "EG",
      "bereich": "Back of House",
      "weiter": [
        {
          "ziel": "wein",
          "yaw": -102.44000000386143,
          "pitch": -26.565,
          "ground": {
            "yaw": -102.44000000386143,
            "depth": 3.2,
            "height": -1.6
          },
          "cross_level": false
        }
      ],
      "heading": -81.89917499613857,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "buero",
      "name": "Büro",
      "position": [
        30.06,
        -21.53
      ],
      "bild": "bilder/buero.jpg",
      "ebene": "EG",
      "bereich": "Back of House",
      "weiter": [
        {
          "ziel": "waren",
          "yaw": 34.270000227862134,
          "pitch": -38.52,
          "ground": {
            "yaw": 34.270000227862134,
            "depth": 2.01,
            "height": -1.5999999962747098
          },
          "cross_level": false
        }
      ],
      "heading": -123.01103822786213,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "sitznische",
      "name": "Sitznische am Pass",
      "position": [
        19.38,
        -7.61
      ],
      "bild": "bilder/sitznische.jpg",
      "ebene": "EG",
      "bereich": "Gästebereich",
      "weiter": [
        {
          "ziel": "pass",
          "yaw": 24.920000370658016,
          "pitch": -33.471,
          "ground": {
            "yaw": 24.920000370658016,
            "depth": 2.42,
            "height": -1.5999999925494195
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_02",
          "yaw": 40.82157,
          "pitch": -67.97414682355559,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": 40.82157,
            "depth": 0.64,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_nordfenster",
          "yaw": -69.07068,
          "pitch": -59.20430960984939,
          "label": "Richtung Restaurant · Nordfenster",
          "ground": {
            "yaw": -69.07068,
            "depth": 0.9429,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "neigung": -13,
      "heading": 110.70422362934198,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_gaestetreppe",
      "name": "Gästetreppe · EG",
      "position": [
        12.62,
        -11.9
      ],
      "bild": "bilder/eg_gaestetreppe.jpg",
      "ebene": "EG",
      "bereich": "Gästebereich",
      "weiter": [
        {
          "ziel": "restaurant",
          "yaw": -101.72999970628736,
          "pitch": -33.471,
          "ground": {
            "yaw": -101.72999970628736,
            "depth": 2.42,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "ug_gaestetreppe",
          "label": "Ins UG · Gäste-WC",
          "yaw": 2.937126453161909e-07,
          "pitch": -49.512,
          "ground": {
            "yaw": 2.937126453161909e-07,
            "depth": 2.2,
            "height": -2.577
          },
          "cross_level": true
        }
      ],
      "neigung": -17,
      "heading": 175.84035770628736,
      "neigungSchmal": -17,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "eg_personaltreppe",
      "name": "Personaltreppe · EG",
      "position": [
        22.55,
        -18.08
      ],
      "bild": "bilder/eg_personaltreppe.jpg",
      "ebene": "EG",
      "bereich": "Back of House",
      "weiter": [
        {
          "ziel": "ug_personaltreppe",
          "label": "Ins UG · Personal",
          "yaw": 3.97501509041831e-07,
          "pitch": -72.127,
          "ground": {
            "yaw": 3.97501509041831e-07,
            "depth": 0.64,
            "height": -1.9847
          },
          "cross_level": true
        },
        {
          "ziel": "eg_schritt_22",
          "yaw": -147.95502,
          "pitch": -59.223020024705164,
          "label": "Richtung Personalweg",
          "ground": {
            "yaw": -147.95502,
            "depth": 0.9422,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "neigung": -48,
      "heading": -93.35007639750151,
      "neigungSchmal": -34,
      "bildRevision": "58-hakenwand",
      "blick": 0,
      "sichtfeld": 98,
      "treppenblick": true
    },
    {
      "id": "ug_gaestetreppe",
      "name": "Gästetreppe · UG",
      "position": [
        12.82,
        -11.24
      ],
      "bild": "bilder/ug_gaestetreppe.jpg",
      "ebene": "UG",
      "bereich": "Gästebereich",
      "weiter": [
        {
          "ziel": "ug_wc_damen",
          "yaw": -148.16000002465768,
          "pitch": -49.222,
          "ground": {
            "yaw": -148.16000002465768,
            "depth": 1.38,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "ug_wc_herren",
          "yaw": -78.14000002465768,
          "pitch": -36.027,
          "ground": {
            "yaw": -78.14000002465768,
            "depth": 2.2,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "ug_vorraum",
          "yaw": -39.01000002465768,
          "pitch": -36.027,
          "ground": {
            "yaw": -39.01000002465768,
            "depth": 2.2,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "eg_gaestetreppe",
          "label": "Ins EG · Restaurant",
          "yaw": -2.4657680341988453e-08,
          "pitch": -24.63,
          "ground": {
            "yaw": -2.4657680341988453e-08,
            "depth": 2.42,
            "height": -1.1095
          },
          "cross_level": true
        }
      ],
      "heading": 128.44616802465768,
      "bildRevision": "60-gaestewc"
    },
    {
      "id": "ug_wc_damen",
      "name": "WC Damen",
      "position": [
        11.72,
        -8.61
      ],
      "bild": "bilder/ug_wc_damen.jpg",
      "ebene": "UG",
      "bereich": "Gästebereich",
      "weiter": [
        {
          "ziel": "ug_gaestetreppe",
          "yaw": 30.190000276627874,
          "pitch": -55.008,
          "ground": {
            "yaw": 30.190000276627874,
            "depth": 1.12,
            "height": -1.6
          },
          "cross_level": false
        }
      ],
      "neigung": -10,
      "heading": 127.11283372337213,
      "bildRevision": "60-gaestewc"
    },
    {
      "id": "ug_wc_herren",
      "name": "WC Herren",
      "position": [
        14.87,
        -9.35
      ],
      "bild": "bilder/ug_wc_herren.jpg",
      "ebene": "UG",
      "bereich": "Gästebereich",
      "weiter": [
        {
          "ziel": "ug_gaestetreppe",
          "yaw": -74.33000042077524,
          "pitch": -68.199,
          "ground": {
            "yaw": -74.33000042077524,
            "depth": 0.64,
            "height": -1.6
          },
          "cross_level": false
        }
      ],
      "neigung": -10,
      "heading": -51.344545579224764,
      "bildRevision": "60-gaestewc"
    },
    {
      "id": "ug_vorraum",
      "name": "Vorraum",
      "position": [
        16.2,
        -11.56
      ],
      "bild": "bilder/ug_vorraum.jpg",
      "ebene": "UG",
      "bereich": "Personal",
      "weiter": [
        {
          "ziel": "ug_gaestetreppe",
          "yaw": 116.63999994830355,
          "pitch": -62.021,
          "ground": {
            "yaw": 116.63999994830355,
            "depth": 0.85,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "ug_korridor",
          "yaw": -0.5300000516964463,
          "pitch": -33.471,
          "ground": {
            "yaw": -0.5300000516964463,
            "depth": 2.42,
            "height": -1.6
          },
          "cross_level": false
        }
      ],
      "heading": 170.86514105169644,
      "bildRevision": "60-gaestewc"
    },
    {
      "id": "ug_korridor",
      "name": "Korridor und Lift",
      "position": [
        15.98,
        -16.74
      ],
      "bild": "bilder/ug_korridor.jpg",
      "ebene": "UG",
      "bereich": "Personal",
      "weiter": [
        {
          "ziel": "ug_vorraum",
          "yaw": -85.91000030231653,
          "pitch": -33.471,
          "ground": {
            "yaw": -85.91000030231653,
            "depth": 2.42,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "ug_garderobe_herren",
          "yaw": -75.39000030231654,
          "pitch": -35.417,
          "ground": {
            "yaw": -75.39000030231654,
            "depth": 2.25,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "ug_personaltreppe",
          "yaw": 22.579999697683462,
          "pitch": -36.027,
          "ground": {
            "yaw": 22.579999697683462,
            "depth": 2.2,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "ug_schritt_01",
          "yaw": 89.49201,
          "pitch": -59.75527386950897,
          "label": "Richtung Kühlgang",
          "ground": {
            "yaw": 89.49201,
            "depth": 0.9224,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "ug_schritt_02",
          "yaw": -67.43593,
          "pitch": -58.33312683994836,
          "label": "Richtung Garderoben",
          "ground": {
            "yaw": -67.43593,
            "depth": 0.9758,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "ug_schritt_05",
          "yaw": -1.47247,
          "pitch": -58.35412013096522,
          "label": "Richtung Economat",
          "ground": {
            "yaw": -1.47247,
            "depth": 0.975,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": 89.42706130231653,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "ug_garderobe_herren",
      "name": "Garderobe Herren",
      "position": [
        17.5,
        -13.54
      ],
      "bild": "bilder/ug_garderobe_herren.jpg",
      "ebene": "UG",
      "bereich": "Personal",
      "weiter": [
        {
          "ziel": "ug_korridor",
          "yaw": 132.28999989105154,
          "pitch": -66.975,
          "ground": {
            "yaw": 132.28999989105154,
            "depth": 0.68,
            "height": -1.6
          },
          "cross_level": false
        }
      ],
      "heading": 86.11771810894845,
      "bildRevision": "60-gaestewc"
    },
    {
      "id": "ug_garderobe_damen",
      "name": "Garderobe Damen",
      "position": [
        17.5,
        -15.23
      ],
      "bild": "bilder/ug_garderobe_damen.jpg",
      "ebene": "UG",
      "bereich": "Personal",
      "weiter": [
        {
          "ziel": "ug_schritt_02",
          "yaw": -166.35831,
          "pitch": -67.97414682355559,
          "label": "Zurück · Garderoben",
          "ground": {
            "yaw": -166.35831,
            "depth": 0.64,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": 86.87909429534379,
      "bildRevision": "60-gaestewc"
    },
    {
      "id": "ug_economat",
      "name": "Economat",
      "position": [
        20.96,
        -15.56
      ],
      "bild": "bilder/ug_economat.jpg",
      "ebene": "UG",
      "bereich": "Lager und Kühlung",
      "weiter": [
        {
          "ziel": "ug_schritt_06",
          "yaw": -163.57376,
          "pitch": -64.39903973311439,
          "label": "Zurück · Economat",
          "ground": {
            "yaw": -163.57376,
            "depth": 0.758,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": 15.439735146663088,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "ug_personaltreppe",
      "name": "Personaltreppe · UG",
      "position": [
        17.45,
        -18.07
      ],
      "bild": "bilder/ug_personaltreppe.jpg",
      "ebene": "UG",
      "bereich": "Personal",
      "weiter": [
        {
          "ziel": "ug_korridor",
          "yaw": -100.06,
          "pitch": -39.806,
          "ground": {
            "yaw": -100.06,
            "depth": 1.92,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "eg_personaltreppe",
          "label": "Ins EG · Personalgang",
          "yaw": 0.0,
          "pitch": -36.547,
          "ground": {
            "yaw": 0.0,
            "depth": 1.38,
            "height": -1.0229
          },
          "cross_level": true
        }
      ],
      "heading": 90.0,
      "bildRevision": "58-hakenwand",
      "blick": 0,
      "neigung": -17,
      "neigungSchmal": -12,
      "sichtfeld": 85,
      "treppenblick": true
    },
    {
      "id": "ug_kuehlgang",
      "name": "Kühlgang und Leergut",
      "position": [
        15.94,
        -19.5
      ],
      "bild": "bilder/ug_kuehlgang.jpg",
      "ebene": "UG",
      "bereich": "Lager und Kühlung",
      "weiter": [
        {
          "ziel": "ug_fleisch",
          "yaw": 21.640000160424776,
          "pitch": -56.725,
          "ground": {
            "yaw": 21.640000160424776,
            "depth": 1.05,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "ug_gemuese",
          "yaw": 11.910000160424776,
          "pitch": -38.52,
          "ground": {
            "yaw": 11.910000160424776,
            "depth": 2.01,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "ug_getraenke",
          "yaw": 8.310000160424776,
          "pitch": -33.471,
          "ground": {
            "yaw": 8.310000160424776,
            "depth": 2.42,
            "height": -1.6
          },
          "cross_level": false
        },
        {
          "ziel": "ug_schritt_01",
          "yaw": -83.96199,
          "pitch": -67.97414682355559,
          "label": "Zurück · Kühlgang",
          "ground": {
            "yaw": -83.96199,
            "depth": 0.64,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "ug_schritt_03",
          "yaw": 0.32742,
          "pitch": -59.76067990335694,
          "label": "Richtung Kühlgang",
          "ground": {
            "yaw": 0.32742,
            "depth": 0.9222,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "heading": 89.67257883957522,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "ug_fleisch",
      "name": "Kühlraum Fleisch / Milch",
      "position": [
        18.24,
        -20.42
      ],
      "bild": "bilder/ug_fleisch.jpg",
      "ebene": "UG",
      "bereich": "Lager und Kühlung",
      "weiter": [
        {
          "ziel": "ug_kuehlgang",
          "yaw": 84.70000000930794,
          "pitch": -68.199,
          "ground": {
            "yaw": 84.70000000930794,
            "depth": 0.64,
            "height": -1.5999999925494195
          },
          "cross_level": false
        },
        {
          "ziel": "ug_tk",
          "yaw": 36.84000000930794,
          "pitch": -56.725,
          "ground": {
            "yaw": 36.84000000930794,
            "depth": 1.05,
            "height": -1.5999999925494195
          },
          "cross_level": false
        }
      ],
      "heading": -172.47289700930793,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "ug_tk",
      "name": "Tiefkühlraum",
      "position": [
        16.72,
        -21.66
      ],
      "bild": "bilder/ug_tk.jpg",
      "ebene": "UG",
      "bereich": "Lager und Kühlung",
      "weiter": [
        {
          "ziel": "ug_fleisch",
          "yaw": -188.09000049503217,
          "pitch": -68.199,
          "ground": {
            "yaw": -188.09000049503217,
            "depth": 0.64,
            "height": -1.6
          },
          "cross_level": false
        }
      ],
      "zugang": "ug_fleisch",
      "heading": -141.11720350496782,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "ug_gemuese",
      "name": "Kühlraum Gemüse / Obst",
      "position": [
        20.24,
        -20.42
      ],
      "bild": "bilder/ug_gemuese.jpg",
      "ebene": "UG",
      "bereich": "Lager und Kühlung",
      "weiter": [
        {
          "ziel": "ug_kuehlgang",
          "yaw": 127.22999961472415,
          "pitch": -38.52,
          "ground": {
            "yaw": 127.22999961472415,
            "depth": 2.01,
            "height": -1.6
          },
          "cross_level": false
        }
      ],
      "heading": -176.15344361472415,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "ug_getraenke",
      "name": "Getränkekühlraum",
      "position": [
        22.18,
        -20.43
      ],
      "bild": "bilder/ug_getraenke.jpg",
      "ebene": "UG",
      "bereich": "Lager und Kühlung",
      "weiter": [
        {
          "ziel": "ug_kuehlgang",
          "yaw": 90.91999977553893,
          "pitch": -66.975,
          "ground": {
            "yaw": 90.91999977553893,
            "depth": 0.68,
            "height": -1.6
          },
          "cross_level": false
        }
      ],
      "heading": -179.4431217755389,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "ug_bio",
      "name": "Bio-Abfall · Zugang",
      "position": [
        21.94,
        -19.28
      ],
      "bild": "bilder/ug_bio.jpg",
      "ebene": "UG",
      "bereich": "Lager und Kühlung",
      "weiter": [
        {
          "ziel": "ug_schritt_04",
          "yaw": -103.55018,
          "pitch": -59.69044785276607,
          "label": "Zurück · Kühlgang",
          "ground": {
            "yaw": -103.55018,
            "depth": 0.9248,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "neigung": -17,
      "heading": 1.6060029892821195,
      "neigungSchmal": -17,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "bankett_spiegel",
      "name": "Spiegel-Logo · Bankett",
      "position": [
        6.3,
        -11.4
      ],
      "heading": 33.08657932922599,
      "bild": "bilder/bankett_spiegel.jpg",
      "ebene": "EG",
      "bereich": "Bankett",
      "weiter": [
        {
          "ziel": "eg_schritt_20",
          "yaw": -33.08658,
          "pitch": -58.828978311266724,
          "label": "Richtung Bankett",
          "ground": {
            "yaw": -33.08658,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": false,
      "neigung": -17,
      "neigungSchmal": -17,
      "sichtfeld": 92,
      "detail": "bilder/spiegelplastik-detail.jpg",
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_bankett_west",
      "name": "Bankett · Westseite",
      "position": [
        3.0,
        -14.2
      ],
      "heading": 103.44861505168655,
      "bild": "bilder/eg_bankett_west.jpg",
      "ebene": "EG",
      "bereich": "Bankett",
      "weiter": [
        {
          "ziel": "eg_schritt_16",
          "yaw": 81.74581,
          "pitch": -58.725684453334274,
          "label": "Zurück · Bankett",
          "ground": {
            "yaw": 81.74581,
            "depth": 0.9609,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_17",
          "yaw": -108.64304,
          "pitch": -58.725684453334274,
          "label": "Richtung Bankett",
          "ground": {
            "yaw": -108.64304,
            "depth": 0.9609,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": false,
      "neigung": -17,
      "neigungSchmal": -17,
      "sichtfeld": 92,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_bankett_nord",
      "name": "Bankett · Nordseite",
      "position": [
        4.9,
        -6.2
      ],
      "heading": 175.42607874009917,
      "bild": "bilder/eg_bankett_nord.jpg",
      "ebene": "EG",
      "bereich": "Bankett",
      "weiter": [
        {
          "ziel": "eg_schritt_19",
          "yaw": 31.13897,
          "pitch": -58.414528682856705,
          "label": "Zurück · Bankett",
          "ground": {
            "yaw": 31.13897,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_21",
          "yaw": -19.38857,
          "pitch": -61.557538070509445,
          "label": "Zurück · Bankett",
          "ground": {
            "yaw": -19.38857,
            "depth": 0.8569,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": false,
      "neigung": -17,
      "neigungSchmal": -17,
      "sichtfeld": 92,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_bankett_sued",
      "name": "Bankett · Südseite",
      "position": [
        5.0,
        -21.1
      ],
      "heading": 49.39870535499547,
      "bild": "bilder/eg_bankett_sued.jpg",
      "ebene": "EG",
      "bereich": "Bankett",
      "weiter": [
        {
          "ziel": "bankett",
          "yaw": -75.96376,
          "pitch": -58.414528682856705,
          "label": "Richtung Bankettsaal",
          "ground": {
            "yaw": -75.96376,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": false,
      "neigung": -17,
      "neigungSchmal": -17,
      "sichtfeld": 92,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_nordfenster",
      "name": "Restaurant · Nordfenster",
      "position": [
        20.4,
        -6.1
      ],
      "heading": 33.79405249259749,
      "bild": "bilder/eg_nordfenster.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "sitznische",
          "yaw": 172.771,
          "pitch": -58.414528682856705,
          "label": "Richtung Sitznische am Pass",
          "ground": {
            "yaw": 172.771,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": false,
      "neigung": -17,
      "neigungSchmal": -17,
      "sichtfeld": 92,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_kueche_nord",
      "name": "Küche · Nordseite",
      "position": [
        26.5,
        -7.1
      ],
      "heading": 139.39870535499554,
      "bild": "bilder/eg_kueche_nord.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_31",
          "yaw": 35.40687,
          "pitch": -58.725684453334274,
          "label": "Zurück · Küche",
          "ground": {
            "yaw": 35.40687,
            "depth": 0.9609,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": false,
      "neigung": -17,
      "neigungSchmal": -17,
      "sichtfeld": 92,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_kueche_mitte",
      "name": "Küche · Kochlinie",
      "position": [
        26.5,
        -13.8
      ],
      "heading": 127.87498365109822,
      "bild": "bilder/eg_kueche_mitte.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_29",
          "yaw": 46.93059,
          "pitch": -58.725684453334274,
          "label": "Zurück · Küche",
          "ground": {
            "yaw": 46.93059,
            "depth": 0.9609,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_30",
          "yaw": -127.87498,
          "pitch": -58.828978311266724,
          "label": "Richtung Küche",
          "ground": {
            "yaw": -127.87498,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": false,
      "neigung": -17,
      "neigungSchmal": -17,
      "sichtfeld": 92,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_kueche_sued",
      "name": "Küche · Südseite",
      "position": [
        26.6,
        -17.9
      ],
      "heading": 68.45902408146162,
      "bild": "bilder/eg_kueche_sued.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_28",
          "yaw": 128.24022,
          "pitch": -60.13785637199296,
          "label": "Zurück · Küche",
          "ground": {
            "yaw": 128.24022,
            "depth": 0.9083,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_29",
          "yaw": -68.45902,
          "pitch": -58.828978311266724,
          "label": "Richtung Küche",
          "ground": {
            "yaw": -68.45902,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": false,
      "neigung": -17,
      "neigungSchmal": -17,
      "sichtfeld": 92,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "eg_schritt_01",
      "name": "Gästeweg",
      "position": [
        18.4,
        -11.1
      ],
      "heading": 90.0,
      "bild": "bilder/eg_schritt_01.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "bar",
          "yaw": -180.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Bar",
          "ground": {
            "yaw": -180.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "restaurant",
          "yaw": -15.25512,
          "pitch": -57.910052237781535,
          "label": "Richtung Restaurant",
          "ground": {
            "yaw": -15.25512,
            "depth": 0.992,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_02",
      "name": "Gästeweg",
      "position": [
        19.7,
        -8.2
      ],
      "heading": -26.565051177078058,
      "bild": "bilder/eg_schritt_02.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "restaurant",
          "yaw": -153.43495,
          "pitch": -58.828978311266724,
          "label": "Richtung Restaurant",
          "ground": {
            "yaw": -153.43495,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "sitznische",
          "yaw": -1.90915,
          "pitch": -67.97414682355559,
          "label": "Richtung Sitznische am Pass",
          "ground": {
            "yaw": -1.90915,
            "depth": 0.64,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_03",
      "name": "Gästeweg",
      "position": [
        21.6,
        -11.3
      ],
      "heading": 108.43494882292202,
      "bild": "bilder/eg_schritt_03.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "restaurant",
          "yaw": -171.8699,
          "pitch": -58.414528682856705,
          "label": "Richtung Restaurant",
          "ground": {
            "yaw": -171.8699,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_04",
          "yaw": 3.36646,
          "pitch": -59.36223962831208,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": 3.36646,
            "depth": 0.937,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_04",
      "name": "Gästeweg",
      "position": [
        23.4,
        -12.1
      ],
      "heading": 107.47477425625557,
      "bild": "bilder/eg_schritt_04.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_03",
          "yaw": -170.90972,
          "pitch": -58.414528682856705,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": -170.90972,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "pass",
          "yaw": 0.0,
          "pitch": -67.97414682355559,
          "label": "Richtung Offener Pass",
          "ground": {
            "yaw": 0.0,
            "depth": 0.64,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_05",
      "name": "Gästeweg",
      "position": [
        19.6,
        -12.6
      ],
      "heading": -135.0,
      "bild": "bilder/eg_schritt_05.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "restaurant",
          "yaw": 140.19443,
          "pitch": -58.725684453334274,
          "label": "Richtung Restaurant",
          "ground": {
            "yaw": 140.19443,
            "depth": 0.9609,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_06",
          "yaw": -3.81407,
          "pitch": -59.69044785276607,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": -3.81407,
            "depth": 0.9248,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_06",
      "name": "Gästeweg",
      "position": [
        18.2,
        -14.4
      ],
      "heading": 180.0,
      "bild": "bilder/eg_schritt_06.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_05",
          "yaw": -146.30993,
          "pitch": -59.255111960771266,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": -146.30993,
            "depth": 0.941,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_07",
          "yaw": 0.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": 0.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_07",
      "name": "Gästeweg",
      "position": [
        18.2,
        -16.7
      ],
      "heading": 180.0,
      "bild": "bilder/eg_schritt_07.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_06",
          "yaw": -180.0,
          "pitch": -58.828978311266724,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": -180.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_08",
          "yaw": 0.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": 0.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_08",
      "name": "Gästeweg",
      "position": [
        18.1,
        -19.0
      ],
      "heading": -153.434948822922,
      "bild": "bilder/eg_schritt_08.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_07",
          "yaw": 158.62938,
          "pitch": -58.725684453334274,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": 158.62938,
            "depth": 0.9609,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_09",
          "yaw": 0.0,
          "pitch": -58.414528682856705,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": 0.0,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_09",
      "name": "Gästeweg",
      "position": [
        17.2,
        -20.9
      ],
      "heading": -153.434948822922,
      "bild": "bilder/eg_schritt_09.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_08",
          "yaw": -180.0,
          "pitch": -58.414528682856705,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": -180.0,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "gang",
          "yaw": -4.76364,
          "pitch": -59.36223962831208,
          "label": "Richtung Verbindungsgang",
          "ground": {
            "yaw": -4.76364,
            "depth": 0.937,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_10",
      "name": "Gästeweg",
      "position": [
        14.4,
        -22.0
      ],
      "heading": -90.0,
      "bild": "bilder/eg_schritt_10.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "gang",
          "yaw": -180.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Verbindungsgang",
          "ground": {
            "yaw": -180.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_11",
          "yaw": 0.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": 0.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "eg_schritt_11",
      "name": "Gästeweg",
      "position": [
        12.2,
        -22.3
      ],
      "heading": -108.43494882292197,
      "bild": "bilder/eg_schritt_11.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_10",
          "yaw": -178.2643,
          "pitch": -60.13785637199296,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": -178.2643,
            "depth": 0.9083,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "wein",
          "yaw": -8.46129,
          "pitch": -66.95150462980226,
          "label": "Richtung Weinschränke",
          "ground": {
            "yaw": -8.46129,
            "depth": 0.6731,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "eg_schritt_12",
      "name": "Gästeweg",
      "position": [
        9.7,
        -21.4
      ],
      "heading": -63.43494882292221,
      "bild": "bilder/eg_schritt_12.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "wein",
          "yaw": 175.23636,
          "pitch": -59.36223962831208,
          "label": "Richtung Weinschränke",
          "ground": {
            "yaw": 175.23636,
            "depth": 0.937,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_13",
          "yaw": 0.0,
          "pitch": -58.414528682856705,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": 0.0,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "eg_schritt_13",
      "name": "Gästeweg",
      "position": [
        7.8,
        -20.5
      ],
      "heading": -63.434948822921946,
      "bild": "bilder/eg_schritt_13.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_12",
          "yaw": 175.23636,
          "pitch": -59.36223962831208,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": 175.23636,
            "depth": 0.937,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_14",
          "yaw": -0.0,
          "pitch": -58.414528682856705,
          "label": "Richtung Gästeweg",
          "ground": {
            "yaw": -0.0,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "eg_schritt_14",
      "name": "Gästeweg",
      "position": [
        5.9,
        -19.6
      ],
      "heading": -71.56505117707776,
      "bild": "bilder/eg_schritt_14.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_13",
          "yaw": -171.8699,
          "pitch": -58.414528682856705,
          "label": "Zurück · Gästeweg",
          "ground": {
            "yaw": -171.8699,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "bankett",
          "yaw": 3.36646,
          "pitch": -59.36223962831208,
          "label": "Richtung Bankettsaal",
          "ground": {
            "yaw": 3.36646,
            "depth": 0.937,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_15",
      "name": "Bankett",
      "position": [
        2.9,
        -17.8
      ],
      "heading": 0.0,
      "bild": "bilder/eg_schritt_15.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "bankett",
          "yaw": 163.30076,
          "pitch": -60.13785637199296,
          "label": "Richtung Bankettsaal",
          "ground": {
            "yaw": 163.30076,
            "depth": 0.9083,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_16",
          "yaw": 0.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Bankett",
          "ground": {
            "yaw": 0.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_16",
      "name": "Bankett",
      "position": [
        2.9,
        -15.5
      ],
      "heading": 0.0,
      "bild": "bilder/eg_schritt_16.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_15",
          "yaw": -180.0,
          "pitch": -58.828978311266724,
          "label": "Zurück · Bankett",
          "ground": {
            "yaw": -180.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_bankett_west",
          "yaw": 0.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Bankett · Westseite",
          "ground": {
            "yaw": 0.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_17",
      "name": "Bankett",
      "position": [
        2.9,
        -11.9
      ],
      "heading": 0.0,
      "bild": "bilder/eg_schritt_17.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_bankett_west",
          "yaw": -180.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Bankett · Westseite",
          "ground": {
            "yaw": -180.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_18",
          "yaw": 0.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Bankett",
          "ground": {
            "yaw": 0.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_18",
      "name": "Bankett",
      "position": [
        2.9,
        -9.6
      ],
      "heading": 18.434948822922035,
      "bild": "bilder/eg_schritt_18.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_17",
          "yaw": 161.56505,
          "pitch": -58.828978311266724,
          "label": "Zurück · Bankett",
          "ground": {
            "yaw": 161.56505,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_19",
          "yaw": 3.36646,
          "pitch": -59.36223962831208,
          "label": "Richtung Bankett",
          "ground": {
            "yaw": 3.36646,
            "depth": 0.937,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_19",
      "name": "Bankett",
      "position": [
        4.1,
        -7.8
      ],
      "heading": 26.565051177078058,
      "bild": "bilder/eg_schritt_19.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_18",
          "yaw": -161.56505,
          "pitch": -58.11065871834208,
          "label": "Zurück · Bankett",
          "ground": {
            "yaw": -161.56505,
            "depth": 0.9843,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_bankett_nord",
          "yaw": 7.12502,
          "pitch": -59.255111960771266,
          "label": "Richtung Bankett · Nordseite",
          "ground": {
            "yaw": 7.12502,
            "depth": 0.941,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_20",
      "name": "Bankett",
      "position": [
        5.9,
        -9.2
      ],
      "heading": 0.0,
      "bild": "bilder/eg_schritt_20.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "bankett_spiegel",
          "yaw": 163.30076,
          "pitch": -60.13785637199296,
          "label": "Richtung Spiegel-Logo · Bankett",
          "ground": {
            "yaw": 163.30076,
            "depth": 0.9083,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_21",
          "yaw": -5.19443,
          "pitch": -58.725684453334274,
          "label": "Richtung Bankett",
          "ground": {
            "yaw": -5.19443,
            "depth": 0.9609,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_21",
      "name": "Bankett",
      "position": [
        5.3,
        -7.1
      ],
      "heading": -26.56505117707799,
      "bild": "bilder/eg_schritt_21.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_20",
          "yaw": -180.0,
          "pitch": -58.414528682856705,
          "label": "Zurück · Bankett",
          "ground": {
            "yaw": -180.0,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_bankett_nord",
          "yaw": 2.60256,
          "pitch": -61.557538070509445,
          "label": "Richtung Bankett · Nordseite",
          "ground": {
            "yaw": 2.60256,
            "depth": 0.8569,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_22",
      "name": "Abzweig · Office und Warenannahme",
      "position": [
        23.6,
        -19.0
      ],
      "heading": -174.28940686250033,
      "bild": "bilder/eg_schritt_22.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_personaltreppe",
          "yaw": 139.16439,
          "pitch": -57.910052237781535,
          "label": "Richtung Personaltreppe · EG",
          "ground": {
            "yaw": 139.16439,
            "depth": 0.992,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_23",
          "yaw": 55.2348,
          "pitch": -60.48223972222227,
          "label": "Richtung Richtung Office",
          "ground": {
            "yaw": 55.2348,
            "depth": 0.8957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "waren",
          "yaw": -10.90502,
          "pitch": -58.725684453334274,
          "label": "Richtung Wareneingang",
          "ground": {
            "yaw": -10.90502,
            "depth": 0.9609,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "eg_schritt_23",
      "name": "Personalweg",
      "position": [
        21.5,
        -20.7
      ],
      "heading": -135.0,
      "bild": "bilder/eg_schritt_23.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_24",
          "yaw": 0.0,
          "pitch": -58.11065871834208,
          "label": "Richtung Personalweg",
          "ground": {
            "yaw": 0.0,
            "depth": 0.9843,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_22",
          "yaw": -180.0,
          "pitch": -58.11065871834208,
          "label": "Zurück · Richtung Office",
          "ground": {
            "yaw": -180.0,
            "depth": 0.9843,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "eg_schritt_24",
      "name": "Personalweg",
      "position": [
        19.7,
        -21.7
      ],
      "heading": -90.0,
      "bild": "bilder/eg_schritt_24.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_23",
          "yaw": 170.74488,
          "pitch": -57.910052237781535,
          "label": "Zurück · Personalweg",
          "ground": {
            "yaw": 170.74488,
            "depth": 0.992,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_25",
          "yaw": 0.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Personalweg",
          "ground": {
            "yaw": 0.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "office",
          "yaw": -180.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Office / Abwasch",
          "ground": {
            "yaw": -180.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "eg_schritt_25",
      "name": "Personalweg",
      "position": [
        17.4,
        -21.7
      ],
      "heading": -108.43494882292202,
      "bild": "bilder/eg_schritt_25.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_24",
          "yaw": -161.56505,
          "pitch": -58.828978311266724,
          "label": "Zurück · Personalweg",
          "ground": {
            "yaw": -161.56505,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "gang",
          "yaw": -4.76364,
          "pitch": -67.27426505019423,
          "label": "Richtung Verbindungsgang",
          "ground": {
            "yaw": -4.76364,
            "depth": 0.6626,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_27",
      "name": "Küche",
      "position": [
        24.7,
        -19.7
      ],
      "heading": 9.462322208025782,
      "bild": "bilder/eg_schritt_27.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "waren",
          "yaw": 170.53768,
          "pitch": -58.828978311266724,
          "label": "Richtung Wareneingang",
          "ground": {
            "yaw": 170.53768,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_schritt_28",
          "yaw": 22.35175,
          "pitch": -59.69044785276607,
          "label": "Richtung Küche",
          "ground": {
            "yaw": 22.35175,
            "depth": 0.9248,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "eg_schritt_28",
      "name": "Küche",
      "position": [
        26.0,
        -19.0
      ],
      "heading": 33.690067525979636,
      "bild": "bilder/eg_schritt_28.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_schritt_27",
          "yaw": -128.8845,
          "pitch": -58.725684453334274,
          "label": "Zurück · Küche",
          "ground": {
            "yaw": -128.8845,
            "depth": 0.9609,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_kueche_sued",
          "yaw": -7.12502,
          "pitch": -58.414528682856705,
          "label": "Richtung Küche · Südseite",
          "ground": {
            "yaw": -7.12502,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "eg_schritt_29",
      "name": "Küche",
      "position": [
        26.6,
        -15.9
      ],
      "heading": 0.0,
      "bild": "bilder/eg_schritt_29.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_kueche_sued",
          "yaw": -180.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Küche · Südseite",
          "ground": {
            "yaw": -180.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_kueche_mitte",
          "yaw": 0.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Küche · Kochlinie",
          "ground": {
            "yaw": 0.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_30",
      "name": "Küche",
      "position": [
        26.5,
        -11.9
      ],
      "heading": 0.0,
      "bild": "bilder/eg_schritt_30.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "eg_kueche_mitte",
          "yaw": -180.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Küche · Kochlinie",
          "ground": {
            "yaw": -180.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "kueche",
          "yaw": 0.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Küche",
          "ground": {
            "yaw": 0.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "eg_schritt_31",
      "name": "Küche",
      "position": [
        26.6,
        -8.6
      ],
      "heading": 0.0,
      "bild": "bilder/eg_schritt_31.jpg",
      "ebene": "EG",
      "bereich": "Restaurant",
      "weiter": [
        {
          "ziel": "kueche",
          "yaw": -180.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Küche",
          "ground": {
            "yaw": -180.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "eg_kueche_nord",
          "yaw": 0.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Küche · Nordseite",
          "ground": {
            "yaw": 0.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "59-klang"
    },
    {
      "id": "ug_schritt_01",
      "name": "Kühlgang",
      "position": [
        16.0,
        -18.9
      ],
      "heading": -170.53767779197446,
      "bild": "bilder/ug_schritt_01.jpg",
      "ebene": "UG",
      "bereich": "Untergeschoss",
      "weiter": [
        {
          "ziel": "ug_korridor",
          "yaw": 170.53768,
          "pitch": -58.828978311266724,
          "label": "Richtung Korridor und Lift",
          "ground": {
            "yaw": 170.53768,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "ug_kuehlgang",
          "yaw": 0.0,
          "pitch": -67.97414682355559,
          "label": "Richtung Kühlgang und Leergut",
          "ground": {
            "yaw": 0.0,
            "depth": 0.64,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "ug_schritt_02",
      "name": "Garderoben",
      "position": [
        16.8,
        -15.1
      ],
      "heading": 98.13010235415595,
      "bild": "bilder/ug_schritt_02.jpg",
      "ebene": "UG",
      "bereich": "Untergeschoss",
      "weiter": [
        {
          "ziel": "ug_korridor",
          "yaw": 103.67131,
          "pitch": -59.36223962831208,
          "label": "Richtung Korridor und Lift",
          "ground": {
            "yaw": 103.67131,
            "depth": 0.937,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "ug_garderobe_damen",
          "yaw": 2.39068,
          "pitch": -67.97414682355559,
          "label": "Richtung Garderobe Damen",
          "ground": {
            "yaw": 2.39068,
            "depth": 0.64,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "60-gaestewc"
    },
    {
      "id": "ug_schritt_03",
      "name": "Kühlgang",
      "position": [
        18.2,
        -19.5
      ],
      "heading": 90.0,
      "bild": "bilder/ug_schritt_03.jpg",
      "ebene": "UG",
      "bereich": "Untergeschoss",
      "weiter": [
        {
          "ziel": "ug_kuehlgang",
          "yaw": -180.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Kühlgang und Leergut",
          "ground": {
            "yaw": -180.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "ug_schritt_04",
          "yaw": 0.0,
          "pitch": -58.828978311266724,
          "label": "Richtung Kühlgang",
          "ground": {
            "yaw": 0.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "ug_schritt_04",
      "name": "Kühlgang",
      "position": [
        20.5,
        -19.5
      ],
      "heading": 90.0,
      "bild": "bilder/ug_schritt_04.jpg",
      "ebene": "UG",
      "bereich": "Untergeschoss",
      "weiter": [
        {
          "ziel": "ug_schritt_03",
          "yaw": -180.0,
          "pitch": -58.828978311266724,
          "label": "Zurück · Kühlgang",
          "ground": {
            "yaw": -180.0,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "ug_bio",
          "yaw": -5.19443,
          "pitch": -58.725684453334274,
          "label": "Richtung Gekühlter Bioabfallraum",
          "ground": {
            "yaw": -5.19443,
            "depth": 0.9609,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "ug_schritt_05",
      "name": "Economat",
      "position": [
        18.3,
        -16.7
      ],
      "heading": 80.53767779197456,
      "bild": "bilder/ug_schritt_05.jpg",
      "ebene": "UG",
      "bereich": "Untergeschoss",
      "weiter": [
        {
          "ziel": "ug_korridor",
          "yaw": -170.53768,
          "pitch": -58.828978311266724,
          "label": "Richtung Korridor und Lift",
          "ground": {
            "yaw": -170.53768,
            "depth": 0.957,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "ug_schritt_06",
          "yaw": -0.84252,
          "pitch": -58.414528682856705,
          "label": "Richtung Economat",
          "ground": {
            "yaw": -0.84252,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    },
    {
      "id": "ug_schritt_06",
      "name": "Economat",
      "position": [
        20.5,
        -16.3
      ],
      "heading": 38.659808254089995,
      "bild": "bilder/ug_schritt_06.jpg",
      "ebene": "UG",
      "bereich": "Untergeschoss",
      "weiter": [
        {
          "ziel": "ug_schritt_05",
          "yaw": -138.96465,
          "pitch": -58.414528682856705,
          "label": "Zurück · Economat",
          "ground": {
            "yaw": -138.96465,
            "depth": 0.9727,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        },
        {
          "ziel": "ug_economat",
          "yaw": -6.79383,
          "pitch": -64.39903973311439,
          "label": "Richtung Economat",
          "ground": {
            "yaw": -6.79383,
            "depth": 0.758,
            "height": -1.582,
            "size": 0.8
          },
          "cross_level": false
        }
      ],
      "zwischen": true,
      "neigung": -14,
      "neigungSchmal": -14,
      "sichtfeld": 92,
      "blick": 0,
      "bildRevision": "58-hakenwand"
    }
  ],
  "stand": "2026-12-14T10:19:43+01:00",
  "bodennavigation": true,
  "assetRevision": "60-gaestewc-github",
  "anzahl_standorte": 73,
  "viewerRevision": "60-gaestewc-github"
};
