/*
 * Contenido del sitio. Fuentes en "360 CONNECT/":
 * - PLANIFICACION 360 CONNECT.pptx: direccionamiento estratégico 2027
 *   (propuesta) y modelo de negocio.
 * - PORTAFOLIO DE SERVICIOS.pptx: servicios y ofertas de valor.
 * - Manual_de_Identidad_360Connect.pdf: eslogan, pilares y marca.
 */

export const site = {
  name: "360°Connect",
  shortName: "360 Connect",
  slogan: "Inteligencia y oportunidades en cada contacto. Somos una experiencia 360°.",
  description:
    "Contact center, gestión de cobranza y experiencia del cliente. Unimos canales, datos e inteligencia artificial para que cada contacto sea una oportunidad de recuperación y de relación duradera.",
  claim: "Inteligencia y oportunidades en cada contacto.",
  /* Pertenencia tomada del encabezado de la planificación 2027. */
  group: "Clúster Generación de Cartera de la Corporación Empresarial Eljuri",
  location: "Ecuador",
  hours: "Lunes a viernes, en horario de oficina",
  coverage: "Ecuador y países con presencia del Grupo.",
};

export const nav = [
  /* `href` lleva a la sección del inicio; `page` es su página completa. */
  { label: "Nosotros", href: "/#nosotros", page: "/nosotros" },
  { label: "Servicios", href: "/#servicios", page: "/servicios" },
  { label: "Cobranza 360°", href: "/#cobranza", page: "/cobranza" },
  { label: "Indicadores", href: "/indicadores", page: "/indicadores" },
];

/* Direccionamiento estratégico (propuesta 2027). */
export const direction = [
  {
    key: "proposito",
    label: "Propósito",
    text: "Generar experiencias que transforman negocios, dejan huella y conexiones que perduran.",
  },
  {
    key: "mision",
    label: "Misión",
    text: "Somos el enlace que transforma cada contacto en una oportunidad.",
  },
  {
    key: "vision",
    label: "Visión 2030",
    text: "Ser referente en experiencias de comunicación para generar valor sostenible.",
  },
  {
    key: "enfoque",
    label: "Enfoque",
    text: "Impulsar el crecimiento comercial y la eficiencia operativa a través de la transformación digital.",
  },
] as const;

/* Pilares del manual de identidad. */
export const pillars = [
  {
    key: "omnicanalidad",
    title: "Omnicanalidad",
    text: "Conexión fluida y sin fricción en todos los puntos de contacto: voz, WhatsApp, SMS, correo y agentes virtuales.",
  },
  {
    key: "inteligencia",
    title: "Inteligencia",
    text: "Modelos analíticos y automatización enfocados en el valor: sabemos a quién contactar, cuándo y por qué canal.",
  },
  {
    key: "global",
    title: "Visión global",
    text: "Escalabilidad con calidez humana y estándar BPO, lista para crecer junto a tu operación.",
  },
] as const;

export const valueProposition = {
  headline: "Cada contacto, una oportunidad de recuperación y de relación duradera.",
  points: [
    "Recuperación eficiente, ética y trazable.",
    "Soluciones de punta a punta: contact center, cobranza e inteligencia artificial.",
    "Campañas que escalan rápido cuando tu negocio lo necesita.",
    "Una experiencia que cuida la relación con tu cliente final.",
    "Reportería y tableros en línea para seguir cada gestión.",
  ],
};

export const channels = [
  { key: "voz", title: "Voz", text: "Marcador predictivo e IVR." },
  { key: "mensajeria", title: "WhatsApp y SMS", text: "Mensajes y conversaciones uno a uno." },
  { key: "correo", title: "Correo", text: "Notificaciones y seguimiento." },
  { key: "bots", title: "Agentes virtuales", text: "Chatbots y agentes de IA disponibles todo el día." },
  { key: "pagos", title: "Links de pago", text: "Botones y enlaces para pagar en el momento." },
] as const;

export const relationship = [
  { title: "Comités de seguimiento", text: "Revisamos resultados contigo de forma periódica." },
  { title: "SLA y KPI de cumplimiento", text: "Acuerdos de nivel de servicio medibles desde el inicio." },
  { title: "Autoservicio y agentes virtuales", text: "Tu cliente resuelve lo simple a cualquier hora." },
  { title: "Asesor humano en casos críticos", text: "Las conversaciones delicadas las lleva una persona." },
];

export const capabilities = [
  "Capacidad instalada para escalar",
  "Plataforma tecnológica de cobranza",
  "Asesores, supervisores y analistas",
  "Datos, BI e inteligencia artificial",
  "Calidad y cumplimiento normativo",
  "Ciberseguridad y continuidad (BCP/DRP)",
];

/* Marco que respetamos en cada gestión (portafolio de servicios). */
export const compliance = [
  { key: "datos", title: "Protección de datos personales", text: "Consentimiento y uso responsable de la información de tus clientes." },
  { key: "consumidor", title: "Defensa del consumidor", text: "Un trato justo y transparente en cada contacto." },
  { key: "cobranzas", title: "Normativa de cobranzas", text: "Horarios, canales y tono dentro de lo que permite la ley." },
  { key: "continuidad", title: "Ciberseguridad y continuidad", text: "Planes BCP y DRP para que tu operación no se detenga." },
] as const;

/* Proceso de arranque, el mismo en todas las campañas (brochure de ventas). */
export const workflow = {
  lead: "Un proceso claro y ágil, el mismo en todos nuestros productos.",
  steps: [
    { title: "Reunión de objetivos", text: "Entendemos qué quieres lograr con tu campaña." },
    { title: "Revisión de script", text: "Te damos sugerencias según nuestra experiencia." },
    { title: "Firma de contrato", text: "Formalizamos el alcance y las condiciones." },
    { title: "Entrega de insumos", text: "Nos compartes la base de datos y tu script, si lo tienes." },
    {
      title: "Configuración y capacitación",
      text: "72 horas para configurar la plataforma y capacitar al equipo.",
      badge: "72 h",
    },
    { title: "Salida a operación", text: "Arrancamos tu campaña y empezamos a reportar." },
  ],
  agreement:
    "Bases de datos depuradas y entregadas a tiempo, para que tu campaña salga con el mejor punto de partida.",
};

/* Incluido en todas las campañas (brochure de ventas). */
export const included = {
  setupHours: 72,
  setupText: "para configurar la plataforma y capacitar al equipo.",
  items: [
    { key: "reportes", title: "Reportes diarios", text: "Reportes de gestión detallados todos los días." },
    { key: "dashboard", title: "Dashboard en línea", text: "Toda la gestión de tu campaña, visible en línea." },
  ],
} as const;

export const sectors = [
  "Bancos, cooperativas y financieras",
  "Aseguradoras",
  "Automotriz",
  "Comercial y retail con crédito directo",
  "Fiduciarias",
  "Construcción e inmobiliarias",
  "Industrial",
  "Telcos y servicios básicos",
  "Empresas que tercerizan su contact center",
];

export type Offer = {
  title: string;
  /* Indicador o herramienta que acompaña a la fase, si aplica. */
  tag?: string;
  what: string;
  deliverables: string[];
  purpose: string;
  /* Lo que suma 360°Connect además de lo incluido (brochure de ventas). */
  extras?: { title: string; text: string }[];
  footnote?: string;
};

export type ServiceIcon = "cx" | "sales" | "backoffice" | "collection";

export type Service = {
  slug: string;
  line: "Contact center" | "Gestión de cobranza";
  /* Momento del ciclo de vida del cliente que cubre el servicio. */
  title: string;
  tagline: string;
  icon: ServiceIcon;
  summary: string;
  offers: Offer[];
  /* "fase": las ofertas se recorren en orden; "producto": se contratan por separado. */
  offerKind?: "fase" | "producto";
  note?: string;
};

export const services: Service[] = [
  {
    /* Productos y textos del brochure de ventas (noviembre 2026). */
    slug: "ventas",
    line: "Contact center",
    title: "Ventas",
    tagline: "Venta, renovaciones de seguros y retención.",
    icon: "sales",
    summary:
      "Soluciones comerciales que convierten cada contacto en resultados: un equipo que capta, gestiona y cierra oportunidades, renueva pólizas y hace que tus clientes se queden.",
    offerKind: "producto",
    offers: [
      {
        title: "Ventas",
        what: "Equipo comercial que capta, gestiona y cierra oportunidades.",
        deliverables: [
          "Venta telefónica y omnicanal, saliente y entrante",
          "Gestión y calificación de bases de datos y leads",
          "Seguimiento y cierre de oportunidades comerciales",
          "Guion comercial afinado con nuestra experiencia",
          "Reportes de gestión y cumplimiento de metas",
        ],
        extras: [
          {
            title: "Equipo capacitado en tu producto",
            text: "Entrenamos a los asesores con tu script y nuestras sugerencias de mejora.",
          },
          {
            title: "Reportes diarios y dashboard en línea",
            text: "Ves toda la gestión comercial cada día, sin esperar al cierre del mes.",
          },
          {
            title: "Salida ágil",
            text: "72 horas para configurar la plataforma y capacitar al equipo.",
          },
        ],
        purpose: "Convertimos cada contacto en una oportunidad de negocio.",
      },
      {
        title: "Renovaciones de seguros",
        what: "Renovación de pólizas de diferentes ramos, con gestión y pago en la misma llamada.",
        deliverables: [
          "Renovaciones de seguros de diferentes ramos",
          "Contacto proactivo previo al vencimiento",
          "Asesoría y resolución de dudas sobre coberturas",
          "Cotización, cierre y pago de la renovación en la misma llamada*",
          "Registro y seguimiento de cada gestión",
        ],
        extras: [
          {
            title: "Plataforma omnicanal integrada",
            text: "Telefonía, SMS, IVR y correo en una sola plataforma, para gestionar a cada cliente por el canal que mejor responde.",
          },
          {
            title: "Pasarelas de pago integradas",
            text: "Gestión y pago en línea: todo el proceso en la misma llamada.*",
          },
          {
            title: "Reportes diarios y dashboard en línea",
            text: "Renovaciones logradas, pendientes y motivos de no renovación, visibles cada día.",
          },
        ],
        footnote: "* Sujeto a la apertura para integrarnos con tu plataforma.",
        purpose: "Cada póliza renovada es un cliente que se queda contigo.",
      },
      {
        title: "Retención y fidelización",
        what: "Encuestas generales, agendamientos y atención de requerimientos PQRS para que tus clientes se queden.",
        deliverables: [
          "Encuestas generales a tu base de clientes",
          "Atención al cliente",
          "Agendamiento y confirmación de citas",
          "Atención a requerimientos y PQRS",
          "Seguimiento y retroalimentación al cliente",
        ],
        extras: [
          {
            title: "Encuestas con reportería y dashboard en línea",
            text: "Resultados detallados y visibles en línea, todos los días.",
          },
          {
            title: "Agendamientos con reportería y dashboard en línea",
            text: "Control total del estado de cada cita agendada.",
          },
          {
            title: "Atención a requerimientos y PQRS",
            text: "Peticiones, quejas, reclamos y sugerencias gestionados con seguimiento.",
          },
        ],
        purpose: "Clientes que se sienten escuchados, se quedan.",
      },
    ],
  },
  {
    slug: "back-office",
    line: "Contact center",
    title: "Back office",
    tagline: "Balcón de servicios, tareas operativas y digitalización.",
    icon: "backoffice",
    summary:
      "Ordenamos y hacemos eficiente la operación que sostiene el servicio, para que tus equipos se concentren en la estrategia y en el cliente.",
    offers: [
      {
        title: "Balcón de servicios",
        what: "Centralizamos y estandarizamos la gestión de solicitudes en un punto único de contacto, físico o digital, con seguimiento y transparencia en cada petición.",
        deliverables: [
          "Catálogo digital de servicios",
          "Plataforma de tickets y solicitudes",
          "Tableros de control de SLA",
        ],
        purpose: "Una experiencia 360° fluida gracias a una operación organizada.",
      },
      {
        title: "Actividades operativas",
        what: "Mapeamos, optimizamos y ejecutamos procesos repetitivos; identificamos cuellos de botella y automatizamos tareas manuales como actualizar bases de datos o generar reportes.",
        deliverables: [
          "Manuales de procedimiento",
          "Ejecución de tareas específicas",
        ],
        purpose:
          "Liberar a los equipos de CX y ventas para que se enfoquen en la relación con el cliente.",
      },
      {
        title: "Digitalización",
        what: "Migramos procesos de papel a digital: formularios, flujos de aprobación y archivos, con menos errores y menores tiempos de respuesta.",
        deliverables: [
          "Formularios web y flujos de trabajo",
          "Repositorio digital centralizado",
          "Informes de avance de la digitalización",
        ],
        purpose:
          "Habilitar la omnicanalidad y el uso inteligente de los datos en todo el ciclo del cliente.",
      },
    ],
    note: "Las actividades operativas se ajustan a las necesidades de cada cliente.",
  },
  {
    slug: "customer-experience",
    line: "Contact center",
    title: "Customer Experience",
    tagline: "Escuchamos a tu cliente y convertimos su voz en acciones.",
    icon: "cx",
    summary:
      "Diseñamos, ejecutamos y analizamos la escucha del cliente de punta a punta, y cerramos el ciclo con planes de mejora concretos.",
    offers: [
      {
        title: "Diseño",
        tag: "Encuesta exploratoria",
        what: "Creamos la hoja de ruta de la escucha al cliente: qué medir, cómo y cuándo, para que cada encuesta tenga un propósito claro y responda a los objetivos del negocio.",
        deliverables: [
          "Brief de investigación",
          "Mapa de experiencia del cliente",
          "Políticas de datos y ética",
        ],
        purpose:
          "Comprender los puntos de contacto críticos para la retención y los momentos clave para generar lealtad.",
      },
      {
        title: "Implementación",
        tag: "CSAT",
        what: "Capturamos los datos de forma controlada y ética. Las encuestas llegan al cliente correcto, en el momento preciso y con su consentimiento.",
        deliverables: [
          "Formulario de autorización",
          "Cuestionarios digitales",
          "Cronograma de envío",
          "Base de datos filtrada y segmentada",
        ],
        purpose: "Llevar la empatía proactiva y la escucha a ventas, posventa y servicio.",
      },
      {
        title: "Análisis",
        tag: "CES · NPS",
        what: "Convertimos datos en inteligencia accionable: calculamos NPS, CSAT y CES, interpretamos los resultados e identificamos tendencias y puntos de dolor.",
        deliverables: [
          "Reporte de datos y tableros",
          "Matriz de cálculo de indicadores",
          "Guía de interpretación de resultados",
        ],
        purpose:
          "Detectar riesgos de fuga, identificar clientes leales y encontrar oportunidades de mejora y expansión.",
      },
      {
        title: "Retroalimentación",
        tag: "Encuestas de seguimiento",
        what: "Cerramos el ciclo: acompañamos a las áreas responsables a pasar de la información a la acción y damos seguimiento a los planes de mejora.",
        deliverables: [
          "Informe final ejecutivo",
          "Plan de acción con prioridades",
          "Registro de seguimiento y validación",
        ],
        purpose:
          "Demostrar al cliente que su voz es escuchada, el pilar de la fidelización.",
      },
    ],
  },
  {
    slug: "cobranza",
    line: "Gestión de cobranza",
    title: "Cobranza 360°",
    tagline: "Gestión administrativa y legal en cada etapa de la mora.",
    icon: "collection",
    summary:
      "Acompañamos la cartera desde antes del vencimiento hasta la vía judicial, con una recuperación eficiente, ética y trazable que cuida la relación con tu cliente.",
    offers: [
      {
        title: "Cobranza administrativa",
        what: "Gestión preventiva, temprana, dura y de terreno con marcador predictivo, canales digitales, agentes virtuales y links de pago.",
        deliverables: [
          "Estrategia de contacto por segmento",
          "Acuerdos y compromisos de pago",
          "Reportería y tableros en línea",
        ],
        purpose: "Recuperar más y antes, sin romper la relación con el cliente.",
      },
      {
        title: "Cobranza legal",
        what: "Gestión prejudicial y judicial junto a estudios jurídicos aliados, con cumplimiento de la normativa de protección de datos, defensa del consumidor y cobranzas.",
        deliverables: [
          "Negociación prejudicial",
          "Seguimiento de procesos judiciales",
          "Trazabilidad de cada gestión",
        ],
        purpose: "Recuperar la cartera de mayor mora con respaldo legal.",
      },
    ],
  },
];

/* Ciclo de Cobranza 360° (gráfico del portafolio de servicios). */
export type CollectionStage = {
  slug: string;
  title: string;
  group: "Administrativa" | "Legal";
  icon: "bell" | "phone" | "handshake" | "map" | "scale" | "gavel";
  summary: string;
  actions: string[];
  outcome: string;
};

export const collectionStages: CollectionStage[] = [
  {
    slug: "preventiva",
    title: "Preventiva",
    group: "Administrativa",
    icon: "bell",
    summary: "Recordamos el pago antes del vencimiento, por el canal que tu cliente prefiere.",
    actions: ["Recordatorios por WhatsApp, SMS y correo", "Links y botones de pago", "Agentes virtuales que atienden dudas"],
    outcome: "Que el pago llegue a tiempo y la cuenta nunca entre en mora.",
  },
  {
    slug: "temprana",
    title: "Temprana",
    group: "Administrativa",
    icon: "phone",
    summary: "Contactamos en los primeros días de atraso, cuando regularizar todavía es fácil.",
    actions: ["Marcador predictivo e IVR", "Mensajes con enlace de pago", "Segmentación por perfil de riesgo"],
    outcome: "Recuperar rápido y cuidar la relación con el cliente.",
  },
  {
    slug: "dura",
    title: "Dura",
    group: "Administrativa",
    icon: "handshake",
    summary: "Gestión intensiva con asesores que negocian acuerdos de pago realistas.",
    actions: ["Negociación de acuerdos y compromisos", "Seguimiento de promesas de pago", "Asesor humano en casos críticos"],
    outcome: "Convertir la deuda vencida en un plan que el cliente pueda cumplir.",
  },
  {
    slug: "terreno",
    title: "De terreno",
    group: "Administrativa",
    icon: "map",
    summary: "Visitas presenciales cuando el contacto remoto ya no es suficiente.",
    actions: ["Gestores en territorio", "Verificación de datos de contacto", "Registro trazable de cada visita"],
    outcome: "Recuperar el contacto con clientes que no responden a distancia.",
  },
  {
    slug: "prejudicial",
    title: "Prejudicial",
    group: "Legal",
    icon: "scale",
    summary: "La última negociación antes de la vía legal, con respaldo jurídico.",
    actions: ["Notificaciones formales", "Propuestas de cierre de deuda", "Cumplimiento de la normativa de cobranzas"],
    outcome: "Cerrar la deuda sin llegar a juicio.",
  },
  {
    slug: "judicial",
    title: "Judicial",
    group: "Legal",
    icon: "gavel",
    summary: "Acción legal junto a estudios jurídicos aliados, con seguimiento de cada proceso.",
    actions: ["Demandas con estudios jurídicos aliados", "Seguimiento de procesos judiciales", "Reportería del estado de cada caso"],
    outcome: "Recuperar la cartera de mayor mora con respaldo legal.",
  },
];

/* Ejes que sostienen todo el ciclo (centro del diagrama). */
export const collectionPillars = [
  "Omnicanalidad",
  "Analítica de recuperación",
  "Cumplimiento normativo",
  "Relación con el cliente",
];

/*
 * Presentación de Indicadores: un HTML autocontenido en /public/indicadores.
 * Para actualizarla, reemplaza el archivo (conserva la etiqueta meta robots
 * noindex del encabezado) o cambia `src` si cambia el nombre.
 */
export const indicatorsDeck = {
  title: "Gestión 2026, planificación y plan de negocios 2027",
  text: "Resultados, objetivos, proyectos y estados financieros 2026, y para 2027 el plan estratégico y comercial, el plan de negocios y el presupuesto.",
  src: "/indicadores/gestion-2026.html",
};

export const serviceOptions = [
  "Aún no lo tengo claro",
  ...services.map((service) => service.title),
];

/* Videos comerciales (videos/remotion). Versiones web en public/videos. */
export const serviceVideos: Record<string, { src: string; poster: string; title: string }> = {
  ventas: { src: "/videos/ventas.mp4", poster: "/videos/ventas.jpg", title: "Ventas · 360°Connect" },
  "back-office": { src: "/videos/back-office.mp4", poster: "/videos/back-office.jpg", title: "Back office · 360°Connect" },
  "customer-experience": {
    src: "/videos/customer-experience.mp4",
    poster: "/videos/customer-experience.jpg",
    title: "Customer Experience · 360°Connect",
  },
  cobranza: { src: "/videos/cobranza.mp4", poster: "/videos/cobranza.jpg", title: "Cobranza 360° · 360°Connect" },
};

export const overviewVideo = {
  src: "/videos/360connect.mp4",
  poster: "/videos/360connect.jpg",
  title: "Los cuatro servicios de 360°Connect",
};
