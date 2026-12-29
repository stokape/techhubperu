// ============================================================
// Soluciones empresariales — textos de /empresas y de cada servicio.
// Agregar un servicio acá crea su página (/empresas/<slug>), su tarjeta,
// su link en el footer, su opción en el formulario y su URL en el sitemap.
// ============================================================

export type ServiceArea = {
  title: string;
  description?: string;
  items: string[];
};

export type ServiceBlock = {
  title: string;
  description: string;
};

export type EnterpriseService = {
  slug: string;
  name: string;
  heading: string;
  tagline: string;
  /** Resumen para la tarjeta de /empresas. */
  summary: string;
  /** "Qué obtienes" en la tabla comparativa. */
  offer: string;
  metaDescription: string;
  intro: string[];
  steps?: { title: string; items: ServiceBlock[] };
  areas: ServiceArea[];
  modalities?: { title: string; items: ServiceBlock[] };
  deliverables?: string[];
  audience?: string[];
  note?: { title: string; text: string };
};

export const enterpriseServices: EnterpriseService[] = [
  {
    slug: "consultoria",
    name: "Consultoría",
    heading: "Consultoría empresarial y operativa",
    tagline: "Identificamos oportunidades. Diseñamos soluciones. Mejoramos procesos.",
    summary: "Evaluamos, analizamos y mejoramos los procesos técnicos, administrativos y operativos de tu empresa.",
    offer: "Conocimiento especializado para resolver problemas y mejorar procesos.",
    metaDescription:
      "Consultoría técnica, administrativa y operativa para empresas de telecomunicaciones en Perú: procesos HFC y FTTH, costos, personal e indicadores.",
    intro: [
      "Una operación eficiente necesita tanto capacidad técnica como una administración organizada.",
      "En TechHub Perú ofrecemos servicios de consultoría para evaluar, analizar y mejorar los procesos técnicos, administrativos y operativos de las empresas.",
    ],
    areas: [
      {
        title: "Consultoría técnica",
        description:
          "Orientada a evaluar y mejorar los procesos relacionados con la prestación de servicios de telecomunicaciones.",
        items: [
          "Evaluación de procesos de instalación y mantenimiento HFC.",
          "Evaluación de procesos FTTH y fibra óptica.",
          "Análisis de fallas técnicas, reincidencias y garantías.",
          "Evaluación de procedimientos de diagnóstico y solución de averías.",
          "Optimización de procesos de Home Networking y Wi-Fi.",
          "Revisión de procedimientos técnicos y protocolos de trabajo.",
          "Diseño de planes de mejora de calidad técnica.",
          "Estandarización de actividades operativas.",
        ],
      },
      {
        title: "Consultoría administrativa",
        description:
          "Una operación técnicamente competente también necesita una administración eficiente. Evaluamos los procesos administrativos que intervienen en la gestión empresarial y en el soporte de las operaciones.",
        items: [
          "Evaluación de procesos administrativos y organizacionales.",
          "Análisis de estructura organizativa y distribución de responsabilidades.",
          "Revisión de procesos de contratación, asignación y control de personal.",
          "Evaluación de control de asistencia, productividad y cumplimiento de jornadas.",
          "Análisis de costos operativos y estructura de gastos.",
          "Evaluación de control de herramientas, equipos e inventarios.",
          "Revisión de procesos de programación y asignación de órdenes de trabajo.",
          "Evaluación de gestión documental y trazabilidad de servicios.",
          "Análisis de procesos de facturación, valorización y liquidación de servicios.",
          "Diseño de indicadores de gestión administrativa y operativa.",
        ],
      },
      {
        // TODO: propuesta de redacción pendiente de aprobación por TechHub Perú
        // (el documento de contenido anuncia esta línea pero no la desarrolla).
        title: "Consultoría operativa",
        description:
          "Orientada a mejorar la forma en que se planifican, ejecutan y controlan las operaciones de campo.",
        items: [
          "Análisis de la planificación y distribución de la carga de trabajo.",
          "Evaluación de tiempos de atención y resolución.",
          "Análisis de productividad por técnico y cuadrilla.",
          "Revisión de la coordinación entre campo, almacén y áreas administrativas.",
          "Análisis de causas de reprogramaciones y visitas repetidas.",
          "Evaluación del uso de recursos en campo.",
          "Definición de rutinas de seguimiento y control operativo.",
          "Diseño de planes de mejora operativa.",
        ],
      },
    ],
    deliverables: [
      "Diagnóstico de la situación actual.",
      "Identificación de problemas y oportunidades de mejora.",
      "Análisis de causas.",
      "Informe de resultados.",
      "Recomendaciones técnicas y administrativas.",
      "Propuesta de procedimientos y protocolos.",
      "Plan de mejora con actividades y prioridades.",
    ],
    note: {
      title: "Nuestro enfoque",
      text: "Soluciones aplicables a la realidad de cada empresa, considerando su estructura, recursos y objetivos.",
    },
  },
  {
    slug: "auditoria",
    name: "Auditoría",
    heading: "Auditoría técnica, administrativa y operativa",
    tagline: "Evaluamos tus procesos para conocer qué está funcionando y qué necesita mejorar.",
    summary: "Una visión objetiva de tus procesos: hallazgos, desviaciones y un plan de acción propuesto.",
    offer: "Una evaluación independiente para conocer el estado de sus procesos.",
    metaDescription:
      "Auditoría técnica, administrativa y operativa para empresas de telecomunicaciones en Perú: calidad de instalaciones, procesos internos y productividad.",
    intro: [
      "La auditoría permite obtener una visión objetiva del estado de los procesos de una organización, identificar desviaciones y evaluar si las actividades se desarrollan de acuerdo con los procedimientos y criterios establecidos.",
      "En TechHub Perú realizamos evaluaciones técnicas, administrativas y operativas, adaptadas a las características y necesidades de cada empresa.",
    ],
    areas: [
      {
        title: "Auditoría técnica",
        description:
          "Evaluamos la calidad y ejecución de las actividades relacionadas con los servicios de telecomunicaciones.",
        items: [
          "Instalaciones HFC e instalaciones FTTH.",
          "Mantenimiento preventivo y correctivo.",
          "Diagnóstico y solución de averías.",
          "Calidad de instalaciones y conexiones.",
          "Home Networking y redes Wi-Fi.",
          "Procedimientos de trabajo en campo.",
          "Uso de herramientas y equipos.",
          "Cumplimiento de procedimientos técnicos.",
          "Calidad del servicio entregado al cliente.",
        ],
      },
      {
        title: "Auditoría administrativa",
        description:
          "Evaluamos los procesos internos que permiten planificar, organizar, controlar y administrar los recursos de una empresa.",
        items: [
          "Organización y distribución de funciones.",
          "Gestión y control de personal.",
          "Administración de recursos y materiales.",
          "Control de inventarios y herramientas.",
          "Programación y seguimiento de actividades.",
          "Gestión de órdenes de trabajo.",
          "Control de documentación y registros.",
          "Procesos de valorización y facturación.",
          "Seguimiento de indicadores de gestión.",
          "Control de productividad y costos operativos.",
        ],
      },
      {
        title: "Auditoría operativa",
        description:
          "Analizamos la relación entre los recursos utilizados, las actividades ejecutadas y los resultados obtenidos.",
        items: [
          "Productividad por técnico y cuadrilla.",
          "Cumplimiento de indicadores de desempeño.",
          "Reincidencias y garantías.",
          "Tiempos de atención y resolución.",
          "Calidad de los trabajos ejecutados.",
          "Eficiencia en la asignación de recursos.",
          "Coordinación entre áreas administrativas y operativas.",
        ],
      },
    ],
    deliverables: [
      "Evaluación del alcance contratado.",
      "Identificación de hallazgos.",
      "Clasificación de observaciones según su criticidad.",
      "Análisis de desviaciones.",
      "Informe de auditoría.",
      "Recomendaciones correctivas y preventivas.",
      "Plan de acción propuesto.",
    ],
    note: {
      title: "Delimitación del servicio",
      text: "Las auditorías de TechHub son evaluaciones independientes dentro del alcance contratado. No constituyen certificaciones oficiales, auditorías financieras reguladas ni dictámenes legales.",
    },
  },
  {
    slug: "supervision",
    name: "Supervisión",
    heading: "Supervisión técnica y operativa",
    tagline: "Presencia en campo. Control de calidad. Seguimiento de resultados.",
    summary: "Profesionales en campo para verificar la ejecución y detectar desviaciones: puntual, por jornada o permanente.",
    offer: "Presencia y seguimiento para verificar la ejecución de actividades.",
    metaDescription:
      "Supervisión de campo y operativa para empresas de telecomunicaciones en Perú: instalaciones HFC y FTTH, cuadrillas y órdenes de trabajo.",
    intro: [
      "La calidad de una operación depende de lo que sucede realmente en campo. En TechHub Perú ofrecemos servicios de supervisión técnica y operativa mediante profesionales asignados a actividades específicas o intervenciones puntuales.",
      "Nuestro objetivo es contribuir al cumplimiento de los procedimientos, mejorar la calidad de ejecución y detectar oportunamente desviaciones que puedan afectar la operación.",
    ],
    areas: [
      {
        title: "Supervisión de campo",
        items: [
          "Supervisión de instalaciones HFC y FTTH.",
          "Supervisión de mantenimiento y atención de averías.",
          "Acompañamiento técnico a cuadrillas.",
          "Verificación de procedimientos de trabajo.",
          "Evaluación de calidad de instalaciones.",
          "Seguimiento de actividades programadas.",
          "Identificación de fallas y oportunidades de mejora.",
          "Verificación del cumplimiento de criterios operativos establecidos por el cliente.",
        ],
      },
      {
        title: "Supervisión operativa",
        items: [
          "Seguimiento de productividad de cuadrillas.",
          "Control de cumplimiento de actividades.",
          "Seguimiento de órdenes de trabajo.",
          "Verificación de registros y evidencias.",
          "Identificación de desviaciones operativas.",
          "Reportes de desempeño.",
          "Coordinación y seguimiento de acciones correctivas.",
        ],
      },
    ],
    modalities: {
      title: "Modalidades de servicio",
      items: [
        {
          title: "Supervisión puntual",
          description: "Intervenciones específicas para verificar actividades o evaluar la calidad de trabajos ejecutados.",
        },
        {
          title: "Supervisión por jornada",
          description: "Asignación de un profesional durante una jornada de trabajo.",
        },
        {
          title: "Supervisión permanente",
          description:
            "Asignación de profesionales para acompañamiento y seguimiento continuo de una operación, de acuerdo con el alcance y las condiciones contractuales.",
        },
      ],
    },
    deliverables: [
      "Supervisión de actividades.",
      "Reportes de campo.",
      "Registro de observaciones.",
      "Evidencias de ejecución.",
      "Identificación de incumplimientos.",
      "Recomendaciones de mejora.",
      "Seguimiento de acciones correctivas, según el servicio contratado.",
    ],
  },
  {
    slug: "techhub-performance",
    name: "TechHub Performance",
    heading: "TechHub Performance",
    tagline: "De la evaluación a la mejora del desempeño operativo.",
    summary: "Programa integral para identificar brechas, evaluar a tus técnicos y fortalecer sus competencias.",
    offer: "Un programa integral para evaluar y fortalecer el desempeño.",
    metaDescription:
      "Programa integral de diagnóstico, evaluación de competencias y capacitación para equipos técnicos de telecomunicaciones en Perú.",
    intro: [
      "TechHub Performance es nuestro programa integral orientado a fortalecer las competencias del personal y mejorar el desempeño de las operaciones de telecomunicaciones.",
      "Está diseñado para empresas que necesitan identificar brechas de conocimiento, evaluar las capacidades de sus técnicos y desarrollar acciones concretas para mejorar la calidad del servicio.",
    ],
    steps: {
      title: "Etapas del programa",
      items: [
        {
          title: "Diagnóstico",
          description:
            "Evaluamos la situación de la operación y recopilamos información para identificar las principales oportunidades de mejora.",
        },
        {
          title: "Evaluación de competencias",
          description:
            "Evaluamos los conocimientos y habilidades del personal mediante instrumentos teóricos y prácticos, de acuerdo con el alcance del programa.",
        },
        {
          title: "Plan de fortalecimiento",
          description: "Diseñamos un programa de capacitación enfocado en las brechas identificadas.",
        },
        {
          title: "Capacitación y entrenamiento",
          description:
            "Desarrollamos actividades teórico-prácticas orientadas a fortalecer las competencias técnicas y operativas.",
        },
        {
          title: "Seguimiento",
          description: "Evaluamos los avances y generamos información para identificar oportunidades adicionales de mejora.",
        },
      ],
    },
    areas: [
      {
        title: "Áreas de evaluación y fortalecimiento",
        items: [
          "Atención al cliente.",
          "Procedimientos y aplicativos operativos.",
          "Seguridad en el trabajo.",
          "HFC.",
          "FTTH y fibra óptica.",
          "Home Networking.",
          "Redes Wi-Fi.",
          "Diagnóstico y solución de averías.",
          "Calidad de instalaciones y mantenimiento.",
        ],
      },
    ],
    audience: [
      "Empresas contratistas de telecomunicaciones.",
      "Operadores de telecomunicaciones.",
      "Empresas con equipos técnicos propios.",
      "Organizaciones que buscan mejorar la calidad de sus operaciones.",
    ],
    note: {
      title: "Objetivo",
      text: "Contribuir al desarrollo de equipos de trabajo más competentes y operaciones más eficientes.",
    },
  },
];

// Quinta fila de la tabla comparativa: no tiene página propia, vive en /empresas#capacitacion.
export const trainingOffer = {
  name: "Capacitación",
  offer: "Desarrollo de competencias del personal.",
  href: "/empresas#capacitacion",
} as const;

export const enterpriseReasons: ServiceBlock[] = [
  {
    title: "Experiencia en telecomunicaciones",
    description: "Conocemos los procesos, las exigencias y los desafíos de las operaciones de telecomunicaciones.",
  },
  {
    title: "Visión integral",
    description:
      "No analizamos únicamente el trabajo técnico. También consideramos los procesos administrativos y operativos que influyen en los resultados.",
  },
  {
    title: "Soluciones aplicables",
    description:
      "Diseñamos propuestas considerando las condiciones reales, los recursos disponibles y las necesidades de cada organización.",
  },
  {
    title: "Enfoque en resultados",
    description:
      "Orientamos nuestras intervenciones a identificar oportunidades de mejora, fortalecer capacidades y optimizar procesos.",
  },
  {
    title: "Servicios flexibles",
    description:
      "Podemos desarrollar intervenciones puntuales, proyectos específicos o servicios continuos, según las necesidades de cada empresa.",
  },
];
