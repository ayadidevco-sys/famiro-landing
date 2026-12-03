import type { TranslationSchema } from '../types'

export const de: TranslationSchema = {
  meta: {
    home: {
      title: "Famiro: Jede Fahrt übernommen. Jede Ankunft bestätigt.",
      description:
        "Famiro koordiniert private Familienfahrten auf Android. Kinder senden eine Anfrage, ein Elternteil übernimmt sie und jede Ankunft wird bestätigt. Trag dich in die Google Play Vorabzugangsliste ein.",
    },
    privacy: {
      title: "Famiro Datenschutzerklärung und Datensicherheit",
      description:
        "Erfahre, wie Famiro Familiendaten schützt: die Google Play Zusammenfassung zur Datensicherheit, kein GPS im Hintergrund, keine Werbung und klare Schritte zum Löschen des Kontos.",
    },
    deleteAccount: {
      title: "Famiro Konto und Daten löschen",
      description:
        "Lösche dein Famiro Konto sofort in der Android App oder sende eine Löschanfrage im Web. Die Löschung ist innerhalb von 7 Tagen abgeschlossen.",
    },
    terms: {
      title: "Famiro Nutzungsbedingungen",
      description:
        "Die Regeln für die Nutzung von Famiro auf Android: Familienkreis, zulässige familiäre Nutzung, Fahrtenkoordination, Kontokündigung und Kontakt.",
    },
    notFound: {
      title: "Seite nicht gefunden | Famiro",
      description:
        "Diese Seite gehört nicht zu Famiro. Kehre zur Startseite zurück oder öffne die Seiten zu Datenschutz und Kontolöschung.",
    },
  },

  nav: {
    brandAriaLabel: "Famiro Startseite",
    primaryNavLabel: "Hauptnavigation",
    mobileNavLabel: "Mobile Navigation",
    footerNavLabel: "Fußzeilennavigation",
    legalNavLabel: "Rechtliche Links",
    skipToContent: "Zum Inhalt springen",
    howItWorks: "So funktioniert es",
    features: "Funktionen",
    privacy: "Datenschutz",
    faq: "FAQ",
    earlyAccessCta: "Vorabzugang",
    languageLabel: "Sprache",
    themeToggleLight: "Zum hellen Modus wechseln",
    themeToggleDark: "Zum dunklen Modus wechseln",
    openMenuLabel: "Navigationsmenü öffnen",
    closeMenuLabel: "Navigationsmenü schließen",
  },

  footer: {
    tagline: "Ruhige Koordination für jede Familienfahrt.",
    privacyLink: "Datenschutzerklärung",
    deleteAccountLink: "Konto löschen",
    termsLink: "Bedingungen",
    contactLabel: "Kontakt",
    languageSectionLabel: "Sprache",
    copyright: "© 2026 Famiro",
  },

  home: {
    hero: {
      badge: "Private Familienfahrten auf Android",
      headline: "Jede Fahrt übernommen. Jede Ankunft bestätigt.",
      subheadline:
        "Kinder senden eine Anfrage mit Uhrzeit und Orten. Ein Elternteil übernimmt sie mit einem Tipp, erhält automatische Erinnerungen und bestätigt, wenn das Kind abgesetzt ist.",
      primaryCta: "Vorabzugang für Android sichern",
      secondaryCta: "So funktioniert es",
      quietFacts: [
        "Vom Ersteller bestätigter Familienkreis",
        "Kein GPS im Hintergrund",
        "Für 1 bis N Betreuungspersonen",
      ],
      floatingConfirmPill: "Papa kümmert sich. Abholung um 13:30.",
      phoneMockup: {
        statusTime: "9:41",
        appTitle: "Familienfahrten",
        familyName: "Familie Martin",
        rideTitle: "Fußballspiel",
        rideTime: "Heute, 13:30 bis 14:00",
        statusLabel: "Ausstehend",
        pickupLabel: "Abholung",
        pickupPlace: "Jean Moulin Schule",
        destinationLabel: "Ziel",
        destinationPlace: "Städtisches Stadion",
        noteLabel: "Notiz",
        noteText: "Sporttasche mitnehmen",
        primaryAction: "Ich übernehme",
        secondaryAction: "Ich kann nicht",
      },
    },

    frictionCards: [
      {
        title: "Keine verlorenen Nachrichten im Familienchat",
        description:
          "Zeiten, Abholorte und Notizen bleiben auf einer Karte, statt zwischen Nachrichten unterzugehen.",
      },
      {
        title: "Eine Fahrerin oder ein Fahrer pro Fahrt",
        description:
          "Sobald ein Elternteil zusagt, sehen alle, wer fährt, ohne Doppelbuchungen.",
      },
      {
        title: "Bestätigte Abgabe",
        description:
          "Nach der geplanten Ankunftszeit bestätigt die fahrende Person die Abgabe und das Kind erhält eine kurze Nachricht.",
      },
    ],

    howItWorks: {
      heading: "So funktioniert Famiro",
      subtitle:
        "Vier ruhige Schritte von der Anfrage eines Kindes bis zur bestätigten Ankunft.",
      steps: [
        {
          number: "01",
          title: "Familienkreis einrichten",
          description:
            "Das erste Elternteil erstellt die Gruppe und teilt einen 6-stelligen Code oder QR-Code und bestätigt jedes Mitglied, das beitritt.",
        },
        {
          number: "02",
          title: "Kind sendet eine Anfrage",
          description:
            "Aktivität, Datum, Abhol- und Ankunftszeit, Adressen und eine optionale Notiz eintragen.",
        },
        {
          number: "03",
          title: "Das erste zusagende Elternteil übernimmt",
          description:
            "Jede Betreuungsperson erhält eine Benachrichtigung mit Schaltflächen. Lehnt eine Person ab, bleibt die Anfrage für die anderen offen.",
        },
        {
          number: "04",
          title: "Erinnerungen und Ankunftscheck",
          description:
            "Lokale Erinnerungen 6 h, 3 h, 1 h und 15 min vor der Abholung, danach eine Abgabebestätigung mit einem Tipp.",
        },
      ],
    },

    featuresBento: {
      heading: "Für echte Familienpläne gemacht",
      subtitle:
        "Klare Übergaben, Erinnerungen auf dem Gerät und ein warmer Abschluss ohne Lärm.",
      householdCard: {
        title: "Für jeden Haushalt",
        description:
          "Unterstützt 1 bis N Betreuungspersonen: Eltern, Stiefeltern und Großeltern, alle rund um eine gemeinsame Fahrtkarte.",
        chips: ["Mama", "Papa · Fährt", "Stiefvater", "Opa"],
      },
      remindersCard: {
        title: "Lokale Abholerinnerungen",
        description:
          "Rechtzeitige Hinweise auf dem Gerät vor jeder Abholung, damit im Nachmittagstrubel nichts vergessen wird.",
        reminders: ["-6 h", "-3 h", "-1 h", "-15 min"],
      },
      handoffCard: {
        title: "Automatische Übergabe",
        description:
          "Lehnt eine Betreuungsperson ab, wird die andere sofort benachrichtigt, und jede Person kann noch einspringen, solange die Fahrt offen ist.",
        notification: "Das andere Elternteil kann nicht",
        action: "Ich übernehme",
      },
      warmNotesCard: {
        title: "Warme Worte am Fahrtende",
        description:
          "Jede Fahrt endet mit einer beruhigenden Bestätigung und einem einfachen Dank an die fahrende Person.",
        status: "Abgesetzt",
        note: "«Juhu, danke Mama! Hab dich lieb.»",
      },
    },

    privacyBand: {
      heading: "Privat von Grund auf, niemals Überwachung",
      subtitle:
        "Famiro koordiniert Fahrten, ohne den Standort von jemandem im Hintergrund zu verfolgen.",
      pillars: [
        {
          title: "Nur vom Ersteller bestätigte Mitglieder",
          description:
            "Jedes Familienmitglied, das deinen Code eingibt oder deinen QR-Code scannt, muss vom Ersteller der Familie bestätigt werden.",
        },
        {
          title: "Geschlossener privater Kreis",
          description:
            "Keine Fremden, keine öffentlichen Feeds und keine Werbenetzwerke Dritter.",
        },
        {
          title: "Kein GPS im Hintergrund",
          description:
            "Kein fortlaufender Standortverlauf und keine versteckten Karten. Kontolöschung jederzeit selbst möglich.",
        },
      ],
      privacyCta: "Datenschutzerklärung lesen",
      deleteAccountCta: "Konto löschen",
    },

    faq: {
      heading: "Häufige Fragen",
      items: [
        {
          question: "Wann ist Famiro auf Android verfügbar?",
          answer:
            "Famiro startet zuerst auf Android über Google Play. Hinterlasse unten deine E-Mail, um eine Einladung zu erhalten, sobald der Vorabzugang öffnet.",
        },
        {
          question: "Wer kann die Fahrten und Adressen meiner Familie sehen?",
          answer:
            "Nur bestätigte Mitglieder deines privaten Familienkreises sehen Anfragen, Abholzeiten und Adressen.",
        },
        {
          question:
            "Können Großeltern oder Stiefeltern derselben Familie beitreten?",
          answer:
            "Ja. Famiro ist für 1 bis N Betreuungspersonen gedacht, darunter Eltern, Stiefeltern und Großeltern, jeweils mit eigener Bezeichnung.",
        },
        {
          question: "Verfolgt Famiro den Standort meines Kindes live?",
          answer:
            "Nein. Famiro nutzt kein GPS im Hintergrund und keine fortlaufende Standortverfolgung. Eltern sehen die Angaben des Kindes, etwa Abholzeit und Adressen, und die fahrende Person bestätigt die Abgabe.",
        },
        {
          question: "Wie lösche ich mein Famiro Konto und meine Daten?",
          answer:
            "Du kannst dein Konto jederzeit in der Android App unter Profil löschen oder die Webseite zur Löschung unter /delete-account nutzen.",
        },
      ],
    },

    earlyAccess: {
      heading: "Werktagsfahrten einfach halten.",
      subtitle:
        "Hinterlasse deine E-Mail, um zu erfahren, wann Famiro bei Google Play startet.",
      emailLabel: "E-Mail-Adresse",
      emailPlaceholder: "mama@beispiel.de",
      emailAriaLabel: "E-Mail-Adresse für den Android Vorabzugang",
      submitCta: "Auf Google Play benachrichtigen",
      submittingLabel: "Wird gesendet...",
      successMessage:
        "Danke! Wir melden uns, sobald Famiro bei Google Play öffnet.",
      errorInvalidEmail: "Gib eine gültige E-Mail-Adresse ein.",
      errorNetwork: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
      privacyNote:
        "Kein Spam. Eine E-Mail, wenn der Vorabzugang öffnet.",
    },
  },

  privacy: {
    badge: "Datenschutz von Grund auf",
    heading: "Famiro Datenschutzerklärung",
    lastUpdated: "Zuletzt aktualisiert: 2. Dezember 2026",
    intro:
      "Famiro erhebt nur die Mindestangaben, die für die Koordination privater Familienfahrten nötig sind.",
    dataSafetyHeading: "Google Play Zusammenfassung zur Datensicherheit",
    dataSafetyTableRegionLabel:
      "Tabelle zur Google Play Zusammenfassung der Datensicherheit, horizontal scrollbar",
    dataSafetyColumns: ["Datentyp", "Was dazugehört", "Wie es genutzt wird"],
    dataSafetyRows: [
      {
        code: "USER_ACCOUNT",
        dataType: "Kontoinformationen",
        examples:
          "Nutzer-ID, Familienmitgliedschaft, Bezeichnung des Elternteils",
        purpose:
          "Dient der Anmeldung und Familienkoordination. Wird nie verkauft.",
      },
      {
        code: "NAME",
        dataType: "Name",
        examples: "Anzeigename und Bezeichnung, die du wählst",
        purpose: "Nur im bestätigten privaten Familienkreis sichtbar.",
      },
      {
        code: "EMAIL",
        dataType: "E-Mail-Adresse",
        examples: "E-Mail-Adresse des Kontos",
        purpose:
          "Dient der Anmeldung, Kontowiederherstellung und Fahrtbenachrichtigungen.",
      },
      {
        code: "ADDRESS",
        dataType: "Adresse",
        examples: "Vom Nutzer eingegebene Abhol- und Zieladressen",
        purpose:
          "Nur mit bestätigten Mitgliedern deines Familienkreises geteilt.",
      },
      {
        code: "USER_GENERATED_CONTENT",
        dataType: "Fahrtdetails",
        examples: "Aktivitätsnamen, Zeiten, Koordinaten und Notizen",
        purpose:
          "Dienen der Koordination von Fahrten im privaten Kreis.",
      },
      {
        code: "DEVICE_ID",
        dataType: "Gerätekennungen",
        examples: "Push-Token von Firebase Cloud Messaging",
        purpose:
          "Dient ausschließlich der Zustellung von Abhol- und Ankunftshinweisen.",
      },
    ],
    retentionSummary: {
      encryption:
        "Alle Familiendaten werden bei der Übertragung mit HTTPS und TLS verschlüsselt.",
      noSale:
        "Keine Werbenetzwerke, kein Datenverkauf und keine Profilbildung durch Dritte.",
      retention:
        "Die Kontolöschung ist sofort in der App möglich oder innerhalb von 7 Tagen nach einer bestätigten Webanfrage.",
    },
    neverCollectHeading: "Was wir niemals erheben",
    neverCollectItems: [
      "Kein GPS im Hintergrund und kein fortlaufender Standortverlauf.",
      "Kein Zugriff auf Kontakte, Anruflisten oder die Fotobibliothek.",
      "Keine Werbenetzwerke, keine Verhaltensprofile und kein Datenverkauf an Dritte.",
    ],
    legalSections: [
      {
        title: "1. Infrastruktur und Verschlüsselung",
        body: "Famiro nutzt Google Firebase Authentication, Cloud Firestore und Firebase Cloud Messaging (FCM), um Familienmitglieder anzumelden, Fahrtkarten in Echtzeit zu synchronisieren und Abholhinweise zu senden. Alle Daten werden bei der Übertragung mit HTTPS und TLS verschlüsselt.",
      },
      {
        title: "2. Privatsphäre von Kindern",
        body: "Kinder nehmen nur in einem privaten Familienkreis teil, der von einem Elternteil oder Vormund erstellt und bestätigt wird. Famiro hat keine öffentlichen Profile, keine soziale Suche und keine Nachrichten mit Fremden.",
      },
      {
        title: "3. Berechtigungen auf Android",
        body: "Der Kamerazugriff wird nur beim Scannen eines QR-Einladungscodes angefragt. Genaue Abholerinnerungen nutzen die optionale Android-Weckerplanung, und normale Erinnerungen funktionieren weiter, wenn diese Berechtigung abgelehnt wird.",
      },
      {
        title: "4. Kontakt",
        body: "Fragen zu dieser Erklärung oder zu den Daten deiner Familie kannst du jederzeit an unsere Compliance-Adresse senden.",
      },
    ],
    contactEmail: "privacy@famiro.app",
    deleteCallout: {
      heading: "Möchtest du dein Konto oder deine Daten löschen?",
      body: "Lösche dein Famiro Konto sofort in der App oder sende jederzeit eine Löschanfrage im Web.",
      cta: "Zur Kontolöschung",
    },
  },

  deleteAccount: {
    badge: "Google Play Datenlöschung",
    heading: "Famiro Konto und Daten löschen",
    intro:
      "Du kannst dein Konto sofort in der Famiro Android App löschen oder unten eine Löschanfrage im Web senden, ohne die App neu zu installieren.",
    option1: {
      label: "Option 1 · Sofort",
      heading: "Sofort in der Android App löschen",
      steps: [
        {
          title: "Öffne Famiro auf Android und tippe auf Profil",
          detail:
            "In der unteren Navigationsleiste für Eltern- und Kinderkonten verfügbar.",
        },
        {
          title:
            "Scrolle zu Datenschutz und Konto und tippe auf Konto löschen",
          detail:
            "Zu finden im Abschnitt Datenschutz und Konto am Ende der Einstellungen.",
        },
        {
          title: "Bestätige die dauerhafte Löschung",
          detail:
            "Entfernt sofort deinen Firebase Auth Zugang, dein Profil, deine Benachrichtigungstoken und deine Familienmitgliedschaft.",
        },
      ],
      guarantee:
        "Die Löschung in der App wirkt sofort, ohne Wartezeit.",
    },
    option2: {
      label: "Option 2 · Ohne App",
      heading: "Löschung im Web anfragen",
      emailLabel: "Registrierte E-Mail-Adresse *",
      emailPlaceholder: "mama@beispiel.de",
      familyNameLabel: "Familienname (optional)",
      familyNamePlaceholder: "Familie Martin",
      roleLabel: "Rolle (optional)",
      roleOptions: {
        unspecified: "Rolle wählen",
        parent: "Elternteil oder Betreuungsperson",
        child: "Kind",
      },
      confirmCheckboxLabel:
        "Ich verstehe, dass dies mein Famiro Konto und meine persönlichen Daten dauerhaft von den Servern löscht.",
      submitCta: "Dauerhafte Kontolöschung anfragen",
      submittingLabel: "Anfrage wird gesendet...",
      successMessage:
        "Bestätigungs-E-Mail gesendet. Bestätige den Link in deinem Posteingang, um die Löschung abzuschließen.",
      timelineNote:
        "Wir senden eine Bestätigungs-E-Mail und schließen die Löschung innerhalb von 7 Tagen ab.",
      validationErrors: {
        email: "Gib eine gültige E-Mail-Adresse ein.",
        consent:
          "Bitte bestätige, dass dir bewusst ist, dass dies dein Konto dauerhaft löscht.",
        network: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
      },
    },
    breakdown: {
      heading: "Was gelöscht wird",
      columns: ["Datenkategorie", "Wirkung der Löschung"],
      permanentlyDeletedRows: [
        {
          category: "Konto",
          behavior:
            "Dein Firebase Auth Konto und deine E-Mail, dein Anzeigename, deine Bezeichnung und deine Nutzer-ID werden gelöscht.",
        },
        {
          category: "Gerät und Benachrichtigungen",
          behavior:
            "FCM Push-Token werden gelöscht, sodass keine Fahrthinweise mehr auf dem Gerät ankommen.",
        },
        {
          category: "Familie und Fahrtenverlauf",
          behavior:
            "Familienmitgliedschaft und persönlicher Fahrtenverlauf, der nur von diesem Konto erstellt wurde, werden entfernt.",
        },
      ],
      creatorNoteHeading: "Hinweis für Familienersteller",
      creatorNoteBody:
        "Wenn du das letzte Elternteil im Familienkreis bist, schließt das Löschen deines Kontos den Kreis und löscht die gespeicherten Fahrten.",
    },
  },

  terms: {
    badge: "Nutzungsbedingungen",
    heading: "Famiro Nutzungsbedingungen",
    lastUpdated: "Zuletzt aktualisiert: 2. Dezember 2026",
    intro:
      "Diese Bedingungen erklären die Regeln für die Nutzung von Famiro auf Android. Mit dem Beitritt zu einem Familienkreis oder der Nutzung der App stimmst du ihnen zu.",
    sections: [
      {
        title: "1. Voraussetzungen und geschlossener Kreis",
        body: "Famiro ist für Eltern, Vormunde und Betreuungspersonen gedacht, die Fahrten von Kindern in einem privaten Familienkreis koordinieren. Der Ersteller der Familie bestätigt jedes Mitglied, das mit einem Code oder QR-Code beitritt. Du musst mindestens 18 Jahre alt sein, um einen Familienkreis zu erstellen.",
      },
      {
        title: "2. Zulässige familiäre Nutzung",
        body: "Nutze Famiro nur, um Fahrten für Kinder zu organisieren, für die du sorgst. Teile Einladungen nicht mit Fremden, gib dich nicht als andere Betreuungsperson aus und nutze die App nicht, um jemanden zu belästigen oder zu überwachen.",
      },
      {
        title: "3. Koordination von Fahrten",
        body: "Famiro hilft Familien zu koordinieren, wer fährt und wann ein Kind abgesetzt wird. Der Dienst bietet keinen Transport, prüft keine Fahrerinnen und Fahrer und ersetzt nicht dein eigenes Urteil darüber, wer ein Kind betreuen kann.",
      },
      {
        title: "4. Kontokündigung",
        body: "Du kannst dein Konto jederzeit unter Profil in der Android App oder auf der Webseite zur Löschung entfernen. Wir können Konten sperren, die gegen diese Bedingungen verstoßen oder ein Kind gefährden.",
      },
      {
        title: "5. Kontakt",
        body: "Fragen zu diesen Bedingungen kannst du jederzeit an support@famiro.app senden.",
      },
    ],
  },

  notFound: {
    codeLabel: "404",
    heading: "Diese Seite hat sich verfahren",
    body: "Die gesuchte Seite ist nicht hier. Kehre zur Startseite zurück oder öffne die Seiten, die Familien und Google Play Prüfer am häufigsten nutzen.",
    backHomeCta: "Zurück zur Startseite",
    privacyLink: "Datenschutzerklärung",
    deleteAccountLink: "Konto löschen",
  },

  error: {
    heading: "Etwas ist schiefgelaufen",
    body: "Die Seite wurde nicht fertig geladen. Ein Neuladen bringt sie meist zurück.",
    reloadCta: "Seite neu laden",
  },
}
