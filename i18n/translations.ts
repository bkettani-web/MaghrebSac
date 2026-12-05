export type Language = 'fr' | 'es';

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  whatsapp: {
    label: string;
    ariaLabel: string;
    url: string;
  };
  header: {
    tagline: string;
    nav: {
      benefits: string;
      applications: string;
      roi: string;
      products: string;
      pricing: string;
    };
    menuAriaLabel: string;
    languageLabel: string;
  };
  hero: {
    imageAlt: string;
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    descriptionBefore: string;
    descriptionBold: string;
    descriptionAfter: string;
    ctaQuote: string;
    ctaQuoteOffer: string;
    highlights: [string, string, string];
  };
  whySolar: {
    eyebrow: string;
    title: string;
    subtitle: string;
    benefits: Array<{
      title: string;
      description: string;
    }>;
    imageAlt: string;
    imageBadge: string;
    imageTitle: string;
    imageDescription: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Array<{
      id: number;
      title: string;
      desc: string;
    }>;
  };
  subventions: {
    eyebrow: string;
    titlePrefix: string;
    subtitle: string;
    points: Array<{
      title: string;
      description: string;
    }>;
    cardTitle: string;
    cardSubtitle: string;
    rows: {
      investment: string;
      investmentValue: string;
      labor: string;
      laborValue: string;
      water: string;
      waterValue: string;
    };
    roiLabel: string;
    roiValue: string;
    footnote: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      src: string;
      title: string;
      location: string;
      spec: string;
    }>;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    ratingText: string;
    subtitle: string;
    prevAria: string;
    nextAria: string;
    goToAria: (index: number) => string;
    reviews: Array<{
      id: number;
      name: string;
      role: string;
      location: string;
      rating: number;
      text: string;
      avatar: string;
    }>;
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    popularBadge: string;
    ctaPrefix: string;
    footnote: string;
    tiers: Array<{
      name: string;
      power: string;
      price: string;
      features: string[];
      recommended: boolean;
    }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  finalCta: {
    imageAlt: string;
    badge: string;
    title: string;
    subtitle: string;
    button: string;
    offerName: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    navigation: {
      benefits: string;
      applications: string;
      roi: string;
      products: string;
      pricing: string;
    };
    rangeTitle: string;
    rangeItems: string[];
    contactTitle: string;
    phoneLabel: string;
    shipping: string;
    rights: string;
    legal: {
      notice: string;
      privacy: string;
      terms: string;
    };
  };
  modal: {
    closeAria: string;
    badge: string;
    title: string;
    subtitle: string;
    selectionPrefix: string;
    productValue: string;
    generalOffer: string;
    firstNameLabel: string;
    firstNamePlaceholder: string;
    lastNameLabel: string;
    lastNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    grammageLabel: string;
    grammageOptions: Array<{ value: string; label: string }>;
    usageLabel: string;
    usageOptions: Array<{ value: string; label: string }>;
    surfaceLabel: string;
    surfacePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    submitting: string;
    submit: string;
    privacyNote: string;
    successTitle: string;
    successBeforeBrand: string;
    successAfterBrand: string;
    successOfferPrefix: string;
    successEnding: string;
    backButton: string;
  };
}

const WHATSAPP_NUMBER = '212600000000';

export const translations: Record<Language, Translations> = {
  fr: {
    meta: {
      title: 'Maghreb Sac - Fabricant & Vente de Toile de Paillage Professionnelle',
      description:
        "Découvrez les toiles de paillage haute résistance Maghreb Sac en 90, 100, 105 et 110 g/m² : tissées en polypropylène anti-UV, perméables, idéales pour maraîchage, pépinières et aménagement paysager sans mauvaises herbes.",
    },
    whatsapp: {
      label: 'Contact WhatsApp',
      ariaLabel: 'Contacter sur WhatsApp',
      url: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        'Bonjour Maghreb Sac, je souhaite obtenir des informations sur vos toiles de paillage.'
      )}`,
    },
    header: {
      tagline: 'Toile de Paillage Pro',
      nav: {
        benefits: 'Avantages',
        applications: 'Applications',
        roi: 'Rentabilité',
        products: 'Nos Toiles',
        pricing: 'Tarifs & Rouleaux',
      },
      menuAriaLabel: 'Menu',
      languageLabel: 'Langue',
    },
    hero: {
      imageAlt: 'Toile de paillage tissée quadrillée installée dans un potager et jardin paysager',
      badge: 'Maghreb Sac • Fabricant & Spécialiste Toile de Paillage Tissée',
      titlePrefix: 'La toile de paillage haute résistance pour ',
      titleHighlight: 'vos cultures & espaces verts',
      descriptionBefore:
        'Dites adieu aux mauvaises herbes sans herbicides chimiques. Préservez l’humidité du sol, réduisez vos coûts d’arrosage et facilitez vos plantations grâce à notre gamme en ',
      descriptionBold: '90, 100, 105 et 110 g/m²',
      descriptionAfter: ' traitée anti-UV.',
      ctaQuote: 'Obtenir un devis gratuit',
      ctaQuoteOffer: 'Demande de Devis Général - Toile de Paillage',
      highlights: [
        'Traitement Anti-UV Garanti',
        '100% Perméable Eau & Air',
        'Grammages : 90 / 100 / 105 / 110 g/m²',
      ],
    },
    whySolar: {
      eyebrow: 'Efficacité prouvée sur le terrain',
      title: 'Pourquoi choisir la toile de paillage Maghreb Sac ?',
      subtitle:
        'Une solution professionnelle écologique et économique pour protéger durablement vos sols, massifs et productions agricoles.',
      benefits: [
        {
          title: 'Zéro Mauvaises Herbes',
          description:
            'Occultation lumineuse à 99% stoppant net la germination des adventices sans aucun herbicide.',
        },
        {
          title: "Économie d'Eau & Fraîcheur",
          description:
            "Perméable à l'eau de pluie et goutte-à-goutte, tout en réduisant l'évaporation de plus de 50%.",
        },
        {
          title: 'Haute Résistance & Anti-UV',
          description:
            'Tissage indéchirable en polypropylène vierge traité anti-UV (stabilisation 5 ans garantie plein soleil).',
        },
        {
          title: 'Lignes de Guidage Intégrées',
          description:
            'Quadrillage vert tous les 15 ou 25 cm permettant un alignement et un espacement parfait des plants.',
        },
      ],
      imageAlt: 'Rouleau de toile de paillage tissée verte Maghreb Sac',
      imageBadge: 'Tissage Maghreb Sac Certifié',
      imageTitle: 'Structure tissée haute densité',
      imageDescription:
        "Micro-pores garantissant une excellente perméabilité à l'eau et aux nutriments tout en empêchant les mauvaises herbes de percer.",
    },
    services: {
      eyebrow: 'Applications polyvalentes',
      title: 'Une solution adaptée à chaque aménagement',
      subtitle:
        'Professionnels de la terre, collectivités et paysagistes : découvrez les multiples usages de notre géotextile tissé.',
      items: [
        {
          title: 'Maraîchage & Arboriculture',
          description:
            'Protection des cultures légumières, fraisiers et vignes. Garde les fruits propres et améliore le calibre.',
        },
        {
          title: 'Pépinières & Serres Pro',
          description:
            'Revêtement de sol impeccable pour serres et conteneurs. Drainage direct, zéro boue et entretien facile.',
        },
        {
          title: 'Talus & Espaces Verts',
          description:
            'Maintien des terres sur pentes raides contre le ravinement et le ruissellement tout en bloquant les ronces.',
        },
        {
          title: 'Sous Graviers & Allées',
          description:
            "Sous-couche idéale pour allées de jardin, terrasses bois et massifs d'écorces ou de galets décoratifs.",
        },
      ],
    },
    process: {
      eyebrow: 'Mise en œuvre accessible à tous',
      title: 'Comment poser votre toile de paillage ?',
      subtitle:
        'Une pose propre, rapide et durable en 4 étapes pour une protection efficace pendant des années.',
      steps: [
        {
          id: 1,
          title: 'Préparation du sol',
          desc: 'Nettoyez la zone, éliminez les gros cailloux et nivelez la surface pour un contact optimal.',
        },
        {
          id: 2,
          title: 'Déroulage de la toile',
          desc: "Déroulez la toile Maghreb Sac bien tendue avec un chevauchement d'au moins 15 cm entre lés.",
        },
        {
          id: 3,
          title: 'Fixation par agrafes',
          desc: 'Plantez des agrafes métalliques biseautées tous les mètres et sur toute la périphérie.',
        },
        {
          id: 4,
          title: 'Incision & Plantation',
          desc: 'Entaillez la toile en croix (X) selon les lignes repères et mettez vos végétaux en terre.',
        },
      ],
    },
    subventions: {
      eyebrow: 'Rentabilité immédiate',
      titlePrefix: 'Économies & Performance agronomique en ',
      subtitle:
        "La toile de paillage Maghreb Sac n'est pas une simple protection : c'est un investissement rapidement amorti qui optimise votre production et divise vos coûts d'entretien.",
      points: [
        {
          title: 'Élimination des herbicides & intrants',
          description:
            "100% écologique et sans résidu chimique, respecte les normes environnementales et l'agriculture biologique.",
        },
        {
          title: "Jusqu'à 50% d'économie en eau",
          description:
            "Limite l'évapotranspiration du sol et conserve la fraîcheur en période de canicule ou de sécheresse.",
        },
        {
          title: 'Suppression des heures de sarclage',
          description:
            'Divise par 10 les interventions de désherbage manuel ou mécanique pour un gain de temps considérable.',
        },
      ],
      cardTitle: 'Exemple de rentabilité chiffré',
      cardSubtitle: 'Parcelle maraîchère ou paysagère de 1 000 m²',
      rows: {
        investment: 'Investissement Toile Maghreb Sac (1 000 m²)',
        investmentValue: '~ 390 €',
        labor: "Économie main-d'œuvre de désherbage (saison)",
        laborValue: '- 1 200 €',
        water: "Économie en eau d'arrosage & paillages",
        waterValue: '- 350 €',
      },
      roiLabel: 'Retour sur investissement',
      roiValue: 'Moins de 4 mois',
      footnote:
        'Toile garantie et traitée anti-UV pour durer plus de 5 ans en plein soleil.',
    },
    gallery: {
      eyebrow: 'Qualité visible',
      title: 'Nos Produits & Applications Terrain',
      subtitle:
        'Découvrez nos toiles de paillage tissées Maghreb Sac en rouleaux et en situation réelle chez nos clients.',
      items: [
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471933/Rouleau_de_toile_verte_au_potager-1_pxtszj.webp',
          title: 'Toile Tissée Verte Quadrillée',
          location: 'Format Rouleau Maghreb Sac',
          spec: '100 g/m² • Lignes de repère',
        },
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471944/Rouleau_de_toile_agricole_au_potager-2_wltybm.webp',
          title: 'Toile Noire Traitée Anti-UV',
          location: 'Maraîchage & Pépinières',
          spec: '105 g/m² • Gamme Pro',
        },
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471946/Gros_plan_sur_une_toile_tiss%C3%A9e_noire_et_verte-3_vwipgo.webp',
          title: 'Détail Tissage Géotextile',
          location: 'Contrôle Qualité Usine',
          spec: '110 g/m² • Haute Densité',
        },
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471938/Rangs_de_cultures_verdoyantes_sous_filet_noir-4_iwnvxy.webp',
          title: 'Cultures Maraîchères Plein Champ',
          location: 'Fraisiers & Légumes',
          spec: '90 & 100 g/m² • Éco-responsable',
        },
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471939/All%C3%A9e_lumineuse_dans_une_serre_horticole-5_l2gu5z.webp',
          title: 'Sol de Serres & Pépinières',
          location: 'Propreté & Drainage Rapide',
          spec: '105 g/m² • Spécial Serres',
        },
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471942/Jardin_paysager_moderne_aux_lavandes-6_rl2syw.webp',
          title: 'Aménagement de Talus & Massifs',
          location: 'Stabilisation & Parterres',
          spec: '110 g/m² • Résistance Talus',
        },
      ],
    },
    testimonials: {
      eyebrow: "Retours d'expérience",
      title: 'Ce que disent les professionnels au Maroc & en Afrique',
      ratingText: '4.9/5 satisfaction clients',
      subtitle: 'Agriculteurs, pépiniéristes et exploitants agricoles partenaires',
      prevAria: 'Témoignage précédent',
      nextAria: 'Témoignage suivant',
      goToAria: (index: number) => `Aller au témoignage ${index}`,
      reviews: [
        {
          id: 1,
          name: 'Karim Benjelloun',
          role: 'Maraîcher & Producteur Bio',
          location: 'Souss-Massa, Agadir (Maroc)',
          rating: 5,
          text: 'Nous avons équipé plus de 3 hectares de serres et plein champ avec la toile 105g/m² Maghreb Sac. Zéro mauvaise herbe, le sol garde son humidité même par fortes chaleurs et le rendement de nos fraises a nettement augmenté.',
          avatar:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        },
        {
          id: 2,
          name: 'Amadou Diallo',
          role: 'Agro-entrepreneur & Maraîchage',
          location: 'Zone des Niayes, Dakar (Sénégal)',
          rating: 5,
          text: "Dans nos conditions sahéliennes, l'économie d'eau est vitale. La toile de paillage Maghreb Sac nous a permis de réduire l'arrosage de près de 50% tout en stoppant la prolifération des adventices. Une solidité exemplaire face aux UV.",
          avatar:
            'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80',
        },
        {
          id: 3,
          name: 'Mohamed Berrada',
          role: 'Directeur de Domaine Agricole',
          location: 'Berkane & Moulouya (Maroc)',
          rating: 5,
          text: "La toile tissée 110g/m² pour nos vergers d'agrumes et nos allées d'exploitation résiste remarquablement aux passages répétés et au vent. Les lignes de repérage facilitent grandement l'organisation des équipes sur le terrain.",
          avatar:
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
        },
      ],
    },
    pricing: {
      eyebrow: '4 grammages certifiés Maghreb Sac',
      title: 'Nos variantes de toile de paillage : 90, 100, 105 & 110 g/m²',
      subtitle:
        'Choisissez l’épaisseur adaptée à votre terrain et votre culture. Bobines de 100 mètres disponibles en multiples largeurs (1m05, 1m65, 2m10, 3m30, 4m20, 5m25) ou sur-mesure.',
      popularBadge: 'LE PLUS POPULAIRE',
      ctaPrefix: 'Demander un devis',
      footnote: '*Tarifs dégressifs selon rouleaux & volumes',
      tiers: [
        {
          name: 'Gamme Éco',
          power: '90 g/m²',
          price: 'Tarif direct fabricant*',
          features: [
            'Polypropylène tissé souple & léger',
            "Perméabilité maximale à l'eau",
            'Lignes de repère de plantation',
            'Pose facile et découpe rapide',
            'Idéal cultures maraîchères & potagers',
            'Rouleaux 100m (largeurs 1m05 à 4m20)',
          ],
          recommended: false,
        },
        {
          name: 'Gamme Standard',
          power: '100 g/m²',
          price: 'Tarif direct fabricant*',
          features: [
            'Polyvalence souplesse / résistance',
            'Traitement anti-UV stabilisé',
            "Quadrillage guide d'alignement",
            'Protection anti-mauvaises herbes 99%',
            'Recommandé massifs, haies & bordures',
            'Disponible en toutes largeurs',
          ],
          recommended: false,
        },
        {
          name: 'Gamme Pro Maraîchère',
          power: '105 g/m²',
          price: 'N°1 des exploitants*',
          features: [
            'Tissage renforcé haute densité',
            'Stabilisation anti-UV 5 ans plein soleil',
            'Excellente résistance au piétinement',
            'Quadrillage vert haute visibilité',
            'Plébiscité en serres, fraisiers & vergers',
            'Longévité et rendement supérieurs',
          ],
          recommended: true,
        },
        {
          name: 'Gamme Haute Densité',
          power: '110 g/m²',
          price: 'Protection maximale*',
          features: [
            'Épaisseur et robustesse maximales',
            'Ultra-résistant aux UV intenses',
            'Conçu pour passages répétés',
            'Maintien des talus & anti-érosion',
            'Idéal pépinières, voiries & chantiers',
            'Tarifs dégressifs par palette',
          ],
          recommended: false,
        },
      ],
    },
    faq: {
      eyebrow: 'Réponses aux questions fréquentes',
      title: 'Tout savoir sur la toile de paillage',
      subtitle:
        'Les conseils de nos experts pour bien choisir et réussir la pose de votre géotextile.',
      items: [
        {
          question: "Quelle est la durée de vie d'une toile de paillage Maghreb Sac ?",
          answer:
            "Nos toiles de paillage sont fabriquées en polypropylène tissé haute ténacité enrichi d'agents stabilisateurs anti-UV. Elles bénéficient d'une garantie de 3 à 5 ans en exposition plein soleil et conservent leurs propriétés mécaniques jusqu'à 7 à 8 ans sur le terrain.",
        },
        {
          question: "L'eau et les engrais liquides traversent-ils la toile ?",
          answer:
            "Oui, parfaitement. La structure tissée micro-poreuse permet une excellente perméabilité à l'eau de pluie et à l'arrosage (goutte-à-goutte ou aspersion), évitant la formation de flaques et garantissant une aération saine des racines.",
        },
        {
          question: 'Comment choisir entre 90 g/m², 100 g/m², 105 g/m² et 110 g/m² ?',
          answer:
            '• 90 g/m² : Légère et très maniable, idéale pour les cultures maraîchères de courte à moyenne durée et les potagers. • 100 g/m² : Polyvalente, parfaite pour massifs, haies et parterres floraux. • 105 g/m² : Notre meilleure vente pour les professionnels, optimale pour serres, fraisiers et pépinières avec piétinement régulier. • 110 g/m² : Haute densité maximale pour forte exposition solaire, talus en pente et passages fréquents.',
        },
        {
          question: 'À quoi servent les lignes de couleur sur la toile ?',
          answer:
            "Les bandes vertes ou noires tissées tous les 15 ou 25 cm servent de repères visuels d'alignement pour réaliser des plantations parfaitement rectilignes et respecter les distances de plantation recommandées.",
        },
        {
          question: "Combien d'agrafes de fixation métallique faut-il poser ?",
          answer:
            "Nous préconisons d'installer 1 à 2 agrafes au m² en quinconce, espacées d'environ 80 cm à 1 m. Sur les bordures exposées au vent et les recouvrements de lés, prévoyez une agrafe tous les 50 cm.",
        },
        {
          question: 'Fournissez-vous les professionnels et les coopératives en gros ?',
          answer:
            "Oui, Maghreb Sac approvisionne directement les exploitations agricoles, coopératives, pépiniéristes et entreprises du paysage. Nous proposons des tarifs dégressifs au rouleau, à la palette ou par camion complet avec expédition rapide.",
        },
      ],
    },
    finalCta: {
      imageAlt: 'Champs et vergers aménagés avec toiles de protection',
      badge: 'Devis Immédiat & Échantillons',
      title: 'Prêt à en finir avec les mauvaises herbes et réduire vos arrosages ?',
      subtitle:
        'Rejoignez plus de 1 200 exploitants et professionnels qui font confiance à Maghreb Sac. Conseils techniques personnalisés, expédition rapide et tarifs direct fabricant.',
      button: 'Obtenir votre devis gratuit en 2 minutes',
      offerName: 'Demande Finale - Toile de Paillage',
    },
    footer: {
      description:
        "Fabricant et distributeur de toiles de paillage tissées en polypropylène anti-UV, géotextiles et solutions d'agro-textiles pour maraîchers, pépiniéristes et paysagistes.",
      navigationTitle: 'Navigation',
      navigation: {
        benefits: 'Avantages techniques',
        applications: "Domaines d'application",
        roi: 'Rentabilité & Économies',
        products: 'Nos Réalisations',
        pricing: 'Tarifs & Rouleaux',
      },
      rangeTitle: 'Gamme Grammages',
      rangeItems: [
        'Toile de paillage 90 g/m² (Éco)',
        'Toile de paillage 100 g/m² (Standard)',
        'Toile de paillage 105 g/m² (Pro N°1)',
        'Toile de paillage 110 g/m² (Haute Densité)',
        'Agrafes métalliques & bobines pro',
      ],
      contactTitle: 'Contact & Devis',
      phoneLabel: 'Service commercial : +33 1 89 71 23 45',
      shipping: 'Expéditions & Livraisons directes France & International',
      rights: 'Maghreb Sac. Tous droits réservés.',
      legal: {
        notice: 'Mentions légales',
        privacy: 'Politique de confidentialité',
        terms: 'Conditions Générales de Vente',
      },
    },
    modal: {
      closeAria: 'Fermer',
      badge: 'Maghreb Sac • Direct Fabricant',
      title: 'Devis Toile de Paillage',
      subtitle:
        'Recevez une tarification personnalisée avec fiches techniques sous 24h.',
      selectionPrefix: 'Sélection : ',
      productValue: 'Toile de Paillage Maghreb Sac',
      generalOffer: 'Demande Générale',
      firstNameLabel: 'Prénom',
      firstNamePlaceholder: 'Karim',
      lastNameLabel: 'Nom',
      lastNamePlaceholder: 'Benali',
      emailLabel: 'Email',
      emailPlaceholder: 'contact@domaine.com',
      phoneLabel: 'Téléphone',
      phonePlaceholder: '+33 6 12 34 56 78',
      grammageLabel: 'Grammage souhaité',
      grammageOptions: [
        { value: '', label: 'Sélectionnez un grammage' },
        { value: '90 g/m²', label: '90 g/m² (Gamme Éco)' },
        { value: '100 g/m²', label: '100 g/m² (Gamme Standard)' },
        { value: '105 g/m²', label: '105 g/m² (Gamme Pro Maraîchère)' },
        { value: '110 g/m²', label: '110 g/m² (Gamme Haute Densité)' },
        { value: 'Conseil requis', label: 'Je souhaite un conseil sur le grammage' },
      ],
      usageLabel: "Type d'usage / Profil",
      usageOptions: [
        { value: 'Maraîchage / Agriculture', label: 'Maraîchage & Agriculture' },
        { value: 'Pépinière / Horticulteur', label: 'Pépinière & Serres' },
        { value: 'Paysagiste / Espaces Verts', label: 'Paysagiste & Espaces Verts' },
        { value: 'Collectivité / Talus / BTP', label: 'Collectivité, Talus & BTP' },
        { value: 'Particulier / Jardin', label: 'Particulier (Potager, Haie)' },
      ],
      surfaceLabel: 'Métrage ou quantité souhaitée',
      surfacePlaceholder: 'Ex: 3 rouleaux de 2m10 x 100m (ou ~1 500 m²)',
      locationLabel: 'Ville & Code postal de livraison',
      locationPlaceholder: 'Ex: Casablanca, Paris, Avignon...',
      submitting: 'Calcul et transmission en cours...',
      submit: 'Recevoir mon devis gratuit sous 24h',
      privacyNote: 'Tarification direct fabricant • Confidentialité respectée',
      successTitle: 'Demande de devis transmise !',
      successBeforeBrand: 'Merci de votre confiance en ',
      successAfterBrand: '. Un conseiller technico-commercial va étudier votre besoin',
      successOfferPrefix: " pour l'offre ",
      successEnding: ' et vous recontacter sous 24h avec notre meilleure proposition.',
      backButton: 'Retour au site',
    },
  },

  es: {
    meta: {
      title: 'Maghreb Sac - Fabricante y Venta de Malla Antihierbas Profesional',
      description:
        'Descubra las mallas antihierbas de alta resistencia Maghreb Sac en 90, 100, 105 y 110 g/m²: tejidas en polipropileno anti-UV, permeables, ideales para horticultura, viveros y paisajismo sin malas hierbas.',
    },
    whatsapp: {
      label: 'Contactar por WhatsApp',
      ariaLabel: 'Contactar por WhatsApp',
      url: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        'Hola Maghreb Sac, me gustaría recibir información sobre sus mallas antihierbas.'
      )}`,
    },
    header: {
      tagline: 'Malla Antihierbas Pro',
      nav: {
        benefits: 'Ventajas',
        applications: 'Aplicaciones',
        roi: 'Rentabilidad',
        products: 'Nuestras Mallas',
        pricing: 'Tarifas y Rollos',
      },
      menuAriaLabel: 'Menú',
      languageLabel: 'Idioma',
    },
    hero: {
      imageAlt: 'Malla antihierbas tejida cuadriculada instalada en un huerto y jardín paisajístico',
      badge: 'Maghreb Sac • Fabricante y Especialista en Malla Antihierbas Tejida',
      titlePrefix: 'La malla antihierbas de alta resistencia para ',
      titleHighlight: 'sus cultivos y zonas verdes',
      descriptionBefore:
        'Diga adiós a las malas hierbas sin herbicidas químicos. Conserve la humedad del suelo, reduzca sus costes de riego y facilite sus plantaciones gracias a nuestra gama en ',
      descriptionBold: '90, 100, 105 y 110 g/m²',
      descriptionAfter: ' con tratamiento anti-UV.',
      ctaQuote: 'Solicitar presupuesto gratis',
      ctaQuoteOffer: 'Solicitud de Presupuesto General - Malla Antihierbas',
      highlights: [
        'Tratamiento Anti-UV Garantizado',
        '100% Permeable al Agua y Aire',
        'Gramajes: 90 / 100 / 105 / 110 g/m²',
      ],
    },
    whySolar: {
      eyebrow: 'Eficacia probada sobre el terreno',
      title: '¿Por qué elegir la malla antihierbas Maghreb Sac?',
      subtitle:
        'Una solución profesional ecológica y económica para proteger de forma duradera sus suelos, macizos y producciones agrícolas.',
      benefits: [
        {
          title: 'Cero Malas Hierbas',
          description:
            'Ocultación lumínica del 99% que frena de raíz la germinación de adventicias sin ningún herbicida.',
        },
        {
          title: 'Ahorro de Agua y Frescura',
          description:
            'Permeable al agua de lluvia y al riego por goteo, reduciendo la evaporación en más de un 50%.',
        },
        {
          title: 'Alta Resistencia y Anti-UV',
          description:
            'Tejido antidesgarro en polipropileno virgen tratado anti-UV (estabilización de 5 años garantizada a pleno sol).',
        },
        {
          title: 'Líneas Guía Integradas',
          description:
            'Cuadrícula verde cada 15 o 25 cm que permite una alineación y un espaciado perfecto de las plantas.',
        },
      ],
      imageAlt: 'Rollo de malla antihierbas tejida verde Maghreb Sac',
      imageBadge: 'Tejido Maghreb Sac Certificado',
      imageTitle: 'Estructura tejida de alta densidad',
      imageDescription:
        'Microporos que garantizan una excelente permeabilidad al agua y a los nutrientes mientras impiden el paso de las malas hierbas.',
    },
    services: {
      eyebrow: 'Aplicaciones versátiles',
      title: 'Una solución adaptada a cada proyecto',
      subtitle:
        'Profesionales del campo, ayuntamientos y paisajistas: descubra los múltiples usos de nuestro geotextil tejido.',
      items: [
        {
          title: 'Horticultura y Arboricultura',
          description:
            'Protección de cultivos hortícolas, fresales y viñedos. Mantiene los frutos limpios y mejora el calibre.',
        },
        {
          title: 'Viveros e Invernaderos Pro',
          description:
            'Revestimiento de suelo impecable para invernaderos y macetas. Drenaje directo, cero barro y fácil mantenimiento.',
        },
        {
          title: 'Taludes y Zonas Verdes',
          description:
            'Sujeción de tierras en pendientes pronunciadas contra la erosión y la escorrentía, bloqueando las zarzas.',
        },
        {
          title: 'Bajo Grava y Caminos',
          description:
            'Base ideal para caminos de jardín, terrazas de madera y macizos de corteza o cantos rodados decorativos.',
        },
      ],
    },
    process: {
      eyebrow: 'Instalación sencilla para todos',
      title: '¿Cómo instalar su malla antihierbas?',
      subtitle:
        'Una colocación limpia, rápida y duradera en 4 pasos para una protección eficaz durante años.',
      steps: [
        {
          id: 1,
          title: 'Preparación del suelo',
          desc: 'Limpie la zona, retire las piedras grandes y nivele la superficie para lograr un contacto óptimo.',
        },
        {
          id: 2,
          title: 'Desenrollado de la malla',
          desc: 'Extienda la malla Maghreb Sac bien tensada dejando un solape de al menos 15 cm entre tiras.',
        },
        {
          id: 3,
          title: 'Fijación con grapas',
          desc: 'Clave grapas metálicas biseladas cada metro y a lo largo de todo el perímetro.',
        },
        {
          id: 4,
          title: 'Corte y Plantación',
          desc: 'Haga una incisión en cruz (X) siguiendo las líneas guía y plante sus cultivos en la tierra.',
        },
      ],
    },
    subventions: {
      eyebrow: 'Rentabilidad inmediata',
      titlePrefix: 'Ahorro y Rendimiento agronómico en ',
      subtitle:
        'La malla antihierbas Maghreb Sac no es una simple protección: es una inversión de rápida amortización que optimiza su producción y reduce drásticamente sus costes de mantenimiento.',
      points: [
        {
          title: 'Eliminación de herbicidas e insumos',
          description:
            '100% ecológica y libre de residuos químicos, cumple con las normativas medioambientales y la agricultura ecológica.',
        },
        {
          title: 'Hasta un 50% de ahorro de agua',
          description:
            'Limita la evapotranspiración del suelo y conserva la frescura en periodos de calor intenso o sequía.',
        },
        {
          title: 'Eliminación de horas de escarda',
          description:
            'Divide por 10 las tareas de deshierbe manual o mecánico, logrando un gran ahorro de tiempo.',
        },
      ],
      cardTitle: 'Ejemplo de rentabilidad calculada',
      cardSubtitle: 'Parcela hortícola o paisajística de 1.000 m²',
      rows: {
        investment: 'Inversión Malla Maghreb Sac (1.000 m²)',
        investmentValue: '~ 390 €',
        labor: 'Ahorro en mano de obra de deshierbe (campaña)',
        laborValue: '- 1.200 €',
        water: 'Ahorro en agua de riego y acolchados',
        waterValue: '- 350 €',
      },
      roiLabel: 'Retorno de la inversión',
      roiValue: 'Menos de 4 meses',
      footnote:
        'Malla garantizada y tratada anti-UV para durar más de 5 años a pleno sol.',
    },
    gallery: {
      eyebrow: 'Calidad visible',
      title: 'Nuestros Productos y Aplicaciones Reales',
      subtitle:
        'Descubra nuestras mallas antihierbas tejidas Maghreb Sac en rollos y en uso real en las fincas de nuestros clientes.',
      items: [
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471933/Rouleau_de_toile_verte_au_potager-1_pxtszj.webp',
          title: 'Malla Tejida Verde Cuadriculada',
          location: 'Formato Rollo Maghreb Sac',
          spec: '100 g/m² • Líneas guía',
        },
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471944/Rouleau_de_toile_agricole_au_potager-2_wltybm.webp',
          title: 'Malla Negra Tratada Anti-UV',
          location: 'Horticultura y Viveros',
          spec: '105 g/m² • Gama Pro',
        },
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471946/Gros_plan_sur_une_toile_tiss%C3%A9e_noire_et_verte-3_vwipgo.webp',
          title: 'Detalle de Tejido Geotextil',
          location: 'Control de Calidad en Fábrica',
          spec: '110 g/m² • Alta Densidad',
        },
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471938/Rangs_de_cultures_verdoyantes_sous_filet_noir-4_iwnvxy.webp',
          title: 'Cultivos Hortícolas al Aire Libre',
          location: 'Fresales y Hortalizas',
          spec: '90 y 100 g/m² • Ecorresponsable',
        },
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471939/All%C3%A9e_lumineuse_dans_une_serre_horticole-5_l2gu5z.webp',
          title: 'Suelo de Invernaderos y Viveros',
          location: 'Limpieza y Drenaje Rápido',
          spec: '105 g/m² • Especial Invernaderos',
        },
        {
          src: 'https://res.cloudinary.com/diptsoc4h/image/upload/v1796471942/Jardin_paysager_moderne_aux_lavandes-6_rl2syw.webp',
          title: 'Acondicionamiento de Taludes y Macizos',
          location: 'Estabilización y Parterres',
          spec: '110 g/m² • Resistencia Taludes',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Experiencias reales',
      title: 'Lo que dicen los profesionales en Marruecos y África',
      ratingText: '4,9/5 satisfacción de clientes',
      subtitle: 'Agricultores, viveristas y explotaciones agrícolas colaboradoras',
      prevAria: 'Testimonio anterior',
      nextAria: 'Siguiente testimonio',
      goToAria: (index: number) => `Ir al testimonio ${index}`,
      reviews: [
        {
          id: 1,
          name: 'Karim Benjelloun',
          role: 'Horticultor y Productor Ecológico',
          location: 'Souss-Massa, Agadir (Marruecos)',
          rating: 5,
          text: 'Hemos equipado más de 3 hectáreas de invernaderos y campo abierto con la malla de 105 g/m² de Maghreb Sac. Cero malas hierbas, el suelo conserva su humedad incluso con calor extremo y el rendimiento de nuestras fresas ha aumentado notablemente.',
          avatar:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        },
        {
          id: 2,
          name: 'Amadou Diallo',
          role: 'Agroemprendedor y Horticultura',
          location: 'Zona de Niayes, Dakar (Senegal)',
          rating: 5,
          text: 'En nuestras condiciones sahelianas, ahorrar agua es vital. La malla antihierbas de Maghreb Sac nos ha permitido reducir el riego casi un 50% y frenar por completo las malas hierbas. Una solidez ejemplar frente a los rayos UV.',
          avatar:
            'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80',
        },
        {
          id: 3,
          name: 'Mohamed Berrada',
          role: 'Director de Finca Agrícola',
          location: 'Berkane y Moulouya (Marruecos)',
          rating: 5,
          text: 'La malla tejida de 110 g/m² para nuestros huertos de cítricos y pasillos de la finca resiste de forma sobresaliente el tránsito repetido y el viento. Las líneas guía facilitan muchísimo el trabajo de los equipos sobre el terreno.',
          avatar:
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
        },
      ],
    },
    pricing: {
      eyebrow: '4 gramajes certificados Maghreb Sac',
      title: 'Nuestras variantes de malla antihierbas: 90, 100, 105 y 110 g/m²',
      subtitle:
        'Elija el grosor adecuado para su terreno y cultivo. Bobinas de 100 metros disponibles en varios anchos (1,05 m, 1,65 m, 2,10 m, 3,30 m, 4,20 m, 5,25 m) o a medida.',
      popularBadge: 'MÁS POPULAR',
      ctaPrefix: 'Pedir presupuesto',
      footnote: '*Precios decrecientes según rollos y volumen',
      tiers: [
        {
          name: 'Gama Eco',
          power: '90 g/m²',
          price: 'Precio directo de fábrica*',
          features: [
            'Polipropileno tejido flexible y ligero',
            'Máxima permeabilidad al agua',
            'Líneas guía de plantación',
            'Colocación fácil y corte rápido',
            'Ideal para cultivos hortícolas y huertos',
            'Rollos de 100 m (anchos 1,05 m a 4,20 m)',
          ],
          recommended: false,
        },
        {
          name: 'Gama Estándar',
          power: '100 g/m²',
          price: 'Precio directo de fábrica*',
          features: [
            'Equilibrio flexibilidad / resistencia',
            'Tratamiento anti-UV estabilizado',
            'Cuadrícula guía de alineación',
            'Protección antihierbas del 99%',
            'Recomendada para macizos, setos y bordes',
            'Disponible en todos los anchos',
          ],
          recommended: false,
        },
        {
          name: 'Gama Pro Hortícola',
          power: '105 g/m²',
          price: 'N.º 1 entre agricultores*',
          features: [
            'Tejido reforzado de alta densidad',
            'Estabilización anti-UV 5 años a pleno sol',
            'Excelente resistencia a la pisada',
            'Cuadrícula verde de alta visibilidad',
            'Preferida en invernaderos, fresales y frutales',
            'Mayor durabilidad y rendimiento',
          ],
          recommended: true,
        },
        {
          name: 'Gama Alta Densidad',
          power: '110 g/m²',
          price: 'Protección máxima*',
          features: [
            'Espesor y robustez máximos',
            'Ultrarresistente a rayos UV intensos',
            'Diseñada para tránsito frecuente',
            'Sujeción de taludes y antierosión',
            'Ideal para viveros, viales y obras',
            'Tarifas decrecientes por palet',
          ],
          recommended: false,
        },
      ],
    },
    faq: {
      eyebrow: 'Respuestas a preguntas frecuentes',
      title: 'Todo sobre la malla antihierbas',
      subtitle:
        'Los consejos de nuestros expertos para elegir bien e instalar con éxito su geotextil.',
      items: [
        {
          question: '¿Cuál es la vida útil de una malla antihierbas Maghreb Sac?',
          answer:
            'Nuestras mallas antihierbas están fabricadas en polipropileno tejido de alta tenacidad enriquecido con estabilizantes anti-UV. Cuentan con una garantía de 3 a 5 años bajo exposición directa al sol y conservan sus propiedades mecánicas hasta 7 u 8 años sobre el terreno.',
        },
        {
          question: '¿El agua y los fertilizantes líquidos atraviesan la malla?',
          answer:
            'Sí, perfectamente. Su estructura tejida microporosa permite una excelente permeabilidad al agua de lluvia y al riego (por goteo o aspersión), evitando encharcamientos y asegurando una aireación saludable de las raíces.',
        },
        {
          question: '¿Cómo elegir entre 90 g/m², 100 g/m², 105 g/m² y 110 g/m²?',
          answer:
            '• 90 g/m²: Ligera y muy manejable, ideal para cultivos hortícolas de corta a media duración y huertos. • 100 g/m²: Versátil, perfecta para macizos, setos y parterres. • 105 g/m²: Nuestra más vendida para profesionales, óptima para invernaderos, fresales y viveros con tránsito regular. • 110 g/m²: Máxima densidad para fuerte exposición solar, taludes en pendiente y paso frecuente.',
        },
        {
          question: '¿Para qué sirven las líneas de color de la malla?',
          answer:
            'Las franjas verdes o negras tejidas cada 15 o 25 cm sirven como referencias visuales de alineación para realizar plantaciones perfectamente rectas y respetar las distancias recomendadas entre plantas.',
        },
        {
          question: '¿Cuántas grapas metálicas de fijación es necesario colocar?',
          answer:
            'Recomendamos instalar de 1 a 2 grapas por m² al tresbolillo, separadas unos 80 cm a 1 m. En los bordes expuestos al viento y en los solapes entre tiras, coloque una grapa cada 50 cm.',
        },
        {
          question: '¿Suministran al por mayor a profesionales y cooperativas?',
          answer:
            'Sí, Maghreb Sac abastece directamente a explotaciones agrícolas, cooperativas, viveristas y empresas de paisajismo. Ofrecemos precios decrecientes por rollo, por palet o por camión completo con envío rápido.',
        },
      ],
    },
    finalCta: {
      imageAlt: 'Campos y huertos acondicionados con mallas de protección',
      badge: 'Presupuesto Inmediato y Muestras',
      title: '¿Listo para acabar con las malas hierbas y reducir sus riegos?',
      subtitle:
        'Únase a más de 1.200 agricultores y profesionales que confían en Maghreb Sac. Asesoramiento técnico personalizado, envío rápido y precios directos de fábrica.',
      button: 'Solicitar presupuesto gratis en 2 minutos',
      offerName: 'Solicitud Final - Malla Antihierbas',
    },
    footer: {
      description:
        'Fabricante y distribuidor de mallas antihierbas tejidas en polipropileno anti-UV, geotextiles y soluciones agrotextiles para horticultores, viveristas y paisajistas.',
      navigationTitle: 'Navegación',
      navigation: {
        benefits: 'Ventajas técnicas',
        applications: 'Ámbitos de aplicación',
        roi: 'Rentabilidad y Ahorro',
        products: 'Nuestros Proyectos',
        pricing: 'Tarifas y Rollos',
      },
      rangeTitle: 'Gama de Gramajes',
      rangeItems: [
        'Malla antihierbas 90 g/m² (Eco)',
        'Malla antihierbas 100 g/m² (Estándar)',
        'Malla antihierbas 105 g/m² (Pro N.º 1)',
        'Malla antihierbas 110 g/m² (Alta Densidad)',
        'Grapas metálicas y bobinas pro',
      ],
      contactTitle: 'Contacto y Presupuesto',
      phoneLabel: 'Departamento comercial: +33 1 89 71 23 45',
      shipping: 'Envíos y entregas directas a España, Francia e Internacional',
      rights: 'Maghreb Sac. Todos los derechos reservados.',
      legal: {
        notice: 'Aviso legal',
        privacy: 'Política de privacidad',
        terms: 'Condiciones Generales de Venta',
      },
    },
    modal: {
      closeAria: 'Cerrar',
      badge: 'Maghreb Sac • Directo de Fábrica',
      title: 'Presupuesto Malla Antihierbas',
      subtitle:
        'Reciba una tarifa personalizada junto con las fichas técnicas en menos de 24 h.',
      selectionPrefix: 'Selección: ',
      productValue: 'Malla Antihierbas Maghreb Sac',
      generalOffer: 'Solicitud General',
      firstNameLabel: 'Nombre',
      firstNamePlaceholder: 'Carlos',
      lastNameLabel: 'Apellidos',
      lastNamePlaceholder: 'Martínez',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'contacto@finca.com',
      phoneLabel: 'Teléfono',
      phonePlaceholder: '+34 612 34 56 78',
      grammageLabel: 'Gramaje deseado',
      grammageOptions: [
        { value: '', label: 'Seleccione un gramaje' },
        { value: '90 g/m²', label: '90 g/m² (Gama Eco)' },
        { value: '100 g/m²', label: '100 g/m² (Gama Estándar)' },
        { value: '105 g/m²', label: '105 g/m² (Gama Pro Hortícola)' },
        { value: '110 g/m²', label: '110 g/m² (Gama Alta Densidad)' },
        { value: 'Conseil requis', label: 'Necesito asesoramiento sobre el gramaje' },
      ],
      usageLabel: 'Tipo de uso / Perfil',
      usageOptions: [
        { value: 'Maraîchage / Agriculture', label: 'Horticultura y Agricultura' },
        { value: 'Pépinière / Horticulteur', label: 'Vivero e Invernaderos' },
        { value: 'Paysagiste / Espaces Verts', label: 'Paisajista y Zonas Verdes' },
        { value: 'Collectivité / Talus / BTP', label: 'Ayuntamiento, Taludes y Obra' },
        { value: 'Particulier / Jardin', label: 'Particular (Huerto, Seto)' },
      ],
      surfaceLabel: 'Superficie o cantidad deseada',
      surfacePlaceholder: 'Ej.: 3 rollos de 2,10 m x 100 m (o ~1.500 m²)',
      locationLabel: 'Ciudad y código postal de entrega',
      locationPlaceholder: 'Ej.: Almería, Murcia, Valencia, Casablanca...',
      submitting: 'Calculando y enviando solicitud...',
      submit: 'Recibir presupuesto gratis en 24 h',
      privacyNote: 'Precio directo de fábrica • Confidencialidad garantizada',
      successTitle: '¡Solicitud de presupuesto enviada!',
      successBeforeBrand: 'Gracias por confiar en ',
      successAfterBrand: '. Un asesor técnico-comercial estudiará su solicitud',
      successOfferPrefix: ' para la opción ',
      successEnding: ' y se pondrá en contacto con usted en menos de 24 h con nuestra mejor oferta.',
      backButton: 'Volver al sitio web',
    },
  },
};
