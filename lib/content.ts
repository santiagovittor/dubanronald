export type Locale = "es" | "en"

type Pair = { title: string; body: string }

export type HomeContent = {
  meta: { title: string; description: string }
  nav: { how: string; who: string; faq: string; cta: string; otherLang: string; otherLangHref: string }
  hero: { tag: string; h1: string; sub: string; cta: string; note: string }
  problems: { title: string; items: Pair[] }
  sectors: { title: string; intro: string; items: Pair[]; note: string }
  update: {
    title: string
    body: string
    label: string
    greeting: string
    lines: string[]
    last: string
  }
  promises: { title: string; items: Pair[] }
  faq: { title: string; items: { q: string; a: string }[] }
  form: {
    title: string
    body: string
    note: string
    labels: { name: string; whatsapp: string; website: string; business: string; budget: string }
    budgetOptions: string[]
    budgetPlaceholder: string
    send: string
    sending: string
    privacy: string
    required: string
    invalidPhone: string
    success: string
    error: string
  }
  footer: { cookies: string; cookiesHref: string; cookieSettings: string }
}

export const EMAIL = "hello@dubanronald.com"

export const home: Record<Locale, HomeContent> = {
  es: {
    meta: {
      title: "Duban Ronald | Anuncios en Meta y Google para negocios con cita previa",
      description:
        "Llevamos tus anuncios de Meta y Google y todo lo que pasa después del clic: la página, el formulario y el aviso para llamar a tiempo. Diagnóstico gratis en vídeo.",
    },
    nav: {
      how: "Cómo trabajamos",
      who: "Para quién",
      faq: "Preguntas",
      cta: "Diagnóstico gratis",
      otherLang: "EN",
      otherLangHref: "/en",
    },
    hero: {
      tag: "Para negocios que trabajan con cita previa",
      h1: "Hacemos que suene el teléfono.",
      sub: "Llevamos tus anuncios de Meta y Google, y también lo que pasa cuando alguien hace clic: la página a la que llega, el formulario que rellena y el aviso para que le llames antes de que se enfríe.",
      cta: "Pide tu diagnóstico gratis",
      note: "En dos días te mandamos un vídeo con lo que hemos visto.",
    },
    problems: {
      title: "Lo que solemos encontrar cuando una cuenta no funciona",
      items: [
        {
          title: "La web no dice lo mismo que el anuncio",
          body: "El anuncio habla de una oferta concreta y el clic lleva a la portada, con el menú y la lista de servicios de siempre. Quien llega no encuentra lo que vio y se va, pero el clic ya está cobrado.",
        },
        {
          title: "Las consultas se contestan tarde",
          body: "Entra una consulta el martes a las seis de la tarde y alguien la ve el jueves por la mañana, cuando esa persona ya ha pedido presupuesto en otros dos sitios.",
        },
        {
          title: "Nadie sabe qué anuncio trae los clientes",
          body: "Si solo miras clics y visitas, es fácil apagar la campaña que más llamadas traía. Por eso medimos hasta la consulta y, cuando el negocio nos deja, hasta la venta.",
        },
      ],
    },
    sectors: {
      title: "Trabajamos con negocios que venden en una visita o una llamada",
      intro:
        "Si tu cliente pide cita, presupuesto o una clase de prueba antes de comprar, esto va contigo. Nos centramos en cuatro sectores:",
      items: [
        {
          title: "Clínicas",
          body: "Primeras visitas para tratamientos de estética y dentales, con un seguimiento pensado para que el paciente no se enfríe entre la consulta y la cita.",
        },
        {
          title: "Reformas e instaladores",
          body: "Peticiones de presupuesto para cocinas, baños, placas solares o aerotermia, filtradas por zona para que no acabes viendo obras a 80 km.",
        },
        {
          title: "Inmobiliarias",
          body: "Propietarios que quieren vender y compradores que piden visita. Medimos cada cosa por separado para que sepas cuánto te cuesta cada una.",
        },
        {
          title: "Academias",
          body: "Matrículas para cursos, oposiciones o idiomas, empezando por una clase de prueba o una llamada con el centro.",
        },
      ],
      note: "¿Tu negocio no está en la lista? Si vendes con cita previa, escríbenos igual.",
    },
    update: {
      title: "Todos los lunes te escribimos",
      body: "Un mensaje corto por WhatsApp o email con cómo ha ido la semana y qué necesitamos de ti. Si algo se rompe un miércoles, te avisamos ese mismo miércoles.",
      label: "Así es un lunes normal (ejemplo con datos inventados)",
      greeting: "Hola Marta, te cuento cómo ha ido la semana.",
      lines: [
        "Han entrado 14 consultas, 9 desde Google y 5 desde Instagram.",
        "El anuncio de baños lo hemos pausado porque gastaba bastante y no traía llamadas.",
        "Ojo, que hay tres consultas del jueves sin contestar. ¿Puedes llamarlas hoy?",
      ],
      last: "Y si tienes fotos de las dos últimas obras, nos vendrían muy bien para los anuncios nuevos.",
    },
    promises: {
      title: "Esto lo ponemos por escrito",
      items: [
        {
          title: "Todo queda a tu nombre.",
          body: "Las cuentas de anuncios, el píxel y Analytics se crean a tu nombre, así que si un día dejamos de trabajar juntos te lo quedas todo.",
        },
        { title: "Sin permanencia.", body: "Pagas mes a mes y lo puedes dejar cuando quieras." },
        {
          title: "Las malas noticias te las damos nosotros.",
          body: "Si un mes va peor o algo deja de funcionar, te enteras por nosotros antes de verlo en los números.",
        },
        {
          title: "Hablas siempre con la misma persona.",
          body: "La que lleva tu cuenta es la que te contesta el WhatsApp.",
        },
      ],
    },
    faq: {
      title: "Preguntas que nos hacen siempre",
      items: [
        {
          q: "¿Cuánto tengo que invertir en anuncios?",
          a: "Depende del sector y de la zona. En el diagnóstico te damos una cifra realista para tu caso, y si con lo que tienes pensado no da para conseguir resultados, te lo decimos antes de empezar.",
        },
        {
          q: "¿Cuánto cobráis?",
          a: "Una cuota mensual fija que depende de cuántas campañas y páginas haya que llevar. Te la damos cerrada después del diagnóstico, sin letra pequeña.",
        },
        {
          q: "¿Hay permanencia?",
          a: "No. Pagas mes a mes y puedes dejarlo cuando quieras; las cuentas y los datos siguen siendo tuyos.",
        },
        {
          q: "¿Cuándo empiezan a llegar consultas?",
          a: "Depende del sector, pero el primer mes ya da datos para saber qué funciona y qué no. Bajar el coste por consulta lleva más tiempo, y te vamos contando cada semana qué estamos probando.",
        },
        {
          q: "¿Trabajáis fuera de España?",
          a: "Sí. Trabajamos en español y en inglés, con negocios de toda Europa.",
        },
        {
          q: "¿Necesito tener web?",
          a: "No hace falta. Si no tienes, o la que tienes no está pensada para recibir consultas, te hacemos una página para cada campaña.",
        },
      ],
    },
    form: {
      title: "Háblanos de tu negocio",
      body: "Le echamos un vistazo a tus anuncios, a tu web y a cómo estás midiendo, y en dos días te mandamos un vídeo explicando lo que cambiaríamos. Es gratis y no te compromete a nada.",
      note: "Lo lee y lo contesta alguien del equipo.",
      labels: {
        name: "Nombre",
        whatsapp: "WhatsApp",
        website: "Tu web o Instagram",
        business: "¿A qué se dedica tu negocio?",
        budget: "¿Cuánto inviertes al mes en anuncios?",
      },
      budgetOptions: ["Todavía nada", "Menos de 500 €", "Entre 500 y 1.500 €", "Más de 1.500 €"],
      budgetPlaceholder: "Elige una opción",
      send: "Enviar",
      sending: "Enviando…",
      privacy: "Usamos tus datos solo para contestarte sobre el diagnóstico.",
      required: "Falta este dato.",
      invalidPhone: "Revisa el número, con prefijo si no es de España.",
      success:
        "Recibido. Te escribimos por WhatsApp en cuanto lo veamos, y en dos días tienes el vídeo con el diagnóstico.",
      error: "No se ha podido enviar. Prueba otra vez o escríbenos a",
    },
    footer: { cookies: "Política de cookies", cookiesHref: "/es/cookies", cookieSettings: "Configurar cookies" },
  },
  en: {
    meta: {
      title: "Duban Ronald | Meta and Google ads for appointment-based businesses",
      description:
        "We run your Meta and Google ads and everything after the click: the landing page, the form and the alert to call people back in time. Free video audit.",
    },
    nav: {
      how: "How we work",
      who: "Who it’s for",
      faq: "FAQ",
      cta: "Free audit",
      otherLang: "ES",
      otherLangHref: "/es",
    },
    hero: {
      tag: "For businesses that run on appointments",
      h1: "We make the phone ring.",
      sub: "We run your Meta and Google ads, and we also handle what happens after the click: the page people land on, the form they fill in and the alert that tells you to call them while they’re still interested.",
      cta: "Get your free audit",
      note: "Within two days you’ll get a short video of what we found.",
    },
    problems: {
      title: "What we usually find when an account isn’t working",
      items: [
        {
          title: "The page doesn’t match the ad",
          body: "The ad mentions a specific offer, and the click lands on your homepage with the usual menu and list of services. People can’t find what they saw, so they leave, and you’ve already paid for that click.",
        },
        {
          title: "Enquiries get answered late",
          body: "Someone fills in your form at six on a Tuesday evening and nobody sees it until Thursday morning. By then they’ve asked two other companies for a quote.",
        },
        {
          title: "Nobody knows which ad brings in customers",
          body: "If you only look at clicks and visits, it’s easy to switch off the campaign that was bringing in the most calls. That’s why we track all the way to the enquiry and, when the business lets us, to the sale.",
        },
      ],
    },
    sectors: {
      title: "We work with businesses that sell through a visit or a phone call",
      intro:
        "If your customers book an appointment, ask for a quote or try a class before they buy, this is for you. We focus on four sectors:",
      items: [
        {
          title: "Clinics",
          body: "First visits for aesthetic and dental treatments, with follow-up designed so patients don’t go cold between the enquiry and the appointment.",
        },
        {
          title: "Home improvement",
          body: "Quote requests for kitchens, bathrooms, solar panels or heat pumps, filtered by area so you’re not driving 80 km to look at a job.",
        },
        {
          title: "Estate agents",
          body: "Homeowners who want to sell and buyers who ask for a viewing, tracked separately so you know what each one costs you.",
        },
        {
          title: "Schools and training",
          body: "Sign-ups for courses, exam prep or language classes, starting with a trial lesson or a call with your team.",
        },
      ],
      note: "Not on the list? If you sell by appointment, get in touch anyway.",
    },
    update: {
      title: "Every Monday, we write to you",
      body: "A short WhatsApp or email on how the week went and what we need from you. If something breaks on a Wednesday, you hear from us that same Wednesday.",
      label: "A typical Monday (example with made-up numbers)",
      greeting: "Hi Marta, here’s how the week went.",
      lines: [
        "14 enquiries came in, 9 from Google and 5 from Instagram.",
        "We’ve paused the bathrooms ad because it was spending a fair bit and not bringing in calls.",
        "Heads up: three enquiries from Thursday still haven’t been answered. Could you call them today?",
      ],
      last: "And if you have photos of your last two jobs, they’d be really useful for the new ads.",
    },
    promises: {
      title: "We put this in writing",
      items: [
        {
          title: "Everything is in your name.",
          body: "Ad accounts, pixel and Analytics are set up under your name, so if we ever stop working together, you keep all of it.",
        },
        { title: "No lock-in.", body: "You pay month to month and can stop whenever you like." },
        {
          title: "You hear the bad news from us.",
          body: "If a month goes worse or something stops working, we tell you before you spot it in the numbers.",
        },
        { title: "Always the same person.", body: "Whoever runs your account is the one answering your WhatsApp." },
      ],
    },
    faq: {
      title: "Questions we always get asked",
      items: [
        {
          q: "How much do I need to spend on ads?",
          a: "It depends on your sector and your area. In the audit we’ll give you a realistic figure for your case, and if your budget won’t get results, we’ll say so before we start.",
        },
        {
          q: "How much do you charge?",
          a: "A fixed monthly fee based on how many campaigns and pages we need to run. You’ll get an exact number after the audit, with no small print.",
        },
        {
          q: "Is there a minimum contract?",
          a: "No. You pay month to month and can leave whenever you want; the accounts and the data stay yours.",
        },
        {
          q: "How soon will enquiries start coming in?",
          a: "It depends on the sector, but the first month gives enough data to see what’s working. Bringing the cost per enquiry down takes longer, and we’ll tell you every week what we’re testing.",
        },
        { q: "Do you work outside Spain?", a: "Yes. We work in English and Spanish, with businesses anywhere in Europe." },
        {
          q: "Do I need a website?",
          a: "No. If you don’t have one, or yours isn’t set up to take enquiries, we’ll build a page for each campaign.",
        },
      ],
    },
    form: {
      title: "Tell us about your business",
      body: "We’ll look at your ads, your website and how you’re tracking results, and within two days we’ll send you a video explaining what we’d change. It’s free and there’s no commitment.",
      note: "Someone on our team reads it and replies.",
      labels: {
        name: "Name",
        whatsapp: "WhatsApp",
        website: "Your website or Instagram",
        business: "What does your business do?",
        budget: "How much do you spend on ads each month?",
      },
      budgetOptions: ["Nothing yet", "Under €500", "€500 to €1,500", "Over €1,500"],
      budgetPlaceholder: "Pick one",
      send: "Send",
      sending: "Sending…",
      privacy: "We only use your details to get back to you about the audit.",
      required: "We need this one.",
      invalidPhone: "Check the number, with the country code.",
      success: "Got it. We’ll message you on WhatsApp as soon as we see it, and you’ll have the video audit within two days.",
      error: "Something went wrong. Try again or email us at",
    },
    footer: { cookies: "Cookie policy", cookiesHref: "/cookies", cookieSettings: "Cookie settings" },
  },
}
