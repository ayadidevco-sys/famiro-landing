import type { TranslationSchema } from '../types'

export const en: TranslationSchema = {
  meta: {
    home: {
      title: 'Famiro: Every ride claimed. Every arrival confirmed.',
      description:
        'Famiro coordinates private family rides on Android. Kids send ride requests, parents claim them, and every arrival is confirmed. Join the Google Play early access list.',
    },
    privacy: {
      title: 'Famiro Privacy Policy and Data Safety',
      description:
        'Read how Famiro protects family data: the Google Play Data Safety summary, zero background GPS, zero ads, and clear account deletion steps.',
    },
    deleteAccount: {
      title: 'Delete your Famiro account and data',
      description:
        'Delete your Famiro account instantly in the Android app or submit a web deletion request. Erasure is completed within 7 days.',
    },
    terms: {
      title: 'Famiro Terms of Use',
      description:
        'The rules for using Famiro on Android: family circle eligibility, acceptable use, ride coordination, account termination, and contact details.',
    },
    notFound: {
      title: 'Page not found | Famiro',
      description:
        'This page is not part of Famiro. Return home or open the privacy and account deletion pages.',
    },
  },

  nav: {
    brandAriaLabel: 'Famiro home',
    primaryNavLabel: 'Primary navigation',
    mobileNavLabel: 'Mobile navigation',
    footerNavLabel: 'Footer navigation',
    legalNavLabel: 'Legal links',
    skipToContent: 'Skip to content',
    howItWorks: 'How it works',
    features: 'Features',
    privacy: 'Privacy',
    faq: 'FAQ',
    earlyAccessCta: 'Get early access',
    languageLabel: 'Language',
    themeToggleLight: 'Switch to light mode',
    themeToggleDark: 'Switch to dark mode',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
  },

  footer: {
    tagline: 'Calm coordination for every family ride.',
    privacyLink: 'Privacy Policy',
    deleteAccountLink: 'Delete Account',
    termsLink: 'Terms',
    contactLabel: 'Contact',
    languageSectionLabel: 'Language',
    copyright: '© 2026 Famiro',
  },

  home: {
    hero: {
      badge: 'Private family rides on Android',
      headline: 'Every ride claimed. Every arrival confirmed.',
      subheadline:
        'Kids send a ride request with the time and places. One parent taps to take it, gets automatic pickup reminders, and confirms when the child is dropped off.',
      primaryCta: 'Join Android early access',
      secondaryCta: 'See how it works',
      quietFacts: [
        'Creator-approved family circle',
        'No background GPS tracking',
        'Works for 1 to N caregivers',
      ],
      floatingConfirmPill: "Dad's got this. Pickup at 13:30.",
      phoneMockup: {
        statusTime: '9:41',
        appTitle: 'Family Rides',
        familyName: 'Martin Family',
        rideTitle: 'Soccer Match',
        rideTime: 'Today, 13:30 to 14:00',
        statusLabel: 'Pending',
        pickupLabel: 'Pickup',
        pickupPlace: 'Jean Moulin School',
        destinationLabel: 'Destination',
        destinationPlace: 'Municipal Stadium',
        noteLabel: 'Note',
        noteText: 'Bring sports bag',
        primaryAction: "I've got it",
        secondaryAction: "Can't make it",
      },
    },

    frictionCards: [
      {
        title: 'No buried messages in the family chat',
        description:
          'Times, pickup spots, and notes stay on one card instead of getting lost between texts.',
      },
      {
        title: 'One clear driver per ride',
        description:
          'As soon as one parent accepts, everyone sees who is driving, with no double-booking.',
      },
      {
        title: 'Confirmed drop-off',
        description:
          'After arrival time passes, the driver confirms drop-off and the child receives a quick note.',
      },
    ],

    howItWorks: {
      heading: 'How Famiro works',
      subtitle:
        "Four calm steps from a child's ride request to a confirmed safe arrival.",
      steps: [
        {
          number: '01',
          title: 'Set up your family circle',
          description:
            'The first parent creates the group and shares a 6-character code or QR code, approving each member who joins.',
        },
        {
          number: '02',
          title: 'Child sends a request',
          description:
            'Enter the activity name, date, pickup and arrival times, addresses, and an optional note.',
        },
        {
          number: '03',
          title: 'First parent to accept claims it',
          description:
            'Every caregiver gets an action notification. If one declines, the request stays open for the others.',
        },
        {
          number: '04',
          title: 'Reminders and arrival check',
          description:
            'Local reminders fire at 6h, 3h, 1h, and 15 min before pickup, followed by a one-tap drop-off confirmation.',
        },
      ],
    },

    featuresBento: {
      heading: 'Designed for real family schedules',
      subtitle:
        'Clear handoffs, on-device reminders, and warm closure without noise.',
      householdCard: {
        title: 'Built for every household',
        description:
          'Supports 1 to N caregivers: parents, step-parents, and grandparents, all coordinated around one shared ride card.',
        chips: ['Mom', 'Dad · Driving', 'Step-parent', 'Grandpa'],
      },
      remindersCard: {
        title: 'Local pickup reminders',
        description:
          'Timely on-device alerts before every pickup so nobody forgets in the afternoon rush.',
        reminders: ['-6h', '-3h', '-1h', '-15 min'],
      },
      handoffCard: {
        title: 'Automatic backup handoff',
        description:
          "If one caregiver declines, the other is notified right away, and anyone can still step in while the ride is open.",
        notification: "The other parent can't make it",
        action: "I've got it",
      },
      warmNotesCard: {
        title: 'Warm end-of-trip notes',
        description:
          'Every ride closes with a reassuring arrival confirmation and a friendly thank you note for the driver.',
        status: 'Dropped off',
        note: '"Yay, thanks Mom! Love you."',
      },
    },

    privacyBand: {
      heading: 'Private by design, never surveillance',
      subtitle:
        "Famiro coordinates rides without tracking anyone's live location in the background.",
      pillars: [
        {
          title: 'Creator-approved members only',
          description:
            'Every family member who enters your code or scans your QR must be approved by the family creator.',
        },
        {
          title: 'Closed private circle',
          description:
            'Zero strangers, zero public feeds, and zero third-party ad networks.',
        },
        {
          title: 'Zero background GPS',
          description:
            'No continuous location history and no hidden maps. Full self-service account deletion anytime.',
        },
      ],
      privacyCta: 'Read our Privacy Policy',
      deleteAccountCta: 'Delete your account',
    },

    faq: {
      heading: 'Frequently asked questions',
      items: [
        {
          question: 'When is Famiro available on Android?',
          answer:
            'Famiro is launching first on Android via Google Play. Leave your email below to receive an invite as soon as early access opens.',
        },
        {
          question: "Who can see my family's rides and addresses?",
          answer:
            'Only approved members inside your private family circle can view ride requests, pickup times, and addresses.',
        },
        {
          question: 'Can grandparents or step-parents join the same family?',
          answer:
            'Yes. Famiro is built for 1 to N caregivers, including parents, step-parents, and grandparents, each with their own family label.',
        },
        {
          question: "Does Famiro track my child's live location?",
          answer:
            'No. Famiro does not run background GPS or continuous location tracking. Parents see the ride details a child enters, such as pickup time and addresses, and the driver confirms drop-off.',
        },
        {
          question: 'How can I delete my Famiro account and data?',
          answer:
            'You can delete your account anytime directly in the Android app under Profile, or use our web deletion page at /delete-account.',
        },
      ],
    },

    earlyAccess: {
      heading: 'Keep weekday rides simple.',
      subtitle:
        'Leave your email to hear when Famiro opens on Google Play.',
      emailLabel: 'Email address',
      emailPlaceholder: 'parent@example.com',
      emailAriaLabel: 'Email address for Android early access',
      submitCta: 'Notify me on Google Play',
      submittingLabel: 'Sending...',
      successMessage:
        "Thanks! We'll let you know as soon as Famiro opens on Google Play.",
      errorInvalidEmail: 'Enter a valid email address.',
      errorNetwork: 'Something went wrong. Please try again.',
      privacyNote: 'No spam. One email when early access opens.',
    },
  },

  privacy: {
    badge: 'Privacy by Design',
    heading: 'Famiro Privacy Policy',
    lastUpdated: 'Last updated: December 2, 2026',
    intro:
      'Famiro collects only the minimum information required for private family ride coordination.',
    dataSafetyHeading: 'Google Play Data Safety summary',
    dataSafetyTableRegionLabel:
      'Google Play Data Safety summary table, horizontally scrollable',
    dataSafetyColumns: ['Data type', 'What it includes', 'How it is used'],
    dataSafetyRows: [
      {
        code: 'USER_ACCOUNT',
        dataType: 'Account info',
        examples: 'User ID, family membership, parent label',
        purpose: 'Used for login and family coordination. Never sold.',
      },
      {
        code: 'NAME',
        dataType: 'Name',
        examples: 'Display name and parent label chosen by you',
        purpose: 'Shown only inside your approved private family circle.',
      },
      {
        code: 'EMAIL',
        dataType: 'Email address',
        examples: 'Account email address',
        purpose: 'Used for sign-in, account recovery, and ride notifications.',
      },
      {
        code: 'ADDRESS',
        dataType: 'Address',
        examples: 'User-entered pickup and destination addresses',
        purpose: 'Shared only with approved members of your family circle.',
      },
      {
        code: 'USER_GENERATED_CONTENT',
        dataType: 'Ride details',
        examples: 'Activity names, times, coordinates, and notes',
        purpose: 'Used to coordinate rides inside your private circle.',
      },
      {
        code: 'DEVICE_ID',
        dataType: 'Device identifiers',
        examples: 'Firebase Cloud Messaging push token',
        purpose: 'Used solely to deliver pickup and arrival notifications.',
      },
    ],
    retentionSummary: {
      encryption: 'All family data is encrypted in transit over HTTPS and TLS.',
      noSale: 'Zero ad networks, zero data sale, and zero third-party profiling.',
      retention:
        'Account deletion is immediate in the app, or within 7 days after a verified web request.',
    },
    neverCollectHeading: 'What we never collect',
    neverCollectItems: [
      'Zero background GPS tracking or continuous location history.',
      'Zero contacts, call logs, or photo library scraping.',
      'Zero ad networks, behavioral profiling, or third-party data selling.',
    ],
    legalSections: [
      {
        title: '1. Infrastructure and encryption',
        body: 'Famiro uses Google Firebase Authentication, Cloud Firestore, and Firebase Cloud Messaging (FCM) to authenticate family members, sync ride cards in real time, and deliver pickup alerts. All data is encrypted in transit over HTTPS and TLS.',
      },
      {
        title: "2. Children's privacy",
        body: 'Children participate only inside a private family circle created and approved by a parent or guardian. Famiro has no public profiles, no social discovery, and no messaging with strangers.',
      },
      {
        title: '3. Permissions on Android',
        body: 'Camera access is requested only on demand when scanning a family QR invite code. Exact pickup reminders use optional Android alarm scheduling, and standard reminders continue working if that permission is declined.',
      },
      {
        title: '4. Contact',
        body: "Questions about this policy or your family's data can be sent anytime to our compliance inbox.",
      },
    ],
    contactEmail: 'privacy@famiro.app',
    deleteCallout: {
      heading: 'Need to delete your account or data?',
      body: 'Erase your Famiro account instantly in the app or submit a web deletion request anytime.',
      cta: 'Go to Delete Account',
    },
  },

  deleteAccount: {
    badge: 'Google Play Data Erasure',
    heading: 'Delete your Famiro account and data',
    intro:
      'You can delete your account instantly inside the Famiro Android app, or submit a web deletion request below without reinstalling the app.',
    option1: {
      label: 'Option 1 · Instant',
      heading: 'Delete instantly in the Android app',
      steps: [
        {
          title: 'Open Famiro on Android and tap Profile',
          detail:
            'Available on the bottom navigation bar for both Parent and Child accounts.',
        },
        {
          title: 'Scroll to Privacy and account and tap Delete account',
          detail:
            'Located in the Privacy and account section at the bottom of settings.',
        },
        {
          title: 'Confirm permanent deletion',
          detail:
            'Immediately removes your Firebase Auth login, profile, notification tokens, and family membership.',
        },
      ],
      guarantee:
        'In-app deletion takes effect immediately with zero waiting period.',
    },
    option2: {
      label: 'Option 2 · Without the app',
      heading: 'Request deletion on the web',
      emailLabel: 'Registered email address *',
      emailPlaceholder: 'parent@example.com',
      familyNameLabel: 'Family name (optional)',
      familyNamePlaceholder: 'Famille Martin',
      roleLabel: 'Role (optional)',
      roleOptions: {
        unspecified: 'Select role',
        parent: 'Parent / Caregiver',
        child: 'Child',
      },
      confirmCheckboxLabel:
        'I understand this permanently deletes my Famiro account and personal data from the servers.',
      submitCta: 'Request permanent account deletion',
      submittingLabel: 'Sending request...',
      successMessage:
        'Verification email sent. Please confirm the link in your inbox to complete erasure.',
      timelineNote:
        'We send a verification email and complete erasure within 7 days.',
      validationErrors: {
        email: 'Enter a valid email address.',
        consent:
          'Please confirm that you understand this deletes your account permanently.',
        network: 'Something went wrong. Please try again.',
      },
    },
    breakdown: {
      heading: 'What gets deleted',
      columns: ['Data category', 'Deletion behavior'],
      permanentlyDeletedRows: [
        {
          category: 'Account',
          behavior:
            'Your Firebase Auth account and email, display name, parent label, and User ID are erased.',
        },
        {
          category: 'Device and notifications',
          behavior:
            'FCM push tokens are deleted, so no further ride alerts reach the device.',
        },
        {
          category: 'Family and ride history',
          behavior:
            'Family membership and personal ride history created solely by the account are removed.',
        },
      ],
      creatorNoteHeading: 'Note for family creators',
      creatorNoteBody:
        'If you are the last parent in a family circle, deleting your account closes the family circle and purges its stored ride records.',
    },
  },

  terms: {
    badge: 'Terms of Use',
    heading: 'Famiro Terms of Use',
    lastUpdated: 'Last updated: December 2, 2026',
    intro:
      'These terms explain the rules for using Famiro on Android. By joining a family circle or using the app, you agree to them.',
    sections: [
      {
        title: '1. Eligibility and closed circle',
        body: 'Famiro is built for parents, guardians, and caregivers coordinating rides for children in a private family circle. The family creator approves every member who joins with a code or QR invite. You must be at least 18 to create a family circle.',
      },
      {
        title: '2. Acceptable family use',
        body: 'Use Famiro only for organizing rides for children in your care. Do not share invitations with strangers, impersonate another caregiver, or use the app to harass or monitor anyone.',
      },
      {
        title: '3. Ride coordination disclaimer',
        body: 'Famiro helps families coordinate who is driving and when a child is dropped off. It does not provide transportation, verify drivers, or replace your own judgment about who can care for a child.',
      },
      {
        title: '4. Account termination',
        body: 'You can delete your account at any time from Profile in the Android app or from the web deletion page. We may suspend accounts that break these terms or put a child at risk.',
      },
      {
        title: '5. Contact',
        body: 'Questions about these terms can be sent anytime to support@famiro.app.',
      },
    ],
  },

  notFound: {
    codeLabel: '404',
    heading: 'That page took a wrong turn',
    body: 'The page you were looking for is not here. Head back home or jump to the pages families and Google Play reviewers use most.',
    backHomeCta: 'Back to home',
    privacyLink: 'Privacy Policy',
    deleteAccountLink: 'Delete Account',
  },

  error: {
    heading: 'Something went wrong',
    body: 'This page did not finish loading. Reloading usually brings it back.',
    reloadCta: 'Reload the page',
  },
}
