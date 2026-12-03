import type { TranslationSchema } from '../types'

export const es: TranslationSchema = {
  meta: {
    home: {
      title: "Famiro: cada viaje cubierto. Cada llegada confirmada.",
      description:
        "Famiro coordina viajes familiares privados en Android. Los niños envían una solicitud, un padre o madre la asume y cada llegada se confirma. Únete a la lista de acceso anticipado de Google Play.",
    },
    privacy: {
      title: "Política de privacidad y seguridad de datos de Famiro",
      description:
        "Descubre cómo Famiro protege los datos de la familia: el resumen de Seguridad de los datos de Google Play, sin GPS en segundo plano, sin anuncios y pasos claros para eliminar la cuenta.",
    },
    deleteAccount: {
      title: "Elimina tu cuenta y tus datos de Famiro",
      description:
        "Elimina tu cuenta de Famiro al instante en la app de Android o envía una solicitud de eliminación web. El borrado se completa en un plazo de 7 días.",
    },
    terms: {
      title: "Condiciones de uso de Famiro",
      description:
        "Las reglas para usar Famiro en Android: círculo familiar, uso familiar aceptable, coordinación de viajes, cierre de cuenta y contacto.",
    },
    notFound: {
      title: "Página no encontrada | Famiro",
      description:
        "Esta página no forma parte de Famiro. Vuelve al inicio o abre las páginas de privacidad y eliminación de cuenta.",
    },
  },

  nav: {
    brandAriaLabel: "Inicio de Famiro",
    primaryNavLabel: "Navegación principal",
    mobileNavLabel: "Navegación móvil",
    footerNavLabel: "Navegación del pie de página",
    legalNavLabel: "Enlaces legales",
    skipToContent: "Ir al contenido",
    howItWorks: "Cómo funciona",
    features: "Funciones",
    privacy: "Privacidad",
    faq: "Preguntas",
    earlyAccessCta: "Acceso anticipado",
    languageLabel: "Idioma",
    themeToggleLight: "Cambiar al modo claro",
    themeToggleDark: "Cambiar al modo oscuro",
    openMenuLabel: "Abrir el menú de navegación",
    closeMenuLabel: "Cerrar el menú de navegación",
  },

  footer: {
    tagline: "Coordinación tranquila para cada viaje familiar.",
    privacyLink: "Política de privacidad",
    deleteAccountLink: "Eliminar cuenta",
    termsLink: "Condiciones",
    contactLabel: "Contacto",
    languageSectionLabel: "Idioma",
    copyright: "© 2026 Famiro",
  },

  home: {
    hero: {
      badge: "Viajes familiares privados en Android",
      headline: "Cada viaje cubierto. Cada llegada confirmada.",
      subheadline:
        "Los niños envían una solicitud con la hora y los lugares. Un padre o madre la asume con un toque, recibe recordatorios automáticos y confirma cuando el niño ha llegado.",
      primaryCta: "Unirme al acceso anticipado de Android",
      secondaryCta: "Ver cómo funciona",
      quietFacts: [
        "Círculo familiar aprobado por el creador",
        "Sin GPS en segundo plano",
        "De 1 a N cuidadores",
      ],
      floatingConfirmPill: "Papá se encarga. Recogida a las 13:30.",
      phoneMockup: {
        statusTime: "9:41",
        appTitle: "Viajes familiares",
        familyName: "Familia Martín",
        rideTitle: "Partido de fútbol",
        rideTime: "Hoy, 13:30 a 14:00",
        statusLabel: "Pendiente",
        pickupLabel: "Recogida",
        pickupPlace: "Colegio Jean Moulin",
        destinationLabel: "Destino",
        destinationPlace: "Estadio municipal",
        noteLabel: "Nota",
        noteText: "Llevar la bolsa de deporte",
        primaryAction: "Me encargo",
        secondaryAction: "No puedo",
      },
    },

    frictionCards: [
      {
        title: "Sin mensajes perdidos en el chat familiar",
        description:
          "Las horas, los puntos de recogida y las notas quedan en una sola ficha en lugar de perderse entre mensajes.",
      },
      {
        title: "Un solo conductor por viaje",
        description:
          "En cuanto un padre o madre acepta, todos ven quién conduce, sin reservas duplicadas.",
      },
      {
        title: "Llegada confirmada",
        description:
          "Cuando pasa la hora de llegada, el conductor confirma la entrega y el niño recibe una nota rápida.",
      },
    ],

    howItWorks: {
      heading: "Cómo funciona Famiro",
      subtitle:
        "Cuatro pasos tranquilos desde la solicitud de un niño hasta una llegada confirmada.",
      steps: [
        {
          number: "01",
          title: "Crea tu círculo familiar",
          description:
            "El primer padre o madre crea el grupo y comparte un código de 6 caracteres o un código QR, aprobando a cada miembro que se une.",
        },
        {
          number: "02",
          title: "El niño envía una solicitud",
          description:
            "Introduce la actividad, la fecha, las horas de recogida y llegada, las direcciones y una nota opcional.",
        },
        {
          number: "03",
          title: "El primer padre que acepta se encarga",
          description:
            "Cada cuidador recibe una notificación con botones. Si uno rechaza, la solicitud sigue abierta para los demás.",
        },
        {
          number: "04",
          title: "Recordatorios y control de llegada",
          description:
            "Recordatorios locales a 6 h, 3 h, 1 h y 15 min antes de la recogida, seguidos de una confirmación de entrega con un toque.",
        },
      ],
    },

    featuresBento: {
      heading: "Pensado para horarios familiares reales",
      subtitle:
        "Relevos claros, recordatorios en el dispositivo y un cierre cálido sin ruido.",
      householdCard: {
        title: "Para cada hogar",
        description:
          "Admite de 1 a N cuidadores: padres, madres, padrastros y abuelos, todos coordinados en una misma ficha de viaje.",
        chips: ["Mamá", "Papá · Conduce", "Padrastro", "Abuelo"],
      },
      remindersCard: {
        title: "Recordatorios locales de recogida",
        description:
          "Avisos útiles en el dispositivo antes de cada recogida para que nadie olvide nada en el ajetreo de la tarde.",
        reminders: ["-6 h", "-3 h", "-1 h", "-15 min"],
      },
      handoffCard: {
        title: "Relevo automático",
        description:
          "Si un cuidador rechaza, el otro recibe el aviso al instante y cualquiera puede asumir el viaje mientras siga abierto.",
        notification: "El otro padre no puede",
        action: "Me encargo",
      },
      warmNotesCard: {
        title: "Notas cálidas al final del viaje",
        description:
          "Cada viaje termina con una confirmación tranquilizadora y un agradecimiento sencillo para quien conduce.",
        status: "Entregado",
        note: "«¡Bien, gracias mamá! Te quiero.»",
      },
    },

    privacyBand: {
      heading: "Privado por diseño, nunca vigilancia",
      subtitle:
        "Famiro coordina viajes sin seguir la ubicación de nadie en segundo plano.",
      pillars: [
        {
          title: "Solo miembros aprobados por el creador",
          description:
            "Cada familiar que introduce tu código o escanea tu QR debe ser aprobado por el creador de la familia.",
        },
        {
          title: "Círculo privado cerrado",
          description:
            "Sin desconocidos, sin muros públicos y sin redes publicitarias de terceros.",
        },
        {
          title: "Sin GPS en segundo plano",
          description:
            "Sin historial de ubicación continuo y sin mapas ocultos. Eliminación de cuenta por cuenta propia en cualquier momento.",
        },
      ],
      privacyCta: "Leer nuestra política de privacidad",
      deleteAccountCta: "Eliminar tu cuenta",
    },

    faq: {
      heading: "Preguntas frecuentes",
      items: [
        {
          question: "¿Cuándo estará Famiro disponible en Android?",
          answer:
            "Famiro se lanza primero en Android a través de Google Play. Deja tu correo abajo para recibir una invitación en cuanto abra el acceso anticipado.",
        },
        {
          question: "¿Quién puede ver los viajes y las direcciones de mi familia?",
          answer:
            "Solo los miembros aprobados de tu círculo familiar privado pueden ver las solicitudes, las horas de recogida y las direcciones.",
        },
        {
          question:
            "¿Pueden los abuelos o padrastros unirse a la misma familia?",
          answer:
            "Sí. Famiro está pensado para 1 a N cuidadores, incluidos padres, madres, padrastros y abuelos, cada uno con su propia etiqueta.",
        },
        {
          question: "¿Famiro sigue la ubicación de mi hijo en directo?",
          answer:
            "No. Famiro no usa GPS en segundo plano ni seguimiento continuo de la ubicación. Los padres ven los detalles que introduce el niño, como la hora de recogida y las direcciones, y el conductor confirma la entrega.",
        },
        {
          question: "¿Cómo puedo eliminar mi cuenta y mis datos de Famiro?",
          answer:
            "Puedes eliminar tu cuenta en cualquier momento en la app de Android, en Perfil, o usar la página de eliminación web en /delete-account.",
        },
      ],
    },

    earlyAccess: {
      heading: "Simplifica los viajes de entre semana.",
      subtitle: "Deja tu correo para saber cuándo llega Famiro a Google Play.",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "madre@ejemplo.com",
      emailAriaLabel: "Correo electrónico para el acceso anticipado de Android",
      submitCta: "Avísame en Google Play",
      submittingLabel: "Enviando...",
      successMessage:
        "¡Gracias! Te avisaremos en cuanto Famiro abra en Google Play.",
      errorInvalidEmail: "Introduce un correo electrónico válido.",
      errorNetwork: "Algo salió mal. Inténtalo de nuevo.",
      privacyNote:
        "Sin spam. Un solo correo cuando abra el acceso anticipado.",
    },
  },

  privacy: {
    badge: "Privacidad por diseño",
    heading: "Política de privacidad de Famiro",
    lastUpdated: "Última actualización: 2 de diciembre de 2026",
    intro:
      "Famiro solo recopila la información mínima necesaria para coordinar viajes familiares privados.",
    dataSafetyHeading: "Resumen de Seguridad de los datos de Google Play",
    dataSafetyTableRegionLabel:
      "Tabla del resumen de Seguridad de los datos de Google Play, desplazamiento horizontal",
    dataSafetyColumns: ["Tipo de dato", "Qué incluye", "Cómo se usa"],
    dataSafetyRows: [
      {
        code: "USER_ACCOUNT",
        dataType: "Información de la cuenta",
        examples: "ID de usuario, pertenencia a la familia, etiqueta de padre o madre",
        purpose:
          "Se usa para iniciar sesión y coordinar la familia. Nunca se vende.",
      },
      {
        code: "NAME",
        dataType: "Nombre",
        examples: "Nombre visible y etiqueta elegidos por ti",
        purpose: "Se muestra solo dentro de tu círculo familiar privado aprobado.",
      },
      {
        code: "EMAIL",
        dataType: "Correo electrónico",
        examples: "Correo de la cuenta",
        purpose:
          "Se usa para iniciar sesión, recuperar la cuenta y enviar avisos de viaje.",
      },
      {
        code: "ADDRESS",
        dataType: "Dirección",
        examples:
          "Direcciones de recogida y destino introducidas por el usuario",
        purpose:
          "Se comparten solo con los miembros aprobados de tu círculo familiar.",
      },
      {
        code: "USER_GENERATED_CONTENT",
        dataType: "Detalles del viaje",
        examples: "Nombres de actividades, horas, coordenadas y notas",
        purpose: "Se usan para coordinar viajes dentro de tu círculo privado.",
      },
      {
        code: "DEVICE_ID",
        dataType: "Identificadores del dispositivo",
        examples: "Token de notificaciones de Firebase Cloud Messaging",
        purpose:
          "Se usa solo para enviar avisos de recogida y llegada.",
      },
    ],
    retentionSummary: {
      encryption:
        "Todos los datos familiares se cifran en tránsito con HTTPS y TLS.",
      noSale:
        "Sin redes publicitarias, sin venta de datos y sin perfilado de terceros.",
      retention:
        "La eliminación de la cuenta es inmediata en la app o en un plazo de 7 días tras una solicitud web verificada.",
    },
    neverCollectHeading: "Lo que nunca recopilamos",
    neverCollectItems: [
      "Sin GPS en segundo plano ni historial de ubicación continuo.",
      "Sin contactos, registros de llamadas ni acceso a la fototeca.",
      "Sin redes publicitarias, perfilado del comportamiento ni venta de datos a terceros.",
    ],
    legalSections: [
      {
        title: "1. Infraestructura y cifrado",
        body: "Famiro usa Google Firebase Authentication, Cloud Firestore y Firebase Cloud Messaging (FCM) para autenticar a los miembros de la familia, sincronizar las fichas de viaje en tiempo real y enviar avisos de recogida. Todos los datos se cifran en tránsito con HTTPS y TLS.",
      },
      {
        title: "2. Privacidad de los niños",
        body: "Los niños participan solo dentro de un círculo familiar privado, creado y aprobado por un padre, madre o tutor. Famiro no tiene perfiles públicos, descubrimiento social ni mensajería con desconocidos.",
      },
      {
        title: "3. Permisos en Android",
        body: "El acceso a la cámara se solicita solo cuando se escanea un código QR de invitación familiar. Los recordatorios exactos de recogida usan la programación de alarmas de Android, opcional, y los recordatorios estándar siguen funcionando si se rechaza ese permiso.",
      },
      {
        title: "4. Contacto",
        body: "Las preguntas sobre esta política o sobre los datos de tu familia pueden enviarse en cualquier momento a nuestra dirección de cumplimiento.",
      },
    ],
    contactEmail: "privacy@famiro.app",
    deleteCallout: {
      heading: "¿Necesitas eliminar tu cuenta o tus datos?",
      body: "Borra tu cuenta de Famiro al instante en la app o envía una solicitud de eliminación web en cualquier momento.",
      cta: "Ir a eliminar la cuenta",
    },
  },

  deleteAccount: {
    badge: "Borrado de datos de Google Play",
    heading: "Elimina tu cuenta y tus datos de Famiro",
    intro:
      "Puedes eliminar tu cuenta al instante dentro de la app Famiro para Android, o enviar una solicitud de eliminación web aquí abajo sin reinstalar la app.",
    option1: {
      label: "Opción 1 · Inmediata",
      heading: "Eliminar al instante en la app de Android",
      steps: [
        {
          title: "Abre Famiro en Android y toca Perfil",
          detail:
            "Disponible en la barra de navegación inferior para cuentas de padre, madre o niño.",
        },
        {
          title:
            "Baja hasta Privacidad y cuenta y toca Eliminar cuenta",
          detail:
            "Se encuentra en la sección Privacidad y cuenta, al final de los ajustes.",
        },
        {
          title: "Confirma la eliminación permanente",
          detail:
            "Elimina de inmediato tu acceso de Firebase Auth, tu perfil, tus tokens de notificación y tu pertenencia a la familia.",
        },
      ],
      guarantee:
        "La eliminación en la app surte efecto de inmediato, sin periodo de espera.",
    },
    option2: {
      label: "Opción 2 · Sin la app",
      heading: "Solicitar la eliminación en la web",
      emailLabel: "Correo electrónico registrado *",
      emailPlaceholder: "madre@ejemplo.com",
      familyNameLabel: "Nombre de la familia (opcional)",
      familyNamePlaceholder: "Familia Martín",
      roleLabel: "Rol (opcional)",
      roleOptions: {
        unspecified: "Elegir rol",
        parent: "Padre, madre o cuidador",
        child: "Niño",
      },
      confirmCheckboxLabel:
        "Entiendo que esto elimina de forma permanente mi cuenta de Famiro y mis datos personales de los servidores.",
      submitCta: "Solicitar la eliminación permanente de la cuenta",
      submittingLabel: "Enviando la solicitud...",
      successMessage:
        "Correo de verificación enviado. Confirma el enlace en tu bandeja de entrada para completar el borrado.",
      timelineNote:
        "Enviamos un correo de verificación y completamos el borrado en un plazo de 7 días.",
      validationErrors: {
        email: "Introduce un correo electrónico válido.",
        consent:
          "Confirma que entiendes que esto elimina tu cuenta de forma permanente.",
        network: "Algo salió mal. Inténtalo de nuevo.",
      },
    },
    breakdown: {
      heading: "Qué se elimina",
      columns: ["Categoría de datos", "Efecto del borrado"],
      permanentlyDeletedRows: [
        {
          category: "Cuenta",
          behavior:
            "Se borran tu cuenta de Firebase Auth y tu correo, tu nombre visible, tu etiqueta y tu ID de usuario.",
        },
        {
          category: "Dispositivo y notificaciones",
          behavior:
            "Se eliminan los tokens de notificación FCM, así que el dispositivo deja de recibir avisos de viaje.",
        },
        {
          category: "Familia e historial de viajes",
          behavior:
            "Se retiran la pertenencia a la familia y el historial personal de viajes creados solo por esta cuenta.",
        },
      ],
      creatorNoteHeading: "Nota para los creadores de familia",
      creatorNoteBody:
        "Si eres el último padre o madre del círculo familiar, eliminar tu cuenta cierra el círculo y borra sus viajes guardados.",
    },
  },

  terms: {
    badge: "Condiciones de uso",
    heading: "Condiciones de uso de Famiro",
    lastUpdated: "Última actualización: 2 de diciembre de 2026",
    intro:
      "Estas condiciones explican las reglas para usar Famiro en Android. Al unirte a un círculo familiar o usar la app, las aceptas.",
    sections: [
      {
        title: "1. Elegibilidad y círculo cerrado",
        body: "Famiro está pensado para padres, madres, tutores y cuidadores que coordinan viajes de niños dentro de un círculo familiar privado. El creador de la familia aprueba a cada miembro que se une con un código o una invitación QR. Debes tener al menos 18 años para crear un círculo familiar.",
      },
      {
        title: "2. Uso familiar aceptable",
        body: "Usa Famiro solo para organizar viajes de niños que estén a tu cargo. No compartas invitaciones con desconocidos, no te hagas pasar por otro cuidador y no uses la app para acosar o vigilar a nadie.",
      },
      {
        title: "3. Coordinación de viajes",
        body: "Famiro ayuda a las familias a coordinar quién conduce y cuándo se entrega a un niño. El servicio no ofrece transporte, no verifica a los conductores y no sustituye tu propio criterio sobre quién puede cuidar de un niño.",
      },
      {
        title: "4. Cierre de la cuenta",
        body: "Puedes eliminar tu cuenta en cualquier momento desde Perfil en la app de Android o desde la página de eliminación web. Podemos suspender cuentas que incumplan estas condiciones o pongan a un niño en riesgo.",
      },
      {
        title: "5. Contacto",
        body: "Las preguntas sobre estas condiciones pueden enviarse en cualquier momento a support@famiro.app.",
      },
    ],
  },

  notFound: {
    codeLabel: "404",
    heading: "Esta página se perdió",
    body: "La página que buscas no está aquí. Vuelve al inicio o abre las páginas que más usan las familias y los revisores de Google Play.",
    backHomeCta: "Volver al inicio",
    privacyLink: "Política de privacidad",
    deleteAccountLink: "Eliminar cuenta",
  },

  error: {
    heading: "Algo ha fallado",
    body: "La página no terminó de cargarse. Al recargarla suele volver.",
    reloadCta: "Recargar la página",
  },
}
