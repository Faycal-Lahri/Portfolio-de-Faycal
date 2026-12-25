export function getTimelineData(lang = "fr") {
  const isFr = lang === "fr";
  return {
    title: "Timeline.",
    subtitle: isFr ? "Parcours académique & professionnel" : "Academic & professional journey",
    dateRange: "2021 — 2027",
    milestones: [
      {
        period: "2021 – 2022",
        heading: isFr ? "Développement Digital" : "Digital Development",
        institution: "ISTA El Hank",
        detail: isFr
          ? "Formation initiale en développement digital, première année."
          : "First-year foundation training in digital development.",
        position: "top",
      },
      {
        period: "2022 – 2024",
        heading: isFr ? "Classe Préparatoire (CPI)" : "Preparatory Classes (CPI)",
        institution: "IGA Casablanca",
        detail: isFr
          ? "Début du parcours préparatoire vers l’ingénierie informatique."
          : "Preparatory engineering track toward computer science.",
        position: "bottom",
      },
      {
        period: isFr ? "Mai 2023 – Janv. 2024" : "May 2023 – Jan. 2024",
        heading: "Project Coordinator",
        institution: "Digital Owner (Freelance)",
        detail: isFr
          ? "Expérience en coordination et cadrage de projets numériques (9 mois)."
          : "Coordination and scoping of digital projects (9 months).",
        position: "top",
        logo: "/images/experiences/digital-owner.png",
      },
      {
        period: "2024 – 2025",
        heading: isFr ? "Fondateur & Président" : "Founder & President",
        institution: "Club IGA CodeX",
        detail: isFr
          ? "Création et animation d’une communauté étudiante autour du code."
          : "Founded and led a student coding and tech community.",
        position: "bottom",
      },
      {
        period: "2025",
        heading: isFr ? "Licence en Informatique" : "Bachelor's in Computer Science",
        institution: "IGA Casablanca",
        detail: isFr
          ? "Obtention de la licence avant la poursuite du cycle ingénieur."
          : "Completed Bachelor's degree before entering the engineering cycle.",
        position: "top",
      },
      {
        period: isFr ? "Juin – Sept. 2025" : "June – Sept. 2025",
        heading: "AI & Automation Intern",
        institution: "DXC Technology Morocco",
        detail: isFr
          ? "Développement d’un assistant intelligent et workflows n8n (stage de 4 mois)."
          : "Built an AI assistant and n8n automation workflows (4-month internship).",
        position: "bottom",
        logo: "/images/experiences/dxc.png",
      },
      {
        period: isFr ? "2025 – Présent" : "2025 – Present",
        heading: isFr ? "Cycle Ingénieur (DLTI)" : "Engineering Degree (DLTI)",
        institution: "IGA Casablanca",
        detail: isFr
          ? "Génie logiciel, architectures réparties et IA appliquée."
          : "Software engineering, distributed architectures, and applied AI.",
        position: "top",
      },
      {
        period: isFr ? "Juin – Août 2026" : "June – Aug. 2026",
        heading: "Software Engineer Intern",
        institution: "Eurafric Information",
        detail: isFr
          ? "Console back-office de gestion des souscriptions OPV (React, Spring Boot)."
          : "Back-office console for OPV subscriptions (React, Spring Boot).",
        position: "bottom",
        logo: "/images/experiences/eurafric.png",
      },
      {
        period: "Sept. – Oct. 2026",
        heading: isFr ? "Agent d’Exploitation" : "Operations Agent",
        institution: "Royal Air Maroc",
        detail: isFr
          ? "Suivi opérationnel des vols et régulation de flotte."
          : "Operational flight monitoring and fleet coordination.",
        position: "top",
        logo: "/images/experiences/royal-air-maroc.svg",
      },
      {
        period: "2027",
        heading: isFr ? "Et si on parlait PFE ? 😉" : "Ready to talk PFE? 😉",
        isFinalPfe: true,
        position: "bottom",
      },
    ],
  };
}

export const timelineData = getTimelineData("fr");
