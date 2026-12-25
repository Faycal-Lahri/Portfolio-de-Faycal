export function getActivitesData(lang = "fr") {
  const isFr = lang === "fr";
  return {
    eyebrow: isFr ? "Engagement & Bénévolat" : "Engagement & Volunteering",
    title: isFr ? "Engagement." : "Leadership.",
    subtitle: isFr
      ? "Initiatives associatives, leadership d'équipes, compétitions d'innovation et actions solidaires sur le terrain."
      : "Community initiatives, team leadership, innovation competitions, and field volunteering.",
    activities: [
      {
        id: "caravane-2026",
        title: isFr ? "Caravane humanitaire — 2026" : "Humanitarian Caravan — 2026",
        organization: isFr ? "Douar Takechtamt, Maroc" : "Douar Takechtamt, Morocco",
        date: "2026",
        badge: isFr ? "Action Citoyenne" : "Civic Action",
        description: isFr
          ? "Participation à une caravane humanitaire en faveur d’une école locale à Douar Takechtamt (Maroc | 2026). Cette initiative collective visait à soutenir la communauté locale et à contribuer à l’amélioration des conditions éducatives."
          : "Participated in a humanitarian caravan supporting a local school in Douar Takechtamt (Morocco | 2026). This collective initiative aimed to support the local community and improve educational conditions.",
        image: "/images/activites/caravane-2026.jpg",
      },
      {
        id: "is4bi-finaliste",
        title: isFr ? "Finaliste — IS4BI 2025" : "Finalist — IS4BI 2025",
        organization: "IGA Maârif",
        date: isFr ? "Mai 2025" : "May 2025",
        badge: "Innovation",
        description: isFr
          ? "Participation à la finale IS4BI 2025 (IGA Maârif | Mai 2025), un événement consacré à l’innovation et à la présentation de projets. Cette expérience m’a permis de mettre en valeur le travail réalisé, de présenter un projet dans un cadre compétitif et de renforcer mes compétences en communication.\n\nDistinction : deuxième place au niveau de l'IGA."
          : "Competed in the IS4BI 2025 finals (IGA Maârif | May 2025), an innovation and project pitch competition. This experience allowed me to showcase our work in a competitive setting and strengthen my public speaking skills.\n\nAward: 2nd place across IGA.",
        distinction: isFr ? "Deuxième place au niveau de l'IGA" : "2nd place across IGA",
        image: "/images/activites/codex-formation.jpg",
      },
      {
        id: "codex-presidence",
        title: isFr
          ? "Président et fondateur — Club IGA CodeX"
          : "President & Founder — IGA CodeX Club",
        organization: "IGA Casablanca",
        date: "2024–2025",
        badge: isFr ? "Leadership & IA" : "Leadership & AI",
        description: isFr
          ? "Fondateur et président du club informatique IGA CodeX (IGA Casablanca | 2024–2025), créé pour promouvoir les nouvelles technologies, encourager le partage des connaissances et développer la communauté informatique au sein de l’école.\n\nOrganisation de la première formation du club consacrée à l’intelligence artificielle, au Machine Learning et au Deep Learning, réunissant les étudiants autour de l’apprentissage et de la découverte des technologies émergentes."
          : "Founder and President of the IGA CodeX tech club (IGA Casablanca | 2024–2025), created to promote emerging technologies, knowledge sharing, and the student developer community.\n\nOrganized the club's first training session on Artificial Intelligence, Machine Learning, and Deep Learning, bringing students together to learn emerging technologies.",
        image: "/images/activites/is4bi-finaliste.jpg",
      },
      {
        id: "caravane-2025",
        title: isFr ? "Caravane humanitaire — 2025" : "Humanitarian Caravan — 2025",
        organization: isFr ? "Aït Ikhlef, près de Marrakech" : "Aït Ikhlef, near Marrakech",
        date: "2025",
        badge: isFr ? "Solidarité" : "Solidarity",
        description: isFr
          ? "Participation à une action humanitaire organisée avec les étudiants de l’IGA dans le village d’Aït Ikhlef, aux environs de Marrakech (2025). Cette initiative a été l’occasion de contribuer à une action solidaire au service de la communauté locale."
          : "Participated in a humanitarian initiative organized with IGA students in the village of Aït Ikhlef, near Marrakech (2025), contributing to solidarity efforts for the local community.",
        image: "/images/activites/caravane-2025.jpg",
      },
    ],
  };
}

export const activitesData = getActivitesData("fr");
