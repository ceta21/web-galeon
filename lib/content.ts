// Todo el texto de la web en un solo sitio: edita aquí sin tocar los componentes.

export const site = {
  name: 'GALEON',
  tagline: 'Consultora de inteligencia artificial en Sevilla',
  slogan: 'Ponemos la inteligencia artificial a trabajar para tu negocio.',
  // Cuando tengáis dominio propio, cambiad este email por uno del dominio (p. ej. contacto@galeon.es).
  email: 'galeon@gmail.com',
  // Teléfono o WhatsApp de empresa. Si se deja vacío, no se muestra.
  phone: '',
  location: 'Sevilla y en remoto',
  hours: 'Lunes a viernes, de 9:00 a 14:00 y de 16:00 a 19:00',
  description:
    'GALEON es una consultora de inteligencia artificial de Sevilla. Ayudamos a pymes, autónomos y negocios locales a automatizar tareas repetitivas, atender mejor a sus clientes y tener una web profesional, con precios claros y sin tecnicismos.',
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
  { href: '/paquetes', label: 'Precios' },
  { href: '/preguntas', label: 'Preguntas' },
];

export const hero = {
  title: 'Ponemos la inteligencia artificial a trabajar para tu negocio',
  // El texto en negrita (strong) se muestra resaltado al final del párrafo.
  lead: 'Somos una consultora de Sevilla para pymes, autónomos y negocios locales. Automatizamos tareas repetitivas, creamos asistentes de IA y hacemos webs profesionales,',
  strong: 'con el precio cerrado por escrito desde el principio.',
  primaryCta: { label: 'Pedir diagnóstico gratuito', href: '/contacto' },
  secondaryCta: { label: 'Ver precios', href: '/paquetes' },
  strip: ['Primer diagnóstico gratuito', 'Precio cerrado por escrito', 'En Sevilla y en remoto'],
};

export type IconName = 'bot' | 'code' | 'plug' | 'compass' | 'chat' | 'funnel' | 'chart' | 'pen' | 'tool';

export type Service = {
  icon: IconName;
  area: string;
  title: string;
  description: string;
  // Precio orientativo que se muestra en la tarjeta ("desde"). Sin IVA.
  price: string;
  // Detalle que se muestra en la página /servicios.
  includes: string[];
  forWho: string;
  example: string;
};

export const services: Service[] = [
  {
    icon: 'compass',
    area: 'Consultoría',
    title: 'Consultoría de IA',
    description: 'Analizamos cómo trabaja tu negocio y te decimos con claridad qué compensa automatizar y qué no.',
    price: 'Primera conversación gratuita',
    includes: ['Análisis de tus procesos y de las herramientas que ya usas', 'Tareas que compensa automatizar, ordenadas por impacto', 'Hoja de ruta por fases, ajustada a tu presupuesto', 'Diagnóstico ampliado por escrito desde 89 €, descontable si después contratas el proyecto'],
    forWho: 'Negocios que intuyen que la IA puede ayudarles, pero no saben por dónde empezar.',
    example: 'Una asesoría quiere usar IA. Tras el diagnóstico, le recomendamos empezar por clasificar los correos y documentos que llegan cada día, y dejar para más adelante lo que no compensa.',
  },
  {
    icon: 'funnel',
    area: 'Automatización',
    title: 'Automatización de procesos',
    description: 'Flujos que conectan formularios, correo, hojas de cálculo y CRM para quitarte el trabajo manual repetitivo.',
    price: 'Desde 449 €',
    includes: ['Análisis del proceso actual y diseño del flujo', 'Conexión de formularios, correo, hojas de cálculo y CRM', 'Pruebas antes de la puesta en marcha', 'Documentación de cada automatización'],
    forWho: 'Equipos que pasan horas copiando datos, respondiendo correos o preparando informes a mano.',
    example: 'Una inmobiliaria recibe solicitudes desde su web y portales. Cada una se registra sola en una hoja de cálculo y el agente responsable recibe un aviso.',
  },
  {
    icon: 'chat',
    area: 'Asistentes de IA',
    title: 'Asistentes y chatbots de IA',
    description: 'Asistentes que responden las preguntas frecuentes de tus clientes y pasan la conversación a una persona cuando hace falta.',
    price: 'Desde 749 €',
    includes: ['Configuración con la información real de tu negocio', 'Límites claros sobre qué responde y qué no', 'Paso a una persona cuando la consulta lo requiere', 'Integración en tu web u otros canales de atención'],
    forWho: 'Negocios que reciben muchas consultas repetidas: horarios, precios, citas o disponibilidad.',
    example: 'Una clínica estética responde en su web las dudas habituales sobre tratamientos y horarios, y deriva las peticiones de cita a recepción.',
  },
  {
    icon: 'code',
    area: 'Desarrollo web',
    title: 'Webs profesionales',
    description: 'Landing pages y webs corporativas adaptadas al móvil, con formulario de contacto y SEO técnico inicial.',
    price: 'Desde 449 €',
    includes: ['Landing page desde 449 € y web corporativa de hasta 5 secciones desde 849 €', 'Diseño a medida, adaptado a móvil', 'Formulario de contacto y SEO técnico inicial', 'Formación básica para que puedas gestionarla'],
    forWho: 'Negocios sin web, con una web anticuada o con una que no les trae clientes.',
    example: 'Un comercio de barrio que solo tenía redes sociales estrena una web con sus servicios, su ubicación y un formulario para pedir presupuesto.',
  },
  {
    icon: 'plug',
    area: 'Integraciones',
    title: 'Integración de herramientas',
    description: 'Conectamos tu web, tu CRM, tu correo y otras aplicaciones para que la información pase de una a otra sin copiarla a mano.',
    price: 'Según alcance',
    includes: ['Conexión de web, CRM, correo y APIs', 'Datos sincronizados, sin duplicados', 'Avisos automáticos a la persona responsable', 'Documentación de cada integración'],
    forWho: 'Negocios que trabajan con varias herramientas que no se comunican entre sí.',
    example: 'Un negocio de servicios conecta el formulario de su web con su CRM y su correo, y cada contacto llega registrado y asignado.',
  },
  {
    icon: 'tool',
    area: 'Mantenimiento',
    title: 'Mantenimiento y soporte',
    description: 'Revisiones técnicas, actualizaciones y pequeñas mejoras para que tu web y tus automatizaciones sigan funcionando.',
    price: 'Desde 35 €/mes',
    includes: ['Mantenimiento web desde 35 €/mes', 'Soporte de automatizaciones desde 49 €/mes', 'Supervisión y resolución de incidencias', 'Propuestas de mejora periódicas'],
    forWho: 'Cualquier cliente que quiera despreocuparse una vez entregado el proyecto.',
    example: 'Después de publicar su web, un cliente añade más adelante un asistente de IA sin tener que empezar de cero.',
  },
];

export const team = [
  {
    name: 'Alejandro Gómez Izquierdo',
    role: 'Cofundador',
    initials: 'AG',
    // URL del perfil de LinkedIn. Si se deja vacía, no se muestra.
    linkedin: '',
  },
  {
    name: 'Gabriel Vigo Rodríguez',
    role: 'Cofundador',
    initials: 'GV',
    linkedin: '',
  },
];

export const about = {
  title: 'Dos fundadores, un único interlocutor',
  text: 'GALEON nace en Sevilla para acercar la inteligencia artificial a los negocios que no tienen tiempo ni personal técnico para implantarla. Los dos fundadores llevamos cada proyecto de principio a fin: diagnóstico, diseño, desarrollo y soporte. En cada proyecto, uno de nosotros es tu contacto directo.',
  logo: 'Nuestro símbolo es un camaleón que forma la letra G: representa lo que hacemos, adaptarnos a cada negocio en lugar de venderle una solución estándar.',
  points: [
    { title: 'Diagnóstico honesto', description: 'Te decimos qué compensa automatizar y qué no, aunque eso suponga un proyecto más pequeño.' },
    { title: 'Sin tecnicismos', description: 'Te explicamos cada propuesta en lenguaje claro, para que sepas qué compras y para qué sirve.' },
    { title: 'Precios transparentes', description: 'Precio cerrado por escrito antes de empezar. Los cambios nuevos se presupuestan aparte.' },
    { title: 'Soporte después de la entrega', description: 'Corregimos sin coste los errores dentro de lo acordado y seguimos disponibles después.' },
  ],
};

// Herramientas con las que trabajamos (solo texto, sin logotipos).
export const tools = ['n8n', 'Make', 'Zapier', 'React', 'Next.js', 'WordPress', 'Node.js', 'Python', 'Google Workspace', 'HubSpot', 'OpenAI', 'Anthropic'];

export const useCases: { icon: IconName; title: string; description: string }[] = [
  { icon: 'chat', title: 'Atención al cliente', description: 'Respuestas a las consultas más frecuentes, con paso a una persona cuando hace falta.' },
  { icon: 'funnel', title: 'Correos y solicitudes', description: 'Clasificación y registro automático de lo que llega por correo o por la web.' },
  { icon: 'chart', title: 'Informes', description: 'Informes que se preparan solos a partir de tus hojas de cálculo.' },
  { icon: 'pen', title: 'Documentos y datos', description: 'Procesamiento de documentos e introducción de datos sin copiar a mano.' },
];

export const quote = 'Te decimos qué compensa automatizar y qué no. Sin tecnicismos y con el precio cerrado desde el principio.';

// Demo animada de la portada: una solicitud que entra y se procesa sola.
export const demoFlow = [
  { title: 'Llega una solicitud', detail: '“Buenos días, ¿hacéis webs para clínicas?”', time: '0 s' },
  { title: 'La IA la interpreta', detail: 'Intención: presupuesto web · Sector: salud', time: '1 s' },
  { title: 'Se registra en tu CRM', detail: 'Contacto creado y clasificado automáticamente', time: '2 s' },
  { title: 'Respuesta enviada', detail: 'Email personalizado con propuesta de reunión', time: '3 s' },
];

export const process = [
  {
    number: '01',
    title: 'Diagnóstico gratuito',
    description: 'Hablamos contigo, vemos cómo trabajáis y detectamos qué tareas compensa automatizar y cuáles no.',
    duration: 'Sin coste ni compromiso',
    deliverables: ['Tareas con más potencial de mejora', 'Recomendación honesta de por dónde empezar'],
  },
  {
    number: '02',
    title: 'Propuesta por escrito',
    description: 'Te enviamos el alcance exacto del proyecto y su precio cerrado antes de empezar.',
    duration: 'Pago fraccionado',
    deliverables: ['Alcance y precio cerrados por escrito', '40–50 % al inicio y el resto por hitos o a la entrega'],
  },
  {
    number: '03',
    title: 'Desarrollo',
    description: 'Construimos la solución por fases. Cada fase la revisas y la apruebas antes de continuar.',
    duration: 'Tú apruebas cada fase',
    deliverables: ['Avances revisables durante el proyecto', 'Pruebas antes de cada entrega'],
  },
  {
    number: '04',
    title: 'Entrega y soporte',
    description: 'Publicamos, te formamos para usarlo y seguimos contigo después de la entrega.',
    duration: 'Garantía incluida',
    deliverables: ['Documentación de entrega y formación básica', 'Corrección sin coste de errores dentro de lo acordado'],
  },
];

// Tarifas de lanzamiento (sin IVA). Se muestran en la página /paquetes.
export const prices: { group: string; items: { name: string; price: string; note?: string }[] }[] = [
  {
    group: 'Desarrollo web',
    items: [
      { name: 'Landing page', price: 'desde 449 €', note: 'Una página para presentar un servicio o captar contactos' },
      { name: 'Web corporativa esencial', price: 'desde 849 €', note: 'Hasta 5 secciones' },
      { name: 'Web ampliada', price: 'desde 1.399 €', note: 'Más secciones o funciones a medida' },
    ],
  },
  {
    group: 'Automatización e IA',
    items: [
      { name: 'Automatización sencilla', price: 'desde 449 €', note: 'Formularios, correo, hojas de cálculo o CRM' },
      { name: 'Automatización con IA', price: 'desde 899 €', note: 'Clasificación, redacción o procesamiento de documentos' },
      { name: 'Asistente de IA básico', price: 'desde 749 €', note: 'Responde preguntas frecuentes en tu web' },
    ],
  },
  {
    group: 'Consultoría y soporte',
    items: [
      { name: 'Primer diagnóstico', price: 'Gratis', note: 'Conversación inicial sin compromiso' },
      { name: 'Diagnóstico ampliado', price: 'desde 89 €', note: 'Se descuenta si después contratas el proyecto' },
      { name: 'Mantenimiento web', price: 'desde 35 €/mes' },
      { name: 'Soporte de automatizaciones', price: 'desde 49 €/mes' },
    ],
  },
];

// Combinaciones habituales. Se ofrecen con descuento por contratar varios servicios a la vez.
export const packages = [
  {
    name: 'Web + formulario automatizado',
    price: '',
    description: 'Tu web nueva, con un formulario cuyas solicitudes se registran y se reparten solas.',
    items: ['Web adaptada a móvil', 'Solicitudes registradas en tu hoja de cálculo o CRM', 'Aviso automático a la persona responsable'],
    featured: false,
  },
  {
    name: 'Web + asistente de IA',
    price: '',
    description: 'Una web que, además de presentar tu negocio, responde a tus clientes a cualquier hora.',
    items: ['Web adaptada a móvil', 'Asistente configurado con la información de tu negocio', 'Paso a una persona cuando hace falta'],
    featured: true,
  },
  {
    name: 'Web + mantenimiento anual',
    price: '',
    description: 'Tu web y un año de mantenimiento para no preocuparte de actualizaciones ni incidencias.',
    items: ['Web adaptada a móvil', 'Actualizaciones y revisiones técnicas', 'Pequeñas mejoras durante el año'],
    featured: false,
  },
];

// Condiciones que se muestran en la página /paquetes.
export const conditions = [
  { title: 'Precio cerrado por escrito', description: 'Antes de empezar recibes el alcance y el precio exactos. Los cambios nuevos o ampliaciones se presupuestan aparte.' },
  { title: 'Pago fraccionado', description: 'Entre el 40 y el 50 % al inicio, y el resto por hitos o a la entrega.' },
  { title: 'Garantía', description: 'Corregimos sin coste los errores técnicos que estén dentro de lo acordado.' },
  { title: 'Precios especiales', description: 'Para autónomos y emprendedores que empiezan, y descuento por contratar varios servicios a la vez.' },
];

export const faqs = [
  { question: '¿El diagnóstico es realmente gratis?', answer: 'Sí. La primera conversación es gratuita y sin compromiso. Si quieres un análisis más detallado por escrito, el diagnóstico ampliado cuesta desde 89 € y se descuenta si después contratas el proyecto.' },
  { question: '¿Los precios incluyen IVA?', answer: 'No. Los precios de la web son orientativos y sin IVA. Tras el diagnóstico te enviamos un presupuesto cerrado por escrito.' },
  { question: '¿Cómo se paga?', answer: 'Entre el 40 y el 50 % al inicio y el resto por hitos o a la entrega. Así no adelantas todo el importe.' },
  { question: '¿Necesito tener una web para automatizar procesos?', answer: 'No. Podemos automatizar tareas internas, como correos, informes o introducción de datos, aunque todavía no tengas web.' },
  { question: '¿Y si no compensa automatizar lo que tengo en mente?', answer: 'Te lo diremos. Preferimos recomendarte solo lo que de verdad te ahorra tiempo o dinero.' },
  { question: '¿Trabajáis solo en Sevilla?', answer: 'Estamos en Sevilla y podemos reunirnos en persona en la provincia, pero trabajamos en remoto con negocios de cualquier lugar.' },
  { question: '¿Qué pasa si algo falla después de la entrega?', answer: 'Corregimos sin coste los errores técnicos dentro de lo acordado. Si quieres que sigamos al cargo, ofrecemos mantenimiento desde 35 €/mes.' },
  { question: '¿Qué hacéis con mis datos y accesos?', answer: 'Usamos proveedores que cumplen el RGPD y guardamos los accesos de cada cliente en un gestor de contraseñas. Solo usamos tu información para tu proyecto.' },
  { question: '¿Puedo contratar solo la web o solo la automatización?', answer: 'Sí. Cada servicio funciona de forma independiente. Si combinas varios, te aplicamos un descuento.' },
];
