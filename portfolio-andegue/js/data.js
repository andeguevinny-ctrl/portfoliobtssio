/* ==========================================================
   DONNÉES DU PORTFOLIO. Elles reprennent le rapport de stage et le dossier STAGEBTSSIOSIRS.
   C'est ici que tu modifies les missions, le planning et le CV :
   le tableau de synthèse, les cartes, le bilan, le planning, le terminal,
   les compteurs et le CV se mettent à jour tout seuls.
   statut      : "a-venir" | "en-cours" | "termine"
   competences : numéros des colonnes cochées (voir COMPETENCES, à partir de 0)
   fait / reste : ce qui existe dans le dossier / ce qui n'est pas encore fait
   ========================================================== */
const STAGE = { debut: "2026-11-02", fin: "2026-12-04" };

const COMPETENCES = [
  "Gérer le patrimoine informatique",
  "Répondre aux incidents et aux demandes",
  "Développer la présence en ligne",
  "Travailler en mode projet",
  "Mettre à disposition un service",
  "Organiser son développement professionnel"
];

const MISSIONS = [
  { id: "m1", titre: "Audit et cartographie de l'existant", periode: "Semaine 1 · Mission 1", semaine: 1, statut: "en-cours",
    competences: [0, 3],
    resume: "Audit des vulnérabilités, inventaire de parc, schéma réseau cible normé sous GNS3 ou Draw.io.",
    fait: [
      "Classeur d'inventaire et grille d'audit de 30 points sur 10 domaines (02/11)",
      "Guide d'entretien et questionnaire d'audit pour M. FOUDA (03/11)",
      "Maquette Packet Tracer de 4 postes (09 et 10/11)",
      "Maquette Packet Tracer de 30 postes et 10 portables, 3 VLAN (23 et 24/11)"
    ],
    reste: [
      "Remplir l'audit : les 30 lignes sont encore « à vérifier », il manque les réponses du tuteur",
      "Livrer le schéma d'architecture au format Draw.io ou Visio"
    ] },
  { id: "m2", titre: "Support technique et maintenance", periode: "Semaine 1 · Mission 2", semaine: 1, statut: "en-cours",
    competences: [1],
    resume: "Gestion des incidents de niveau 1 et 2, analyse de logs de dysfonctionnement système et réseau.",
    fait: [
      "Script Bash d'administration sous Ubuntu Server 24.04 : espace disque, création d'utilisateur, archive tar (16/11)",
      "Tests de chaque option, gestion des erreurs et nettoyage des comptes de test"
    ],
    reste: [
      "Traiter et documenter un incident réel de niveau 1 ou 2",
      "Analyser des logs système et réseau",
      "Faire viser le journal de bord par le tuteur"
    ] },
  { id: "m5", titre: "Sécurité périmétrique avancée", periode: "Semaine 2 · Mission 5", semaine: 2, statut: "en-cours",
    competences: [0, 3, 4],
    resume: "Déploiement de PfSense, segmentation LAN/WAN/DMZ, routage inter-VLAN, règles d'étanchéité et NAT.",
    fait: [
      "Comparatif PfSense et OPNsense (09/11)",
      "TP guidé LAN, DMZ, routage et ACL sous Packet Tracer (14/11)",
      "Sur la maquette de 30 postes : trois VLAN, trunks, routage inter-VLAN, NAT, DHCP et Wi-Fi WPA2"
    ],
    reste: [
      "Installer PfSense avec ses quatre interfaces (WAN, LAN, DMZ, Interco)",
      "Poser les règles d'étanchéité : la maquette actuelle ne filtre pas entre les VLAN et n'a pas de DMZ",
      "Fournir les captures commentées des règles de filtrage"
    ] },
  { id: "m3", titre: "Ingénierie système et annuaire", periode: "Semaine 3 · Mission 3", semaine: 3, statut: "a-venir",
    competences: [0, 4],
    resume: "Déploiement de Windows Server 2022, durcissement des stratégies de groupe (GPO Security Hardening).",
    fait: [
      "Comparatif Active Directory et Samba 4 (à vérifier dans la documentation officielle)"
    ],
    reste: [
      "Installer Windows Server 2022 et le promouvoir en contrôleur de domaine",
      "Créer les unités d'organisation par service",
      "Appliquer les GPO de sécurité et rédiger le rapport d'audit de l'annuaire"
    ] },
  { id: "m4", titre: "Gestion des risques et stockage", periode: "Semaine 4 · Mission 4", semaine: 4, statut: "a-venir",
    competences: [0, 4],
    resume: "Contrôle d'accès (ACL NTFS), quotas de stockage, chiffrement et plan de sauvegarde.",
    fait: [
      "Rien dans le dossier à ce jour"
    ],
    reste: [
      "Serveur de fichiers avec partages et permissions NTFS",
      "Quotas et blocage de fichiers avec FSRM",
      "Plan de sauvegarde et scripts de montage automatique de lecteurs"
    ] },
  { id: "m6", titre: "Fourniture d'accès distant sécurisé", periode: "Semaine 5 · Mission 6", semaine: 5, statut: "a-venir",
    competences: [3, 4],
    resume: "Tunneling VPN (OpenVPN ou IPsec), authentification forte, filtrage des connexions RDP d'administration.",
    fait: [
      "Note de veille sécurité avec six règles pour le réseau CAA, dont le VPN pour les accès distants"
    ],
    reste: [
      "Configurer le serveur OpenVPN sur le pare-feu",
      "Restreindre le RDP d'administration par adresse IP",
      "Assembler le rapport final en PDF et préparer le support de soutenance E5"
    ] },
  { id: "m7", titre: "Veille technologique et juridique", periode: "Tout le stage · Transversal", semaine: 0, statut: "en-cours",
    competences: [5],
    resume: "Suivi des actualités sécurité, des mises à jour Netgate et Microsoft, et du cadre juridique.",
    fait: [
      "Grille de pilotage de la veille mise en place (03/11) et mise à jour (07 et 09/11)",
      "Base de 15 structures d'accueil pour AlloStage, plus 5 pistes en semaine 4",
      "Catalogue de 10 pistes de stage et note de veille sécurité (semaine 3)"
    ],
    reste: [
      "Remplir le journal de veille avec les liens et les dates réels",
      "Rédiger les synthèses du vendredi et le rapport de veille final de 2 à 3 pages"
    ] },
  { id: "m9", titre: "Formation Cisco Networking Academy", periode: "Tout le stage · Transversal", semaine: 0, statut: "termine",
    competences: [5],
    resume: "Quatre cours suivis en parallèle du stage, avec certificat à la clé.",
    fait: [
      "Introduction to Cybersecurity, avec badge (10/11)",
      "Getting Started with Cisco Packet Tracer (12/11)",
      "Networking Basics (18/11)",
      "Introduction to Modern AI (18/11)"
    ],
    reste: [] },
  { id: "m10", titre: "Rapport de stage", periode: "Tout le stage · Transversal", semaine: 0, statut: "termine",
    competences: [3, 5],
    resume: "Rapport en trois chapitres, avec résumé, abstract et annexes.",
    fait: [
      "Rapport de stage finalisé en trois chapitres, avec journal de bord, certificats et code du script en annexe"
    ],
    reste: [] },
  { id: "m8", titre: "Réalisation de ce portfolio", periode: "Tout le stage · Transversal", semaine: 0, statut: "en-cours",
    competences: [2, 5],
    resume: "Portfolio en ligne qui présente le stage, ce qui est fait et ce qui reste à faire.",
    fait: [
      "Site en HTML, CSS et JavaScript alimenté par un seul fichier de données",
      "Bilan, preuves, documents et CV intégrés"
    ],
    reste: [
      "Choisir un hébergement et publier le site",
      "Ajouter le logo d'Ingetis, l'adresse de contact et les compléments du CV",
      "Mettre à jour les statuts quand les missions 3 à 6 avancent"
    ] }
];

/* Planning : chronogramme de la fiche (5 semaines à distance) et ce qui a réellement été fait */
const SEMAINES = [
  { n: 1, dates: "02/11 – 08/11", titre: "Phase d'audit, analyse comparative et maquettage", missions: ["m1", "m2"],
    semaine: ["Analyse du cahier des charges de LA MARQUE SARL", "Étude comparative : PfSense vs OPNsense, Active Directory vs Samba 4", "MOOC Cisco NetAcad : Networking Basics & Routing"],
    weekend: "Conception de la maquette virtuelle de l'infrastructure cible sur Packet Tracer ou GNS3",
    livrable: "Chapitre 1 (analyse de l'existant) et chapitre 2 (étude comparative des solutions retenues)",
    reel: "Lecture du contrat, classeur d'inventaire et d'audit, guide d'entretien, mise en place de la grille de veille. Les comparatifs et la première maquette ont été faits la semaine suivante." },
  { n: 2, dates: "09/11 – 15/11", titre: "Déploiement du pare-feu PfSense et routage inter-VLAN", missions: ["m5"],
    semaine: ["Étude de la documentation officielle Netgate", "MOOC ANSSI SecNumacadémie : module sur la sécurité périmétrique"],
    weekend: "Installation de PfSense sous VMware ou VirtualBox, 4 interfaces (WAN, LAN, DMZ, Interco), règles d'étanchéité inter-zones et NAT",
    livrable: "Captures d'écran commentées des règles de filtrage + chapitre 3",
    reel: "Comparatifs PfSense/OPNsense et AD/Samba 4, 15 structures pour AlloStage, maquette de 4 postes, deux certificats Cisco, TP guidé pare-feu et routage. PfSense n'est pas installé." },
  { n: 3, dates: "16/11 – 22/11", titre: "Durcissement système et centralisation Active Directory", missions: ["m3"],
    semaine: ["Parcours Microsoft Learn : Administer Active Directory Domain Services et durcissement"],
    weekend: "Windows Server 2022, promotion en contrôleur de domaine, unités d'organisation par service, GPO de sécurité (mots de passe, verrouillage de session, restrictions d'exécution)",
    livrable: "Rapport d'audit de configuration de l'annuaire AD + chapitre 4",
    reel: "Script Bash d'administration sous Ubuntu Server, deux certificats Cisco, catalogue de 10 pistes et note de veille sécurité. Active Directory n'est pas commencé." },
  { n: 4, dates: "23/11 – 29/11", titre: "Sécurisation du patrimoine données et stockage évolutif", missions: ["m4"],
    semaine: ["Droits de partage avancés et intégrité des données de l'entreprise"],
    weekend: "Rôle serveur de fichiers, partages croisés avec les permissions NTFS (moindre privilège), FSRM : quotas et blocage de fichiers non autorisés (anti-ransomware)",
    livrable: "Scripts de montage automatique de lecteurs + chapitre 5",
    reel: "Maquette de 30 postes et 10 portables (VLAN, DHCP, NAT, Wi-Fi) et son rapport de réalisation. Le serveur de fichiers n'est pas commencé." },
  { n: 5, dates: "30/11 – 04/12", titre: "Ingénierie des accès distants et soutenance E5", missions: ["m6"],
    semaine: ["Synthèse des journaux de logs réseau", "Relecture globale du manuscrit technique"],
    weekend: "Serveur OpenVPN sur PfSense pour les accès nomades, sécurisation du RDP par restrictions IP",
    livrable: "Table des matières, rapport final en PDF et support PowerPoint pour l'examen",
    reel: "Rapport de stage en trois chapitres rédigé le 01/12 et ce portfolio. Le VPN et le support de soutenance restent à faire." }
];

/* Schéma : texte affiché quand on clique sur un élément ("missions" = ids de MISSIONS) */
const NOEUDS = {
  vpn:     { titre: "Poste nomade (VPN)", texte: "Accès distant des administrateurs par tunnel VPN, avec authentification forte. Pas encore réalisé : seule la règle « passer par un VPN » figure dans la note de veille.", missions: ["m6"] },
  wan:     { titre: "Internet (WAN)", texte: "Interface externe du pare-feu. Sur la maquette de 30 postes, la sortie vers Internet passe par un routeur FAI simulé et du NAT.", missions: ["m5"] },
  pfsense: { titre: "Pare-feu PfSense", texte: "Cœur de la sécurité périmétrique : quatre interfaces (WAN, LAN, DMZ, Interco), règles entre zones, NAT et serveur OpenVPN. Pas encore installé : sur la maquette, le routeur Cisco fait le routage et le NAT, sans filtrage entre les VLAN.", missions: ["m5", "m6"] },
  lan:     { titre: "LAN interne", texte: "Réseau des utilisateurs. Fait : VLAN des postes, des serveurs et du Wi-Fi, DHCP, serveur web interne. À faire : Windows Server 2022, Active Directory, GPO, serveur de fichiers, quotas et sauvegarde.", missions: ["m3", "m4"] },
  dmz:     { titre: "DMZ", texte: "Zone isolée pour les services exposés. Vue dans le TP guidé du 14/11 ; elle n'existe pas encore dans la maquette de 30 postes.", missions: ["m5"] },
  interco: { titre: "Interconnexion (Interco)", texte: "Quatrième interface du pare-feu. Sur la maquette actuelle, le routage entre VLAN est fait par des sous-interfaces sur le routeur d'entreprise.", missions: ["m1", "m5"] }
};

/* Preuves : captures tirées de mes maquettes et de mes tests (réseaux de laboratoire, aucune donnée de l'entreprise) */
const PREUVES = [
  { src: "img/maquette-4-postes-topologie.png", titre: "Maquette de 4 postes : topologie", legende: "Switch 2960, routeur d'entreprise, routeur FAI et serveur, sans modem. Réalisée sous Packet Tracer le 09/11.", mission: "m1" },
  { src: "img/maquette-4-postes-ping.png", titre: "Maquette de 4 postes : tests par ping", legende: "Les pings entre postes aboutissent. Le premier paquet est perdu le temps de la résolution ARP.", mission: "m1" },
  { src: "img/maquette-30-postes-topologie.png", titre: "Maquette de 30 postes : topologie", legende: "30 PC, 10 laptops en Wi-Fi, 3 switchs, 2 routeurs, 3 serveurs et un Access Point (23/11).", mission: "m1" },
  { src: "img/maquette-30-postes-vlan.png", titre: "VLAN 10, 20 et 30 sur les switchs", legende: "Vérification des VLAN avec show vlan brief : postes, serveurs et Wi-Fi.", mission: "m5" },
  { src: "img/maquette-30-postes-routeur.png", titre: "Routeur d'entreprise", legende: "Sous-interfaces par VLAN, relais DHCP, NAT en surcharge et route par défaut.", mission: "m5" },
  { src: "img/maquette-30-postes-dhcp.png", titre: "Serveur DHCP", legende: "Pools PC et WIFI sur Server0, avec les passerelles de chaque VLAN.", mission: "m5" },
  { src: "img/maquette-30-postes-wifi.png", titre: "Les 10 laptops sur l'Access Point", legende: "Liens Wi-Fi en pointillé, réseau protégé en WPA2-PSK.", mission: "m5" },
  { src: "img/maquette-30-postes-nat.png", titre: "Table de traduction NAT", legende: "Les adresses privées sont traduites vers 200.0.0.1 pendant un ping vers l'Internet simulé.", mission: "m5" },
  { src: "img/maquette-30-postes-web.png", titre: "Accès au serveur web interne", legende: "La page de Server1 s'affiche depuis un poste d'un autre switch : le routage entre VLAN fonctionne.", mission: "m5" },
  { src: "img/script-bash-menu.png", titre: "Script Bash : menu d'administration", legende: "Menu interactif écrit le 16/11 sous Ubuntu Server 24.04.", mission: "m2" },
  { src: "img/script-bash-lancement.png", titre: "Script Bash : lancement et sortie", legende: "Droit d'exécution ajouté avec chmod +x, puis sortie propre par l'option 4.", mission: "m2" },
  { src: "img/script-bash-archive.png", titre: "Script Bash : archive de sauvegarde", legende: "Archive .tar.gz créée dans /tmp/sauvegardes puis contrôlée.", mission: "m2" }
];

/* Documents déposés dans docs/ */
const DOCUMENTS = [
  { titre: "Rapport de stage (Word, 3 chapitres)", fichier: "docs/Rapport_de_stage_ANDEGUE_LA_MARQUE_SARL.docx", note: "Version du 01/12/2026, zones jaunes à compléter." },
  { titre: "CV (version imprimable)", fichier: "cv.html", note: "Version actualisée, à imprimer ou enregistrer en PDF." },
  { titre: "Certificat Introduction to Cybersecurity", fichier: "docs/Certificat_Introduction_to_Cybersecurity.pdf", note: "10/11/2026" },
  { titre: "Badge Introduction à la cybersécurité", fichier: "docs/Badge_Introduction_cybersecurite.pdf", note: "10/11/2026" },
  { titre: "Certificat Getting Started with Cisco Packet Tracer", fichier: "docs/Certificat_Getting_Started_Packet_Tracer.pdf", note: "12/11/2026" },
  { titre: "Certificat Networking Basics", fichier: "docs/Certificat_Networking_Basics.pdf", note: "18/11/2026" },
  { titre: "Certificat Introduction to Modern AI", fichier: "docs/Certificat_Introduction_to_Modern_AI.pdf", note: "18/11/2026" }
];

/* CV : affiché dans la section CV de index.html, dans cv.html, et repris dans le PDF */
const CV = {
  nom: "ANDEGUE François Régis Vinny",
  titre: "Étudiant en BTS SIO option SISR, 2e année",
  accroche: "Étudiant en administration des systèmes et des réseaux, j'ai monté des maquettes réseau (VLAN, routage, NAT, DHCP, Wi-Fi), écrit un script d'administration sous Ubuntu Server et suivi plusieurs cours Cisco. Je termine un stage à distance chez LA MARQUE SARL, consacré à la segmentation et à la sécurisation d'un réseau.",
  contact: [
    ["Localisation", "Île-de-France"],
    ["E-mail", "andeguevinny@gmail.com"],
    ["Téléphone", "0769878887"],
    ["GitHub", "andeguevinny-ctrl"]
  ],
  formation: [
    { quand: "En cours", titre: "BTS Services informatiques aux organisations, option SISR (2e année)", lieu: "Ingetis Paris", lieuLien: "https://ingetis.com/", texte: "Administration des systèmes et des réseaux, cybersécurité. Épreuves E4 et E5 en préparation." }
  ],
  experience: [
    { quand: "02/11/2026 – 04/12/2026", titre: "Stagiaire systèmes et réseaux, à distance", lieu: "LA MARQUE SARL, Yaoundé (Cameroun)", lieuLien: "https://lamarque.cm/",
      points: [
        "Cadrage du sujet avec le directeur : inventaire du parc, grille d'audit de 30 points, questionnaire d'entretien",
        "Comparatifs PfSense / OPNsense et Active Directory / Samba 4",
        "Maquette Packet Tracer d'une entreprise de 30 postes et 10 portables : 3 VLAN, routage inter-VLAN, NAT, DHCP, Wi-Fi WPA2",
        "Veille technologique : 15 structures pour AlloStage, note de veille sécurité",
        "Rapport de stage en trois chapitres"
      ] }
  ],
  projets: [
    { titre: "Maquettes réseau Cisco Packet Tracer", texte: "Réseau de 4 postes puis maquette étendue avec trois VLAN, routage inter-VLAN, DHCP, NAT et Wi-Fi WPA2. Connectivité vérifiée par ping.", liens: [
      { texte: "Topologie (4 postes)", href: "img/maquette-4-postes-topologie.png" },
      { texte: "Tests ping", href: "img/maquette-4-postes-ping.png" },
      { texte: "Maquette (30 postes)", href: "img/maquette-30-postes-topologie.png" },
      { texte: "Rapport de stage", href: "docs/Rapport_de_stage_ANDEGUE_LA_MARQUE_SARL.docx" }
    ] },
    { titre: "Script d'administration Bash", texte: "Menu interactif sous Ubuntu Server 24.04 : contrôle de l'espace disque, création d'utilisateur, archive de sauvegarde et gestion des erreurs (novembre 2026).", liens: [
      { texte: "Menu du script", href: "img/script-bash-menu.png" },
      { texte: "Archive de sauvegarde", href: "img/script-bash-archive.png" }
    ] }
  ],
  certifications: [
    "Cisco Networking Academy : Introduction to Cybersecurity (10/11/2026)",
    "Cisco Networking Academy : Getting Started with Cisco Packet Tracer (12/11/2026)",
    "Cisco Networking Academy : Networking Basics (18/11/2026)",
    "Cisco Networking Academy : Introduction to Modern AI (18/11/2026)"
  ],
  competences: [
    ["Réseaux", "VLAN, trunk, routage inter-VLAN, NAT, DHCP, DNS, ACL, Wi-Fi WPA2"],
    ["Systèmes", "Ubuntu Server, scripts Bash, SSH, VMware Workstation"],
    ["Outils", "Cisco Packet Tracer, GNS3, Excel"],
    ["Web", "HTML, CSS, JavaScript"],
    ["En apprentissage", "PfSense, Active Directory, Windows Server 2022, OpenVPN"]
  ],
  langues: "Français"
};
