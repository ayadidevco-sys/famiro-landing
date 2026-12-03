import type { TranslationSchema } from '../types'

export const it: TranslationSchema = {
  meta: {
    home: {
      title: "Famiro: ogni tragitto preso in carico. Ogni arrivo confermato.",
      description:
        "Famiro coordina i passaggi in famiglia su Android. I bambini inviano una richiesta, un genitore la prende in carico e ogni arrivo viene confermato. Unisciti alla lista di accesso anticipato di Google Play.",
    },
    privacy: {
      title: "Informativa sulla privacy e sicurezza dei dati di Famiro",
      description:
        "Scopri come Famiro protegge i dati della famiglia: il riepilogo Sicurezza dei dati di Google Play, nessun GPS in background, nessuna pubblicità e passaggi chiari per eliminare l'account.",
    },
    deleteAccount: {
      title: "Elimina il tuo account e i dati Famiro",
      description:
        "Elimina subito il tuo account Famiro nell'app Android o invia una richiesta di eliminazione dal web. La cancellazione viene completata entro 7 giorni.",
    },
    terms: {
      title: "Termini di utilizzo di Famiro",
      description:
        "Le regole per usare Famiro su Android: cerchia familiare, uso familiare, coordinamento dei passaggi, chiusura dell'account e contatto.",
    },
    notFound: {
      title: "Pagina non trovata | Famiro",
      description:
        "Questa pagina non fa parte di Famiro. Torna alla home o apri le pagine sulla privacy e sull'eliminazione dell'account.",
    },
  },

  nav: {
    brandAriaLabel: "Home di Famiro",
    primaryNavLabel: "Navigazione principale",
    mobileNavLabel: "Navigazione mobile",
    footerNavLabel: "Navigazione del piè di pagina",
    legalNavLabel: "Link legali",
    skipToContent: "Vai al contenuto",
    howItWorks: "Come funziona",
    features: "Funzioni",
    privacy: "Privacy",
    faq: "Domande",
    earlyAccessCta: "Accesso anticipato",
    languageLabel: "Lingua",
    themeToggleLight: "Passa al tema chiaro",
    themeToggleDark: "Passa al tema scuro",
    openMenuLabel: "Apri il menu di navigazione",
    closeMenuLabel: "Chiudi il menu di navigazione",
  },

  footer: {
    tagline: "Coordinamento sereno per ogni passaggio in famiglia.",
    privacyLink: "Informativa sulla privacy",
    deleteAccountLink: "Elimina account",
    termsLink: "Termini",
    contactLabel: "Contatto",
    languageSectionLabel: "Lingua",
    copyright: "© 2026 Famiro",
  },

  home: {
    hero: {
      badge: "Passaggi privati in famiglia su Android",
      headline: "Ogni tragitto preso in carico. Ogni arrivo confermato.",
      subheadline:
        "I bambini inviano una richiesta con orario e luoghi. Un genitore la prende in carico con un tocco, riceve promemoria automatici e conferma quando il bambino è arrivato.",
      primaryCta: "Partecipa all'accesso anticipato Android",
      secondaryCta: "Scopri come funziona",
      quietFacts: [
        "Cerchia familiare approvata dal creatore",
        "Nessun GPS in background",
        "Da 1 a N accompagnatori",
      ],
      floatingConfirmPill: "Ci pensa papà. Ritiro alle 13:30.",
      phoneMockup: {
        statusTime: "9:41",
        appTitle: "Passaggi in famiglia",
        familyName: "Famiglia Martin",
        rideTitle: "Partita di calcio",
        rideTime: "Oggi, dalle 13:30 alle 14:00",
        statusLabel: "In attesa",
        pickupLabel: "Ritiro",
        pickupPlace: "Scuola Jean Moulin",
        destinationLabel: "Destinazione",
        destinationPlace: "Stadio comunale",
        noteLabel: "Nota",
        noteText: "Portare la borsa sport",
        primaryAction: "Ci penso io",
        secondaryAction: "Non posso",
      },
    },

    frictionCards: [
      {
        title: "Niente messaggi persi nella chat di famiglia",
        description:
          "Orari, punti di ritiro e note restano su una sola scheda invece di perdersi tra i messaggi.",
      },
      {
        title: "Un solo autista per passaggio",
        description:
          "Appena un genitore accetta, tutti vedono chi guida, senza doppie prenotazioni.",
      },
      {
        title: "Arrivo confermato",
        description:
          "Quando l'orario di arrivo è passato, l'autista conferma la consegna e il bambino riceve un messaggio.",
      },
    ],

    howItWorks: {
      heading: "Come funziona Famiro",
      subtitle:
        "Quattro passaggi semplici dalla richiesta di un bambino a un arrivo confermato.",
      steps: [
        {
          number: "01",
          title: "Crea la tua cerchia familiare",
          description:
            "Il primo genitore crea il gruppo e condivide un codice di 6 caratteri o un codice QR, approvando ogni membro che entra.",
        },
        {
          number: "02",
          title: "Il bambino invia una richiesta",
          description:
            "Inserisci l'attività, la data, gli orari di ritiro e arrivo, gli indirizzi e una nota facoltativa.",
        },
        {
          number: "03",
          title: "Il primo genitore che accetta la prende in carico",
          description:
            "Ogni accompagnatore riceve una notifica con dei pulsanti. Se uno rifiuta, la richiesta resta aperta per gli altri.",
        },
        {
          number: "04",
          title: "Promemoria e conferma dell'arrivo",
          description:
            "Promemoria locali a 6 h, 3 h, 1 h e 15 min prima del ritiro, seguiti da una conferma di consegna con un tocco.",
        },
      ],
    },

    featuresBento: {
      heading: "Pensato per gli orari reali delle famiglie",
      subtitle:
        "Passaggi chiari, promemoria sul dispositivo e una chiusura affettuosa, senza rumore.",
      householdCard: {
        title: "Per ogni famiglia",
        description:
          "Supporta da 1 a N accompagnatori: genitori, patrigni, matrigne e nonni, tutti coordinati su una sola scheda di viaggio.",
        chips: ["Mamma", "Papà · Alla guida", "Patrigno", "Nonno"],
      },
      remindersCard: {
        title: "Promemoria di ritiro locali",
        description:
          "Avvisi utili sul dispositivo prima di ogni ritiro, per non dimenticare nulla nella corsa del pomeriggio.",
        reminders: ["-6 h", "-3 h", "-1 h", "-15 min"],
      },
      handoffCard: {
        title: "Passaggio automatico",
        description:
          "Se un accompagnatore rifiuta, l'altro viene avvisato subito e chiunque può ancora prendere in carico il passaggio finché resta aperto.",
        notification: "L'altro genitore non può",
        action: "Ci penso io",
      },
      warmNotesCard: {
        title: "Note affettuose a fine passaggio",
        description:
          "Ogni passaggio si chiude con una conferma rassicurante e un grazie semplice per chi guida.",
        status: "Consegnato",
        note: "«Evviva, grazie mamma! Ti voglio bene.»",
      },
    },

    privacyBand: {
      heading: "Privato per progettazione, mai sorveglianza",
      subtitle:
        "Famiro coordina i passaggi senza seguire la posizione di nessuno in background.",
      pillars: [
        {
          title: "Solo membri approvati dal creatore",
          description:
            "Ogni familiare che inserisce il tuo codice o scansiona il tuo QR deve essere approvato dal creatore della famiglia.",
        },
        {
          title: "Cerchia privata chiusa",
          description:
            "Nessuno sconosciuto, nessun feed pubblico e nessuna rete pubblicitaria di terzi.",
        },
        {
          title: "Nessun GPS in background",
          description:
            "Nessuna cronologia continua della posizione e nessuna mappa nascosta. Eliminazione autonoma dell'account in qualsiasi momento.",
        },
      ],
      privacyCta: "Leggi la nostra informativa sulla privacy",
      deleteAccountCta: "Elimina il tuo account",
    },

    faq: {
      heading: "Domande frequenti",
      items: [
        {
          question: "Quando arriva Famiro su Android?",
          answer:
            "Famiro arriva prima su Android tramite Google Play. Lascia la tua e-mail qui sotto per ricevere un invito appena apre l'accesso anticipato.",
        },
        {
          question: "Chi può vedere i passaggi e gli indirizzi della mia famiglia?",
          answer:
            "Solo i membri approvati della tua cerchia familiare privata possono vedere le richieste, gli orari di ritiro e gli indirizzi.",
        },
        {
          question:
            "Nonni o patrigni possono entrare nella stessa famiglia?",
          answer:
            "Sì. Famiro è pensato per 1 a N accompagnatori, tra cui genitori, patrigni, matrigne e nonni, ognuno con la propria etichetta.",
        },
        {
          question: "Famiro segue la posizione di mio figlio in tempo reale?",
          answer:
            "No. Famiro non usa il GPS in background né il monitoraggio continuo della posizione. I genitori vedono i dettagli inseriti dal bambino, come l'orario di ritiro e gli indirizzi, e l'autista conferma la consegna.",
        },
        {
          question: "Come posso eliminare il mio account e i miei dati Famiro?",
          answer:
            "Puoi eliminare il tuo account in qualsiasi momento nell'app Android, in Profilo, oppure usare la pagina di eliminazione dal web su /delete-account.",
        },
      ],
    },

    earlyAccess: {
      heading: "Semplifica i passaggi della settimana.",
      subtitle: "Lascia la tua e-mail per sapere quando Famiro arriva su Google Play.",
      emailLabel: "Indirizzo e-mail",
      emailPlaceholder: "mamma@esempio.com",
      emailAriaLabel: "Indirizzo e-mail per l'accesso anticipato Android",
      submitCta: "Avvisami su Google Play",
      submittingLabel: "Invio...",
      successMessage:
        "Grazie! Ti avviseremo appena Famiro sarà disponibile su Google Play.",
      errorInvalidEmail: "Inserisci un indirizzo e-mail valido.",
      errorNetwork: "Qualcosa è andato storto. Riprova.",
      privacyNote:
        "Nessuno spam. Una sola e-mail quando apre l'accesso anticipato.",
    },
  },

  privacy: {
    badge: "Privacy fin dalla progettazione",
    heading: "Informativa sulla privacy di Famiro",
    lastUpdated: "Ultimo aggiornamento: 2 dicembre 2026",
    intro:
      "Famiro raccoglie solo le informazioni minime necessarie a coordinare i passaggi in famiglia.",
    dataSafetyHeading: "Riepilogo Sicurezza dei dati di Google Play",
    dataSafetyTableRegionLabel:
      "Tabella del riepilogo Sicurezza dei dati di Google Play, scorrimento orizzontale",
    dataSafetyColumns: ["Tipo di dato", "Cosa include", "Come viene usato"],
    dataSafetyRows: [
      {
        code: "USER_ACCOUNT",
        dataType: "Informazioni sull'account",
        examples:
          "ID utente, appartenenza alla famiglia, etichetta del genitore",
        purpose: "Serve per accedere e coordinare la famiglia. Mai venduto.",
      },
      {
        code: "NAME",
        dataType: "Nome",
        examples: "Nome visualizzato ed etichetta scelti da te",
        purpose:
          "Mostrato solo nella tua cerchia familiare privata approvata.",
      },
      {
        code: "EMAIL",
        dataType: "Indirizzo e-mail",
        examples: "L'indirizzo e-mail dell'account",
        purpose:
          "Serve per accedere, recuperare l'account e inviare avvisi sui passaggi.",
      },
      {
        code: "ADDRESS",
        dataType: "Indirizzo",
        examples: "Indirizzi di ritiro e destinazione inseriti dall'utente",
        purpose:
          "Condivisi solo con i membri approvati della tua cerchia familiare.",
      },
      {
        code: "USER_GENERATED_CONTENT",
        dataType: "Dettagli del passaggio",
        examples: "Nomi delle attività, orari, coordinate e note",
        purpose:
          "Servono a coordinare i passaggi nella tua cerchia privata.",
      },
      {
        code: "DEVICE_ID",
        dataType: "Identificatori del dispositivo",
        examples: "Token di notifica di Firebase Cloud Messaging",
        purpose: "Serve solo a inviare avvisi di ritiro e arrivo.",
      },
    ],
    retentionSummary: {
      encryption:
        "Tutti i dati della famiglia sono cifrati in transito con HTTPS e TLS.",
      noSale:
        "Nessuna rete pubblicitaria, nessuna vendita di dati e nessuna profilazione di terzi.",
      retention:
        "L'eliminazione dell'account è immediata nell'app o entro 7 giorni dopo una richiesta web verificata.",
    },
    neverCollectHeading: "Cosa non raccogliamo mai",
    neverCollectItems: [
      "Nessun GPS in background né cronologia continua della posizione.",
      "Nessun accesso a contatti, registri delle chiamate o libreria foto.",
      "Nessuna rete pubblicitaria, profilazione del comportamento o vendita di dati a terzi.",
    ],
    legalSections: [
      {
        title: "1. Infrastruttura e cifratura",
        body: "Famiro usa Google Firebase Authentication, Cloud Firestore e Firebase Cloud Messaging (FCM) per autenticare i membri della famiglia, sincronizzare le schede dei passaggi in tempo reale e inviare gli avvisi di ritiro. Tutti i dati sono cifrati in transito con HTTPS e TLS.",
      },
      {
        title: "2. Privacy dei bambini",
        body: "I bambini partecipano solo dentro una cerchia familiare privata, creata e approvata da un genitore o tutore. Famiro non ha profili pubblici, scoperta sociale né messaggi con sconosciuti.",
      },
      {
        title: "3. Autorizzazioni su Android",
        body: "L'accesso alla fotocamera viene chiesto solo quando si scansiona un codice QR di invito familiare. I promemoria esatti di ritiro usano la pianificazione delle sveglie di Android, facoltativa, e i promemoria standard continuano a funzionare se l'autorizzazione viene negata.",
      },
      {
        title: "4. Contatto",
        body: "Le domande su questa informativa o sui dati della tua famiglia possono essere inviate in qualsiasi momento al nostro indirizzo per la conformità.",
      },
    ],
    contactEmail: "privacy@famiro.app",
    deleteCallout: {
      heading: "Devi eliminare il tuo account o i tuoi dati?",
      body: "Elimina subito il tuo account Famiro nell'app o invia una richiesta di eliminazione dal web in qualsiasi momento.",
      cta: "Vai a eliminare l'account",
    },
  },

  deleteAccount: {
    badge: "Cancellazione dati Google Play",
    heading: "Elimina il tuo account e i dati Famiro",
    intro:
      "Puoi eliminare subito il tuo account nell'app Famiro per Android oppure inviare qui sotto una richiesta di eliminazione dal web senza reinstallare l'app.",
    option1: {
      label: "Opzione 1 · Immediata",
      heading: "Elimina subito nell'app Android",
      steps: [
        {
          title: "Apri Famiro su Android e tocca Profilo",
          detail:
            "Disponibile nella barra di navigazione in basso per gli account genitore e bambino.",
        },
        {
          title: "Scorri fino a Privacy e account e tocca Elimina account",
          detail:
            "Si trova nella sezione Privacy e account, in fondo alle impostazioni.",
        },
        {
          title: "Conferma l'eliminazione definitiva",
          detail:
            "Rimuove subito accesso Firebase Auth, profilo, token di notifica e appartenenza alla famiglia.",
        },
      ],
      guarantee:
        "L'eliminazione nell'app ha effetto immediato, senza periodo di attesa.",
    },
    option2: {
      label: "Opzione 2 · Senza l'app",
      heading: "Richiedi l'eliminazione dal web",
      emailLabel: "Indirizzo e-mail registrato *",
      emailPlaceholder: "mamma@esempio.com",
      familyNameLabel: "Nome della famiglia (facoltativo)",
      familyNamePlaceholder: "Famiglia Martin",
      roleLabel: "Ruolo (facoltativo)",
      roleOptions: {
        unspecified: "Scegli il ruolo",
        parent: "Genitore o accompagnatore",
        child: "Bambino",
      },
      confirmCheckboxLabel:
        "Capisco che questo elimina definitivamente il mio account Famiro e i dati personali dai server.",
      submitCta: "Richiedi l'eliminazione definitiva dell'account",
      submittingLabel: "Invio della richiesta...",
      successMessage:
        "E-mail di verifica inviata. Conferma il link nella tua casella di posta per completare la cancellazione.",
      timelineNote:
        "Inviamo un'e-mail di verifica e completiamo la cancellazione entro 7 giorni.",
      validationErrors: {
        email: "Inserisci un indirizzo e-mail valido.",
        consent:
          "Conferma di aver capito che questo elimina definitivamente il tuo account.",
        network: "Qualcosa è andato storto. Riprova.",
      },
    },
    breakdown: {
      heading: "Cosa viene eliminato",
      columns: ["Categoria di dati", "Effetto della cancellazione"],
      permanentlyDeletedRows: [
        {
          category: "Account",
          behavior:
            "Il tuo account Firebase Auth e la tua e-mail, il nome visualizzato, l'etichetta e l'ID utente vengono cancellati.",
        },
        {
          category: "Dispositivo e notifiche",
          behavior:
            "I token di notifica FCM vengono eliminati, quindi il dispositivo non riceve più avvisi sui passaggi.",
        },
        {
          category: "Famiglia e cronologia dei passaggi",
          behavior:
            "Appartenenza alla famiglia e cronologia personale dei passaggi creati solo da questo account vengono rimosse.",
        },
      ],
      creatorNoteHeading: "Nota per i creatori della famiglia",
      creatorNoteBody:
        "Se sei l'ultimo genitore della cerchia familiare, eliminare il tuo account chiude la cerchia e cancella i passaggi salvati.",
    },
  },

  terms: {
    badge: "Termini di utilizzo",
    heading: "Termini di utilizzo di Famiro",
    lastUpdated: "Ultimo aggiornamento: 2 dicembre 2026",
    intro:
      "Questi termini spiegano le regole per usare Famiro su Android. Entrando in una cerchia familiare o usando l'app, li accetti.",
    sections: [
      {
        title: "1. Requisiti e cerchia chiusa",
        body: "Famiro è pensato per genitori, tutori e accompagnatori che coordinano i passaggi dei bambini in una cerchia familiare privata. Il creatore della famiglia approva ogni membro che entra con un codice o un invito QR. Per creare una cerchia familiare devi avere almeno 18 anni.",
      },
      {
        title: "2. Uso familiare accettabile",
        body: "Usa Famiro solo per organizzare i passaggi dei bambini di cui ti prendi cura. Non condividere inviti con sconosciuti, non impersonare un altro accompagnatore e non usare l'app per molestare o sorvegliare qualcuno.",
      },
      {
        title: "3. Coordinamento dei passaggi",
        body: "Famiro aiuta le famiglie a coordinare chi guida e quando un bambino viene consegnato. Il servizio non fornisce trasporto, non verifica gli autisti e non sostituisce il tuo giudizio su chi può prendersi cura di un bambino.",
      },
      {
        title: "4. Chiusura dell'account",
        body: "Puoi eliminare il tuo account in qualsiasi momento da Profilo nell'app Android o dalla pagina di eliminazione dal web. Possiamo sospendere gli account che violano questi termini o mettono a rischio un bambino.",
      },
      {
        title: "5. Contatto",
        body: "Le domande su questi termini possono essere inviate in qualsiasi momento a support@famiro.app.",
      },
    ],
  },

  notFound: {
    codeLabel: "404",
    heading: "Questa pagina ha sbagliato strada",
    body: "La pagina che cerchi non è qui. Torna alla home o apri le pagine più usate dalle famiglie e dai revisori di Google Play.",
    backHomeCta: "Torna alla home",
    privacyLink: "Informativa sulla privacy",
    deleteAccountLink: "Elimina account",
  },

  error: {
    heading: "Qualcosa è andato storto",
    body: "La pagina non ha finito di caricarsi. Ricaricarla di solito la riporta.",
    reloadCta: "Ricarica la pagina",
  },
}
