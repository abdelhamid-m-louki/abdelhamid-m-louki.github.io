export const projets = [
  {
    slug: 'atlaslog-infrastructure-hybride',
    numero: '01',
    categorie: 'Infrastructure hybride · Sécurité',
    titre: 'AtlasLog — Infrastructure hybride sécurisée de PME',
    resume: "Conception d’une architecture segmentée en zones Management, Production et DMZ, avec filtrage, chiffrement, PKI et centralisation des journaux.",
    image: '/assets/projets/atlaslog.svg',
    imageAlt: "Schéma de synthèse de l’architecture AtlasLog et de ses trois zones segmentées",
    url: '/projets/atlaslog-infrastructure-hybride.html',
    technologies: ['VMware', 'OPNsense', 'Windows Server', 'Wazuh', 'WireGuard']
  },
  {
    slug: 'cloud-soc-wazuh',
    numero: '02',
    categorie: 'Cloud · Détection & réponse',
    titre: 'Architecture Cloud sécurisée & SOC Wazuh',
    resume: "Segmentation AWS avec bastion, déploiement d’un SIEM/EDR Wazuh et expérimentation de scénarios d’attaque sur des agents Linux et Windows.",
    image: '/assets/projets/soc-wazuh.svg',
    imageAlt: "Schéma de synthèse d’une architecture AWS supervisée par Wazuh",
    url: '/projets/cloud-soc-wazuh.html',
    technologies: ['AWS VPC', 'EC2', 'ALB', 'Wazuh', 'Linux']
  },
  {
    slug: 'architecture-opnsense',
    numero: '03',
    categorie: 'Réseaux · Haute disponibilité',
    titre: 'Architecture réseau sécurisée — OPNsense',
    resume: "Architecture segmentée avec filtrage périmétrique, DMZ, proxy Squid et mécanismes de haute disponibilité pour renforcer la résilience réseau.",
    image: '/assets/projets/opnsense.svg',
    imageAlt: "Schéma de synthèse d’un réseau segmenté derrière des pare-feu OPNsense",
    url: '/projets/architecture-opnsense.html',
    technologies: ['OPNsense', 'pfSense', 'Squid', 'DMZ', 'Haute disponibilité']
  },
  {
    slug: 'pki-wireguard',
    numero: '04',
    categorie: 'Cryptographie · Réseaux privés',
    titre: 'PKI hiérarchique & communications sécurisées',
    resume: "Mise en place d’une PKI à deux niveaux avec CA racine et intermédiaire, étude de l’isolation Air-Gap et tunnels WireGuard.",
    image: '/assets/projets/pki-wireguard.svg',
    imageAlt: "Schéma de synthèse d’une PKI hiérarchique reliée à des pairs WireGuard",
    url: '/projets/pki-wireguard.html',
    technologies: ['OpenSSL', 'CA Root', 'CA Intermediate', 'Air-Gap', 'WireGuard']
  }
];
