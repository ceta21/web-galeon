// Todo el texto de la web en un solo sitio: edita aquí sin tocar los componentes.

export const site = {
  name: 'GALEON',
  tagline: 'Consultora de inteligencia artificial',
  // Cuando tengáis dominio propio, cambiad este email por uno del dominio (p. ej. contacto@galeon.es).
  email: 'galeon@gmail.com',
  description:
    'GALEON es una consultora de inteligencia artificial: diseñamos automatizaciones con IA, asistentes y webs a medida para que las empresas trabajen mejor y con menos tareas manuales.',
  // Pon aquí las URLs reales de vuestras redes. Las que queden vacías no se muestran.
  social: {
    linkedin: '',
    instagram: '',
  },
  // Datos legales que aparecen en el aviso legal y la política de privacidad.
  // Sustituid los textos entre corchetes por los datos reales de la empresa.
  legal: {
    company: '[Razón social]',
    taxId: '[NIF/CIF]',
    address: '[Dirección completa]',
    registry: '[Datos de inscripción en el Registro Mercantil, si procede]',
  },
};

export const nav = [
  { href: '/servicios', label: 'Servicios' },
  { href: '/metodo', label: 'Método' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/paquetes', label: 'Paquetes' },
  { href: '/preguntas', label: 'Preguntas' },
];

export const hero = {
  title: 'Inteligencia artificial con criterio',
  // El texto en negrita (strong) se muestra resaltado al final del párrafo.
  lead: 'Si quieres reducir tareas repetitivas, atender mejor a tus clientes o renovar la web de tu empresa:',
  strong: 'te acompañamos de principio a fin.',
  primaryCta: { label: 'Solicitar diagnóstico gratuito', href: '/contacto' },
  secondaryCta: { label: 'Ver servicios', href: '/servicios' },
  strip: ['Diagnóstico inicial gratuito', 'Propuesta en menos de 24 horas', 'Soporte después del lanzamiento'],
};

export type IconName = 'bot' | 'code' | 'plug' | 'compass' | 'chat' | 'funnel' | 'chart' | 'pen';

export type Service = {
  icon: IconName;
  area: string;
  title: string;
  description: string;
  // Detalle que se muestra en la página /servicios.
  includes: string[];
  forWho: string;
  example: string;
};

export const services: Service[] = [
  {
    icon: 'compass',
    area: 'Consultoría',
    title: 'Estrategia de inteligencia artificial',
    description: 'Analizamos tu operativa y definimos qué automatizar primero para obtener resultados cuanto antes.',
    includes: ['Análisis de procesos y de las herramientas que ya usas', 'Mapa de oportunidades ordenado por impacto y esfuerzo', 'Hoja de ruta con plazos y presupuesto', 'Recomendación de herramientas y proveedores'],
    forWho: 'Empresas que saben que la IA puede ayudarles, pero no tienen claro por dónde empezar.',
    example: 'Una gestoría identifica que el 40 % del tiempo de su equipo se va en clasificar correos y documentos, y empieza por ahí.',
  },
  {
    icon: 'bot',
    area: 'Automatización',
    title: 'Automatización de procesos con IA',
    description: 'Flujos que conectan tus herramientas, responden a tus clientes y eliminan el trabajo manual repetitivo.',
    includes: ['Asistentes que responden consultas en la web, el correo o WhatsApp', 'Clasificación y registro automático de solicitudes', 'Generación de informes y documentos con IA', 'Revisión humana en los pasos que lo requieren'],
    forWho: 'Equipos que repiten a diario las mismas tareas: responder, copiar datos, preparar informes.',
    example: 'Una clínica recibe peticiones de cita por la web y el asistente propone hueco, registra al paciente y envía la confirmación.',
  },
  {
    icon: 'code',
    area: 'Desarrollo web',
    title: 'Webs corporativas a medida',
    description: 'Webs rápidas, accesibles y pensadas para convertir visitas en contactos de calidad.',
    includes: ['Diseño a medida con tu identidad corporativa', 'Textos orientados a captar contactos', 'Optimización para buscadores y velocidad de carga', 'Formularios conectados a tu correo o CRM'],
    forWho: 'Empresas cuya web está anticuada, no aparece en Google o no genera contactos.',
    example: 'Una empresa de reformas sustituye su web antigua por una con formulario de presupuesto que llega clasificado a su CRM.',
  },
  {
    icon: 'plug',
    area: 'Integración',
    title: 'Integración de sistemas',
    description: 'Unimos web, CRM, formularios y canales de atención en un único flujo de trabajo ordenado.',
    includes: ['Conexión entre web, CRM, correo, hojas de cálculo y ERP', 'Sincronización de datos sin duplicados', 'Avisos automáticos al equipo responsable', 'Documentación de cada integración'],
    forWho: 'Empresas que trabajan con varias herramientas que no se comunican entre sí.',
    example: 'Un comercio online sincroniza pedidos, stock y facturación sin volver a introducir los datos a mano.',
  },
];

export const about = {
  title: 'Un único equipo para la IA, la automatización y la web',
  text: 'En GALEON reunimos consultoría de inteligencia artificial, automatización y desarrollo web. Trabajas con un solo interlocutor, que conoce tu proyecto de principio a fin y responde de los resultados.',
  points: [
    { title: 'Un solo interlocutor', description: 'Sin coordinar varios proveedores ni explicar tu proyecto dos veces.' },
    { title: 'Soluciones a medida', description: 'Diseñamos a partir de tu operativa real, no de plantillas genéricas.' },
    { title: 'Acompañamiento continuo', description: 'Medimos, ajustamos y seguimos mejorando después del lanzamiento.' },
  ],
};

export const useCases: { icon: IconName; title: string; description: string }[] = [
  { icon: 'chat', title: 'Atención al cliente', description: 'Respuestas inmediatas a las consultas más frecuentes, a cualquier hora.' },
  { icon: 'funnel', title: 'Gestión de contactos', description: 'Clasificación y registro automático de las solicitudes que llegan por la web.' },
  { icon: 'chart', title: 'Informes', description: 'Informes periódicos que se generan solos a partir de tus datos.' },
  { icon: 'pen', title: 'Documentación', description: 'Borradores de documentos y respuestas generados con IA, listos para revisar.' },
];

export const quote = 'La automatización no sustituye el criterio humano: lo libera para lo importante.';

// Demo animada de la sección "Método": una solicitud que entra y se procesa sola.
export const demoFlow = [
  { title: 'Llega una solicitud', detail: '“Buenos días, ¿hacéis webs para clínicas?”', time: '0 s' },
  { title: 'La IA la interpreta', detail: 'Intención: presupuesto web · Sector: salud', time: '1 s' },
  { title: 'Se registra en tu CRM', detail: 'Contacto creado y clasificado automáticamente', time: '2 s' },
  { title: 'Respuesta enviada', detail: 'Email personalizado con propuesta de reunión', time: '3 s' },
];

// Las duraciones son orientativas: ajustadlas a vuestra forma real de trabajar.
export const process = [
  {
    number: '01',
    title: 'Diagnóstico',
    description: 'Analizamos tu empresa, tus procesos y dónde se pierde tiempo o clientes.',
    duration: 'Primera reunión gratuita',
    deliverables: ['Resumen de procesos analizados', 'Oportunidades detectadas por prioridad'],
  },
  {
    number: '02',
    title: 'Diseño de la solución',
    description: 'Definimos qué automatizar y cómo debe verse y funcionar tu web.',
    duration: 'Aprox. 1 semana',
    deliverables: ['Propuesta técnica y económica cerrada', 'Diseño de pantallas y flujos'],
  },
  {
    number: '03',
    title: 'Desarrollo',
    description: 'Construimos la automatización y la web, con IA donde aporta valor real.',
    duration: 'Aprox. 2 a 6 semanas',
    deliverables: ['Entorno de pruebas para revisar avances', 'Formación a tu equipo'],
  },
  {
    number: '04',
    title: 'Lanzamiento y seguimiento',
    description: 'Publicamos, medimos resultados y seguimos optimizando contigo.',
    duration: 'Continuo',
    deliverables: ['Puesta en marcha y supervisión', 'Informe de resultados y mejoras'],
  },
];

export const packages = [
  {
    name: 'Automatización con IA',
    price: 'Presupuesto a medida',
    description: 'Para empresas que ya tienen web y quieren reducir el tiempo dedicado a tareas repetitivas.',
    items: ['Automatización de la atención al cliente', 'Integración con tus herramientas actuales', 'Soporte tras el lanzamiento'],
    featured: false,
  },
  {
    name: 'Automatización y web',
    price: 'Presupuesto a medida',
    description: 'La solución completa: web y automatizaciones diseñadas para trabajar juntas desde el primer día.',
    items: ['Todo lo incluido en los otros dos paquetes', 'Un único equipo y un único interlocutor', 'Soporte prioritario'],
    featured: true,
  },
  {
    name: 'Web a medida',
    price: 'Presupuesto a medida',
    description: 'Una web rápida y moderna, pensada para convertir visitas en clientes.',
    items: ['Diseño 100 % a medida', 'Optimizada para SEO y velocidad', 'Panel de gestión de contenidos'],
    featured: false,
  },
];

// Tabla comparativa de la página /paquetes (mismo orden que packages).
export const packageComparison: { feature: string; values: [boolean, boolean, boolean] }[] = [
  { feature: 'Diagnóstico inicial gratuito', values: [true, true, true] },
  { feature: 'Automatización de la atención al cliente', values: [true, true, false] },
  { feature: 'Integración con tus herramientas', values: [true, true, false] },
  { feature: 'Diseño web a medida', values: [false, true, true] },
  { feature: 'SEO y velocidad de carga', values: [false, true, true] },
  { feature: 'Panel de gestión de contenidos', values: [false, true, true] },
  { feature: 'Soporte tras el lanzamiento', values: [true, true, true] },
  { feature: 'Soporte prioritario', values: [false, true, false] },
];

export const faqs = [
  { question: '¿Necesito tener una web para automatizar procesos?', answer: 'No. Podemos automatizar procesos internos (atención, contactos, informes) aunque todavía no tengas página web.' },
  { question: '¿Cuánto dura un proyecto?', answer: 'Depende del alcance. Tras el diagnóstico inicial te damos un plazo concreto y lo respetamos.' },
  { question: '¿La IA sustituye a mi equipo?', answer: 'No. Se encarga de las tareas repetitivas para que tu equipo dedique su tiempo a lo que aporta valor.' },
  { question: '¿Ofrecéis soporte después del lanzamiento?', answer: 'Sí. Seguimos midiendo y optimizando la automatización y la web contigo después de publicar.' },
  { question: '¿Puedo contratar solo la web o solo la automatización?', answer: 'Sí. Cada servicio funciona de forma independiente; no es necesario contratar el paquete completo.' },
];
