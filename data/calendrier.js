/* ============================================================
   CALENDRIER — Modifier les dates ici
   monthIndex : 0=janv, 1=fév, … 8=sept, 9=oct, 10=nov, 11=déc
   type : camp | weekend-troupe | weekend-patrouille | sortie | rentree | pelerinage | autre
   cate : true pour afficher la puce « Caté »
   ============================================================ */

const CALENDRIER = [
  { id: "rentree-groupe-sept", title: "Rentrée de groupe", dateLabel: "19 septembre", monthIndex: 8, type: "rentree" },

  { id: "we-troupe-oct", title: "Week-end de troupe", dateLabel: "3 – 4 octobre", monthIndex: 9, type: "weekend-troupe", cate: true },
  { id: "sortie-pat-oct", title: "Sortie de patrouille", dateLabel: "10 ou 11 octobre", monthIndex: 9, type: "sortie" },
  { id: "rallye-selection-oct", title: "Rallye de sélection", dateLabel: "17 – 18 octobre", monthIndex: 9, type: "autre" },

  { id: "we-pat-nov", title: "Week-end de patrouille", dateLabel: "7 – 8 novembre", monthIndex: 10, type: "weekend-patrouille" },
  { id: "we-hp-journee-diocesaine-nov", title: "Week-end HP / Journée diocésaine", dateLabel: "21 – 22 novembre", monthIndex: 10, type: "weekend-patrouille" },

  { id: "we-troupe-dec", title: "Week-end de troupe", dateLabel: "5 – 6 décembre", monthIndex: 11, type: "weekend-troupe" },
  { id: "papier-cadeau-sortie-dec", title: "Papier cadeau ??? Sortie ???", dateLabel: "12 – 13 décembre", monthIndex: 11, type: "sortie", cate: true },

  { id: "we-hp-jan", title: "Week-end HP", dateLabel: "9 janvier", monthIndex: 0, type: "weekend-patrouille" },
  { id: "we-pat-jan", title: "Week-end de patrouille", dateLabel: "23 – 24 janvier", monthIndex: 0, type: "weekend-patrouille" },

  { id: "we-troupe-fev", title: "Week-end de troupe", dateLabel: "6 – 7 février", monthIndex: 1, type: "weekend-troupe", cate: true },
  { id: "camp-hiver", title: "Camp d'hiver", dateLabel: "Lundi 22 – jeudi 25 février", monthIndex: 1, type: "camp" },

  { id: "we-pat-mars", title: "Week-end de patrouille", dateLabel: "13 – 14 mars", monthIndex: 2, type: "weekend-patrouille" },

  { id: "messe-interscout-avr", title: "Messe interscout", dateLabel: "3 avril", monthIndex: 3, type: "autre", cate: true },
  { id: "camp-paques", title: "Camp de Pâques", dateLabel: "Dimanche 18 au jeudi 22 avril", monthIndex: 3, type: "camp" },

  { id: "we-hp-mai", title: "Week-end HP", dateLabel: "1er mai", monthIndex: 4, type: "weekend-patrouille", cate: true },
  { id: "we-pat-fete-groupe-mai", title: "Week-end de patrouille + fête de groupe", dateLabel: "29 – 30 mai", monthIndex: 4, type: "weekend-patrouille" },

  { id: "we-pat-juin", title: "Week-end de patrouille", dateLabel: "12 – 13 juin", monthIndex: 5, type: "weekend-patrouille", cate: true },
  { id: "we-preparation-camp-juin", title: "Week-end de préparation de camp", dateLabel: "26 – 27 juin", monthIndex: 5, type: "weekend-troupe" },

  { id: "camp-ete-2027", title: "Camp d'été 2027", dateLabel: "30 juillet", monthIndex: 6, type: "camp" },
];

const MOIS = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];

/* Ordre année scoute : septembre → août */
const ORDRE_MOIS_SCOUT = [8, 9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7];
