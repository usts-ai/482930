export const decisionDuJour = {
  titre: "Marche active légère",
  dureeMinutes: 28,
  intensite: "Modérée",
  justification:
    "Votre check-in indique une bonne récupération et une énergie stable. Une séance courte en zone aérobie favorise la régularité sans surcharger les articulations.",
  regle: "Règle moteur N2 — priorité à la constance",
  imageUrl:
    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80",
  imageAlt: "Personne pratiquant une activité physique douce en intérieur",
};

export const alternativeSeance = {
  titre: "Mobilité douce et respiration",
  dureeMinutes: 15,
  imageUrl:
    "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=700&q=80",
  imageAlt: "Exercices de souplesse et étirements au sol",
};

export const energieSemaine = [
  { jour: "Lun", valeur: 62 },
  { jour: "Mar", valeur: 71 },
  { jour: "Mer", valeur: 58 },
  { jour: "Jeu", valeur: 80 },
  { jour: "Ven", valeur: 74 },
  { jour: "Sam", valeur: 66 },
  { jour: "Dim", valeur: 77 },
];

export const indicateursSuivi = [
  { label: "Check-ins complétés", valeur: "18", sous: "sur 21 jours", tendance: "+12 %" },
  { label: "Adhérence au plan", valeur: "84 %", sous: "objectif 80 %", tendance: "Stable" },
  { label: "Sommeil moyen", valeur: "7 h 10", sous: "qualité perçue bonne", tendance: "+20 min" },
];
