/* =========================================================
   Site copy in English.

   Mirrors ./es.js key by key: the Spanish file is the source of truth,
   so anything added there has to be added here too. It is a translation,
   not a second site: the routes, the brand names and the client names
   stay exactly as they are.
========================================================= */

const en = {
  codigo: 'en',
  lang: 'en',
  locale: 'en_US',

  idioma: {
    aria: 'Switch the site language to Spanish',
    titulo: 'Español / English',
  },

  layout: {
    saltarContenido: 'Skip to main content',
  },

  header: {
    logoAria: 'Shinka Studio, go to the homepage',
    abrirMenu: 'Open menu',
    cerrarMenu: 'Close menu',
  },

  nav: {
    aria: 'Main navigation',
    inicio: 'Home',
    servicios: 'Services',
    nosotros: 'About us',
    contacto: 'Contact',
    cta: 'Get a quote',
  },

  banner: {
    label: 'Shinka Studio work and services',
    roldescripcion: 'rotating banner',
    pausar: 'Pause the image rotation',
    reanudar: 'Resume the image rotation',
    irA: (n, total) => `Show image ${n} of ${total}`,
  },

  carrusel: {
    galeria: 'Image gallery',
    anterior: 'Previous image',
    siguiente: 'Next image',
    irA: (n, total) => `Go to image ${n} of ${total}`,
  },

  puntuacion: {
    aria: (valor, total) => `Rating: ${valor} out of ${total} stars`,
  },

  whatsapp: {
    aria: 'Message us on WhatsApp',
    label: 'Chat with us',
    mensaje: 'Hi Shinka Studio, I saw your website and I would like to ask about a project.',
  },

  footer: {
    tagline:
      'Argentine web design and development studio. We make your business look as good as what it offers.',
    redesAria: 'Social media',
    enlacesAria: 'Site links',
    whatsappAria: 'Message us on WhatsApp',
    instagramAria: 'Follow us on Instagram',
    emailAria: 'Send us an email',
    githubAria: 'See our GitHub',
    tituloNavegacion: 'Navigation',
    tituloServicios: 'Services',
    tituloContacto: 'Contact',
    enlaceInicio: 'Home',
    enlaceServicios: 'Services',
    enlaceNosotros: 'About us',
    enlaceContacto: 'Contact',
    servicios: [
      'Landing pages',
      'Online stores / E-commerce',
      'Custom management systems',
      'Redesign and SEO optimisation',
    ],
    alcance: 'We work across Argentina',
    horario: 'Mon to Fri, 9 am to 7 pm',
    derechos: 'All rights reserved.',
    lema: 'Driving the digital growth of local industry.',
    cookies: 'Cookie preferences',
  },

  cookies: {
    fueraTitulo: 'Your visits are not being counted',
    fueraTexto:
      'You asked to be left out of our measurements and we are honouring that: nothing about your browsing is recorded, not even anonymously.',
    fueraVolver: 'Start counting my visits again',
    fueraDejar: 'Leave it as it is',
    titulo: 'Cookies and visit measurement',
    texto1:
      'We always measure visits anonymously: which pages are read and where people arrive from. We do not store your IP address or anything that identifies you.',
    texto2:
      'If you accept, we also store a cookie holding a random number that lasts one year. It is the only thing that lets us know how many people come back. It is not advertising and it is not shared with anyone.',
    detalle:
      'If you would rather be left out entirely, you can ask us not to count your visits: nothing is recorded, not even anonymously. The preference is saved in this browser and you can change it again from here.',
    aceptar: 'Accept the cookie',
    rechazar: 'Continue without cookies',
    noContar: 'Do not count my visits',
    masOpciones: 'More options',
  },

  home: {
    hero: {
      eyebrow: 'Web design in Argentina',
      tituloAntes: 'Your business’s first impression, ',
      tituloDestacado: 'done right',
      tituloDespues: '.',
      lead:
        'We build websites with original design so your customers trust you before they even write to you.',
      ctaPrimario: 'Get a free quote',
      ctaSecundario: 'See services',
      confianza: [
        'Original design, no templates',
        'Quote within 24 business hours',
        'We serve the whole country',
      ],
      bannerLabel: 'Web projects developed by Shinka Studio',
      alts: [
        'Hamoui’s Auto Brokers website, vehicle sales with delivery across the United States',
        'Professional web design developed by Shinka Studio',
        'Servicio Técnico PDC website, appliance repair in the Riviera Maya',
        'Reynitas website, catalogue of handmade jewellery and accessories',
      ],
    },

    diferenciales: [
      {
        titulo: 'Original design, not templates',
        texto:
          'Every site is drawn from scratch for your brand. No other business will have one like yours.',
      },
      {
        titulo: 'Flawless on every screen',
        texto:
          'The same care on phone, tablet and desktop. Nothing shifts, nothing breaks, nothing is left half done.',
      },
      {
        titulo: 'Attention to detail',
        texto:
          'Typography, colour and spacing chosen one by one. Plus fast loading, because a slow site ruins the best design.',
      },
    ],

    servicios: {
      eyebrow: 'What we offer',
      titulo: 'Custom web design and development',
      lead:
        'Pick the kind of project your business needs. We design and code everything to measure: no generic templates and no hidden costs.',
      cta: 'Learn more',
      items: [
        {
          titulo: 'Landing Pages',
          texto:
            'A single view, polished down to the detail, so the first impression is enough. Ideal for presenting a service or a campaign.',
          alt: 'Landing page design optimised for conversion',
        },
        {
          titulo: 'Online Stores',
          texto:
            'A catalogue where your products look as good as they deserve, with a cart and online payments. Selling is also about how it looks.',
          alt: 'Online store development with cart and payment gateway',
        },
        {
          titulo: 'Custom Systems',
          texto:
            'Dashboards and management apps with a clear interface that is pleasant to use, not the usual grey spreadsheet.',
          alt: 'Custom web management system for companies',
        },
      ],
    },

    proceso: {
      eyebrow: 'How we work',
      titulo: 'From the idea to a published site in four steps',
      lead: 'A clear process, with defined deadlines and direct communication at every stage.',
      pasos: [
        {
          titulo: 'We talk',
          texto: 'We get to know your business, your customers and what you need the site to achieve.',
        },
        {
          titulo: 'We design',
          texto: 'We put together the visual proposal and the content structure for you to approve.',
        },
        {
          titulo: 'We develop',
          texto: 'We code the design exactly as you approved it, tidy on every screen.',
        },
        {
          titulo: 'We publish',
          texto: 'We put it online, measure it and stay with you after the launch.',
        },
      ],
    },

    portfolio: {
      eyebrow: 'Portfolio',
      titulo: 'Who has trusted us',
      lead: 'Real projects for Argentine businesses. Take a look and judge for yourself.',
      verSitio: 'Visit site',
      verSitioAria: (nombre) => `Visit the ${nombre} website, opens in a new tab`,
      proyectoLabel: (nombre) => `Web project for ${nombre}`,
      clientes: {
        pdc: {
          rubro: 'Website for at-home appliance repair in the Riviera Maya',
          alts: [
            'Servicio Técnico PDC website, home page of the appliance repair service',
            'Servicio Técnico PDC website, appliances the service repairs',
            'Servicio Técnico PDC website, appliance brands it works with',
            'Servicio Técnico PDC website, service benefits and warning signs',
            'Servicio Técnico PDC website, coverage areas of the at-home service',
            'Servicio Técnico PDC website, gallery of completed jobs',
            'Servicio Técnico PDC website, contact section and opening hours',
          ],
        },
        reynitas: {
          rubro: 'Online catalogue of handmade jewellery and accessories',
          alts: [
            'Reynitas website, home page of handmade accessories',
            'Reynitas website, categories for necklaces, bracelets and the kids line',
            'Reynitas website, gallery of available pieces',
            'Reynitas website, jewellery catalogue',
            'Reynitas website, contact and shipping section',
          ],
        },
        adriana: {
          rubro: 'Professional site for public relations and brand partnerships',
          alts: [
            'Adriana De Torres website, public relations home page',
            'Adriana De Torres website, featured projects',
            'Adriana De Torres website, brands that trusted her and services',
            'Adriana De Torres website, contact section',
          ],
        },
        kontra: {
          rubro: 'Website selling handmade puppets',
          alts: [
            'Kontra Korriente website, home page',
            'Kontra Korriente website, puppet catalogue',
            'Kontra Korriente website, product detail',
          ],
        },
        lucia: {
          rubro: 'Website for professional beauty and make-up services',
          alts: [
            'Lucía Sánchez website, home page',
            'Lucía Sánchez website, beauty services',
            'Lucía Sánchez website, gallery of work',
          ],
        },
      },
    },

    faq: {
      eyebrow: 'Frequently asked questions',
      titulo: 'What people ask us most',
      lead: 'If your question is not here, message us on WhatsApp and we will answer straight away.',
      preguntas: [
        {
          question: 'How much does a website cost in Argentina?',
          answer:
            'The price depends on the type of project. A landing page is the most affordable option, an online store involves a catalogue and payment methods, and a custom system is quoted according to its features. We look at your case and send you a free quote with no strings attached.',
        },
        {
          question: 'How long does it take to develop a website?',
          answer:
            'A landing page is usually ready in 1 to 2 weeks, an online store takes between 3 and 6 weeks, and a custom system is defined by its scope. We always agree on a deadline in writing before we start.',
        },
        {
          question: 'Will the site show up on Google?',
          answer:
            'Yes. Every project we deliver includes technical SEO: optimised titles and descriptions, semantic structure, structured data, a sitemap and good loading performance, which are the factors Google weighs when ranking a site.',
        },
        {
          question: 'Do you work with clients across the country?',
          answer:
            'Yes. We work remotely with small businesses, shops and entrepreneurs all over Argentina. We coordinate everything by video call, WhatsApp and email.',
        },
        {
          question: 'Can I update the content myself?',
          answer:
            'Yes. Depending on the project we add an admin panel so you can upload products, prices or news without depending on us, and we train you to use it.',
        },
      ],
    },

    ctaFinal: {
      titulo: 'Ready for the website your business deserves?',
      texto:
        'Tell us your idea and we will send you a proposal with scope, deadlines and price in under 24 business hours. No strings attached.',
      boton: 'I want my quote',
      whatsapp: 'Message us on WhatsApp',
    },
  },

  servicios: {
    hero: {
      eyebrow: 'Services',
      titulo: 'Custom web design for your business',
      lead:
        'We design and code every project from scratch, with no templates. Choose the solution you need and we will send you a quote with scope and deadlines in under 24 business hours.',
      cta: 'Quote my project',
    },

    subtituloIncluye: 'What it includes',
    idealPara: 'Ideal for:',
    botonPresupuesto: 'Get a quote',

    items: {
      'landing-pages': {
        etiqueta: 'Most chosen',
        titulo: 'Landing Pages',
        resumen:
          'A single page, polished to the last detail, so visitors see something serious and want to get in touch.',
        descripcion:
          'Landing pages are ideal for presenting a service, launching a promotion or supporting an advertising campaign. We work on the visual hierarchy, the typography and the colour until the page conveys what your business is really worth, and only then do we decide where each call to action goes.',
        alt: 'Example of a professional landing page developed by Shinka Studio',
        incluye: [
          'Exclusive design tailored to your brand',
          'Contact form and WhatsApp button',
          'SEO optimisation and loading speed',
          'Phone, tablet and desktop versions',
          'Google Analytics integration',
        ],
        ideal: 'Professionals, practices and services that need an online presence now.',
      },
      ecommerce: {
        titulo: 'Online Stores',
        resumen:
          'An e-commerce where your products look as good as they deserve, open every day and around the clock.',
        descripcion:
          'We design the grid and the product pages so the photo and the price shine, and behind them sits a complete e-commerce: cart, payment methods and shipping management. We include an admin panel so you can upload products, update prices and control your stock without depending on anyone.',
        alt: 'Example of an online store with a shopping cart developed by Shinka Studio',
        incluye: [
          'Catalogue with categories, filters and search',
          'Cart and payment gateway (Mercado Pago)',
          'Panel to manage products and stock',
          'Shipping calculation and order management',
          'Product pages optimised for Google',
        ],
        ideal: 'Shops, brands and entrepreneurs that sell products.',
      },
      sistemas: {
        titulo: 'Custom Systems',
        resumen:
          'Web software built around your operation, with a clear interface your team uses without a manual.',
        descripcion:
          'We build web apps and management systems exclusively for your company. From a CRM to follow up on clients to internal portals, bookings or reports: we analyse your processes and turn them into a tidy tool that is pleasant to use and works for you.',
        alt: 'Example of a custom web management system developed by Shinka Studio',
        incluye: [
          'Survey and analysis of your processes',
          'Users, roles and permissions',
          'Reports and control dashboards',
          'Integration with services you already use',
          'Support and ongoing development',
        ],
        ideal: 'Small and medium companies that need to organise and automate their operation.',
      },
    },

    extras: {
      eyebrow: 'We also do',
      titulo: 'Complementary services',
      lead: 'If you already have a site, we can also help you improve and maintain it.',
      items: [
        {
          titulo: 'Site redesign',
          texto: 'We modernise your current site without losing the ranking you already earned.',
        },
        {
          titulo: 'SEO optimisation',
          texto: 'We audit and fix whatever is keeping Google from showing you in the results.',
        },
        {
          titulo: 'Maintenance',
          texto: 'Updates, backups and content changes month after month.',
        },
        {
          titulo: 'Hosting and domain',
          texto: 'We advise you and handle going live from end to end.',
        },
      ],
    },

    ctaFinal: {
      titulo: 'Not sure which of the three you need?',
      texto:
        'Tell us what your business does and we will recommend the option that best fits your goal and your budget. The consultation is free.',
      boton: 'Talk to the team',
      whatsapp: 'Message us on WhatsApp',
    },
  },

  nosotros: {
    hero: {
      eyebrow: 'About us',
      titulo: 'A studio obsessed with how your business looks',
      lead:
        'We are Shinka Studio: an Argentine team that designs and codes websites for small businesses, shops and entrepreneurs who would rather not look like everyone else.',
    },

    relato: {
      eyebrow: 'Our story',
      titulo: 'Who we are',
      p1Marca: 'Shinka Studio',
      p1:
        ' started with one concrete mission: to strengthen local industry. We work so that small companies, shops and independent entrepreneurs have a digital presence that matches what they do every day.',
      p2Antes: 'Our team is made up entirely of ',
      p2Destacado: 'University Technicians in Programming, graduates of the UTN',
      p2Despues:
        ' (Universidad Tecnológica Nacional). That training is what holds the design up: a site can look incredible and still work badly, and we do not deliver either half halfway.',
      p3:
        'We believe in local talent and we want to be the technology partner that lets you grow. We understand the challenges of an Argentine business because we live them up close, and we are here to turn them into concrete digital opportunities.',
      botonServicios: 'See our services',
      botonContacto: 'Let’s work together',
      imagenAlt: 'The Shinka Studio team working on the development of a website',
    },

    datos: [
      { valor: '100%', etiqueta: 'Original design, no templates' },
      { valor: '24 h', etiqueta: 'To answer your enquiry' },
      { valor: 'UTN', etiqueta: 'Technical training of the team' },
      { valor: 'Whole country', etiqueta: 'Reach of our service' },
    ],

    valores: {
      eyebrow: 'The way we work',
      titulo: 'What you can expect from us',
      lead: 'Four principles we apply to every project, whatever its size.',
      items: [
        {
          titulo: 'University training',
          texto:
            'The whole team are University Technicians in Programming, graduates of the UTN. That is what makes a carefully crafted design also load fast and not fail.',
        },
        {
          titulo: 'Direct contact',
          texto:
            'You talk to whoever codes your site, not to a middleman. Clear answers, without unnecessary jargon.',
        },
        {
          titulo: 'Custom design',
          texto:
            'No recycled templates. Every project is drawn from scratch around your brand and your industry.',
        },
        {
          titulo: 'Local commitment',
          texto:
            'We believe in Argentine talent. We work so that the country’s small businesses and entrepreneurs compete on equal terms.',
        },
      ],
    },

    ctaFinal: {
      titulo: 'Tell us what your business needs',
      texto:
        'We listen to your idea, give you our honest opinion and send you a clear quote. No strings attached and no fine print.',
      boton: 'Start my project',
    },
  },

  contacto: {
    hero: {
      eyebrow: 'Contact',
      titulo: 'Request your free quote',
      lead:
        'Tell us what you need and we will reply in under 24 business hours with a concrete proposal: scope, deadlines and price. We serve clients all over Argentina.',
    },

    canales: {
      eyebrow: 'Write to us',
      titulo: 'Choose the channel you prefer',
      whatsapp: { titulo: 'WhatsApp', nota: 'The fastest way. We reply the same day.' },
      email: { titulo: 'Email', nota: 'Ideal for sending us material or documentation.' },
      telefono: { titulo: 'Phone', nota: 'Monday to Friday, 9 am to 7 pm.' },
      instagram: { titulo: 'Instagram', nota: 'Take a look at our latest work.' },
    },

    formulario: {
      titulo: 'Tell us about your project',
      texto:
        'Fill in the form and WhatsApp will open with your enquiry already written. All you have to do is send it.',
      labelNombre: 'Full name *',
      placeholderNombre: 'E.g.: María González',
      labelEmail: 'Email',
      placeholderEmail: 'yourname@example.com',
      labelTipo: 'What do you need?',
      labelMensaje: 'Tell us a bit more *',
      placeholderMensaje:
        'What your business does, what you want to achieve with the site, whether you already have a domain...',
      submit: 'Send via WhatsApp',
      notaAntes: 'Prefer email?',
      notaEnlace: (email) => `Write to us at ${email}`,
      tipos: [
        'Landing page',
        'Online store / E-commerce',
        'Custom system',
        'Redesign of an existing site',
        'I have not decided yet',
      ],
      mensaje: {
        saludo: (nombre) => `Hi Shinka Studio, I am ${nombre}.`,
        tipo: (tipo) => `Project type: ${tipo}.`,
        email: (email) => `My email: ${email}.`,
      },
    },
  },

  noEncontrado: {
    titulo: 'We could not find this page',
    lead:
      'The link may be broken or the page may have moved. Try from the homepage or tell us what you were looking for.',
    botonInicio: 'Back to the homepage',
    botonContacto: 'Contact us',
  },

  seo: {
    home: {
      title: 'Shinka Studio | Professional Web Design and Development in Argentina',
      description:
        'Argentine web design studio. Landing pages, online stores and custom systems with original design for small businesses and entrepreneurs. Websites that build trust.',
    },
    servicios: {
      title: 'Web Development Services: Landing Pages, E-commerce and Systems | Shinka Studio',
      description:
        'We develop landing pages that convert, online stores with a payment gateway and custom management systems. Free quotes across Argentina.',
    },
    nosotros: {
      title: 'About Us | University Technicians in Programming (UTN) | Shinka Studio',
      description:
        'We are a team of University Technicians in Programming, graduates of the UTN. We help Argentine small businesses, shops and entrepreneurs grow in the digital world.',
    },
    contacto: {
      title: 'Contact | Request Your Free Web Quote | Shinka Studio',
      description:
        'Contact us on WhatsApp, by email or on Instagram and get a free quote for your website in under 24 business hours. We serve all of Argentina.',
    },
    noEncontrado: {
      title: 'Page not found | Shinka Studio',
      description:
        'The page you are looking for does not exist or has moved. Go back to the homepage to keep browsing.',
    },
  },
};

export default en;
