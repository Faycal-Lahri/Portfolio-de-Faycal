export function getProjetsData(lang = "fr") {
  const isFr = lang === "fr";
  return {
    title: isFr ? "Projets réalisés." : "Selected Projects.",
    subtitle: isFr
      ? "Sélection de 8 réalisations full-stack, architectures logicielles et automatisation IA"
      : "Selection of 8 full-stack projects, software architectures, and AI automation systems",
    caption: isFr
      ? "Réalisés avec rigueur en prenant le temps de soigner chaque détail. Cliquez sur un projet pour explorer son architecture et ses fonctionnalités."
      : "Built with rigor and attention to detail. Click any project to explore its architecture and key features.",
    projets: [
      {
        id: "opv-backoffice",
        title: isFr
          ? "Console Backoffice OPV — Gestion des Souscriptions"
          : "OPV Backoffice Console — Subscription Management",
        coverImage: "/images/projets/Front/opv-backoffice.jpg",
        video: null,
        images: [
          "/images/projets/opv-backoffice/1788901882498.jpg",
          "/images/projets/opv-backoffice/1788901880569.jpg",
          "/images/projets/opv-backoffice/1788901881061.jpg",
          "/images/projets/opv-backoffice/1788901881194.jpg",
          "/images/projets/opv-backoffice/1788901881229.jpg",
          "/images/projets/opv-backoffice/1788901881281.jpg",
          "/images/projets/opv-backoffice/1788901881867.jpg",
          "/images/projets/opv-backoffice/1788901881884.jpg",
        ],
        problem: isFr
          ? "Les opérations d’Offre Publique de Vente (OPV) nécessitent un traitement rigoureux des souscriptions dans une fenêtre stricte de cinq jours ouvrés. Une application mal sécurisée ou un traitement désorganisé des documents clients entraîne des risques opérationnels, des retards et des failles de sécurité majeures."
          : "Public Offering (OPV) operations require strict subscription processing within a tight five-business-day window. An insecure application or disorganized client document handling leads to operational risks, delays, and major security vulnerabilities.",
        solution: isFr
          ? "Développement d’une application Backoffice centralisée sur une architecture 3-tiers découplée, isolant l’interface utilisateur, la logique métier et l’accès aux données. Intégration d'un pipeline de validation documentaire et de scanning antivirus en temps réel pour sécuriser l'ensemble des flux bancaires."
          : "Developed a centralized Backoffice application on a decoupled 3-tier architecture isolating the UI, business logic, and data access. Integrated a real-time document validation and antivirus scanning pipeline to secure all banking workflows.",
        features: isFr
          ? [
              "Gestion centralisée des souscriptions OPV par les agents bancaires",
              "Interface web moderne et réactive conçue sous React",
              "API backend RESTful robuste appliquant l'ensemble des règles métier",
              "Authentification sécurisée et gestion des sessions par tokens JWT",
              "Analyse antivirus automatisée des fichiers téléversés via ClamAV avant persistance",
              "Validation stricte des types MIME et métadonnées avec Apache Tika",
              "Couverture de tests d'API et scénarios d'erreurs instrumentés sous Postman",
              "Pilotage du cycle de vie sous GitLab et Jira selon la méthode Agile Scrum",
            ]
          : [
              "Centralized management of OPV subscriptions by banking agents",
              "Modern, responsive web interface built with React",
              "Robust RESTful backend API enforcing all business rules",
              "Secure authentication and session management using JWT tokens",
              "Automated antivirus scanning of uploaded files via ClamAV before persistence",
              "Strict MIME type and metadata validation with Apache Tika",
              "API test coverage and error-scenario testing instrumented in Postman",
              "Lifecycle tracking with GitLab and Jira following Agile Scrum",
            ],
        stack: ["React", "Spring Boot", "Java", "MySQL", "JWT", "ClamAV", "Apache Tika", "Postman", "GitLab", "Jira", "Agile Scrum"],
        value: isFr
          ? "Démontre une maîtrise éprouvée des exigences du secteur bancaire : haute sécurité des flux, validation documentaire industrielle et maintenabilité rigoureuse du code."
          : "Demonstrates strong mastery of banking-sector requirements: high-security workflows, industrial document validation, and rigorous code maintainability.",
      },
      {
        id: "scholar-network",
        title: isFr
          ? "Scholar Network — Réseau Social Académique"
          : "Scholar Network — Academic Social Network",
        coverImage: "/images/projets/Front/scholar-network.jpg",
        video: null,
        images: [
          "/images/projets/scholar-network/1782582725470.jpg",
          "/images/projets/scholar-network/1782582727357.jpg",
          "/images/projets/scholar-network/photo-1.jpg",
          "/images/projets/scholar-network/photo-2.jpg",
          "/images/projets/scholar-network/photo-3.jpg",
          "/images/projets/scholar-network/photo-4.jpg",
          "/images/projets/scholar-network/photo-5.jpg",
        ],
        problem: isFr
          ? "Les étudiants, enseignants et chercheurs souffrent d'une dispersion de leurs échanges et travaux sur des plateformes généralistes non adaptées à la collaboration scientifique et au partage académique structuré."
          : "Students, professors, and researchers face fragmented communication across general-purpose platforms not designed for scientific collaboration and structured academic sharing.",
        solution: isFr
          ? "Conception collaborative d’un réseau social académique sur mesure (inspiré de LinkedIn) doté d'une architecture modulaire 3-tiers, intégrant un assistant d'intelligence artificielle pour l'analyse des publications et la synthèse de profils."
          : "Collaboratively designed a custom academic social network (inspired by LinkedIn) with a modular 3-tier architecture, integrating an AI assistant for publication analysis and profile synthesis.",
        features: isFr
          ? [
              "Gestion fine de 4 rôles d'accès : Étudiant, Enseignant, Chercheur et Administrateur",
              "Création de profils académiques enrichis et mise en relation de la communauté universitaire",
              "Flux d'actualités dédié au partage de travaux, publications et articles de recherche",
              "Assistant IA intégré pour la génération automatique de biographies académiques",
              "Analyse et synthèse automatisées d'articles scientifiques propulsées par l'IA",
              "Architecture 3 couches modulaire assurant scalabilité et réactivité temps réel",
            ]
          : [
              "Fine-grained 4-role access control: Student, Professor, Researcher, and Admin",
              "Rich academic profiles and networking across the university community",
              "Dedicated newsfeed for sharing papers, publications, and research work",
              "Built-in AI assistant for automated academic bio generation",
              "AI-powered analysis and summarization of scientific articles",
              "Modular 3-tier architecture ensuring scalability and real-time responsiveness",
            ],
        stack: ["React.js", "Tailwind CSS", "Laravel", "PHP", "MySQL", isFr ? "Intelligence Artificielle" : "Artificial Intelligence"],
        value: isFr
          ? "Illustre la capacité à concevoir une application multi-rôles complexe, à fédérer une communauté universitaire et à injecter l'IA générative dans des cas d'usage concrets."
          : "Showcases the ability to architect a complex multi-role application, unite an academic community, and integrate generative AI into practical use cases.",
      },
      {
        id: "internship-platform",
        title: isFr
          ? "Plateforme de Gestion des Stages"
          : "Internship Management Platform",
        coverImage: "/images/projets/Front/internship-platform.png",
        video: "/images/projets/internship-platform/video.mp4",
        images: [],
        problem: isFr
          ? "La gestion traditionnelle des stages universitaires (papier, signatures physiques, emails dispersés) engendre des retards administratifs, un manque de traçabilité, une surcharge pour les équipes et un suivi défaillant des étudiants."
          : "Traditional university internship management (paperwork, physical signatures, scattered emails) causes administrative delays, lack of traceability, staff overload, and poor student tracking.",
        solution: isFr
          ? "Développement d’une plateforme web centralisée couvrant 100% du cycle de vie du stage (de la convention initiale à la soutenance), couplée à un moteur d'orchestration n8n pour automatiser les rappels, attestations et générations documentaires."
          : "Built a centralized web platform covering 100% of the internship lifecycle (from initial agreement to final defense), paired with an n8n orchestration engine to automate reminders, certificates, and document generation.",
        features: isFr
          ? [
              "Déclaration et validation 100% en ligne des conventions de stage",
              "Génération automatique instantanée des conventions au format PDF conforme",
              "Journal de bord hebdomadaire interactif avec système de verrouillage à date",
              "Espace d'évaluation et de consultation continue pour les tuteurs et coordinateurs",
              "Dépôt sécurisé des rapports et attestations de stage",
              "Orchestration n8n pour les notifications, alertes d'échéances et relances automatiques",
              "Moteur de calcul automatisé de la note finale selon le barème pédagogique",
            ]
          : [
              "100% online declaration and validation of internship agreements",
              "Instant automated generation of compliant PDF internship agreements",
              "Interactive weekly logbook with date-locking mechanism",
              "Continuous evaluation and review portal for tutors and coordinators",
              "Secure submission of internship reports and completion certificates",
              "n8n orchestration for notifications, deadline alerts, and automated follow-ups",
              "Automated final grade calculation engine based on academic rubrics",
            ],
        stack: ["React 19", "Laravel 10", "PHP", "n8n", "MySQL", isFr ? "Génération PDF" : "PDF Generation", isFr ? "SPA Découplée" : "Decoupled SPA"],
        value: isFr
          ? "Délais administratifs divisés par 4 lors des bancs d'essai. Démonstration probante en modélisation de processus métier, développement full-stack découplé et automatisation de workflows."
          : "Reduced administrative turnaround by 4x in testing. Strong demonstration of business process modeling, decoupled full-stack development, and workflow automation.",
      },
      {
        id: "epicerie-supermarket",
        title: isFr
          ? "L'Épicerie — Supermarché en Ligne Intelligent"
          : "L'Épicerie — Smart Online Supermarket",
        coverImage: "/images/projets/Front/epicerie-supermarket.png",
        video: "/images/projets/epicerie-supermarket/video.mp4",
        images: [],
        problem: isFr
          ? "La gestion manuelle d'un commerce alimentaire (inventaire, commandes, réapprovisionnement) crée des incohérences de stocks, des erreurs de caisse et un manque de visibilité analytique sur les ventes quotidiennes."
          : "Manual grocery store management (inventory, orders, restocking) creates stock inconsistencies, checkout errors, and a lack of analytical visibility into daily sales.",
        solution: isFr
          ? "Développement d’une application e-commerce distribuée full-stack avec une architecture SPA moderne communiquant via une API REST sécurisée avec un backend transactionnel Java EE."
          : "Developed a distributed full-stack e-commerce application with a modern SPA communicating via a secure REST API with a transactional Java EE backend.",
        features: isFr
          ? [
              "Catalogue produits dynamique avec catégorisation et recherche instantanée",
              "Gestion d'inventaire en temps réel et suivi précis des niveaux de stocks",
              "Système de panier réactif et tunnel de commande complet",
              "Dashboard d'administration pour la supervision des flux et des commandes",
              "Architecture MVC découplée : API REST Java EE avec échanges de données au format JSON",
              "Persistance transactionnelle avec JDBC et moteur relationnel MySQL",
            ]
          : [
              "Dynamic product catalog with categorization and instant search",
              "Real-time inventory management and accurate stock-level tracking",
              "Reactive shopping cart and end-to-end checkout flow",
              "Admin dashboard for monitoring orders and store operations",
              "Decoupled MVC architecture: Java EE REST API with JSON data exchange",
              "Transactional persistence with JDBC and MySQL relational database",
            ],
        stack: ["React 19", "Tailwind CSS", "Java EE", "Servlets", "JDBC", "MySQL", "Apache Tomcat", "REST API"],
        value: isFr
          ? "Mise en œuvre concrète des standards enterprise en programmation Java côté serveur, modélisation relationnelle rigoureuse et communication asynchrone frontend/backend."
          : "Practical implementation of enterprise server-side Java standards, rigorous relational modeling, and asynchronous frontend/backend communication.",
      },
      {
        id: "library-management",
        title: isFr
          ? "Système de Gestion de Bibliothèque"
          : "Library Management System",
        coverImage: "/images/projets/Front/library-management.png",
        video: "/images/projets/library-management/video.mp4",
        images: [],
        problem: isFr
          ? "La saisie manuelle fastidieuse des références d'ouvrages, le suivi imprécis des dates limites d'emprunt et l'absence de traçabilité documentaire génèrent des pertes de livres et une lourde charge pour le personnel de bibliothèque."
          : "Tedious manual entry of book metadata, imprecise tracking of loan due dates, and lack of document traceability lead to lost books and heavy workload for library staff.",
        solution: isFr
          ? "Création d'une plateforme de gestion documentaire automatisée connectée à l'API Google Books pour l'enrichissement instantané par ISBN, intégrant l'authentification Google OAuth2 et la génération automatique de justificatifs PDF."
          : "Created an automated library management platform connected to the Google Books API for instant ISBN enrichment, integrating Google OAuth2 authentication and automated PDF receipt generation.",
        features: isFr
          ? [
              "Catalogue d'ouvrages avec importation instantanée des métadonnées par scan ISBN via Google Books",
              "Authentification sécurisée des adhérents et du personnel via Google OAuth2",
              "Tableau de bord de supervision : statistiques d'emprunts, taux de rotation et gestion des retards",
              "Génération automatisée de reçus et factures d'emprunt au format PDF",
              "Système de notifications d'échéance pour prévenir les pénalités de retard",
              "Documentation interactive de l'ensemble des endpoints via Swagger UI",
            ]
          : [
              "Book catalog with instant metadata import by ISBN scan via Google Books",
              "Secure member and staff authentication via Google OAuth2",
              "Monitoring dashboard: loan statistics, turnover rates, and overdue tracking",
              "Automated generation of loan receipts and invoices in PDF format",
              "Due-date notification system to prevent late penalties",
              "Interactive API endpoint documentation via Swagger UI",
            ],
        stack: ["React", "Vite", "Spring Boot", "Java", "MySQL", "Google OAuth2", "Google Books API", "Swagger", "Axios", "iText PDF"],
        value: isFr
          ? "Preuve concrète de savoir-faire dans l'intégration d'APIs tierces d'envergure, la conception d'APIs documentées selon les normes de l'industrie et la génération documentaire dynamique."
          : "Proven expertise in integrating major third-party APIs, designing industry-standard documented APIs, and dynamic document generation.",
      },
      {
        id: "discover-morocco-2030",
        title: isFr
          ? "Discover Morocco 2030 — Portail Touristique & IA"
          : "Discover Morocco 2030 — Tourism Portal & AI",
        coverImage: "/images/projets/Front/discover-morocco.png",
        video: "/images/projets/discover-morocco/video.mp4",
        images: [],
        problem: isFr
          ? "Les touristes peinent à trouver des informations fiables et centralisées pour planifier leur séjour au Maroc, tandis que les organismes de promotion touristique manquent de temps pour répondre individuellement aux requêtes répétitives."
          : "Tourists struggle to find reliable, centralized information to plan their stay in Morocco, while tourism boards lack the bandwidth to answer repetitive individual inquiries.",
        solution: isFr
          ? "Développement d’un portail immersif valorisant le patrimoine et la vision 2030, couplé à un agent conversationnel propulsé par Gemini et orchestré par n8n pour répondre instantanément 24/7 et automatiser les relances par email."
          : "Built an immersive portal showcasing Moroccan heritage and Vision 2030, paired with a Gemini-powered conversational agent orchestrated by n8n to respond 24/7 and automate email follow-ups.",
        features: isFr
          ? [
              "Portail immersif de découverte culturelle, historique et touristique du Maroc",
              "Agent conversationnel IA propulsé par Google Gemini pour guider les visiteurs sur leurs itinéraires",
              "Orchestration des flux plateforme ↔ IA ↔ messagerie entièrement automatisée sous n8n",
              "Envoi automatisé d'emails récapitulatifs personnalisés selon les centres d'intérêt du visiteur",
              "Diminution drastique du temps d'intervention humaine sur les requêtes d'information récurrentes",
            ]
          : [
              "Immersive portal for discovering Morocco's culture, history, and destinations",
              "AI conversational agent powered by Google Gemini to guide visitors on itineraries",
              "Fully automated platform ↔ AI ↔ messaging workflow orchestration in n8n",
              "Automated personalized summary emails tailored to visitor interests",
              "Drastic reduction in manual handling time for recurring information requests",
            ],
        stack: ["Laravel", "PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "n8n", "Google Gemini AI"],
        value: isFr
          ? "Combinaison réussie entre mise en valeur culturelle, intégration d'un LLM de pointe (Gemini) et automatisation de bout en bout de l'engagement utilisateur."
          : "Successful blend of cultural storytelling, cutting-edge LLM integration (Gemini), and end-to-end user engagement automation.",
      },
      {
        id: "academic-ai-assistant",
        title: isFr ? "Assistant IA Académique" : "Academic AI Assistant",
        coverImage: "/images/projets/Front/academic-ai-assistant.jpg",
        video: null,
        images: [
          "/images/projets/academic-ai-assistant/photo-4.jpg",
          "/images/projets/academic-ai-assistant/photo-1.jpg",
          "/images/projets/academic-ai-assistant/photo-2.jpg",
          "/images/projets/academic-ai-assistant/photo-3.jpg",
        ],
        problem: isFr
          ? "Les services d'admission et de scolarité universitaire sont saturés de requêtes récurrentes sur les démarches, tarifs et inscriptions, dispersées sur de multiples documents et allongeant considérablement les temps d'attente."
          : "University admissions and registrar offices are overwhelmed by recurring inquiries about procedures, tuition, and enrollment scattered across multiple documents, increasing wait times.",
        solution: isFr
          ? "Conception et déploiement d’un assistant intelligent alimenté par les bases documentaires de l'IGA (Google Docs, MySQL) et orchestré par un workflow n8n relié à Google Gemini pour délivrer des réponses précises et contextualisées en temps réel."
          : "Designed and deployed an intelligent assistant fed by IGA's knowledge bases (Google Docs, MySQL) and orchestrated via an n8n workflow connected to Google Gemini to deliver accurate, contextual answers in real time.",
        features: isFr
          ? [
              "Chatbot interactif intégré au portail web de l'IGA pour assister les candidats et étudiants",
              "Réponses conversationnelles précises et contextualisées générées par le modèle Google Gemini",
              "Extraction dynamique du contexte informationnel depuis Google Docs et persistance dans MySQL",
              "Pipeline d'orchestration n8n interconnectant le widget de chat, la base documentaire et le LLM",
              "Historisation des conversations pour l'amélioration continue et l'analyse des requêtes fréquentes",
            ]
          : [
              "Interactive chatbot embedded in IGA's web portal to assist applicants and students",
              "Accurate, contextual conversational answers generated by Google Gemini",
              "Dynamic context extraction from Google Docs with persistence in MySQL",
              "n8n orchestration pipeline connecting the chat widget, knowledge base, and LLM",
              "Conversation logging for continuous improvement and FAQ analytics",
            ],
        stack: ["n8n", "Google Gemini AI", "MySQL", "Google Docs", "REST APIs", "JavaScript"],
        value: isFr
          ? "Compétence démontrée en IA appliquée en milieu professionnel (DXC Technology) : de l'identification d'une friction métier à la création d'un pipeline complet RAG/orchestration sans couture."
          : "Demonstrated applied AI skills in a professional setting (DXC Technology): from identifying a business bottleneck to building a seamless RAG/orchestration pipeline.",
      },
      {
        id: "magnolia-cosmetics",
        title: isFr
          ? "Magnolia — Plateforme E-commerce de Cosmétiques"
          : "Magnolia — Cosmetics E-Commerce Platform",
        coverImage: "/images/projets/Front/magnolia-cosmetics.png",
        video: "/images/projets/magnolia-cosmetics/video.mp4",
        images: [],
        problem: isFr
          ? "Une boutique de cosmétiques doit garantir une expérience d'achat fluide pour les clients tout en offrant une interface de gestion rigoureuse et cloisonnée pour les administrateurs et la direction."
          : "A cosmetics store must deliver a smooth shopping experience for customers while providing a rigorous, role-isolated management interface for administrators and executives.",
        solution: isFr
          ? "Conception et réalisation d'une boutique e-commerce complète avec modélisation préalable en UML (diagrammes de cas d'utilisation, séquence et classes) et séparation stricte des privilèges utilisateurs."
          : "Designed and built a complete e-commerce store backed by upfront UML modeling (use-case, sequence, and class diagrams) and strict user privilege separation.",
        features: isFr
          ? [
              "Interface responsive élégante adaptée aux standards du secteur cosmétique de luxe",
              "Catalogue produits dynamique avec navigation par catégories et fiches détaillées",
              "Authentification sécurisée des utilisateurs et gestion des profils clients",
              "Tunnel d'achat avec panier interactif et passage de commandes en ligne",
              "Console d'administration dédiée : gestion des stocks, suivi des commandes et gestion des messages de contact",
              "Espace de supervision globale pour la direction commerciale",
              "Conception architecturale et modélisation logicielle documentée sous diagrammes UML",
            ]
          : [
              "Elegant responsive UI tailored to luxury cosmetics standards",
              "Dynamic product catalog with category navigation and detailed product pages",
              "Secure user authentication and customer profile management",
              "Shopping flow with interactive cart and online order placement",
              "Dedicated admin console: inventory management, order tracking, and contact messages",
              "Global supervision dashboard for commercial management",
              "Architectural design and software modeling documented with UML diagrams",
            ],
        stack: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "Bootstrap", isFr ? "Modélisation UML" : "UML Modeling"],
        value: isFr
          ? "Consolidation des fondamentaux du génie logiciel : rigueur de la modélisation UML préalable, gestion fine des accès multi-profils et intégrité des transactions relationnelles."
          : "Solidified software engineering fundamentals: rigorous upfront UML modeling, fine-grained multi-profile access control, and relational transaction integrity.",
      },
    ],
  };
}

export const projetsData = getProjetsData("fr");
