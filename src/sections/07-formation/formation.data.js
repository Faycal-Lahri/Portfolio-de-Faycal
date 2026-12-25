export function getFormationData(lang = "fr") {
  const isFr = lang === "fr";
  return {
    title: isFr ? "Formation." : "Education.",
    subtitle: isFr ? "Cursus académique" : "Academic background",
    formations: [
      {
        id: "ingenieur",
        diplome: isFr ? "Diplôme d'Ingénieur d'État" : "State Engineering Degree",
        filiere: isFr
          ? "Développement Digital et Technologies de l'Information"
          : "Digital Development and Information Technology",
        ecole: isFr
          ? "IGA — Institut supérieur du Génie Appliqué"
          : "IGA — Higher Institute of Applied Engineering",
        periode: isFr ? "Oct. 2025 – en cours" : "Oct. 2025 – Present",
      },
      {
        id: "licence",
        diplome: isFr ? "Licence en Génie Informatique" : "Bachelor's in Computer Engineering",
        filiere: isFr
          ? "Informatique & Ingénierie des Systèmes"
          : "Computer Science & Systems Engineering",
        ecole: isFr
          ? "IGA — Institut supérieur du Génie Appliqué"
          : "IGA — Higher Institute of Applied Engineering",
        periode: isFr ? "Oct. 2024 – Août 2025" : "Oct. 2024 – Aug. 2025",
      },
      {
        id: "ofppt",
        diplome: isFr ? "Développement Digital" : "Digital Development",
        filiere: isFr
          ? "Développement Web & Applications"
          : "Web & Application Development",
        ecole: "OFPPT",
        periode: isFr ? "Sep. 2021 – Avr. 2022" : "Sep. 2021 – Apr. 2022",
      },
    ],
  };
}

export const formationData = getFormationData("fr");
