import type { TranslationSchema } from '../types'

export const fr: TranslationSchema = {
  meta: {
    home: {
      title: "Famiro : chaque trajet pris en charge. Chaque arrivée confirmée.",
      description:
        "Famiro coordonne les trajets en famille sur Android. Les enfants envoient une demande, un parent la prend en charge et chaque arrivée est confirmée. Rejoignez la liste d'accès anticipé Google Play.",
    },
    privacy: {
      title: "Politique de confidentialité et sécurité des données Famiro",
      description:
        "Découvrez comment Famiro protège les données de votre famille : résumé Sécurité des données Google Play, aucun suivi GPS en arrière-plan, aucune publicité et suppression de compte claire.",
    },
    deleteAccount: {
      title: "Supprimez votre compte et vos données Famiro",
      description:
        "Supprimez votre compte Famiro immédiatement dans l'application Android ou envoyez une demande de suppression en ligne. La suppression est finalisée sous 7 jours.",
    },
    terms: {
      title: "Conditions d'utilisation Famiro",
      description:
        "Les règles d'utilisation de Famiro sur Android : cercle familial, usage familial, coordination des trajets, fermeture de compte et contact.",
    },
    notFound: {
      title: "Page introuvable | Famiro",
      description:
        "Cette page ne fait pas partie de Famiro. Revenez à l'accueil ou ouvrez les pages de confidentialité et de suppression de compte.",
    },
  },

  nav: {
    brandAriaLabel: "Accueil Famiro",
    primaryNavLabel: "Navigation principale",
    mobileNavLabel: "Navigation mobile",
    footerNavLabel: "Navigation de pied de page",
    legalNavLabel: "Liens juridiques",
    skipToContent: "Aller au contenu",
    howItWorks: "Comment ça marche",
    features: "Fonctionnalités",
    privacy: "Confidentialité",
    faq: "FAQ",
    earlyAccessCta: "Accès anticipé",
    languageLabel: "Langue",
    themeToggleLight: "Passer en mode clair",
    themeToggleDark: "Passer en mode sombre",
    openMenuLabel: "Ouvrir le menu de navigation",
    closeMenuLabel: "Fermer le menu de navigation",
  },

  footer: {
    tagline: "Une coordination apaisée pour chaque trajet en famille.",
    privacyLink: "Politique de confidentialité",
    deleteAccountLink: "Supprimer le compte",
    termsLink: "Conditions",
    contactLabel: "Contact",
    languageSectionLabel: "Langue",
    copyright: "© 2026 Famiro",
  },

  home: {
    hero: {
      badge: "Trajets en famille privés sur Android",
      headline: "Chaque trajet pris en charge. Chaque arrivée confirmée.",
      subheadline:
        "Les enfants envoient une demande avec l'heure et les lieux. Un parent la prend en charge d'un geste, reçoit des rappels automatiques et confirme quand l'enfant est déposé.",
      primaryCta: "Rejoindre l'accès anticipé Android",
      secondaryCta: "Voir comment ça marche",
      quietFacts: [
        "Cercle familial validé par le créateur",
        "Aucun suivi GPS en arrière-plan",
        "De 1 à N accompagnants",
      ],
      floatingConfirmPill: "Papa s'en occupe. Récupération à 13 h 30.",
      phoneMockup: {
        statusTime: "9:41",
        appTitle: "Trajets en famille",
        familyName: "Famille Martin",
        rideTitle: "Match de foot",
        rideTime: "Aujourd'hui, 13 h 30 à 14 h",
        statusLabel: "En attente",
        pickupLabel: "Récupération",
        pickupPlace: "Collège Jean Moulin",
        destinationLabel: "Destination",
        destinationPlace: "Stade municipal",
        noteLabel: "Note",
        noteText: "Prendre le sac de sport",
        primaryAction: "Je m'en occupe",
        secondaryAction: "Je ne peux pas",
      },
    },

    frictionCards: [
      {
        title: "Fini les messages perdus dans la conversation familiale",
        description:
          "Les horaires, les lieux de récupération et les notes restent sur une seule fiche au lieu de se perdre entre les textos.",
      },
      {
        title: "Un seul conducteur par trajet",
        description:
          "Dès qu'un parent accepte, tout le monde voit qui conduit, sans double réservation.",
      },
      {
        title: "Dépose confirmée",
        description:
          "Une fois l'heure d'arrivée passée, le conducteur confirme la dépose et l'enfant reçoit un petit mot.",
      },
    ],

    howItWorks: {
      heading: "Comment fonctionne Famiro",
      subtitle:
        "Quatre étapes simples entre une demande d'enfant et une arrivée confirmée.",
      steps: [
        {
          number: "01",
          title: "Créez votre cercle familial",
          description:
            "Le premier parent crée le groupe et partage un code à 6 caractères ou un QR code, puis valide chaque membre qui rejoint.",
        },
        {
          number: "02",
          title: "L'enfant envoie une demande",
          description:
            "Renseignez l'activité, la date, les heures de récupération et d'arrivée, les adresses et une note si besoin.",
        },
        {
          number: "03",
          title: "Le premier parent qui accepte prend le trajet",
          description:
            "Chaque accompagnant reçoit une notification avec des boutons. Si l'un refuse, la demande reste ouverte pour les autres.",
        },
        {
          number: "04",
          title: "Rappels et confirmation d'arrivée",
          description:
            "Des rappels locaux à 6 h, 3 h, 1 h et 15 min avant la récupération, puis une confirmation de dépose en un geste.",
        },
      ],
    },

    featuresBento: {
      heading: "Pensé pour le quotidien des familles",
      subtitle:
        "Des relais clairs, des rappels sur l'appareil et une clôture chaleureuse, sans bruit.",
      householdCard: {
        title: "Pour chaque foyer",
        description:
          "De 1 à N accompagnants : parents, beaux-parents et grands-parents, tous réunis autour d'une même fiche de trajet.",
        chips: ["Maman", "Papa · conduit", "Beau-parent", "Papy"],
      },
      remindersCard: {
        title: "Rappels de récupération locaux",
        description:
          "Des alertes utiles sur l'appareil avant chaque récupération, pour ne rien oublier dans la course de l'après-midi.",
        reminders: ["-6 h", "-3 h", "-1 h", "-15 min"],
      },
      handoffCard: {
        title: "Relais automatique",
        description:
          "Si un accompagnant refuse, l'autre est prévenu tout de suite, et chacun peut encore prendre le trajet tant qu'il reste ouvert.",
        notification: "L'autre parent ne peut pas",
        action: "Je m'en occupe",
      },
      warmNotesCard: {
        title: "Des mots chaleureux en fin de trajet",
        description:
          "Chaque trajet se termine par une confirmation rassurante et un merci tout simple pour le conducteur.",
        status: "Déposé",
        note: "« Youpi, merci maman ! Je t'aime. »",
      },
    },

    privacyBand: {
      heading: "Privé par conception, jamais de surveillance",
      subtitle:
        "Famiro coordonne les trajets sans suivre la position de qui que ce soit en arrière-plan.",
      pillars: [
        {
          title: "Membres validés par le créateur",
          description:
            "Chaque membre qui saisit votre code ou scanne votre QR code doit être validé par le créateur de la famille.",
        },
        {
          title: "Cercle privé fermé",
          description:
            "Aucun inconnu, aucun fil public et aucun réseau publicitaire tiers.",
        },
        {
          title: "Aucun GPS en arrière-plan",
          description:
            "Aucun historique de position continu et aucune carte cachée. Suppression de compte libre-service à tout moment.",
        },
      ],
      privacyCta: "Lire notre politique de confidentialité",
      deleteAccountCta: "Supprimer votre compte",
    },

    faq: {
      heading: "Questions fréquentes",
      items: [
        {
          question: "Quand Famiro arrive-t-il sur Android ?",
          answer:
            "Famiro sort d'abord sur Android via Google Play. Laissez votre e-mail ci-dessous pour recevoir une invitation dès l'ouverture de l'accès anticipé.",
        },
        {
          question: "Qui peut voir les trajets et les adresses de ma famille ?",
          answer:
            "Seuls les membres validés de votre cercle familial privé peuvent voir les demandes de trajet, les heures de récupération et les adresses.",
        },
        {
          question:
            "Les grands-parents ou beaux-parents peuvent-ils rejoindre la même famille ?",
          answer:
            "Oui. Famiro est prévu pour 1 à N accompagnants, dont les parents, beaux-parents et grands-parents, chacun avec son propre libellé.",
        },
        {
          question: "Famiro suit-il la position de mon enfant en direct ?",
          answer:
            "Non. Famiro ne fait aucun suivi GPS en arrière-plan ni de suivi continu de la position. Les parents voient les détails saisis par l'enfant, comme l'heure de récupération et les adresses, et le conducteur confirme la dépose.",
        },
        {
          question: "Comment supprimer mon compte et mes données Famiro ?",
          answer:
            "Vous pouvez supprimer votre compte à tout moment dans l'application Android, dans Profil, ou utiliser la page de suppression en ligne à l'adresse /delete-account.",
        },
      ],
    },

    earlyAccess: {
      heading: "Des trajets de semaine plus simples.",
      subtitle: "Laissez votre e-mail pour savoir quand Famiro arrive sur Google Play.",
      emailLabel: "Adresse e-mail",
      emailPlaceholder: "parent@exemple.com",
      emailAriaLabel: "Adresse e-mail pour l'accès anticipé Android",
      submitCta: "Me prévenir sur Google Play",
      submittingLabel: "Envoi...",
      successMessage:
        "Merci ! Nous vous préviendrons dès l'ouverture de Famiro sur Google Play.",
      errorInvalidEmail: "Saisissez une adresse e-mail valide.",
      errorNetwork: "Un problème est survenu. Veuillez réessayer.",
      privacyNote:
        "Aucun spam. Un seul e-mail à l'ouverture de l'accès anticipé.",
    },
  },

  privacy: {
    badge: "Confidentialité par conception",
    heading: "Politique de confidentialité Famiro",
    lastUpdated: "Dernière mise à jour : 2 décembre 2026",
    intro:
      "Famiro ne collecte que le minimum d'informations nécessaires à la coordination de trajets familiaux privés.",
    dataSafetyHeading: "Résumé Sécurité des données Google Play",
    dataSafetyTableRegionLabel:
      "Tableau du résumé Sécurité des données Google Play, défilement horizontal",
    dataSafetyColumns: ["Type de donnée", "Ce que cela inclut", "Utilisation"],
    dataSafetyRows: [
      {
        code: "USER_ACCOUNT",
        dataType: "Informations de compte",
        examples: "Identifiant utilisateur, appartenance à la famille, libellé du parent",
        purpose: "Sert à la connexion et à la coordination familiale. Jamais vendu.",
      },
      {
        code: "NAME",
        dataType: "Nom",
        examples: "Nom affiché et libellé choisis par vous",
        purpose: "Affiché uniquement dans votre cercle familial privé validé.",
      },
      {
        code: "EMAIL",
        dataType: "Adresse e-mail",
        examples: "Adresse e-mail du compte",
        purpose: "Sert à la connexion, à la récupération du compte et aux avis de trajet.",
      },
      {
        code: "ADDRESS",
        dataType: "Adresse",
        examples: "Adresses de récupération et de destination saisies par l'utilisateur",
        purpose: "Partagées uniquement avec les membres validés de votre cercle familial.",
      },
      {
        code: "USER_GENERATED_CONTENT",
        dataType: "Détails du trajet",
        examples: "Noms d'activités, horaires, coordonnées et notes",
        purpose: "Servent à coordonner les trajets dans votre cercle privé.",
      },
      {
        code: "DEVICE_ID",
        dataType: "Identifiants de l'appareil",
        examples: "Jeton de notification Firebase Cloud Messaging",
        purpose: "Sert uniquement à envoyer les alertes de récupération et d'arrivée.",
      },
    ],
    retentionSummary: {
      encryption:
        "Toutes les données familiales sont chiffrées en transit via HTTPS et TLS.",
      noSale:
        "Aucune régie publicitaire, aucune vente de données et aucun profilage par des tiers.",
      retention:
        "La suppression du compte est immédiate dans l'application, ou sous 7 jours après une demande web vérifiée.",
    },
    neverCollectHeading: "Ce que nous ne collectons jamais",
    neverCollectItems: [
      "Aucun suivi GPS en arrière-plan ni historique de position continu.",
      "Aucun accès aux contacts, aux journaux d'appels ou à la photothèque.",
      "Aucune régie publicitaire, aucun profilage du comportement et aucune vente de données à des tiers.",
    ],
    legalSections: [
      {
        title: "1. Infrastructure et chiffrement",
        body: "Famiro utilise Google Firebase Authentication, Cloud Firestore et Firebase Cloud Messaging (FCM) pour authentifier les membres de la famille, synchroniser les fiches de trajet en temps réel et envoyer les alertes de récupération. Toutes les données sont chiffrées en transit via HTTPS et TLS.",
      },
      {
        title: "2. Vie privée des enfants",
        body: "Les enfants participent uniquement dans un cercle familial privé, créé et validé par un parent ou un tuteur. Famiro n'a aucun profil public, aucune découverte sociale et aucune messagerie avec des inconnus.",
      },
      {
        title: "3. Autorisations sur Android",
        body: "L'accès à la caméra est demandé uniquement au moment de scanner un QR code d'invitation familial. Les rappels exacts de récupération utilisent la planification d'alarme Android, facultative, et les rappels standard continuent de fonctionner si cette autorisation est refusée.",
      },
      {
        title: "4. Contact",
        body: "Les questions sur cette politique ou sur les données de votre famille peuvent être envoyées à tout moment à notre adresse de conformité.",
      },
    ],
    contactEmail: "privacy@famiro.app",
    deleteCallout: {
      heading: "Besoin de supprimer votre compte ou vos données ?",
      body: "Supprimez votre compte Famiro immédiatement dans l'application ou envoyez une demande de suppression en ligne à tout moment.",
      cta: "Aller à la suppression du compte",
    },
  },

  deleteAccount: {
    badge: "Effacement des données Google Play",
    heading: "Supprimez votre compte et vos données Famiro",
    intro:
      "Vous pouvez supprimer votre compte immédiatement dans l'application Famiro pour Android, ou envoyer une demande de suppression en ligne ci-dessous sans réinstaller l'application.",
    option1: {
      label: "Option 1 · Immédiat",
      heading: "Supprimer immédiatement dans l'application Android",
      steps: [
        {
          title: "Ouvrez Famiro sur Android et touchez Profil",
          detail:
            "Disponible dans la barre de navigation inférieure pour les comptes parent et enfant.",
        },
        {
          title:
            "Faites défiler jusqu'à Confidentialité et compte, puis touchez Supprimer le compte",
          detail:
            "Situé dans la section Confidentialité et compte, en bas des réglages.",
        },
        {
          title: "Confirmez la suppression définitive",
          detail:
            "Supprime immédiatement votre connexion Firebase Auth, votre profil, vos jetons de notification et votre appartenance à la famille.",
        },
      ],
      guarantee:
        "La suppression dans l'application prend effet immédiatement, sans délai d'attente.",
    },
    option2: {
      label: "Option 2 · Sans l'application",
      heading: "Demander la suppression en ligne",
      emailLabel: "Adresse e-mail enregistrée *",
      emailPlaceholder: "parent@exemple.com",
      familyNameLabel: "Nom de la famille (facultatif)",
      familyNamePlaceholder: "Famille Martin",
      roleLabel: "Rôle (facultatif)",
      roleOptions: {
        unspecified: "Choisir un rôle",
        parent: "Parent / Accompagnant",
        child: "Enfant",
      },
      confirmCheckboxLabel:
        "Je comprends que cela supprime définitivement mon compte Famiro et mes données personnelles des serveurs.",
      submitCta: "Demander la suppression définitive du compte",
      submittingLabel: "Envoi de la demande...",
      successMessage:
        "E-mail de vérification envoyé. Confirmez le lien dans votre boîte de réception pour finaliser la suppression.",
      timelineNote:
        "Nous envoyons un e-mail de vérification et finalisons la suppression sous 7 jours.",
      validationErrors: {
        email: "Saisissez une adresse e-mail valide.",
        consent:
          "Veuillez confirmer que vous comprenez que cela supprime définitivement votre compte.",
        network: "Un problème est survenu. Veuillez réessayer.",
      },
    },
    breakdown: {
      heading: "Ce qui est supprimé",
      columns: ["Catégorie de données", "Effet de la suppression"],
      permanentlyDeletedRows: [
        {
          category: "Compte",
          behavior:
            "Votre compte Firebase Auth et votre e-mail, votre nom affiché, votre libellé et votre identifiant utilisateur sont effacés.",
        },
        {
          category: "Appareil et notifications",
          behavior:
            "Les jetons de notification FCM sont supprimés, aucune alerte de trajet n'atteint plus l'appareil.",
        },
        {
          category: "Famille et historique des trajets",
          behavior:
            "L'appartenance à la famille et l'historique personnel des trajets créés uniquement par ce compte sont retirés.",
        },
      ],
      creatorNoteHeading: "Note pour les créateurs de famille",
      creatorNoteBody:
        "Si vous êtes le dernier parent du cercle familial, supprimer votre compte ferme le cercle et efface ses trajets enregistrés.",
    },
  },

  terms: {
    badge: "Conditions d'utilisation",
    heading: "Conditions d'utilisation Famiro",
    lastUpdated: "Dernière mise à jour : 2 décembre 2026",
    intro:
      "Ces conditions expliquent les règles d'utilisation de Famiro sur Android. En rejoignant un cercle familial ou en utilisant l'application, vous les acceptez.",
    sections: [
      {
        title: "1. Éligibilité et cercle fermé",
        body: "Famiro est conçu pour les parents, tuteurs et accompagnants qui coordonnent les trajets d'enfants dans un cercle familial privé. Le créateur de la famille valide chaque membre qui rejoint avec un code ou un QR code. Vous devez avoir au moins 18 ans pour créer un cercle familial.",
      },
      {
        title: "2. Usage familial acceptable",
        body: "Utilisez Famiro uniquement pour organiser les trajets des enfants dont vous avez la charge. Ne partagez pas les invitations avec des inconnus, ne vous faites pas passer pour un autre accompagnant et n'utilisez pas l'application pour harceler ou surveiller qui que ce soit.",
      },
      {
        title: "3. Coordination des trajets",
        body: "Famiro aide les familles à coordonner qui conduit et le moment où un enfant est déposé. Le service ne fournit pas de transport, ne vérifie pas les conducteurs et ne remplace pas votre jugement sur les personnes capables de s'occuper d'un enfant.",
      },
      {
        title: "4. Fermeture du compte",
        body: "Vous pouvez supprimer votre compte à tout moment depuis Profil dans l'application Android ou depuis la page de suppression en ligne. Nous pouvons suspendre les comptes qui enfreignent ces conditions ou mettent un enfant en danger.",
      },
      {
        title: "5. Contact",
        body: "Les questions sur ces conditions peuvent être envoyées à tout moment à support@famiro.app.",
      },
    ],
  },

  notFound: {
    codeLabel: "404",
    heading: "Cette page s'est égarée",
    body: "La page que vous cherchez n'est pas ici. Revenez à l'accueil ou ouvrez les pages les plus utiles aux familles et aux équipes Google Play.",
    backHomeCta: "Retour à l'accueil",
    privacyLink: "Politique de confidentialité",
    deleteAccountLink: "Supprimer le compte",
  },

  error: {
    heading: "Une erreur est survenue",
    body: "La page n'a pas fini de se charger. La recharger la fait généralement revenir.",
    reloadCta: "Recharger la page",
  },
}
