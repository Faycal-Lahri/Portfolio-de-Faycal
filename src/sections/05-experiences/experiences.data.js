export function getExperiencesData(lang = "fr") {
  const isFr = lang === "fr";
  return {
    title: isFr ? "Expériences." : "Experience.",
    subtitle: isFr
      ? "Parcours professionnel, stages d'ingénierie & missions en entreprise"
      : "Professional background, engineering internships & corporate missions",
    experiences: [
      {
        id: "eurafric-software-engineer",
        year: "2026",
        date: isFr ? "Juin – Août 2026" : "June – Aug. 2026",
        duration: isFr ? "3 mois" : "3 months",
        title: "Software Engineer Intern",
        company: "EURAFRIC INFORMATION",
        location: isFr
          ? "Bouskoura, Casablanca-Settat · Sur site"
          : "Bouskoura, Casablanca-Settat · On-site",
        logo: "/images/experiences/eurafric.png",
        summary: isFr
          ? "Conception et développement d’une console back-office bancaire dédiée à la gestion complète des souscriptions aux Offres Publiques de Vente (OPV), au sein de la Division Digital Dev & Transverse."
          : "Design and development of a banking back-office console dedicated to managing Public Offering (OPV) subscriptions, within the Digital Dev & Transverse Division.",
        bullets: isFr
          ? [
              "Développement d’une console back-office pour la gestion des souscriptions aux offres publiques de vente (OPV), dans un environnement bancaire.",
              "Développement d’interfaces utilisateur avec React et intégration des services backend avec Spring Boot.",
              "Conception et exploitation de la base de données MySQL.",
              "Mise en place de mécanismes d’authentification JWT et de hachage des mots de passe avec BCrypt.",
              "Intégration de contrôles de sécurité des fichiers avec ClamAV et Apache Tika.",
              "Tests des API avec Postman et suivi du développement avec GitLab et Jira dans un environnement Agile/Scrum.",
            ]
          : [
              "Developed a back-office console for managing public offering (OPV) subscriptions in a banking environment.",
              "Built user interfaces with React and integrated backend services with Spring Boot.",
              "Designed and operated the MySQL database.",
              "Implemented JWT authentication mechanisms and password hashing with BCrypt.",
              "Integrated file security scanning with ClamAV and Apache Tika.",
              "Tested APIs with Postman and tracked development with GitLab and Jira in an Agile/Scrum environment.",
            ],
        technologies: [
          "React",
          "Spring Boot",
          "MySQL",
          "ClamAV",
          "Apache Tika",
          "Postman",
          "GitLab",
          "Jira",
          "Agile/Scrum",
        ],
      },
      {
        id: "dxc-ai-automation",
        year: "2025",
        date: isFr ? "Juin – Septembre 2025" : "June – September 2025",
        duration: isFr ? "4 mois" : "4 months",
        title: "AI & Automation Intern",
        company: "DXC Technology Morocco",
        location: isFr ? "Rabat, Maroc" : "Rabat, Morocco",
        logo: "/images/experiences/dxc.png",
        summary: isFr
          ? "Conception d’un assistant intelligent et orchestration de workflows automatisés visant à centraliser et simplifier le traitement des demandes récurrentes des étudiants."
          : "Design of an intelligent assistant and orchestration of automated workflows to centralize and streamline recurring student inquiries.",
        bullets: isFr
          ? [
              "Conception d’un assistant intelligent destiné à répondre aux questions fréquentes des étudiants concernant les admissions, les inscriptions et les informations administratives.",
              "Création et orchestration de workflows automatisés avec n8n.",
              "Intégration de sources de connaissances pour faciliter l’accès aux informations académiques.",
              "Développement d’une solution conversationnelle visant à simplifier le traitement des demandes répétitives.",
              "Participation à l’intégration du chatbot dans une interface web.",
            ]
          : [
              "Designed an intelligent assistant to answer frequent student questions about admissions, registration, and administrative procedures.",
              "Created and orchestrated automated workflows with n8n.",
              "Integrated knowledge sources to streamline access to academic information.",
              "Developed a conversational solution to simplify handling repetitive requests.",
              "Contributed to integrating the chatbot into a web interface.",
            ],
        technologies: [
          "n8n",
          isFr ? "Workflows IA" : "AI Workflows",
          "Chatbot",
          isFr ? "APIs REST" : "REST APIs",
        ],
      },
      {
        id: "iga-it-support",
        year: "2024",
        date: isFr ? "Août – Septembre 2024" : "August – September 2024",
        duration: isFr ? "2 mois" : "2 months",
        title: "IT Support Technician",
        company: "IGA Casablanca",
        location: isFr ? "Casablanca, Maroc · Sur site" : "Casablanca, Morocco · On-site",
        logo: "/images/experiences/iga.png",
        summary: isFr
          ? "Support technique opérationnel et maintenance de l'infrastructure informatique et réseau auprès des étudiants et du personnel du campus universitaire."
          : "Operational technical support and maintenance of IT and network infrastructure for students and staff on the university campus.",
        bullets: isFr
          ? [
              "Assurer le support technique auprès des étudiants et du personnel.",
              "Diagnostiquer les problèmes matériels et logiciels et assurer la maintenance des postes de travail.",
              "Configurer et dépanner les équipements réseau, notamment les routeurs et les points d’accès Wi-Fi.",
            ]
          : [
              "Provided technical support to students and campus staff.",
              "Diagnosed hardware and software issues and maintained workstations.",
              "Configured and troubleshot network equipment, including routers and Wi-Fi access points.",
            ],
      },
      {
        id: "freelance-digital-owner",
        year: "2023 – 2024",
        date: isFr ? "Mai 2023 – Janvier 2024" : "May 2023 – January 2024",
        duration: isFr ? "9 mois" : "9 months",
        title: "Project Coordinator",
        company: "Digital Owner · Freelance",
        location: isFr ? "À distance" : "Remote",
        logo: "/images/experiences/digital-owner.png",
        summary: isFr
          ? "Coordination et cadrage de projets numériques, de la définition des besoins jusqu'au suivi de réalisation entre équipes de développement et de design."
          : "Coordination and scoping of digital projects, from requirements definition to delivery tracking across development and design teams.",
        bullets: isFr
          ? [
              "Coordination de projets numériques, de l’organisation des besoins jusqu’au suivi de leur réalisation.",
              "Participation à la planification des tâches et à la structuration des étapes des projets.",
              "Suivi de l’avancement et coordination des activités liées aux objectifs des projets.",
              "Contribution à l’organisation du travail et à la communication autour des projets numériques.",
            ]
          : [
              "Coordinated digital projects from requirements organization through delivery tracking.",
              "Participated in task planning and structuring project milestones.",
              "Monitored progress and coordinated activities aligned with project goals.",
              "Contributed to workflow organization and communication across digital projects.",
            ],
        technologies: [
          "Team Leadership",
          "Communication",
          "Jira",
          "Slack",
          isFr ? "Méthodes Agiles" : "Agile Methods",
        ],
      },
    ],
  };
}

export const experiencesData = getExperiencesData("fr");
