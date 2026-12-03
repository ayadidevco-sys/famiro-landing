import type { TranslationSchema } from '../types'

export const pt: TranslationSchema = {
  meta: {
    home: {
      title: "Famiro: cada trajeto assumido. Cada chegada confirmada.",
      description:
        "A Famiro coordena viagens em família no Android. As crianças enviam um pedido, um dos pais assume e cada chegada é confirmada. Junte-se à lista de acesso antecipado do Google Play.",
    },
    privacy: {
      title: "Política de privacidade e segurança de dados da Famiro",
      description:
        "Saiba como a Famiro protege os dados da família: o resumo de Segurança dos dados do Google Play, sem GPS em segundo plano, sem anúncios e passos claros para eliminar a conta.",
    },
    deleteAccount: {
      title: "Elimine a sua conta e os dados da Famiro",
      description:
        "Elimine a sua conta Famiro de imediato na aplicação Android ou envie um pedido de eliminação na web. O apagamento fica concluído em 7 dias.",
    },
    terms: {
      title: "Termos de utilização da Famiro",
      description:
        "As regras de utilização da Famiro no Android: círculo familiar, uso familiar aceitável, coordenação de viagens, encerramento de conta e contacto.",
    },
    notFound: {
      title: "Página não encontrada | Famiro",
      description:
        "Esta página não faz parte da Famiro. Volte ao início ou abra as páginas de privacidade e eliminação de conta.",
    },
  },

  nav: {
    brandAriaLabel: "Início da Famiro",
    primaryNavLabel: "Navegação principal",
    mobileNavLabel: "Navegação móvel",
    footerNavLabel: "Navegação do rodapé",
    legalNavLabel: "Links legais",
    skipToContent: "Ir para o conteúdo",
    howItWorks: "Como funciona",
    features: "Funcionalidades",
    privacy: "Privacidade",
    faq: "Perguntas",
    earlyAccessCta: "Acesso antecipado",
    languageLabel: "Idioma",
    themeToggleLight: "Mudar para o modo claro",
    themeToggleDark: "Mudar para o modo escuro",
    openMenuLabel: "Abrir o menu de navegação",
    closeMenuLabel: "Fechar o menu de navegação",
  },

  footer: {
    tagline: "Coordenação tranquila para cada viagem em família.",
    privacyLink: "Política de privacidade",
    deleteAccountLink: "Eliminar conta",
    termsLink: "Termos",
    contactLabel: "Contacto",
    languageSectionLabel: "Idioma",
    copyright: "© 2026 Famiro",
  },

  home: {
    hero: {
      badge: "Viagens em família privadas no Android",
      headline: "Cada trajeto assumido. Cada chegada confirmada.",
      subheadline:
        "As crianças enviam um pedido com a hora e os locais. Um dos pais assume com um toque, recebe lembretes automáticos e confirma quando a criança é entregue.",
      primaryCta: "Entrar no acesso antecipado Android",
      secondaryCta: "Ver como funciona",
      quietFacts: [
        "Círculo familiar aprovado pelo criador",
        "Sem GPS em segundo plano",
        "De 1 a N cuidadores",
      ],
      floatingConfirmPill: "O pai trata disso. Recolha às 13:30.",
      phoneMockup: {
        statusTime: "9:41",
        appTitle: "Viagens em família",
        familyName: "Família Martin",
        rideTitle: "Jogo de futebol",
        rideTime: "Hoje, 13:30 às 14:00",
        statusLabel: "Pendente",
        pickupLabel: "Recolha",
        pickupPlace: "Escola Jean Moulin",
        destinationLabel: "Destino",
        destinationPlace: "Estádio municipal",
        noteLabel: "Nota",
        noteText: "Levar o saco de desporto",
        primaryAction: "Eu trato disso",
        secondaryAction: "Não posso",
      },
    },

    frictionCards: [
      {
        title: "Sem mensagens perdidas no chat da família",
        description:
          "As horas, os locais de recolha e as notas ficam num único cartão em vez de se perderem entre mensagens.",
      },
      {
        title: "Um único condutor por viagem",
        description:
          "Assim que um dos pais aceita, todos veem quem conduz, sem reservas duplicadas.",
      },
      {
        title: "Entrega confirmada",
        description:
          "Quando passa a hora de chegada, o condutor confirma a entrega e a criança recebe uma nota rápida.",
      },
    ],

    howItWorks: {
      heading: "Como funciona a Famiro",
      subtitle:
        "Quatro passos simples desde o pedido da criança até à chegada confirmada.",
      steps: [
        {
          number: "01",
          title: "Crie o seu círculo familiar",
          description:
            "O primeiro pai ou mãe cria o grupo e partilha um código de 6 caracteres ou um código QR, aprovando cada membro que entra.",
        },
        {
          number: "02",
          title: "A criança envia um pedido",
          description:
            "Indique a atividade, a data, as horas de recolha e chegada, os endereços e uma nota opcional.",
        },
        {
          number: "03",
          title: "O primeiro pai que aceita assume",
          description:
            "Cada cuidador recebe uma notificação com botões. Se um recusar, o pedido continua aberto para os outros.",
        },
        {
          number: "04",
          title: "Lembretes e confirmação de chegada",
          description:
            "Lembretes locais a 6 h, 3 h, 1 h e 15 min antes da recolha, seguidos de uma confirmação de entrega com um toque.",
        },
      ],
    },

    featuresBento: {
      heading: "Pensado para horários familiares reais",
      subtitle:
        "Passagens claras, lembretes no dispositivo e um fecho caloroso, sem ruído.",
      householdCard: {
        title: "Para cada casa",
        description:
          "Suporta de 1 a N cuidadores: pais, mães, padrastos e avós, todos coordenados num único cartão de viagem.",
        chips: ["Mãe", "Pai · A conduzir", "Padrasto", "Avô"],
      },
      remindersCard: {
        title: "Lembretes locais de recolha",
        description:
          "Avisos úteis no dispositivo antes de cada recolha para ninguém se esquecer no corre-corre da tarde.",
        reminders: ["-6 h", "-3 h", "-1 h", "-15 min"],
      },
      handoffCard: {
        title: "Passagem automática",
        description:
          "Se um cuidador recusar, o outro é avisado de imediato e qualquer um pode assumir enquanto a viagem estiver aberta.",
        notification: "O outro pai não pode",
        action: "Eu trato disso",
      },
      warmNotesCard: {
        title: "Notas calorosas no fim da viagem",
        description:
          "Cada viagem termina com uma confirmação tranquilizadora e um obrigado simples para quem conduz.",
        status: "Entregue",
        note: "«Boa, obrigado mãe! Gosto de ti.»",
      },
    },

    privacyBand: {
      heading: "Privado por conceção, nunca vigilância",
      subtitle:
        "A Famiro coordena viagens sem seguir a localização de ninguém em segundo plano.",
      pillars: [
        {
          title: "Apenas membros aprovados pelo criador",
          description:
            "Cada familiar que introduz o seu código ou lê o seu QR tem de ser aprovado pelo criador da família.",
        },
        {
          title: "Círculo privado fechado",
          description:
            "Sem estranhos, sem feeds públicos e sem redes publicitárias de terceiros.",
        },
        {
          title: "Sem GPS em segundo plano",
          description:
            "Sem histórico de localização contínuo e sem mapas escondidos. Eliminação de conta autónoma a qualquer momento.",
        },
      ],
      privacyCta: "Ler a nossa política de privacidade",
      deleteAccountCta: "Eliminar a sua conta",
    },

    faq: {
      heading: "Perguntas frequentes",
      items: [
        {
          question: "Quando chega a Famiro ao Android?",
          answer:
            "A Famiro chega primeiro ao Android através do Google Play. Deixe o seu e-mail abaixo para receber um convite assim que o acesso antecipado abrir.",
        },
        {
          question: "Quem pode ver as viagens e os endereços da minha família?",
          answer:
            "Apenas os membros aprovados do seu círculo familiar privado podem ver os pedidos, as horas de recolha e os endereços.",
        },
        {
          question: "Os avós ou padrastos podem entrar na mesma família?",
          answer:
            "Sim. A Famiro foi pensada para 1 a N cuidadores, incluindo pais, mães, padrastos e avós, cada um com a sua designação.",
        },
        {
          question: "A Famiro segue a localização do meu filho em direto?",
          answer:
            "Não. A Famiro não usa GPS em segundo plano nem seguimento contínuo da localização. Os pais veem os detalhes indicados pela criança, como a hora de recolha e os endereços, e o condutor confirma a entrega.",
        },
        {
          question: "Como posso eliminar a minha conta e os meus dados da Famiro?",
          answer:
            "Pode eliminar a sua conta a qualquer momento na aplicação Android, em Perfil, ou usar a página de eliminação na web em /delete-account.",
        },
      ],
    },

    earlyAccess: {
      heading: "Simplifique as viagens da semana.",
      subtitle: "Deixe o seu e-mail para saber quando a Famiro chega ao Google Play.",
      emailLabel: "Endereço de e-mail",
      emailPlaceholder: "mae@exemplo.com",
      emailAriaLabel: "Endereço de e-mail para o acesso antecipado Android",
      submitCta: "Avisem-me no Google Play",
      submittingLabel: "A enviar...",
      successMessage:
        "Obrigado! Vamos avisar assim que a Famiro abrir no Google Play.",
      errorInvalidEmail: "Introduza um endereço de e-mail válido.",
      errorNetwork: "Algo falhou. Tente novamente.",
      privacyNote:
        "Sem spam. Um único e-mail quando o acesso antecipado abrir.",
    },
  },

  privacy: {
    badge: "Privacidade desde a conceção",
    heading: "Política de privacidade da Famiro",
    lastUpdated: "Última atualização: 2 de dezembro de 2026",
    intro:
      "A Famiro recolhe apenas a informação mínima necessária para coordenar viagens familiares privadas.",
    dataSafetyHeading: "Resumo de Segurança dos dados do Google Play",
    dataSafetyTableRegionLabel:
      "Tabela do resumo de Segurança dos dados do Google Play, deslocamento horizontal",
    dataSafetyColumns: ["Tipo de dado", "O que inclui", "Como é usado"],
    dataSafetyRows: [
      {
        code: "USER_ACCOUNT",
        dataType: "Informações da conta",
        examples:
          "ID de utilizador, pertença à família, designação de pai ou mãe",
        purpose:
          "Usado para iniciar sessão e coordenar a família. Nunca é vendido.",
      },
      {
        code: "NAME",
        dataType: "Nome",
        examples: "Nome apresentado e designação escolhidos por si",
        purpose:
          "Mostrado apenas no seu círculo familiar privado aprovado.",
      },
      {
        code: "EMAIL",
        dataType: "Endereço de e-mail",
        examples: "E-mail da conta",
        purpose:
          "Usado para iniciar sessão, recuperar a conta e enviar avisos de viagem.",
      },
      {
        code: "ADDRESS",
        dataType: "Endereço",
        examples:
          "Endereços de recolha e destino indicados pelo utilizador",
        purpose:
          "Partilhados apenas com os membros aprovados do seu círculo familiar.",
      },
      {
        code: "USER_GENERATED_CONTENT",
        dataType: "Detalhes da viagem",
        examples: "Nomes de atividades, horas, coordenadas e notas",
        purpose: "Usados para coordenar viagens dentro do seu círculo privado.",
      },
      {
        code: "DEVICE_ID",
        dataType: "Identificadores do dispositivo",
        examples: "Token de notificações do Firebase Cloud Messaging",
        purpose:
          "Usado apenas para enviar avisos de recolha e chegada.",
      },
    ],
    retentionSummary: {
      encryption:
        "Todos os dados familiares são cifrados em trânsito com HTTPS e TLS.",
      noSale:
        "Sem redes publicitárias, sem venda de dados e sem criação de perfis por terceiros.",
      retention:
        "A eliminação da conta é imediata na aplicação, ou em 7 dias após um pedido web verificado.",
    },
    neverCollectHeading: "O que nunca recolhemos",
    neverCollectItems: [
      "Sem GPS em segundo plano nem histórico de localização contínuo.",
      "Sem contactos, registos de chamadas ou acesso à fototeca.",
      "Sem redes publicitárias, criação de perfis de comportamento ou venda de dados a terceiros.",
    ],
    legalSections: [
      {
        title: "1. Infraestrutura e cifra",
        body: "A Famiro usa Google Firebase Authentication, Cloud Firestore e Firebase Cloud Messaging (FCM) para autenticar os membros da família, sincronizar os cartões de viagem em tempo real e enviar avisos de recolha. Todos os dados são cifrados em trânsito com HTTPS e TLS.",
      },
      {
        title: "2. Privacidade das crianças",
        body: "As crianças participam apenas dentro de um círculo familiar privado, criado e aprovado por um pai, mãe ou tutor. A Famiro não tem perfis públicos, descoberta social nem mensagens com estranhos.",
      },
      {
        title: "3. Permissões no Android",
        body: "O acesso à câmara é pedido apenas ao ler um código QR de convite familiar. Os lembretes exatos de recolha usam o agendamento de alarmes do Android, opcional, e os lembretes padrão continuam a funcionar se essa permissão for recusada.",
      },
      {
        title: "4. Contacto",
        body: "As perguntas sobre esta política ou sobre os dados da sua família podem ser enviadas a qualquer momento para o nosso endereço de conformidade.",
      },
    ],
    contactEmail: "privacy@famiro.app",
    deleteCallout: {
      heading: "Precisa de eliminar a sua conta ou os seus dados?",
      body: "Apague a sua conta Famiro de imediato na aplicação ou envie um pedido de eliminação na web a qualquer momento.",
      cta: "Ir para eliminar a conta",
    },
  },

  deleteAccount: {
    badge: "Apagamento de dados do Google Play",
    heading: "Elimine a sua conta e os dados da Famiro",
    intro:
      "Pode eliminar a sua conta de imediato na aplicação Famiro para Android, ou enviar aqui abaixo um pedido de eliminação na web sem reinstalar a aplicação.",
    option1: {
      label: "Opção 1 · Imediata",
      heading: "Eliminar de imediato na aplicação Android",
      steps: [
        {
          title: "Abra a Famiro no Android e toque em Perfil",
          detail:
            "Disponível na barra de navegação inferior para contas de pai, mãe ou criança.",
        },
        {
          title:
            "Desça até Privacidade e conta e toque em Eliminar conta",
          detail:
            "Fica na secção Privacidade e conta, no fundo das definições.",
        },
        {
          title: "Confirme a eliminação permanente",
          detail:
            "Remove de imediato o seu acesso Firebase Auth, perfil, tokens de notificação e pertença à família.",
        },
      ],
      guarantee:
        "A eliminação na aplicação tem efeito imediato, sem período de espera.",
    },
    option2: {
      label: "Opção 2 · Sem a aplicação",
      heading: "Pedir eliminação na web",
      emailLabel: "Endereço de e-mail registado *",
      emailPlaceholder: "mae@exemplo.com",
      familyNameLabel: "Nome da família (opcional)",
      familyNamePlaceholder: "Família Martin",
      roleLabel: "Função (opcional)",
      roleOptions: {
        unspecified: "Escolher função",
        parent: "Pai, mãe ou cuidador",
        child: "Criança",
      },
      confirmCheckboxLabel:
        "Compreendo que isto elimina permanentemente a minha conta Famiro e os dados pessoais dos servidores.",
      submitCta: "Pedir eliminação permanente da conta",
      submittingLabel: "A enviar o pedido...",
      successMessage:
        "E-mail de verificação enviado. Confirme a ligação na sua caixa de entrada para concluir o apagamento.",
      timelineNote:
        "Enviamos um e-mail de verificação e concluímos o apagamento em 7 dias.",
      validationErrors: {
        email: "Introduza um endereço de e-mail válido.",
        consent:
          "Confirme que compreende que isto elimina a sua conta permanentemente.",
        network: "Algo falhou. Tente novamente.",
      },
    },
    breakdown: {
      heading: "O que é eliminado",
      columns: ["Categoria de dados", "Efeito da eliminação"],
      permanentlyDeletedRows: [
        {
          category: "Conta",
          behavior:
            "A sua conta Firebase Auth e e-mail, nome apresentado, designação e ID de utilizador são apagados.",
        },
        {
          category: "Dispositivo e notificações",
          behavior:
            "Os tokens de notificação FCM são eliminados, pelo que o dispositivo deixa de receber avisos de viagem.",
        },
        {
          category: "Família e histórico de viagens",
          behavior:
            "A pertença à família e o histórico pessoal de viagens criados apenas por esta conta são removidos.",
        },
      ],
      creatorNoteHeading: "Nota para criadores de família",
      creatorNoteBody:
        "Se for o último pai ou mãe do círculo familiar, eliminar a sua conta fecha o círculo e apaga as viagens guardadas.",
    },
  },

  terms: {
    badge: "Termos de utilização",
    heading: "Termos de utilização da Famiro",
    lastUpdated: "Última atualização: 2 de dezembro de 2026",
    intro:
      "Estes termos explicam as regras de utilização da Famiro no Android. Ao entrar num círculo familiar ou ao usar a aplicação, aceita-os.",
    sections: [
      {
        title: "1. Elegibilidade e círculo fechado",
        body: "A Famiro foi criada para pais, mães, tutores e cuidadores que coordenam viagens de crianças num círculo familiar privado. O criador da família aprova cada membro que entra com um código ou convite QR. É preciso ter pelo menos 18 anos para criar um círculo familiar.",
      },
      {
        title: "2. Uso familiar aceitável",
        body: "Use a Famiro apenas para organizar viagens das crianças de quem cuida. Não partilhe convites com estranhos, não se faça passar por outro cuidador e não use a aplicação para assediar ou vigiar ninguém.",
      },
      {
        title: "3. Coordenação de viagens",
        body: "A Famiro ajuda as famílias a coordenar quem conduz e quando uma criança é entregue. O serviço não fornece transporte, não verifica condutores e não substitui o seu próprio critério sobre quem pode cuidar de uma criança.",
      },
      {
        title: "4. Encerramento da conta",
        body: "Pode eliminar a sua conta a qualquer momento em Perfil na aplicação Android ou na página de eliminação na web. Podemos suspender contas que violem estes termos ou coloquem uma criança em risco.",
      },
      {
        title: "5. Contacto",
        body: "As perguntas sobre estes termos podem ser enviadas a qualquer momento para support@famiro.app.",
      },
    ],
  },

  notFound: {
    codeLabel: "404",
    heading: "Esta página perdeu-se",
    body: "A página que procura não está aqui. Volte ao início ou abra as páginas mais usadas pelas famílias e pelos revisores do Google Play.",
    backHomeCta: "Voltar ao início",
    privacyLink: "Política de privacidade",
    deleteAccountLink: "Eliminar conta",
  },

  error: {
    heading: "Algo falhou",
    body: "A página não terminou de carregar. Recarregar costuma resolvê-lo.",
    reloadCta: "Recarregar a página",
  },
}
