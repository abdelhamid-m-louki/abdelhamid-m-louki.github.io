export const projets = [
  {
    slug: 'atlaslog-infrastructure-hybride',
    numero: '01',
    categorie: 'Infrastructure hybride · Sécurité',
    titre: 'AtlasLog — Infrastructure hybride sécurisée de PME',
    resume: "Conception d’une architecture segmentée en zones Management, Production et DMZ, avec filtrage, chiffrement, PKI et centralisation des journaux.",
    image: '/assets/projets/atlaslog.svg',
    imageAlt: "Schéma d’architecture logique AtlasLog : zones MGMT, PROD, DMZ et EXT reliées par OPNsense",
    url: '/projets/atlaslog-infrastructure-hybride.html',
    github: 'https://github.com/dirdaymi/ZALS_documentation',
    technologies: ['VMware', 'OPNsense', 'Windows Server', 'Wazuh', 'WireGuard']
  },
  {
    slug: 'aws-zabbix-monitoring',
    numero: '02',
    categorie: 'Cloud · Supervision centralisée',
    titre: 'Infrastructure AWS & supervision Zabbix',
    resume: "Déploiement d’un VPC AWS et de trois instances EC2, avec Zabbix conteneurisé pour superviser un parc hybride Linux et Windows.",
    image: '/assets/projets/aws-zabbix.svg',
    imageAlt: "Schéma d’architecture AWS du projet Zabbix : VPC, sous-réseau public, serveur Docker et agents Linux et Windows",
    url: '/projets/aws-zabbix-monitoring.html',
    github: 'https://github.com/dirdaymi/aws-zabbix-monitoring',
    technologies: ['AWS VPC', 'EC2', 'Zabbix', 'Docker', 'Linux']
  },
  {
    slug: 'architecture-opnsense',
    numero: '03',
    categorie: 'Réseaux · Haute disponibilité',
    titre: 'Architecture réseau sécurisée — OPNsense',
    resume: "Architecture segmentée avec filtrage périmétrique, DMZ, proxy Squid et mécanismes de haute disponibilité pour renforcer la résilience réseau.",
    image: '/assets/projets/opnsense.svg',
    imageAlt: "Schéma d’architecture OPNsense : pare-feu redondants, WAN, DMZ, LAN avec Squid et réseau d’administration",
    url: '/projets/architecture-opnsense.html',
    github: 'https://github.com/dirdaymi/Architecture-OPNsense-avec-Proxy',
    technologies: ['OPNsense', 'pfSense', 'Squid', 'DMZ', 'Haute disponibilité']
  },
  {
    slug: 'pki-wireguard',
    numero: '04',
    categorie: 'Cryptographie · Réseaux privés',
    titre: 'PKI hiérarchique & communications sécurisées',
    resume: "Mise en place d’une PKI à deux niveaux avec CA racine et intermédiaire, étude de l’isolation Air-Gap et tunnels WireGuard.",
    image: '/assets/projets/pki-wireguard.svg',
    imageAlt: "Schéma d’architecture PKI hors ligne et topologie WireGuard hub-and-spoke du projet AtlasLog",
    url: '/projets/pki-wireguard.html',
    github: 'https://github.com/dirdaymi/ZALS_documentation/blob/main/02-Playbook/P1-Reseau-socle.md',
    technologies: ['OpenSSL', 'CA Root', 'CA Intermediate', 'Air-Gap', 'WireGuard']
  }
];
