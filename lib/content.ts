export type Locale = "es" | "en"

type Pair = { title: string; body: string }

export type HomeContent = {
  meta: { title: string; description: string }
  nav: { how: string; who: string; faq: string; cta: string; otherLang: string; otherLangHref: string; tagline: string }
  hero: { tag: string; h1: string; sub: string; cta: string; note: string }
  problems: { title: string; items: Pair[] }
  sectors: { title: string; intro: string; items: Pair[]; note: Pair }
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
  footer: { cookies: string; cookiesHref: string; cookieSettings: string; signoff: string; contact: string; legal: string }
}

export const EMAIL = "hello@dubanronald.com"

export const home: Record<Locale, HomeContent> = {
  es: {
    meta: {
      title: "Agencia de anuncios en Meta y Google | Duban Ronald",
      description:
        "Llevamos tus anuncios de Meta y Google y lo que pasa después del clic: la página, el formulario y el aviso para llamar a tiempo. Diagnóstico gratis en vídeo.",
    },
    nav: {
      how: "Cómo trabajamos",
      who: "Para quién",
      faq: "Preguntas",
      cta: "Diagnóstico gratis",
      otherLang: "EN",
      otherLangHref: "/en",
      tagline: "Publicidad · Meta y Google",
    },
    hero: {
      tag: "Para negocios que trabajan con cita previa",
      h1: "Hacemos que suene el teléfono.",
      sub: "Anuncios en Meta y Google, y todo lo que pasa después del clic.",
      cta: "Pide tu diagnóstico gratis",
      note: "Diagnóstico en vídeo, en dos días.",
    },
    problems: {
      title: "Lo que solemos encontrar cuando una cuenta no funciona",
      items: [
        {
          title: "La web no dice lo mismo que el anuncio",
          body: "El anuncio promete una oferta y el clic lleva a la portada. Quien llega no la encuentra y se va.",
        },
        {
          title: "Las consultas se contestan tarde",
          body: "Llega el martes a las seis y alguien la ve el jueves. Para entonces ya ha pedido presupuesto en otro sitio.",
        },
        {
          title: "Nadie sabe qué anuncio trae los clientes",
          body: "Mirando solo clics es fácil apagar la campaña que más llamadas traía. Medimos hasta la consulta.",
        },
      ],
    },
    sectors: {
      title: "Trabajamos con negocios que venden en una visita o una llamada",
      intro:
        "Si tu cliente pide cita, presupuesto o una clase de prueba antes de comprar, es para ti.",
      items: [
        {
          title: "Clínicas",
          body: "Primeras visitas de estética y dental, con seguimiento hasta la cita.",
        },
        {
          title: "Reformas e instaladores",
          body: "Presupuestos de cocinas, baños, placas o aerotermia, filtrados por zona.",
        },
        {
          title: "Inmobiliarias",
          body: "Propietarios que venden y compradores que piden visita, medidos por separado.",
        },
        {
          title: "Academias",
          body: "Matrículas para cursos, oposiciones o idiomas, desde una clase de prueba.",
        },
      ],
      note: { title: "¿Tu negocio no está en la lista?", body: "Si vendes con cita previa, escríbenos igual." },
    },
    update: {
      title: "Todos los lunes te escribimos",
      body: "Un mensaje corto con cómo fue la semana y qué necesitamos de ti. Si algo se rompe un miércoles, te enteras ese miércoles.",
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
          body: "Cuentas, píxel y Analytics son tuyos. Si un día lo dejamos, te lo quedas todo.",
        },
        { title: "Sin permanencia.", body: "Pagas mes a mes y lo puedes dejar cuando quieras." },
        {
          title: "Las malas noticias te las damos nosotros.",
          body: "Si algo va mal, te lo contamos antes de que lo veas en los números.",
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
      body: "Miramos tus anuncios, tu web y cómo mides, y en dos días te mandamos un vídeo con lo que cambiaríamos. Gratis y sin compromiso.",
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
    footer: {
      cookies: "Política de cookies",
      cookiesHref: "/es/cookies",
      cookieSettings: "Configurar cookies",
      signoff: "Hacemos que suene el teléfono.",
      contact: "Contacto",
      legal: "Legal",
    },
  },
  en: {
    meta: {
      title: "Meta and Google Ads agency | Duban Ronald",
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
      tagline: "Advertising · Meta & Google",
    },
    hero: {
      tag: "For businesses that run on appointments",
      h1: "We make the phone ring.",
      sub: "Meta and Google ads, plus everything that happens after the click.",
      cta: "Get your free audit",
      note: "A video audit within two days.",
    },
    problems: {
      title: "What we usually find when an account isn’t working",
      items: [
        {
          title: "The page doesn’t match the ad",
          body: "The ad promises an offer and the click lands on your homepage. People can’t find it, so they leave.",
        },
        {
          title: "Enquiries get answered late",
          body: "It arrives at six on Tuesday and someone sees it on Thursday. By then they’ve asked somebody else.",
        },
        {
          title: "Nobody knows which ad brings in customers",
          body: "Looking only at clicks, it’s easy to switch off the campaign bringing the most calls. We track to the enquiry.",
        },
      ],
    },
    sectors: {
      title: "We work with businesses that sell through a visit or a phone call",
      intro:
        "If your customers book, ask for a quote or try a class before they buy, this is for you.",
      items: [
        {
          title: "Clinics",
          body: "First visits for aesthetic and dental treatments, followed up to the appointment.",
        },
        {
          title: "Home improvement",
          body: "Quotes for kitchens, bathrooms, solar or heat pumps, filtered by area.",
        },
        {
          title: "Estate agents",
          body: "Sellers and buyers asking for viewings, tracked separately.",
        },
        {
          title: "Schools and training",
          body: "Sign-ups for courses, exam prep or languages, starting with a trial lesson.",
        },
      ],
      note: { title: "Not on the list?", body: "If you sell by appointment, get in touch anyway." },
    },
    update: {
      title: "Every Monday, we write to you",
      body: "A short message on how the week went and what we need from you. If something breaks on a Wednesday, you hear about it that Wednesday.",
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
          body: "Ad accounts, pixel and Analytics are yours. If we ever part ways, you keep it all.",
        },
        { title: "No lock-in.", body: "You pay month to month and can stop whenever you like." },
        {
          title: "You hear the bad news from us.",
          body: "If something goes wrong, we tell you before you see it in the numbers.",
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
      body: "We look at your ads, your site and your tracking, and within two days send you a video with what we’d change. Free, no commitment.",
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
    footer: {
      cookies: "Cookie policy",
      cookiesHref: "/cookies",
      cookieSettings: "Cookie settings",
      signoff: "We make the phone ring.",
      contact: "Contact",
      legal: "Legal",
    },
  },
}
