import type { Locale } from "@/lib/content"

export type SectorKey = "clinics" | "renovations" | "realEstate" | "schools"

// Same order as the sector cards on the home page (lib/content.ts)
export const SECTOR_ORDER: SectorKey[] = ["clinics", "renovations", "realEstate", "schools"]

export const SECTOR_ROUTES: Record<SectorKey, Record<Locale, string>> = {
  clinics: { es: "/es/clinicas", en: "/en/clinics" },
  renovations: { es: "/es/reformas", en: "/en/renovations" },
  realEstate: { es: "/es/inmobiliarias", en: "/en/real-estate" },
  schools: { es: "/es/academias", en: "/en/schools" },
}

// Which sector page a path belongs to, for tracking ("none" on home, legal pages, 404)
export function sectorFromPath(path: string): SectorKey | "none" {
  const clean = path.replace(/\/+$/, "")
  const match = SECTOR_ORDER.find((key) => Object.values(SECTOR_ROUTES[key]).includes(clean))
  return match ?? "none"
}

type Meta = { title: string; description: string }
type Hero = { tag: string; h1: string; sub: string; cta: string; note: string }
type Contact = { title: string; body: string }
type Item = { title: string; body: string }

export const sectorCommon: Record<Locale, { others: string; more: string; sectors: string }> = {
  es: { others: "Otros sectores con los que trabajamos", more: "Cómo trabajamos con", sectors: "Sectores" },
  en: { others: "Other sectors we work with", more: "How we work with", sectors: "Sectors" },
}

/* ───────────── Clínicas ───────────── */

export type ClinicsContent = {
  meta: Meta
  hero: Hero
  agenda: { label: string; days: string[]; times: string[]; newVisit: string; booked: string }
  path: { title: string; intro: string; label: string; steps: (Item & { time: string })[] }
  rx: { title: string; pad: string; items: Item[] }
  contact: Contact
}

export const clinics: Record<Locale, ClinicsContent> = {
  es: {
    meta: {
      title: "Anuncios para clínicas dentales y de estética | Duban Ronald",
      description:
        "Campañas de Meta y Google para clínicas que quieren primeras visitas, con la página de cada tratamiento, el aviso inmediato y la medición hasta la cita.",
    },
    hero: {
      tag: "Clínicas dentales, de estética y fisioterapia",
      h1: "Primeras visitas que sí llegan a la cita.",
      sub: "Una consulta no es un paciente. Montamos los anuncios, la página de cada tratamiento y el aviso para que recepción llame en minutos, y contamos lo que de verdad importa: cuántas personas acaban entrando por la puerta.",
      cta: "Pide tu diagnóstico gratis",
      note: "Vídeo con lo que vemos, en dos días.",
    },
    agenda: {
      label: "Semana de ejemplo",
      days: ["Lun", "Mar", "Mié", "Jue", "Vie"],
      times: ["09:00", "10:30", "12:00", "16:00", "17:30"],
      newVisit: "1ª visita",
      booked: "Revisión",
    },
    path: {
      title: "Lo que pasa entre el anuncio y la cita",
      intro: "Aquí es donde se pierden muchas consultas, y casi nadie lo mira. Así lo dejamos montado:",
      label: "Horas de ejemplo",
      steps: [
        {
          time: "19:42",
          title: "Ve el anuncio del blanqueamiento",
          body: "Y llega a una página que solo habla del blanqueamiento: qué incluye, cuánto dura la primera visita y dónde está la clínica.",
        },
        {
          time: "19:44",
          title: "Deja su nombre y su teléfono",
          body: "Tres campos y un botón. Cuantas menos preguntas, más gente termina el formulario.",
        },
        {
          time: "19:44",
          title: "A recepción le llega un aviso",
          body: "Un email en el móvil con el nombre, el teléfono y un botón para escribirle por WhatsApp. Sin entrar en ningún panel.",
        },
        {
          time: "Mañana",
          title: "La llamáis y le dais cita",
          body: "Si no contesta, el aviso sigue ahí. El lunes te decimos cuántas consultas se quedaron sin llamar.",
        },
        {
          time: "El día",
          title: "Viene, o no viene",
          body: "Si nos pasas qué consultas acabaron en cita, medimos las campañas por pacientes y no por formularios rellenados.",
        },
      ],
    },
    rx: {
      title: "Lo que cuidamos en una clínica",
      pad: "Indicaciones",
      items: [
        {
          title: "Anuncios que Meta no rechaza.",
          body: "Los tratamientos estéticos tienen reglas propias en Meta: solo se pueden enseñar a mayores de 18 y no pueden hacer sentir mal a nadie con su aspecto. Los escribimos así desde el primer día.",
        },
        {
          title: "Una página por tratamiento.",
          body: "Quien busca ortodoncia invisible no quiere leer sobre implantes. Cada campaña lleva a su página, con el precio de la primera visita si quieres publicarlo.",
        },
        {
          title: "Bajamos el ritmo cuando estás lleno.",
          body: "Si tienes la agenda completa tres semanas, no tiene sentido pagar por más consultas. Nos avisas y bajamos el presupuesto hasta que vuelva a haber sitio.",
        },
        {
          title: "Contamos pacientes.",
          body: "Un formulario rellenado no paga facturas. Cuando nos dices quién vino, sabemos qué anuncio trae pacientes y cuál solo trae curiosos.",
        },
      ],
    },
    contact: {
      title: "¿Cuántos huecos tienes la semana que viene?",
      body: "Cuéntanos qué tratamientos quieres llenar. Revisamos tus anuncios, tu web y cómo te llegan las consultas, y en dos días te mandamos un vídeo con lo que cambiaríamos.",
    },
  },
  en: {
    meta: {
      title: "Ads for dental and aesthetic clinics | Duban Ronald",
      description:
        "Meta and Google campaigns for clinics that want new patients, with a page for each treatment, an instant alert and tracking all the way to the appointment.",
    },
    hero: {
      tag: "Dental, aesthetic and physio clinics",
      h1: "New patients who actually turn up.",
      sub: "An enquiry isn’t a patient. We run the ads, build a page for each treatment and set up the alert so your front desk calls within minutes. Then we count what matters: how many people walk through the door.",
      cta: "Get your free audit",
      note: "A video of what we find, within two days.",
    },
    agenda: {
      label: "Example week",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      times: ["09:00", "10:30", "12:00", "16:00", "17:30"],
      newVisit: "New patient",
      booked: "Check-up",
    },
    path: {
      title: "What happens between the ad and the appointment",
      intro: "This is where a lot of enquiries get lost, and hardly anyone looks at it. Here’s how we set it up:",
      label: "Example times",
      steps: [
        {
          time: "19:42",
          title: "They see the teeth whitening ad",
          body: "And land on a page that’s only about teeth whitening: what’s included, how long the first visit takes and where the clinic is.",
        },
        {
          time: "19:44",
          title: "They leave their name and number",
          body: "Three fields and a button. The fewer questions you ask, the more people finish the form.",
        },
        {
          time: "19:44",
          title: "Your front desk gets an alert",
          body: "An email on their phone with the name, the number and a button to message them on WhatsApp. No dashboard to log into.",
        },
        {
          time: "Next day",
          title: "You call and book them in",
          body: "If they don’t pick up, the alert is still there. On Monday we tell you how many enquiries never got a call.",
        },
        {
          time: "The day",
          title: "They turn up, or they don’t",
          body: "If you tell us which enquiries became appointments, we judge the campaigns by patients, not by forms filled in.",
        },
      ],
    },
    rx: {
      title: "What we look after in a clinic",
      pad: "Instructions",
      items: [
        {
          title: "Ads Meta won’t reject.",
          body: "Cosmetic treatments have their own rules on Meta: they can only be shown to over-18s and can’t make anyone feel bad about how they look. We write them that way from day one.",
        },
        {
          title: "One page per treatment.",
          body: "Someone looking for clear aligners doesn’t want to read about implants. Each campaign goes to its own page, with the price of the first visit if you want to show it.",
        },
        {
          title: "We ease off when you’re full.",
          body: "If your diary is booked for three weeks, there’s no point paying for more enquiries. Tell us and we’ll lower the budget until there’s room again.",
        },
        {
          title: "We count patients.",
          body: "A filled-in form doesn’t pay the bills. Once you tell us who came in, we know which ad brings patients and which one only brings the curious.",
        },
      ],
    },
    contact: {
      title: "How many gaps do you have next week?",
      body: "Tell us which treatments you want to fill. We’ll look at your ads, your website and how enquiries reach you, and within two days we’ll send you a video with what we’d change.",
    },
  },
}

/* ───────────── Reformas e instaladores ───────────── */

export type RenovationsContent = {
  meta: Meta
  hero: Hero
  ticket: {
    title: string
    caption: string
    rows: { job: string; where: string; ok: boolean }[]
    stamp: string
  }
  filters: { title: string; intro: string; items: Item[] }
  photos: { title: string; body: string; captions: [string, string, string] }
  contact: Contact
}

export const renovations: Record<Locale, RenovationsContent> = {
  es: {
    meta: {
      title: "Anuncios para reformas e instaladores | Duban Ronald",
      description:
        "Campañas de Meta y Google para reformas, placas solares, aerotermia y climatización. Peticiones de presupuesto filtradas por zona, tipo de obra y plazo.",
    },
    hero: {
      tag: "Reformas, placas solares, aerotermia y climatización",
      h1: "Presupuestos para gente que quiere hacer la obra.",
      sub: "Cada visita para medir te cuesta una mañana. Por eso filtramos antes del formulario: zona, tipo de obra y cuándo quieren empezar. Lo que te llega al móvil ya trae esa información.",
      cta: "Pide tu diagnóstico gratis",
      note: "Vídeo con lo que vemos, en dos días.",
    },
    ticket: {
      title: "Peticiones de esta semana",
      caption: "Ejemplo con datos inventados",
      rows: [
        { job: "Reforma de baño", where: "Getafe · 9 km", ok: true },
        { job: "Aerotermia, casa de 120 m²", where: "Leganés · 6 km", ok: true },
        { job: "¿Cuánto cuesta una cocina?", where: "Sevilla · 530 km", ok: false },
        { job: "Placas solares, empezar en marzo", where: "Alcorcón · 4 km", ok: true },
        { job: "Solo pintar el salón", where: "No es lo tuyo", ok: false },
      ],
      stamp: "3 de 5 merecen visita",
    },
    filters: {
      title: "El filtro va antes del formulario",
      intro:
        "No hace falta un formulario largo. Hacen falta cuatro preguntas bien puestas, y que una de ellas deje fuera a quien vive a 200 km.",
      items: [
        {
          title: "Zona",
          body: "Anunciamos solo en los municipios donde trabajas, y aun así lo preguntamos en el formulario, porque los anuncios también los ve gente que está de paso.",
        },
        {
          title: "Tipo de obra",
          body: "Cocina, baño, reforma integral, placas o aerotermia. Antes de llamar ya sabes qué te piden.",
        },
        {
          title: "Cuándo quiere empezar",
          body: "No es lo mismo «este mes» que «el año que viene». Las dos valen, pero se llaman de forma distinta.",
        },
        {
          title: "Fotos",
          body: "Opcional. Si puede subir una foto del baño, llegas a la visita sabiendo lo que hay.",
        },
      ],
    },
    photos: {
      title: "Fotos de tus obras, no de catálogo",
      body: "Una cocina de banco de imágenes la puede poner cualquiera. Tus obras, con tu furgoneta en la puerta y tu equipo trabajando, solo las puedes enseñar tú. Te pedimos fotos y vídeos cortos hechos con el móvil y montamos los anuncios con eso.",
      captions: ["Antes", "Día 3", "Entregada"],
    },
    contact: {
      title: "¿Dónde trabajas y qué obras quieres más?",
      body: "Dinos tu zona y el tipo de trabajo que más te interesa. Miramos tus anuncios, tu web y cómo te llegan las peticiones, y en dos días te mandamos un vídeo con lo que haríamos.",
    },
  },
  en: {
    meta: {
      title: "Ads for renovation companies and installers | Duban Ronald",
      description:
        "Meta and Google campaigns for renovations, solar panels, heat pumps and air conditioning. Quote requests filtered by area, type of job and timing.",
    },
    hero: {
      tag: "Renovations, solar panels, heat pumps and air con",
      h1: "Quote requests from people who want the work done.",
      sub: "Every site visit costs you a morning. So we filter before the form: area, type of job and when they want to start. Whatever reaches your phone already has that on it.",
      cta: "Get your free audit",
      note: "A video of what we find, within two days.",
    },
    ticket: {
      title: "This week’s quote requests",
      caption: "Example with made-up data",
      rows: [
        { job: "Bathroom refit", where: "9 km away", ok: true },
        { job: "Heat pump, 120 m² house", where: "6 km away", ok: true },
        { job: "How much is a kitchen?", where: "530 km away", ok: false },
        { job: "Solar panels, start in March", where: "4 km away", ok: true },
        { job: "Just painting the lounge", where: "Not your trade", ok: false },
      ],
      stamp: "3 of 5 worth a visit",
    },
    filters: {
      title: "The filter goes before the form",
      intro:
        "You don’t need a long form. You need four well-placed questions, and one of them should rule out anyone who lives 200 km away.",
      items: [
        {
          title: "Area",
          body: "We only advertise in the towns you cover, and we still ask in the form, because people passing through see the ads too.",
        },
        {
          title: "Type of job",
          body: "Kitchen, bathroom, full refurb, solar or heat pump. You know what they want before you pick up the phone.",
        },
        {
          title: "When they want to start",
          body: "“This month” and “next year” are both worth having, but you call them differently.",
        },
        {
          title: "Photos",
          body: "Optional. If they can upload a photo of the bathroom, you turn up knowing what’s there.",
        },
      ],
    },
    photos: {
      title: "Photos of your jobs, not stock photos",
      body: "Anyone can post a kitchen from a stock library. Your jobs, with your van outside and your team at work, are something only you can show. We ask you for photos and short phone videos and build the ads from those.",
      captions: ["Before", "Day 3", "Finished"],
    },
    contact: {
      title: "Where do you work, and which jobs do you want more of?",
      body: "Tell us your area and the work you’re after. We’ll look at your ads, your website and how quote requests reach you, and within two days we’ll send you a video with what we’d do.",
    },
  },
}

/* ───────────── Inmobiliarias ───────────── */

type SignSide = { label: string; heading: string; items: string[] }

export type RealEstateContent = {
  meta: Meta
  hero: Hero & { caption: string; sign: string }
  split: { title: string; intro: string; sell: SignSide; buy: SignSide }
  metaRules: { tag: string; title: string; body: string }
  contact: Contact
}

export const realEstate: Record<Locale, RealEstateContent> = {
  es: {
    meta: {
      title: "Captación de propietarios para inmobiliarias | Duban Ronald",
      description:
        "Campañas de Meta y Google para inmobiliarias que necesitan producto: propietarios que quieren vender o alquilar y compradores que piden visita.",
    },
    hero: {
      tag: "Agencias inmobiliarias",
      h1: "El piso lo anuncia el portal. Al propietario lo buscamos nosotros.",
      sub: "Sin producto no hay ventas, y los portales están pensados para quien compra, no para quien vende. Montamos campañas para que los propietarios de tu zona te pidan una valoración antes de llamar a otra agencia.",
      cta: "Pide tu diagnóstico gratis",
      note: "Vídeo con lo que vemos, en dos días.",
      caption: "Alguien en esta calle está pensando en vender.",
      sign: "SE VENDE",
    },
    split: {
      title: "Dos campañas que no se mezclan",
      intro:
        "Quien vende y quien compra buscan cosas distintas, cuestan distinto y se cuentan aparte. Si van juntos en el mismo informe, nadie sabe qué está funcionando.",
      sell: {
        label: "Quiero vender",
        heading: "Captación",
        items: [
          "Anuncio en tu zona: «¿Cuánto vale tu piso?»",
          "Página de valoración con dirección, metros y teléfono",
          "Lo que contamos: valoraciones pedidas y encargos firmados",
        ],
      },
      buy: {
        label: "Quiero visitar",
        heading: "Compradores",
        items: [
          "Un anuncio por inmueble, con sus fotos y su precio",
          "Formulario para pedir visita sin salir del anuncio",
          "Lo que contamos: visitas pedidas y visitas hechas",
        ],
      },
    },
    metaRules: {
      tag: "Categoría especial",
      title: "Lo que cambia en Meta cuando anuncias vivienda",
      body: "Los anuncios de compra y alquiler de vivienda van en una categoría especial: no se puede elegir edad, sexo ni código postal, ni usar públicos parecidos a tus clientes. Lo que decide quién lo ve es el propio anuncio: la foto, la zona que nombra y la pregunta que hace. Por eso le dedicamos más tiempo a escribirlo que a segmentarlo.",
    },
    contact: {
      title: "¿En qué barrios te falta producto?",
      body: "Dinos tu zona y qué tipo de inmueble necesitas. Revisamos tus anuncios, tu web y cómo te llegan los contactos, y en dos días te mandamos un vídeo con lo que haríamos.",
    },
  },
  en: {
    meta: {
      title: "Valuation leads for estate agents | Duban Ronald",
      description:
        "Meta and Google campaigns for estate agents who need stock: homeowners who want to sell or let, and buyers asking for viewings, tracked separately.",
    },
    hero: {
      tag: "Estate and letting agents",
      h1: "Portals list the homes. We find the people selling them.",
      sub: "No stock, no sales, and property portals are built for buyers, not sellers. We run campaigns so homeowners in your area ask you for a valuation before they ring another agent.",
      cta: "Get your free audit",
      note: "A video of what we find, within two days.",
      caption: "Someone on this street is thinking of selling.",
      sign: "FOR SALE",
    },
    split: {
      title: "Two campaigns that never mix",
      intro:
        "Sellers and buyers want different things, cost different amounts and get counted separately. Put them in the same report and nobody knows what’s working.",
      sell: {
        label: "I want to sell",
        heading: "Vendors",
        items: [
          "An ad in your area: “What’s your home worth?”",
          "A valuation page with address, size and phone number",
          "What we count: valuations requested and instructions won",
        ],
      },
      buy: {
        label: "I want a viewing",
        heading: "Buyers",
        items: [
          "One ad per property, with its photos and price",
          "A form to book a viewing without leaving the ad",
          "What we count: viewings requested and viewings done",
        ],
      },
    },
    metaRules: {
      tag: "Special ad category",
      title: "What changes on Meta when you advertise property",
      body: "Ads for buying or renting a home go into a special category: you can’t pick age, gender or postcode, or use audiences that look like your clients. What decides who sees the ad is the ad itself: the photo, the area it names and the question it asks. That’s why we spend more time writing it than targeting it.",
    },
    contact: {
      title: "Which areas are you short of stock in?",
      body: "Tell us your area and the type of property you need. We’ll look at your ads, your website and how enquiries reach you, and within two days we’ll send you a video with what we’d do.",
    },
  },
}

/* ───────────── Academias ───────────── */

export type SchoolsContent = {
  meta: Meta
  hero: Hero
  calendar: { label: string; months: string[]; enrol: string; exams: string }
  register: {
    title: string
    intro: string
    caption: string
    cols: [string, string, string, string]
    rows: { name: string; marks: [boolean, boolean, boolean] }[]
    outro: string
  }
  plan: { title: string; phases: Item[]; note: Item }
  contact: Contact
}

export const schools: Record<Locale, SchoolsContent> = {
  es: {
    meta: {
      title: "Anuncios para academias y oposiciones | Duban Ronald",
      description:
        "Campañas de Meta y Google para academias: clases de prueba y llamadas con el centro, con las campañas preparadas antes de cada periodo de matrícula.",
    },
    hero: {
      tag: "Idiomas, oposiciones, refuerzo y formación",
      h1: "La clase llena antes de que empiece el curso.",
      sub: "Una academia no vende igual todo el año. Preparamos las campañas antes de cada matrícula, llevamos a la gente a una clase de prueba o a una llamada con el centro, y te decimos cuántos acaban matriculándose.",
      cta: "Pide tu diagnóstico gratis",
      note: "Vídeo con lo que vemos, en dos días.",
    },
    calendar: {
      label: "Calendario de ejemplo",
      months: ["Sep", "Oct", "Nov", "Dic", "Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago"],
      enrol: "Matrícula",
      exams: "Exámenes",
    },
    register: {
      title: "Medimos hasta la matrícula, no hasta el clic",
      intro: "Lo apuntamos como lo haría un profesor: quién reservó la clase de prueba, quién vino y quién se quedó.",
      caption: "Lista de ejemplo, nombres inventados",
      cols: ["Alumno", "Reserva prueba", "Viene", "Se matricula"],
      rows: [
        { name: "Lucía M.", marks: [true, true, true] },
        { name: "Javier R.", marks: [true, true, false] },
        { name: "Aitana P.", marks: [true, false, false] },
        { name: "Omar S.", marks: [true, true, true] },
      ],
      outro: "Con esto sabemos qué anuncio trae alumnos y cuál solo llena la clase de prueba.",
    },
    plan: {
      title: "Las campañas empiezan antes que la matrícula",
      phases: [
        { title: "Semanas antes", body: "Probamos anuncios y páginas con poco presupuesto, para llegar a la matrícula sabiendo qué funciona." },
        { title: "Matrícula abierta", body: "Subimos el presupuesto en lo que ya ha demostrado traer alumnos." },
        { title: "Curso empezado", body: "Bajamos el ritmo y llenamos las plazas sueltas que queden." },
      ],
      note: {
        title: "¿Oposiciones?",
        body: "Ahí manda la convocatoria. Dejamos la campaña preparada para encenderla el mismo día que se publica.",
      },
    },
    contact: {
      title: "¿Cuándo abres la próxima matrícula?",
      body: "Dinos qué cursos quieres llenar y para cuándo. Revisamos tus anuncios, tu web y cómo te llegan los interesados, y en dos días te mandamos un vídeo con lo que haríamos.",
    },
  },
  en: {
    meta: {
      title: "Ads for language schools and exam prep | Duban Ronald",
      description:
        "Meta and Google campaigns for schools and academies: trial lessons and calls with your team, with campaigns ready before each enrolment period.",
    },
    hero: {
      tag: "Language schools, exam prep, tutoring and training",
      h1: "A full class before term starts.",
      sub: "Schools don’t sell evenly through the year. We get campaigns ready before each enrolment period, send people to a trial lesson or a call with your team, and tell you how many end up enrolling.",
      cta: "Get your free audit",
      note: "A video of what we find, within two days.",
    },
    calendar: {
      label: "Example calendar",
      months: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
      enrol: "Enrolment",
      exams: "Exams",
    },
    register: {
      title: "We track to enrolment, not to the click",
      intro: "We keep it the way a teacher would: who booked a trial lesson, who came and who stayed.",
      caption: "Example register, made-up names",
      cols: ["Student", "Booked trial", "Came", "Enrolled"],
      rows: [
        { name: "Lucy M.", marks: [true, true, true] },
        { name: "James R.", marks: [true, true, false] },
        { name: "Aisha P.", marks: [true, false, false] },
        { name: "Omar S.", marks: [true, true, true] },
      ],
      outro: "That tells us which ad brings in students and which one only fills the trial lesson.",
    },
    plan: {
      title: "Campaigns start before enrolment does",
      phases: [
        { title: "Weeks before", body: "We test ads and pages on a small budget, so we reach enrolment knowing what works." },
        { title: "Enrolment open", body: "We put more budget behind whatever has already brought in students." },
        { title: "Term under way", body: "We ease off and fill any places still free." },
      ],
      note: {
        title: "Exam prep?",
        body: "The exam calendar sets the pace. We keep the campaign ready to switch on the day the dates come out.",
      },
    },
    contact: {
      title: "When does your next enrolment open?",
      body: "Tell us which courses you want to fill and by when. We’ll look at your ads, your website and how enquiries reach you, and within two days we’ll send you a video with what we’d do.",
    },
  },
}
