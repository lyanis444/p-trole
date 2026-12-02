/**
 * ============================================================================
 * DONNÉES DU PROJET SCIENCE EXPO 2027
 * "Catastrophes pétrolières & Bioremédiation par bactéries dépolluantes"
 * ============================================================================
 *
 * 30 catastrophes pétrolières majeures réparties dans tous les océans du globe.
 *
 * COMMENT PERSONNALISER CE FICHIER :
 * - Pour modifier les textes de la bactérie : modifiez BACTERIA_PROJECT ci-dessous.
 * - Pour ajouter ou remplacer une photo par une image locale :
 *   1. Copiez votre photo dans le dossier "images/" (ex: images/experience.jpg)
 *   2. Remplacez l'URL "url: 'https://...'" par "url: 'images/experience.jpg'"
 */

const BACTERIA_PROJECT = {
  title: "Science Expo 2027",
  subtitle: "Océans, Marées Noires & Bactéries Dépolluantes",
  bacteriaName: "Bactérie hydrocarbonoclaste (ex. Alcanivorax borkumensis)",
  shortTagline:
    "Une bactérie spécialisée qui dégrade uniquement les hydrocarbures du pétrole en eau et CO₂, sans toucher ni aux végétaux ni aux animaux marins.",
  scienceImages: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Biodegradation_of_Pollutants.png?width=1000",
      caption:
        "Schéma de la biodégradation microbienne des hydrocarbures marins (Wikimedia Commons)",
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Alcanivorax_dieselolei_tem.png?width=900",
      caption:
        "Observation au microscope électronique de bactéries du genre Alcanivorax (Wikimedia Commons)",
    },
  ],
};

/**
 * Liste de 30 grandes catastrophes maritimes pétrolières dans les océans.
 * Coordonnées : [latitude, longitude]
 */
const OIL_SPILLS = [
  // ======================== AMÉRIQUES & CARAÏBES ========================
  {
    id: "atlantic-empress",
    name: "Atlantic Empress",
    year: 1979,
    date: "19 juillet 1979",
    category: "tanker",
    categoryLabel: "Pétrolier (#1 mondial)",
    ocean: "Mer des Caraïbes",
    region: "americas",
    location: "Au large de Trinité-et-Tobago",
    coords: [11.15, -60.5],
    tonnes: 287000,
    oilType: "Pétrole brut léger",
    severity: "extreme",
    summary:
      "La plus grande marée noire provoquée par un pétrolier dans l'histoire maritime. Lors d'une tempête tropicale, le superpétrolier grec Atlantic Empress est entré en collision avec l'Aegean Captain, s'est embrasé pendant 15 jours puis a sombré dans les Caraïbes.",
    ecologicalImpact:
      "287 000 tonnes de pétrole brut déversées en pleine mer. Les courants ont poussé une grande partie de la nappe vers le large, épargnant partiellement les plages mais perturbant gravement le plancton et la faune pélagique.",
    bioremediationNote:
      "Le pétrole brut léger et les eaux chaudes des Caraïbes (27 °C) constituent des conditions idéales pour les bactéries hydrocarbonoclastes : leur métabolisme rapide décompose les alcanes flottants en quelques semaines sans affecter les récifs coralliens ni les poissons.",
    bioremediationDays: 42,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oil_spill_in_San_Francisco_bay.jpg?width=1000",
        caption:
          "Archive illustrant une nappe de pétrole brut irisée dérivant à la surface de l'océan.",
        credit: "Wikimedia Commons (illustration d'archive)",
      },
    ],
  },
  {
    id: "deepwater-horizon",
    name: "Deepwater Horizon",
    year: 2010,
    date: "20 avril 2010",
    category: "platform",
    categoryLabel: "Plateforme (comparaison)",
    ocean: "Golfe du Mexique",
    region: "americas",
    location: "Au large de la Louisiane (États-Unis)",
    coords: [28.7367, -88.3658],
    tonnes: 490000,
    oilType: "Pétrole brut léger en eaux profondes",
    severity: "extreme",
    summary:
      "La plus grande marée noire accidentelle en mer de l'histoire : suite à l'explosion de la plateforme pétrolière Deepwater Horizon, le puits sous-marin a fui pendant 87 jours à 1 500 m de profondeur.",
    ecologicalImpact:
      "Plus de 1 700 km de côtes touchées, des dizaines de milliers d'oiseaux, de tortues marines et de dauphins affectés dans tout le Golfe du Mexique.",
    bioremediationNote:
      "Preuve scientifique spectaculaire : des océanographes ont découvert que des bactéries marines naturelles (Alcanivorax, Oceanospirillales) ont proliféré autour du panache de pétrole et en ont digéré une part massive sans nuire aux plantes ni aux animaux !",
    bioremediationDays: 48,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Deepwater_Horizon_offshore_drilling_unit_on_fire_2010.jpg?width=1000",
        caption:
          "La plateforme Deepwater Horizon en flammes dans le Golfe du Mexique en avril 2010.",
        credit: "U.S. Coast Guard / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oil_Spill_deep_water_horizon.jpg?width=1000",
        caption:
          "Vue satellite NASA de l'immense nappe de pétrole visible depuis l'espace.",
        credit: "NASA / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Deepwater_Horizon_oil_spill_NOAA_map.jpg?width=1000",
        caption:
          "Cartographie NOAA de l'extension maximale de la marée noire dans le Golfe du Mexique.",
        credit: "NOAA / Wikimedia Commons",
      },
    ],
  },
  {
    id: "ixtoc-1",
    name: "Ixtoc I",
    year: 1979,
    date: "3 juin 1979",
    category: "platform",
    categoryLabel: "Plateforme (comparaison)",
    ocean: "Golfe du Mexique",
    region: "americas",
    location: "Baie de Campêche (Mexique)",
    coords: [19.4, -92.2167],
    tonnes: 475000,
    oilType: "Pétrole brut mexicain",
    severity: "extreme",
    summary:
      "Une éruption hors de contrôle sur le puits exploratoire Ixtoc I a libéré du pétrole pendant plus de 9 mois dans la baie de Campêche, formant une nappe qui a dérivé jusqu'aux plages du Texas.",
    ecologicalImpact:
      "Les lagunes côtières, les zones de ponte des tortues de Kemp (espèce en danger critique) et les pêcheries de crevettes ont été durement touchées.",
    bioremediationNote:
      "Dans les eaux tropicales du golfe du Mexique, les communautés bactériennes naturelles ont joué un rôle déterminant dans l'élimination des hydrocarbures sans endommager les herbiers marins.",
    bioremediationDays: 50,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/IXTOC_I_oil_well_blowout.jpg?width=1000",
        caption:
          "Éruption et incendie du puits pétrolier Ixtoc I en mer au large du Mexique en 1979.",
        credit: "NOAA / Wikimedia Commons",
      },
    ],
  },
  {
    id: "odyssey",
    name: "Odyssey",
    year: 1988,
    date: "10 novembre 1988",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Océan Atlantique Nord",
    region: "americas",
    location: "Au large de Terre-Neuve (Canada)",
    coords: [44.0, -41.0],
    tonnes: 132000,
    oilType: "Pétrole brut de mer du Nord",
    severity: "extreme",
    summary:
      "En pleine tempête hivernale à 1 300 km des côtes canadiennes, le superpétrolier Odyssey s'est brisé en deux, a pris feu et a coulé avec ses 27 membres d'équipage et toute sa cargaison.",
    ecologicalImpact:
      "5e plus grosse marée noire de pétrolier au monde : bien que loin des côtes, les 132 000 tonnes de brut ont pollué une vaste zone fréquentée par les baleines, les cétacés et les oiseaux pélagiques.",
    bioremediationNote:
      "Au large où les navires de dépollution ne peuvent pas intervenir par grosse mer, les bactéries marines adaptées au froid dégradent naturellement les gouttelettes dispersées par les vagues.",
    bioremediationDays: 62,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Deepwater_Horizon_oil_spill_skimming_response.jpg?width=1000",
        caption:
          "Archive montrant les difficultés de récupération mécanique d'une nappe en pleine mer.",
        credit: "U.S. Coast Guard / Wikimedia Commons (illustration)",
      },
    ],
  },
  {
    id: "hawaiian-patriot",
    name: "Hawaiian Patriot",
    year: 1977,
    date: "23 février 1977",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Océan Pacifique",
    region: "americas",
    location: "À l'ouest d'Hawaï (États-Unis)",
    coords: [22.0, -165.0],
    tonnes: 95000,
    oilType: "Pétrole brut léger indonésien",
    severity: "high",
    summary:
      "Victime d'une fissure géante dans sa coque en plein Pacifique Nord, le pétrolier Hawaiian Patriot a explosé le lendemain et coulé à 300 milles nautiques à l'ouest d'Honolulu.",
    ecologicalImpact:
      "Une immense nappe de 95 000 tonnes s'est étalée au cœur du Pacifique, heureusement poussée à l'opposé de l'archipel hawaïen par les alizés.",
    bioremediationNote:
      "Le brut léger et les eaux chaudes du Pacifique central favorisent une biodégradation microbienne rapide sans altérer la vie corallienne des îles voisines.",
    bioremediationDays: 44,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Dixie_Arrow_aflame.webp?width=1000",
        caption:
          "Archive historique d'un pétrolier en flammes en pleine mer après une explosion.",
        credit: "U.S. Navy / Wikimedia Commons (illustration)",
      },
    ],
  },
  {
    id: "exxon-valdez",
    name: "Exxon Valdez",
    year: 1989,
    date: "24 mars 1989",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Océan Pacifique Nord",
    region: "americas",
    location: "Baie du Prince-William, Alaska (États-Unis)",
    coords: [60.8333, -146.8667],
    tonnes: 37000,
    oilType: "Pétrole brut d'Alaska",
    severity: "high",
    summary:
      "Le pétrolier Exxon Valdez a heurté le récif Bligh dans la baie isolée du Prince-William en Alaska, déversant 41 millions de litres de pétrole brut dans un sanctuaire naturel vierge.",
    ecologicalImpact:
      "2 100 km de rivages pollués : environ 250 000 oiseaux marins, 2 800 loutres de mer, 300 phoques et des milliards d'œufs de saumons et de harengs ont péri.",
    bioremediationNote:
      "Fait historique clé : l'Exxon Valdez a été le premier grand test réel de bioremédiation ! En stimulant les bactéries naturelles mangeuses d'hydrocarbures sur 120 km de plages, la dégradation du pétrole a été accélérée de 3 à 5 fois sans toxicité pour la faune.",
    bioremediationDays: 55,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Exxon_Valdez_Aerial.jpg?width=1000",
        caption:
          "Vue aérienne du pétrolier Exxon Valdez entouré d'une immense nappe de pétrole brut en Alaska.",
        credit: "EVOS Trustee Council / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Exval.jpeg?width=1000",
        caption:
          "Le supertanker Exxon Valdez échoué sur le récif Bligh en mars 1989.",
        credit: "NOAA / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Exxon_Valdez_Cleanup.jpg?width=1000",
        caption:
          "Opérations de nettoyage manuel des rivages mazoutés sur Smith Island.",
        credit: "U.S. Navy / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/OilCleanupAfterValdezSpill.jpg?width=1000",
        caption:
          "Lavage des côtes rocheuses de la baie du Prince-William après le naufrage.",
        credit: "NOAA / Wikimedia Commons",
      },
    ],
  },
  {
    id: "argo-merchant",
    name: "MV Argo Merchant",
    year: 1976,
    date: "15 décembre 1976",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Océan Atlantique Nord",
    region: "americas",
    location: "Au large de Nantucket (États-Unis)",
    coords: [41.0333, -69.45],
    tonnes: 28000,
    oilType: "Fioul industriel n° 6",
    severity: "medium",
    summary:
      "Après des erreurs de navigation, le pétrolier Argo Merchant s'est échoué sur un banc de sable au sud-est de l'île de Nantucket avant de se casser en deux sous la violence des vagues hivernales.",
    ecologicalImpact:
      "Une nappe de 100 km sur 320 km s'est formée dans l'une des zones de pêche les plus riches de l'Atlantique Nord (Georges Bank), menaçant les stocks de morues et d'églefins.",
    bioremediationNote:
      "Le traitement bactérien biologique permet de réduire les nappes dérivantes au large avant qu'elles ne coulent ou n'atteignent les zones de frai des poissons.",
    bioremediationDays: 58,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Argo_Merchant_run_aground.jpg?width=1000",
        caption:
          "Le pétrolier Argo Merchant échoué avec sa nappe argentée de pétrole en décembre 1976.",
        credit: "NOAA / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Argo_Merchant_breaking_apart.jpg?width=1000",
        caption:
          "Le moment dramatique où la coque de l'Argo Merchant se brise en deux en pleine mer.",
        credit: "NOAA / Wikimedia Commons",
      },
    ],
  },
  {
    id: "mv-jessica",
    name: "MV Jessica",
    year: 2001,
    date: "16 janvier 2001",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Océan Pacifique",
    region: "americas",
    location: "Îles Galápagos (Équateur)",
    coords: [-0.902, -89.622],
    tonnes: 900,
    oilType: "Diesel marin et fioul intermédiaire",
    severity: "medium",
    summary:
      "Le pétrolier MV Jessica s'est échoué à l'entrée de la baie de Naufragio sur l'île de San Cristóbal, au cœur du parc national des Galápagos, patrimoine mondial de l'UNESCO.",
    ecologicalImpact:
      "Bien que le volume soit modéré, la fuite s'est produite au milieu d'espèces uniques au monde : iguanes marins, otaries, pélicans et fous à pieds bleus. Plus de 60 % des iguanes marins de l'île Santa Fe sont morts l'année suivante.",
    bioremediationNote:
      "Les iguanes marins se nourrissent d'algues rouges et vertes : des bactéries dépolluantes qui digèrent le diesel sans détruire les algues ni la flore intestinale des animaux sont cruciales dans un sanctuaire aussi fragile !",
    bioremediationDays: 32,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Tanker_Jessica_aground_in_Galapagos.jpg?width=1000",
        caption:
          "Le pétrolier MV Jessica échoué et incliné au large de l'île San Cristóbal aux Galápagos (2001).",
        credit: "Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Jessica-side.jpg?width=1000",
        caption:
          "Vue latérale du pétrolier MV Jessica entouré de barrages flottants antipollution.",
        credit: "Wikimedia Commons",
      },
    ],
  },
  {
    id: "cosco-busan",
    name: "Cosco Busan",
    year: 2007,
    date: "7 novembre 2007",
    category: "tanker",
    categoryLabel: "Navire / Fioul de soute",
    ocean: "Océan Pacifique",
    region: "americas",
    location: "Baie de San Francisco (États-Unis)",
    coords: [37.7983, -122.3778],
    tonnes: 220,
    oilType: "Fioul de soute lourd (IFO 380)",
    severity: "medium",
    summary:
      "Dans un épais brouillard, le porte-conteneurs Cosco Busan a heurté une pile du Bay Bridge à San Francisco, déchirant sa coque sur 30 mètres et libérant 200 000 litres de fioul lourd dans la baie.",
    ecologicalImpact:
      "Plus de 6 800 oiseaux marins ont péri et 40 km de plages californiennes ainsi que des zones de frai du hareng du Pacifique ont été contaminés.",
    bioremediationNote:
      "Dans une baie urbaine fermée et sensible, la bioremédiation bactérienne aide à nettoyer les sédiments sans déverser de dispersants chimiques nocifs pour les poissons.",
    bioremediationDays: 36,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Oil_Spill_Response_Vessel_Pacific_Responder_cleans_oil_in_the_waters_around_San_Francisco_on_2007-11-12.jpg?width=1000",
        caption:
          "Le navire dépollueur Pacific Responder récupérant le fioul dans la baie de San Francisco en novembre 2007.",
        credit: "U.S. Coast Guard / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oil_spill_in_San_Francisco_bay.jpg?width=1000",
        caption:
          "Nappe d'hydrocarbures irisée dérivant dans la baie de San Francisco.",
        credit: "Wikimedia Commons",
      },
    ],
  },

  // ======================== AFRIQUE & ATLANTIQUE SUD ========================
  {
    id: "abt-summer",
    name: "ABT Summer",
    year: 1991,
    date: "28 mai 1991",
    category: "tanker",
    categoryLabel: "Pétrolier (#2 mondial)",
    ocean: "Océan Atlantique Sud",
    region: "africa",
    location: "Au large de l'Angola (Afrique)",
    coords: [-12.0, -3.0],
    tonnes: 260000,
    oilType: "Pétrole brut lourd iranien",
    severity: "extreme",
    summary:
      "Deuxième plus grande catastrophe de pétrolier de l'histoire : une explosion a ravagé le superpétrolier ABT Summer à 1 300 km des côtes angolaises. Le navire a brûlé pendant trois jours avant de sombrer avec 260 000 tonnes de pétrole.",
    ecologicalImpact:
      "Une nappe gigantesque de 32 km sur 7 km s'est formée en plein Atlantique Sud. Le naufrage en haute mer a empêché le pétrole d'atteindre les plages africaines, mais a gravement contaminé les eaux de surface.",
    bioremediationNote:
      "En haute mer où aucun barrage ne peut être déployé, les bactéries marines hydrocarbonoclastes constituent la principale force naturelle qui nettoie l'océan sans perturber la chaîne alimentaire marine.",
    bioremediationDays: 58,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Kuwait_burn_oilfield.png?width=1000",
        caption:
          "Archive illustrant les immenses colonnes de fumée noire lors de la combustion de pétrole brut.",
        credit: "Wikimedia Commons (illustration)",
      },
    ],
  },
  {
    id: "castillo-de-bellver",
    name: "Castillo de Bellver",
    year: 1983,
    date: "6 août 1983",
    category: "tanker",
    categoryLabel: "Pétrolier (#3 mondial)",
    ocean: "Océan Atlantique Sud",
    region: "africa",
    location: "Baie de Saldanha (Afrique du Sud)",
    coords: [-33.0, 17.4],
    tonnes: 252000,
    oilType: "Pétrole brut léger",
    severity: "extreme",
    summary:
      "Troisième plus grande marée noire de pétrolier de l'histoire : le supertanker espagnol Castillo de Bellver a pris feu au large du Cap, s'est brisé en deux et a coulé avec plus de 250 000 tonnes de pétrole brut.",
    ecologicalImpact:
      "Des pluies noires de gouttelettes de pétrole sont tombées sur les terres agricoles voisines et plus de 1 500 fous du Cap ont été mazoutés dans une zone proche des colonies de manchots du Cap.",
    bioremediationNote:
      "Les courants froids du Benguela sont extrêmement riches en poissons et oiseaux marins : des bactéries dépolluantes sélectives permettent de traiter les hydrocarbures sans toucher au phytoplancton qui nourrit tout l'écosystème.",
    bioremediationDays: 54,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oiled_bird_2.JPG?width=1000",
        caption:
          "Oiseau marin souillé par les hydrocarbures : les colonies d'oiseaux d'Afrique du Sud sont parmi les plus vulnérables aux marées noires.",
        credit: "Wikimedia Commons (illustration)",
      },
    ],
  },
  {
    id: "khark-5",
    name: "Khark 5",
    year: 1989,
    date: "19 décembre 1989",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Océan Atlantique",
    region: "africa",
    location: "Au large de Casablanca (Maroc)",
    coords: [34.5, -10.0],
    tonnes: 80000,
    oilType: "Pétrole brut lourd iranien",
    severity: "high",
    summary:
      "Frappé par une violente tempête dans l'Atlantique, le pétrolier géant Khark 5 a subi une explosion suivie d'un incendie au large du Maroc, laissant échapper 80 000 tonnes de pétrole brut avant d'être remorqué au large.",
    ecologicalImpact:
      "La nappe a dérivé dangereusement vers les côtes marocaines et leurs zones de pêche (sardines, crustacés) ainsi que vers les marais côtiers abritant de nombreux oiseaux migrateurs.",
    bioremediationNote:
      "La bioremédiation naturelle dans les eaux tempérées atlantiques accélère la disparition des hydrocarbures lourds tout en préservant les ressources halieutiques locales.",
    bioremediationDays: 60,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oiled_diving_duck.JPG?width=1000",
        caption:
          "Archive d'un oiseau marin victime d'une marée noire, rappelant la menace pour les oiseaux migrateurs d'Afrique du Nord.",
        credit: "Wikimedia Commons (illustration)",
      },
    ],
  },
  {
    id: "katina-p",
    name: "Katina P",
    year: 1992,
    date: "17 avril 1992",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Océan Indien (Canal du Mozambique)",
    region: "africa",
    location: "Baie de Maputo (Mozambique)",
    coords: [-25.5, 33.4],
    tonnes: 72000,
    oilType: "Fioul lourd",
    severity: "high",
    summary:
      "Pris dans une tempête au large du Mozambique, le pétrolier grec Katina P a subi une brèche dans sa coque, s'est échoué sur un banc de sable puis s'est cassé en deux lors de son remorquage, coulant à 2 000 m de fond.",
    ecologicalImpact:
      "Les mangroves, les estuaires et les zones de pêche à la crevette de la baie de Maputo ont été fortement pollués par un fioul épais.",
    bioremediationNote:
      "Les mangroves sont des nurseries vitales pour les poissons tropicaux : des bactéries dépolluantes épargnant totalement les racines des palétuviers permettent une dépollution respectueuse.",
    bioremediationDays: 65,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oiled_bird_3.jpg?width=1000",
        caption:
          "Archive montrant les effets du fioul lourd sur la faune littorale lors des marées noires côtières.",
        credit: "Wikimedia Commons (illustration)",
      },
    ],
  },
  {
    id: "mv-wakashio",
    name: "MV Wakashio",
    year: 2020,
    date: "25 juillet 2020",
    category: "tanker",
    categoryLabel: "Navire / Mazout",
    ocean: "Océan Indien",
    region: "africa",
    location: "Pointe d'Esny (Île Maurice)",
    coords: [-20.4397, 57.7453],
    tonnes: 1000,
    oilType: "Fioul marin très basse teneur en soufre",
    severity: "medium",
    summary:
      "Échoué sur un récif corallien au sud-est de l'Île Maurice, ce géant des mers s'est fissuré puis cassé en deux, déversant environ 1 000 tonnes de fioul dans un lagon turquoise d'une richesse écologique exceptionnelle.",
    ecologicalImpact:
      "Même avec un volume plus petit que les géants des années 1970, l'impact a été dramatique car la fuite s'est produite au cœur de mangroves, de récifs coralliens et de réserves naturelles abritant des espèces uniques.",
    bioremediationNote:
      "Dans les mangroves et les récifs coralliens où les machines ne peuvent pas entrer sans tout détruire, des bactéries sélectives respectueuses des végétaux et des coraux représentent la solution la plus douce et la plus prometteuse.",
    bioremediationDays: 38,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Mauritius_oil_spill_ESA22170164.jpeg?width=1000",
        caption:
          "Image satellite de l'Agence spatiale européenne (ESA) montrant la nappe noire s'étalant dans le lagon turquoise de l'Île Maurice.",
        credit: "ESA / Copernicus / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/IMO_helping_to_mitigate_the_impacts_of_MV_Wakashio_oil_spill_in_Mauritius.jpg?width=1000",
        caption:
          "Équipes d'intervention sur la côte mauricienne face à l'épave du MV Wakashio.",
        credit: "IMO / Wikimedia Commons",
      },
    ],
  },

  // ======================== EUROPE & MER NOIRE ========================
  {
    id: "amoco-cadiz",
    name: "Amoco Cadiz",
    year: 1978,
    date: "16 mars 1978",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Manche / Océan Atlantique",
    region: "europe",
    location: "Portsall, Bretagne (France)",
    coords: [48.5833, -4.7667],
    tonnes: 227000,
    oilType: "Pétrole brut léger (Iran & Arabie)",
    severity: "extreme",
    summary:
      "Suite à une avarie de gouvernail en pleine tempête, le supertanker Amoco Cadiz s'est échoué sur les roches de Portsall en Bretagne et s'est brisé en deux, libérant toute sa cargaison de pétrole brut.",
    ecologicalImpact:
      "Plus de 360 km de côtes bretonnes ont été engloutis sous le pétrole. Environ 20 000 oiseaux marins, des millions de mollusques, d'oursins et d'algues littorales ont péri, marquant durablement l'histoire écologique européenne.",
    bioremediationNote:
      "Une intervention biologique ciblée avec des bactéries mangeuses d'hydrocarbures aurait permis de dégrader le pétrole piégé dans le sable et les rochers tout en protégeant les champs d'algues, les huîtres et la faune côtière bretonne.",
    bioremediationDays: 55,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Amoco_Cadiz_1_edit1.jpg?width=1000",
        caption:
          "Le supertanker Amoco Cadiz brisé en deux au large de Portsall en mars 1978.",
        credit: "NOAA / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Amoco_Cadiz_2.jpg?width=1000",
        caption:
          "Vue aérienne de la nappe de pétrole s'échappant de la coque fracturée.",
        credit: "NOAA / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Ancre_amoco_cadiz.jpg?width=1000",
        caption:
          "L'immense ancre de l'Amoco Cadiz conservée à Portsall en mémoire de la catastrophe.",
        credit: "Wikimedia Commons",
      },
    ],
  },
  {
    id: "mt-haven",
    name: "MT Haven",
    year: 1991,
    date: "11 avril 1991",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Mer Méditerranée",
    region: "europe",
    location: "Golfe de Gênes (Italie)",
    coords: [44.3717, 8.7],
    tonnes: 144000,
    oilType: "Pétrole brut lourd iranien",
    severity: "extreme",
    summary:
      "Alors qu'il était au mouillage près de Gênes, le pétrolier chypriote MT Haven a subi une série d'explosions dévastatrices. Il a brûlé pendant trois jours avant de couler à 80 mètres de profondeur.",
    ecologicalImpact:
      "La plus importante marée noire de Méditerranée : le pétrole et les résidus brûlés ont souillé les côtes italiennes et la Côte d'Azur française, menaçant les herbiers de posidonies essentiels à l'écosystème méditerranéen.",
    bioremediationNote:
      "La posidonie est une plante marine vitale mais très fragile. Des bactéries sélectives capables de consommer les hydrocarbures sans attaquer les cellules végétales permettent de nettoyer ces zones sans produits chimiques toxiques.",
    bioremediationDays: 60,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/MT_Haven_Wreck.jpg?width=1000",
        caption:
          "Le pétrolier MT Haven en feu au large de Gênes avant son naufrage en Méditerranée.",
        credit: "Wikimedia Commons",
      },
    ],
  },
  {
    id: "torrey-canyon",
    name: "SS Torrey Canyon",
    year: 1967,
    date: "18 mars 1967",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Mer Celtique / Manche",
    region: "europe",
    location: "Cornouailles (Royaume-Uni)",
    coords: [50.0417, -6.1283],
    tonnes: 119000,
    oilType: "Pétrole brut du Koweït",
    severity: "high",
    summary:
      "Considérée comme la toute première grande marée noire de l'histoire moderne. Le supertanker s'est éventré sur un récif entre les îles Scilly et les Cornouailles ; l'armée britannique a même bombardé l'épave pour tenter de brûler le pétrole.",
    ecologicalImpact:
      "Les autorités ont déversé des milliers de tonnes de détergents chimiques très toxiques qui ont parfois fait plus de dégâts sur les algues, les crustacés et les poissons que le pétrole lui-même.",
    bioremediationNote:
      "L'erreur du Torrey Canyon (détergents chimiques destructeurs) démontre précisément tout l'intérêt de la bioremédiation bactérienne : éliminer le pétrole naturellement sans empoisonner la vie marine !",
    bioremediationDays: 50,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Blackburn_Buccaneer_S.1_%27XN964_LM-630%27_%2850278735158%29.jpg?width=1000",
        caption:
          "Avion Blackburn Buccaneer ayant participé aux bombardements de l'épave du Torrey Canyon en mars 1967 pour tenter d'incendier la nappe.",
        credit: "Wikimedia Commons",
      },
    ],
  },
  {
    id: "independenta",
    name: "MT Independenta",
    year: 1979,
    date: "15 novembre 1979",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Mer de Marmara / Bosphore",
    region: "europe",
    location: "Au large d'Istanbul (Turquie)",
    coords: [40.98, 29.01],
    tonnes: 95000,
    oilType: "Pétrole brut libyen",
    severity: "high",
    summary:
      "À l'entrée sud du détroit du Bosphore, le pétrolier roumain Independenta est entré en collision avec le cargo grec Evriali. Une gigantesque explosion a brisé des vitres jusqu'à Istanbul et l'épave a brûlé pendant près d'un mois.",
    ecologicalImpact:
      "95 000 tonnes de pétrole brûlées ou déversées dans une mer semi-fermée, détruisant environ 96 % des organismes vivant sur les fonds marins de la zone touchée.",
    bioremediationNote:
      "Dans une mer semi-fermée comme la mer de Marmara où l'eau se renouvelle lentement, la biodégradation bactérienne est essentielle pour éliminer les hydrocarbures piégés sans étouffer la faune benthique.",
    bioremediationDays: 60,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oiled_Black_Bird.jpg?width=1000",
        caption:
          "Oiseau marin mazouté illustrant l'impact dramatique des marées noires dans les détroits maritimes.",
        credit: "Wikimedia Commons (illustration)",
      },
    ],
  },
  {
    id: "mv-braer",
    name: "MV Braer",
    year: 1993,
    date: "5 janvier 1993",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Mer du Nord / Atlantique",
    region: "europe",
    location: "Îles Shetland (Écosse)",
    coords: [59.8833, -1.35],
    tonnes: 85000,
    oilType: "Pétrole brut léger de Norvège",
    severity: "high",
    summary:
      "Victime d'une panne de moteurs en plein ouragan hivernal, le pétrolier MV Braer s'est fracassé contre les falaises de Garths Ness aux îles Shetland, libérant 85 000 tonnes de brut dans une mer déchaînée.",
    ecologicalImpact:
      "Les vents violents ont dispersé le pétrole jusque sur les pâturages côtiers, touchant les élevages de saumons, les oiseaux marins et les loutres d'Écosse.",
    bioremediationNote:
      "Même dans les eaux froides de l'Atlantique Nord, certaines bactéries marines psychrophiles (aimant le froid) comme Oleispira sont capables de dégrader le pétrole brut léger naturellement.",
    bioremediationDays: 65,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/The_wreck_of_the_MV_Braer_-_geograph.org.uk_-_671622.jpg?width=1000",
        caption:
          "L'épave du pétrolier MV Braer brisée sur les rochers de Garths Ness, aux îles Shetland.",
        credit: "Geograph / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Garths_Ness_-_geograph.org.uk_-_347416.jpg?width=1000",
        caption:
          "Le littoral rocheux de Garths Ness où s'est déroulé le naufrage.",
        credit: "Geograph / Wikimedia Commons",
      },
    ],
  },
  {
    id: "aegean-sea",
    name: "Aegean Sea",
    year: 1992,
    date: "3 décembre 1992",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Océan Atlantique",
    region: "europe",
    location: "La Corogne, Galice (Espagne)",
    coords: [43.386, -8.406],
    tonnes: 74000,
    oilType: "Pétrole brut léger de mer du Nord",
    severity: "high",
    summary:
      "Pris dans une tempête en tentant d'entrer dans le port de La Corogne, le pétrolier grec Aegean Sea s'est échoué juste au pied de la Tour d'Hercule, s'est brisé en deux et a explosé.",
    ecologicalImpact:
      "Près de 300 km de côtes galiciennes touchées et des milliers d'éleveurs de moules et de pêcheurs durement frappés par la contamination des rias.",
    bioremediationNote:
      "Les bactéries hydrocarbonoclastes dégradent efficacement le brut léger de mer du Nord tout en respectant les coquillages et les algues côtières.",
    bioremediationDays: 48,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Ancla_del_Mar_Egeo_(Carpobrotus_edulis).002_-_Aquarium_Finisterrae.jpg?width=1000",
        caption:
          "L'ancre géante du pétrolier Aegean Sea (Mar Egeo) exposée devant l'Aquarium Finisterrae à La Corogne.",
        credit: "Wikimedia Commons",
      },
    ],
  },
  {
    id: "sea-empress",
    name: "Sea Empress",
    year: 1996,
    date: "15 février 1996",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Mer Celtique",
    region: "europe",
    location: "Milford Haven, Pays de Galles (Royaume-Uni)",
    coords: [51.68, -5.16],
    tonnes: 72000,
    oilType: "Pétrole brut léger Forties",
    severity: "high",
    summary:
      "En approchant de la raffinerie de Milford Haven, le pétrolier Sea Empress a heurté des rochers puis s'est échoué à plusieurs reprises pendant une semaine de tempête, perdant 72 000 tonnes de pétrole.",
    ecologicalImpact:
      "200 km de côtes du Parc national du Pembrokeshire ont été pollués, tuant des milliers d'oiseaux marins (macreuses noires, guillemots) et touchant des réserves naturelles protégées.",
    bioremediationNote:
      "Dans un parc national côtier protégé, le nettoyage biologique par bactéries sélectives évite d'utiliser des jets haute pression ou des solvants qui arrachent la flore et la faune des rochers.",
    bioremediationDays: 50,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pembrokeshire-Oil-cleanup-21-06-1996.jpg?width=1000",
        caption:
          "Opérations de nettoyage sur les côtes du Pembrokeshire (Pays de Galles) après le naufrage du Sea Empress en 1996.",
        credit: "Wikimedia Commons",
      },
    ],
  },
  {
    id: "prestige",
    name: "MV Prestige",
    year: 2002,
    date: "13 – 19 novembre 2002",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Océan Atlantique",
    region: "europe",
    location: "Au large de la Galice (Espagne)",
    coords: [42.25, -12.0667],
    tonnes: 63000,
    oilType: "Fioul lourd visqueux (chapapote)",
    severity: "high",
    summary:
      "Pris dans une tempête au large de la Galice, le pétrolier à simple coque Prestige s'est fissuré puis a été remorqué vers le large où il s'est cassé en deux et a coulé à 3 800 mètres de profondeur.",
    ecologicalImpact:
      "Plus de 2 900 km de côtes en Espagne, au Portugal et en France ont été pollués par un fioul noir et collant appelé « chapapote ». Plus de 115 000 à 250 000 oiseaux marins ont été tués.",
    bioremediationNote:
      "Le fioul lourd est beaucoup plus lent à dégrader que le brut léger. Des consortiums bactériens produisant des biosurfactants naturels aident à émulsifier ces plaques visqueuses pour les rendre biodégradables sans nuire aux coquillages.",
    bioremediationDays: 75,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/MV_Prestige.jpg?width=1000",
        caption:
          "Le pétrolier MV Prestige fortement incliné juste avant de se briser et sombrer en novembre 2002.",
        credit: "Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/S-vicente2-Prestige_oil_spill.jpg?width=1000",
        caption:
          "Volontaires nettoyant le fioul lourd sur la plage de San Vicente en Galice.",
        credit: "Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Restos_de_chapapote_en_Portocubelo,_tres_a%C3%B1os_y_medio_tras_el_desastre_del_Prestige.jpg?width=1000",
        caption:
          "Résidus de pétrole solidifiés encore visibles sur les rochers 3 ans et demi après le naufrage.",
        credit: "Wikimedia Commons",
      },
    ],
  },
  {
    id: "erika",
    name: "Erika",
    year: 1999,
    date: "12 décembre 1999",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Golfe de Gascogne / Atlantique",
    region: "europe",
    location: "Au large de Penmarc'h, Bretagne (France)",
    coords: [47.3333, -4.5333],
    tonnes: 20000,
    oilType: "Fioul lourd n° 2",
    severity: "medium",
    summary:
      "Le pétrolier vieillissant Erika s'est brisé en deux dans la tempête au large de la Bretagne. Bien que le tonnage soit plus faible que l'Amoco Cadiz, son fioul très lourd et collant a provoqué un désastre écologique majeur.",
    ecologicalImpact:
      "400 km de côtes souillées du Finistère à la Charente-Maritime et entre 150 000 et 300 000 oiseaux marins (guillemots, macreuses, fous de Bassan) morts englués dans le mazout.",
    bioremediationNote:
      "Ce naufrage a conduit l'Europe à interdire les pétroliers à simple coque. Des bactéries capables de s'attaquer aux molécules lourdes du fioul complètent efficacement le nettoyage manuel des rochers sans blesser la faune littorale.",
    bioremediationDays: 70,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Mar%C3%A9e_noire_de_l%27Erika_-_8179.jpg?width=1000",
        caption:
          "Plage de la pointe Saint-Gildas recouverte d'épaisses plaques de fioul lourd après le naufrage de l'Erika.",
        credit: "Ifremer / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Mar%C3%A9e_noire_de_l%27Erika_-_5284.jpg?width=1000",
        caption:
          "Oiseau marin entièrement englué dans le pétrole lourd : un symbole tragique de l'impact sur la faune.",
        credit: "Ifremer / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Mar%C3%A9e_noire_de_l%27Erika_-_4702.jpg?width=1000",
        caption:
          "Équipes de nettoyage ramassant manuellement le fioul sur le littoral atlantique.",
        credit: "Ifremer / Wikimedia Commons",
      },
    ],
  },
  {
    id: "kerch-volgoneft",
    name: "Volgoneft-212 & 239 (Détroit de Kertch)",
    year: 2024,
    date: "15 décembre 2024",
    category: "tanker",
    categoryLabel: "Pétroliers (récent)",
    ocean: "Mer Noire",
    region: "europe",
    location: "Détroit de Kertch (Mer Noire)",
    coords: [45.05, 36.55],
    tonnes: 4000,
    oilType: "Mazout lourd M100",
    severity: "medium",
    summary:
      "Pris dans une violente tempête hivernale en mer Noire, deux pétroliers fluvio-maritimes vieillissants (Volgoneft-212 et Volgoneft-239) se sont brisés et échoués le même jour, répétant la catastrophe du Volgoneft-139 de 2007.",
    ecologicalImpact:
      "Le mazout lourd M100, qui se solidifie dans l'eau froide puis remonte par temps chaud, a souillé des dizaines de kilomètres de plages et menacé les dauphins et oiseaux marins de mer Noire.",
    bioremediationNote:
      "Parce que le mazout M100 coule partiellement au fond de la mer, des bactéries benthiques capables de digérer les hydrocarbures lourds sans nuire aux fonds marins sont étudiées comme solution de fond.",
    bioremediationDays: 72,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Mchs-rossii-black-sea-oil-spill-elimination_24dec2024.jpg?width=1000",
        caption:
          "Opérations de dépollution des plages de la mer Noire en décembre 2024 après le naufrage des pétroliers Volgoneft.",
        credit: "EMERCOM / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oiled_Bird_-_Black_Sea_Oil_Spill_111207.jpg?width=1000",
        caption:
          "Oiseau marin mazouté dans le même détroit de Kertch lors de la marée noire précédente du Volgoneft-139.",
        credit: "Wikimedia Commons",
      },
    ],
  },

  // ======================== ASIE, OCÉAN INDIEN & OCÉANIE ========================
  {
    id: "sanchi",
    name: "Sanchi",
    year: 2018,
    date: "6 – 14 janvier 2018",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Mer de Chine orientale",
    region: "asia-indian",
    location: "Au large de Shanghai (Chine)",
    coords: [28.3667, 125.9167],
    tonnes: 136000,
    oilType: "Condensat de gaz naturel & fioul de soute",
    severity: "extreme",
    summary:
      "Après une collision avec le cargo CF Crystal, le pétrolier Sanchi a dérivé en flammes pendant huit jours avant d'exploser et de couler, créant la plus grande fuite de condensat pétrolier jamais enregistrée.",
    ecologicalImpact:
      "Le condensat ultra-léger forme des nappes toxiques parfois invisibles sous la surface, dans une zone de reproduction majeure pour les poissons et les baleines en mer de Chine orientale.",
    bioremediationNote:
      "Les hydrocarbures légers présents dans le condensat sont particulièrement accessibles aux enzymes bactériennes (alcane hydroxylases), qui les minéralisent rapidement en CO₂ et en eau sans intoxiquer le zooplancton.",
    bioremediationDays: 35,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Sanchi_sinking.jpg?width=1000",
        caption:
          "Épais panache de fumée noire au-dessus du pétrolier Sanchi en train de sombrer (janvier 2018).",
        credit: "Wikimedia Commons",
      },
    ],
  },
  {
    id: "hebei-spirit",
    name: "Hebei Spirit",
    year: 2007,
    date: "7 décembre 2007",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Mer Jaune / Océan Pacifique",
    region: "asia-indian",
    location: "Comté de Taean (Corée du Sud)",
    coords: [36.8667, 126.05],
    tonnes: 10900,
    oilType: "Pétrole brut du Moyen-Orient",
    severity: "medium",
    summary:
      "Alors qu'il était ancré au large de la Corée du Sud, le supertanker Hebei Spirit a été percuté par une barge-grue à la dérive, perforant trois de ses citernes et libérant 10 900 tonnes de pétrole brut.",
    ecologicalImpact:
      "La pire marée noire de l'histoire sud-coréenne : des plages, des parcs marins protégés et des centaines de fermes ostréicoles ont été ravagés. Plus de 1,2 million de bénévoles se sont mobilisés.",
    bioremediationNote:
      "Après le nettoyage mécanique par les bénévoles, des souches bactériennes dégradant les hydrocarbures permettent d'éliminer les résidus microscopiques dans le sable sans nuire aux huîtres ni aux algues cultivées.",
    bioremediationDays: 45,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/A_monument_of_2007_Samsung-Hebei_Spirit_oil_spill.JPG?width=1000",
        caption:
          "Monument sur la plage de Manripo (Taean, Corée du Sud) commémorant la catastrophe du Hebei Spirit et la mobilisation citoyenne.",
        credit: "Wikimedia Commons",
      },
    ],
  },
  {
    id: "mt-new-diamond",
    name: "MT New Diamond",
    year: 2020,
    date: "3 septembre 2020",
    category: "tanker",
    categoryLabel: "Superpétrolier",
    ocean: "Océan Indien",
    region: "asia-indian",
    location: "Au large du Sri Lanka",
    coords: [7.4, 82.4],
    tonnes: 1700,
    oilType: "Fioul de soute (270 000 t de brut à bord)",
    severity: "medium",
    summary:
      "Le superpétrolier MT New Diamond, chargé de 270 000 tonnes de pétrole brut koweïtien, a subi une explosion dans sa salle des machines et a brûlé pendant une semaine à 60 km des côtes du Sri Lanka.",
    ecologicalImpact:
      "Une catastrophe gigantesque a été évitée de justesse grâce aux garde-côtes qui ont refroidi la coque, mais environ 1 700 tonnes de fioul de propulsion se sont échappées dans une zone fréquentée par les baleines bleues.",
    bioremediationNote:
      "Les eaux chaudes de l'océan Indien au large du Sri Lanka permettent une multiplication rapide des bactéries dépolluantes, protégeant ainsi les corridors migratoires des cétacés.",
    bioremediationDays: 36,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/ICGS_Samudra_Paheredar_dousing_fire_onboard_MT_New_Diamond.jpg?width=1000",
        caption:
          "Navire des garde-côtes indiens arrosant le superpétrolier MT New Diamond en feu au large du Sri Lanka (septembre 2020).",
        credit: "Indian Coast Guard / Wikimedia Commons",
      },
    ],
  },
  {
    id: "mt-solar-1",
    name: "MT Solar 1 (Guimaras)",
    year: 2006,
    date: "11 août 2006",
    category: "tanker",
    categoryLabel: "Pétrolier",
    ocean: "Mer de Sulu / Pacifique",
    region: "asia-indian",
    location: "Île de Guimaras (Philippines)",
    coords: [10.35, 122.45],
    tonnes: 2100,
    oilType: "Fioul industriel lourd",
    severity: "medium",
    summary:
      "Le pétrolier philippin MT Solar 1 a sombré par 600 m de profondeur dans le golfe de Panay lors d'une forte houle, provoquant la plus grave marée noire de l'histoire des Philippines.",
    ecologicalImpact:
      "Plus de 200 km de côtes, 1 000 hectares de mangroves et la réserve marine protégée de l'île Taklong ont été envahis par le fioul noir, affectant 20 000 pêcheurs.",
    bioremediationNote:
      "Dans les réserves marines tropicales riches en coraux et mangroves, la bioremédiation par bactéries ciblées évite d'arracher les végétaux pour enlever le pétrole.",
    bioremediationDays: 44,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oil_Spill_(Nueva_Valencia,_Guimaras).jpg?width=1000",
        caption:
          "Nettoyage du littoral de Nueva Valencia (Guimaras, Philippines) après le naufrage du MT Solar 1 en 2006.",
        credit: "Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oil_Spill_2_(Nueva_Valencia,_Guimaras).jpg?width=1000",
        caption:
          "Mangroves et réserve marine de Taklong gravement souillées par le fioul lourd.",
        credit: "Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Guimaras_oil_spill_map.jpg?width=1000",
        caption:
          "Carte de l'extension de la marée noire autour de l'île de Guimaras.",
        credit: "Wikimedia Commons",
      },
    ],
  },
  {
    id: "mt-princess-empress",
    name: "MT Princess Empress",
    year: 2023,
    date: "28 février 2023",
    category: "tanker",
    categoryLabel: "Pétrolier (récent)",
    ocean: "Mer de Sibuyan / Pacifique",
    region: "asia-indian",
    location: "Mindoro oriental (Philippines)",
    coords: [13.25, 121.55],
    tonnes: 900,
    oilType: "Fioul industriel (800 000 litres)",
    severity: "medium",
    summary:
      "Suite à une surchauffe moteur dans une mer agitée, le pétrolier MT Princess Empress a chaviré et coulé à 400 m de profondeur près du passage de l'île Verde, l'un des plus grands centres mondiaux de biodiversité marine.",
    ecologicalImpact:
      "La nappe a menacé plus de 36 000 hectares de récifs coralliens, de mangroves et d'herbiers marins, entraînant l'interdiction de la pêche pour plus de 100 000 habitants.",
    bioremediationNote:
      "Dans le « centre mondial de la biodiversité marine », préserver 100 % des coraux, poissons et herbiers grâce à des bactéries strictement sélectives est une priorité absolue.",
    bioremediationDays: 40,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oriental_Mindoro_oil_spill_in_Caluya,_Antique.jpg?width=1000",
        caption:
          "Côte touchée par le fioul du MT Princess Empress à Caluya (Philippines, mars 2023).",
        credit: "Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/20230415-PBBMAerial2.jpg?width=1000",
        caption:
          "Vue aérienne du littoral et des zones côtières surveillées après le naufrage du MT Princess Empress.",
        credit: "Philippine Presidential Communications / Wikimedia Commons",
      },
    ],
  },
  {
    id: "mv-rena",
    name: "MV Rena",
    year: 2011,
    date: "5 octobre 2011",
    category: "tanker",
    categoryLabel: "Navire / Fioul lourd",
    ocean: "Océan Pacifique Sud",
    region: "asia-indian",
    location: "Récif d'Astrolabe, Tauranga (Nouvelle-Zélande)",
    coords: [-37.5403, 176.4286],
    tonnes: 350,
    oilType: "Fioul lourd de propulsion",
    severity: "medium",
    summary:
      "La pire catastrophe maritime écologique de Nouvelle-Zélande : le MV Rena s'est échoué à pleine vitesse sur le récif d'Astrolabe, s'est fendu en deux dans la tempête et a déversé 350 tonnes de fioul lourd avant de sombrer.",
    ecologicalImpact:
      "Plus de 20 000 oiseaux marins — notamment des manchots pygmées bleus et des puffins — ont été touchés sur les plages de la baie de l'Abondance.",
    bioremediationNote:
      "La combinaison du ramassage mécanique et de la bioremédiation microbienne sur les plages de sable fin permet de restaurer rapidement l'habitat des manchots pygmées sans produits toxiques.",
    bioremediationDays: 38,
    images: [
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Rena_ship_04.jpg?width=1000",
        caption:
          "Le MV Rena fortement gîté sur le récif d'Astrolabe au large de Tauranga (Nouvelle-Zélande, 2011).",
        credit: "Maritime New Zealand / Wikimedia Commons",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/Rena_ship_07.jpg?width=1000",
        caption:
          "Vue rapprochée de l'épave du MV Rena avant qu'elle ne se casse en deux et ne coule.",
        credit: "Maritime New Zealand / Wikimedia Commons",
      },
    ],
  },
];
