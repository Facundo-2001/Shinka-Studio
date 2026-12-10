import { pages } from '../seo/siteConfig.js';

/* =========================================================
   Textos del sitio en español.

   Es la versión original y la que se prerenderiza en el build, así que
   también es la referencia: si acá se agrega una clave, hay que agregarla
   en ./en.js. El SEO reusa lo que ya vive en siteConfig.js para no tener
   dos verdades sobre el mismo <title>.
========================================================= */

const es = {
  codigo: 'es',
  lang: 'es-AR',
  locale: 'es_AR',

  idioma: {
    aria: 'Cambiar el idioma del sitio a inglés',
    titulo: 'Español / English',
  },

  layout: {
    saltarContenido: 'Saltar al contenido principal',
  },

  header: {
    logoAria: 'Shinka Studio, ir al inicio',
    abrirMenu: 'Abrir menú',
    cerrarMenu: 'Cerrar menú',
  },

  nav: {
    aria: 'Navegación principal',
    inicio: 'Inicio',
    servicios: 'Servicios',
    nosotros: 'Nosotros',
    contacto: 'Contacto',
    cta: 'Pedir presupuesto',
  },

  banner: {
    label: 'Trabajos y servicios de Shinka Studio',
    roldescripcion: 'banner rotativo',
    pausar: 'Pausar la rotación de imágenes',
    reanudar: 'Reanudar la rotación de imágenes',
    irA: (n, total) => `Ver la imagen ${n} de ${total}`,
  },

  carrusel: {
    galeria: 'Galería de imágenes',
    anterior: 'Imagen anterior',
    siguiente: 'Imagen siguiente',
    irA: (n, total) => `Ir a la imagen ${n} de ${total}`,
  },

  puntuacion: {
    aria: (valor, total) => `Calificación: ${valor} de ${total} estrellas`,
  },

  whatsapp: {
    aria: 'Escribinos por WhatsApp',
    label: 'Consultanos',
    mensaje: 'Hola Shinka Studio, vi su web y quiero hacer una consulta sobre un proyecto.',
  },

  footer: {
    tagline:
      'Estudio argentino de diseño y desarrollo web. Hacemos que tu negocio se vea tan bien como lo que ofrece.',
    redesAria: 'Redes sociales',
    enlacesAria: 'Enlaces del sitio',
    whatsappAria: 'Escribinos por WhatsApp',
    instagramAria: 'Seguinos en Instagram',
    emailAria: 'Enviarnos un email',
    githubAria: 'Ver nuestro GitHub',
    tituloNavegacion: 'Navegación',
    tituloServicios: 'Servicios',
    tituloContacto: 'Contacto',
    enlaceInicio: 'Inicio',
    enlaceServicios: 'Servicios',
    enlaceNosotros: 'Sobre nosotros',
    enlaceContacto: 'Contacto',
    servicios: [
      'Landing pages',
      'Tiendas online / E-commerce',
      'Sistemas de gestión a medida',
      'Rediseño y optimización SEO',
    ],
    alcance: 'Atendemos toda Argentina',
    horario: 'Lun a Vie, 9 a 19 h',
    derechos: 'Todos los derechos reservados.',
    lema: 'Impulsando el crecimiento digital de la industria nacional.',
    cookies: 'Preferencias de cookies',
  },

  cookies: {
    fueraTitulo: 'Tus visitas no se cuentan',
    fueraTexto:
      'Pediste quedar afuera de la medición y lo estamos respetando: no se registra nada de tu navegación, ni de forma anónima.',
    fueraVolver: 'Volver a contar mis visitas',
    fueraDejar: 'Dejarlo así',
    titulo: 'Cookies y medición de visitas',
    texto1:
      'Medimos las visitas de forma anónima siempre: qué páginas se leen y desde dónde llegan. No guardamos tu IP ni nada que te identifique.',
    texto2:
      'Si aceptás, además guardamos una cookie con un número aleatorio que dura un año. Es lo único que nos permite saber cuánta gente vuelve. No es publicidad y no se comparte con nadie.',
    detalle:
      'Si preferís quedar afuera por completo, podés pedir que no se cuenten tus visitas: no se registra nada, ni de forma anónima. La preferencia se guarda en este navegador y podés volver a cambiarla desde acá.',
    aceptar: 'Aceptar la cookie',
    rechazar: 'Seguir sin cookies',
    noContar: 'No contar mis visitas',
    masOpciones: 'Más opciones',
  },

  home: {
    hero: {
      eyebrow: 'Diseño web en Argentina',
      tituloAntes: 'La primera impresión de tu negocio, ',
      tituloDestacado: 'bien hecha',
      tituloDespues: '.',
      lead:
        'Creamos webs con diseño propio para que tus clientes confíen en vos antes de escribirte.',
      ctaPrimario: 'Pedir presupuesto sin cargo',
      ctaSecundario: 'Ver servicios',
      confianza: [
        'Diseño propio, sin plantillas',
        'Presupuesto en 24 h hábiles',
        'Atendemos todo el país',
      ],
      bannerLabel: 'Proyectos web desarrollados por Shinka Studio',
      alts: [
        'Sitio web de Hamoui’s Auto Brokers, venta de vehículos con entrega en todo Estados Unidos',
        'Diseño web profesional desarrollado por Shinka Studio',
        'Sitio web de Servicio Técnico PDC, reparación de línea blanca en la Riviera Maya',
        'Sitio web de Reynitas, catálogo de bijouterie y accesorios artesanales',
      ],
    },

    diferenciales: [
      {
        titulo: 'Diseño propio, no plantillas',
        texto:
          'Cada sitio se dibuja desde cero para tu marca. Ningún otro negocio va a tener uno igual al tuyo.',
      },
      {
        titulo: 'Impecable en toda pantalla',
        texto:
          'La misma prolijidad en celular, tablet y escritorio. Nada se corre, nada se rompe, nada queda a medias.',
      },
      {
        titulo: 'Cuidado en el detalle',
        texto:
          'Tipografía, color y espacios elegidos uno por uno. Y carga veloz, porque una web lenta arruina el mejor diseño.',
      },
    ],

    servicios: {
      eyebrow: 'Qué ofrecemos',
      titulo: 'Diseño y desarrollo web a medida',
      lead:
        'Elegí el tipo de proyecto que necesita tu negocio. Diseñamos y programamos todo a medida: sin plantillas genéricas ni costos ocultos.',
      cta: 'Conocer más',
      items: [
        {
          titulo: 'Landing Pages',
          texto:
            'Una sola vista, cuidada al detalle, para que la primera impresión alcance. Ideales para presentar un servicio o una campaña.',
          alt: 'Diseño de landing page optimizada para conversión',
        },
        {
          titulo: 'Tiendas Online',
          texto:
            'Un catálogo donde tus productos se lucen como merecen, con carrito y pagos online. Vender también es cuestión de cómo se ve.',
          alt: 'Desarrollo de tienda online con carrito y pasarela de pago',
        },
        {
          titulo: 'Sistemas a Medida',
          texto:
            'Paneles y aplicaciones de gestión con una interfaz clara y agradable de usar, no la típica planilla gris.',
          alt: 'Sistema de gestión web a medida para empresas',
        },
      ],
    },

    proceso: {
      eyebrow: 'Cómo trabajamos',
      titulo: 'De la idea al sitio publicado en cuatro pasos',
      lead: 'Un proceso claro, con plazos definidos y comunicación directa en cada etapa.',
      pasos: [
        {
          titulo: 'Conversamos',
          texto: 'Entendemos tu negocio, tus clientes y qué necesitás lograr con el sitio.',
        },
        {
          titulo: 'Diseñamos',
          texto: 'Armamos la propuesta visual y la estructura de contenidos para que la apruebes.',
        },
        {
          titulo: 'Desarrollamos',
          texto: 'Programamos el diseño tal cual lo aprobaste, prolijo en cada pantalla.',
        },
        {
          titulo: 'Publicamos',
          texto: 'Lo ponemos online, lo medimos y te acompañamos después del lanzamiento.',
        },
      ],
    },

    portfolio: {
      eyebrow: 'Portfolio',
      titulo: 'Quiénes confiaron en nosotros',
      lead: 'Proyectos reales de negocios argentinos. Mirá cómo quedaron y juzgá vos mismo.',
      verSitio: 'Ver sitio',
      verSitioAria: (nombre) => `Ver el sitio web de ${nombre}, se abre en una pestaña nueva`,
      proyectoLabel: (nombre) => `Proyecto web de ${nombre}`,
      clientes: {
        pdc: {
          rubro: 'Web de reparación de línea blanca a domicilio en la Riviera Maya',
          alts: [
            'Sitio web de Servicio Técnico PDC, portada del servicio de reparación de línea blanca',
            'Sitio web de Servicio Técnico PDC, electrodomésticos que repara el servicio',
            'Sitio web de Servicio Técnico PDC, marcas de línea blanca que atiende',
            'Sitio web de Servicio Técnico PDC, ventajas del servicio y señales de falla',
            'Sitio web de Servicio Técnico PDC, zonas de cobertura del servicio a domicilio',
            'Sitio web de Servicio Técnico PDC, galería de trabajos realizados',
            'Sitio web de Servicio Técnico PDC, sección de contacto y horarios de atención',
          ],
        },
        reynitas: {
          rubro: 'Catálogo web de bijouterie y accesorios artesanales',
          alts: [
            'Sitio web de Reynitas, portada de accesorios artesanales',
            'Sitio web de Reynitas, categorías de collares, pulseras y línea infantil',
            'Sitio web de Reynitas, galería de piezas disponibles',
            'Sitio web de Reynitas, catálogo de bijouterie',
            'Sitio web de Reynitas, sección de contacto y envíos',
          ],
        },
        adriana: {
          rubro: 'Sitio profesional de relaciones públicas y vinculación de marcas',
          alts: [
            'Sitio web de Adriana De Torres, portada de relaciones públicas',
            'Sitio web de Adriana De Torres, proyectos destacados',
            'Sitio web de Adriana De Torres, marcas que confiaron y servicios',
            'Sitio web de Adriana De Torres, sección de contacto',
          ],
        },
        kontra: {
          rubro: 'Sitio web para venta de títeres artesanales',
          alts: [
            'Sitio web de Kontra Korriente, inicio',
            'Sitio web de Kontra Korriente, catálogo de títeres',
            'Sitio web de Kontra Korriente, detalle de producto',
          ],
        },
        lucia: {
          rubro: 'Web de servicios de estética y maquillaje profesional',
          alts: [
            'Sitio web de Lucía Sánchez, portada',
            'Sitio web de Lucía Sánchez, servicios de estética',
            'Sitio web de Lucía Sánchez, galería de trabajos',
          ],
        },
      },
    },

    faq: {
      eyebrow: 'Preguntas frecuentes',
      titulo: 'Lo que más nos consultan',
      lead: 'Si tu duda no está acá, escribinos por WhatsApp y te respondemos sin vueltas.',
      preguntas: [
        {
          question: '¿Cuánto cuesta hacer una página web en Argentina?',
          answer:
            'El precio depende del tipo de proyecto. Una landing page es la opción más accesible, una tienda online implica catálogo y medios de pago, y un sistema a medida se cotiza según sus funcionalidades. Analizamos tu caso y te enviamos un presupuesto sin cargo y sin compromiso.',
        },
        {
          question: '¿Cuánto tarda el desarrollo de un sitio web?',
          answer:
            'Una landing page suele estar lista en 1 a 2 semanas, una tienda online entre 3 y 6 semanas, y un sistema a medida se define según el alcance. Siempre acordamos un plazo por escrito antes de empezar.',
        },
        {
          question: '¿El sitio va a aparecer en Google?',
          answer:
            'Sí. Todos nuestros desarrollos se entregan con SEO técnico: títulos y descripciones optimizados, estructura semántica, datos estructurados, sitemap y buen rendimiento de carga, que son los factores que Google evalúa para posicionar un sitio.',
        },
        {
          question: '¿Trabajan con clientes de todo el país?',
          answer:
            'Sí. Trabajamos de forma remota con pymes, comercios y emprendedores de toda la Argentina. Coordinamos todo por videollamada, WhatsApp y email.',
        },
        {
          question: '¿Puedo actualizar el contenido yo mismo?',
          answer:
            'Sí. Según el proyecto incorporamos un panel de administración para que cargues productos, precios o novedades sin depender de nosotros, y te capacitamos en su uso.',
        },
      ],
    },

    ctaFinal: {
      titulo: '¿Listo para tener la web que tu negocio merece?',
      texto:
        'Contanos tu idea y te enviamos una propuesta con alcance, plazos y precio en menos de 24 horas hábiles. Sin compromiso.',
      boton: 'Quiero mi presupuesto',
      whatsapp: 'Escribir por WhatsApp',
    },
  },

  servicios: {
    hero: {
      eyebrow: 'Servicios',
      titulo: 'Diseño web a medida para tu negocio',
      lead:
        'Diseñamos y programamos cada proyecto desde cero, sin plantillas. Elegí la solución que necesitás y te enviamos un presupuesto con alcance y plazos en menos de 24 horas hábiles.',
      cta: 'Cotizar mi proyecto',
    },

    subtituloIncluye: 'Qué incluye',
    idealPara: 'Ideal para:',
    botonPresupuesto: 'Pedir presupuesto',

    items: {
      'landing-pages': {
        etiqueta: 'Más elegido',
        titulo: 'Landing Pages',
        resumen:
          'Una página única, cuidada hasta el último detalle, para que el visitante vea algo serio y quiera contactarte.',
        descripcion:
          'Las landing pages son ideales para presentar un servicio, lanzar una promoción o acompañar una campaña publicitaria. Trabajamos la jerarquía visual, la tipografía y el color hasta que la página transmita lo que tu negocio realmente vale, y recién después definimos dónde va cada llamado a la acción.',
        alt: 'Ejemplo de landing page profesional desarrollada por Shinka Studio',
        incluye: [
          'Diseño exclusivo adaptado a tu marca',
          'Formulario de contacto y botón de WhatsApp',
          'Optimización SEO y velocidad de carga',
          'Versión para celular, tablet y escritorio',
          'Integración con Google Analytics',
        ],
        ideal: 'Profesionales, estudios y servicios que necesitan presencia online ya.',
      },
      ecommerce: {
        titulo: 'Tiendas Online',
        resumen:
          'Un e-commerce donde tus productos se ven como merecen, abierto todos los días y a toda hora.',
        descripcion:
          'Diseñamos la grilla y las fichas de producto para que la foto y el precio se luzcan, y detrás va un e-commerce completo: carrito, medios de pago y gestión de envíos. Incluimos un panel de administración para que cargues productos, actualices precios y controles tu stock sin depender de nadie.',
        alt: 'Ejemplo de tienda online con carrito de compras desarrollada por Shinka Studio',
        incluye: [
          'Catálogo con categorías, filtros y buscador',
          'Carrito y pasarela de pago (Mercado Pago)',
          'Panel para administrar productos y stock',
          'Cálculo de envíos y gestión de pedidos',
          'Fichas de producto optimizadas para Google',
        ],
        ideal: 'Comercios, marcas y emprendedores que venden productos.',
      },
      sistemas: {
        titulo: 'Sistemas a Medida',
        resumen:
          'Software web pensado para tu operación, con una interfaz clara que tu equipo usa sin manual.',
        descripcion:
          'Construimos aplicaciones web y sistemas de gestión exclusivos para tu empresa. Desde un CRM para seguir clientes hasta portales internos, turnos o reportes: analizamos tus procesos y los convertimos en una herramienta ordenada, agradable de usar y que trabaja para vos.',
        alt: 'Ejemplo de sistema de gestión web a medida desarrollado por Shinka Studio',
        incluye: [
          'Relevamiento y análisis de tus procesos',
          'Usuarios, roles y permisos',
          'Reportes y paneles de control',
          'Integración con servicios que ya usás',
          'Soporte y evolución del sistema',
        ],
        ideal: 'Pymes y empresas que necesitan ordenar y automatizar su gestión.',
      },
    },

    extras: {
      eyebrow: 'También hacemos',
      titulo: 'Servicios complementarios',
      lead: 'Si ya tenés un sitio, también podemos ayudarte a mejorarlo y mantenerlo.',
      items: [
        {
          titulo: 'Rediseño de sitios',
          texto: 'Modernizamos tu web actual sin perder el posicionamiento que ya ganaste.',
        },
        {
          titulo: 'Optimización SEO',
          texto: 'Auditamos y corregimos lo que impide que Google te muestre en los resultados.',
        },
        {
          titulo: 'Mantenimiento',
          texto: 'Actualizaciones, copias de seguridad y cambios de contenido mes a mes.',
        },
        {
          titulo: 'Hosting y dominio',
          texto: 'Te asesoramos y gestionamos la puesta online de punta a punta.',
        },
      ],
    },

    ctaFinal: {
      titulo: '¿No sabés cuál de los tres necesitás?',
      texto:
        'Contanos qué hace tu negocio y te recomendamos la opción que mejor se ajusta a tu objetivo y a tu presupuesto. La consulta no tiene costo.',
      boton: 'Hablar con el equipo',
      whatsapp: 'Escribir por WhatsApp',
    },
  },

  nosotros: {
    hero: {
      eyebrow: 'Sobre nosotros',
      titulo: 'Un estudio obsesionado con cómo se ve tu negocio',
      lead:
        'Somos Shinka Studio: un equipo argentino que diseña y programa sitios para pymes, comercios y emprendedores que no quieren parecer uno más del montón.',
    },

    relato: {
      eyebrow: 'Nuestra historia',
      titulo: 'Quiénes somos',
      p1Marca: 'Shinka Studio',
      p1:
        ' nació con una misión concreta: potenciar la industria nacional. Nos dedicamos a que las pequeñas empresas, las pymes, los comercios y los emprendedores particulares tengan una presencia digital a la altura de lo que hacen todos los días.',
      p2Antes: 'Nuestro equipo está compuesto íntegramente por ',
      p2Destacado: 'Técnicos Universitarios en Programación recibidos en la UTN',
      p2Despues:
        ' (Universidad Tecnológica Nacional). Esa formación es la que sostiene el diseño: una web puede verse increíble y aun así andar mal, y nosotros no entregamos ninguna de las dos mitades a medias.',
      p3:
        'Creemos en el talento local y queremos ser el aliado tecnológico que te permita crecer. Entendemos los desafíos de un negocio argentino porque los vivimos de cerca, y estamos acá para transformarlos en oportunidades digitales concretas.',
      botonServicios: 'Ver nuestros servicios',
      botonContacto: 'Trabajemos juntos',
      imagenAlt: 'Equipo de Shinka Studio trabajando en el desarrollo de un sitio web',
    },

    datos: [
      { valor: '100%', etiqueta: 'Diseño propio, sin plantillas' },
      { valor: '24 h', etiqueta: 'Para responder tu consulta' },
      { valor: 'UTN', etiqueta: 'Formación técnica del equipo' },
      { valor: 'Todo el país', etiqueta: 'Alcance de nuestro servicio' },
    ],

    valores: {
      eyebrow: 'Nuestra forma de trabajar',
      titulo: 'Qué podés esperar de nosotros',
      lead: 'Cuatro principios que aplicamos en cada proyecto, sin importar su tamaño.',
      items: [
        {
          titulo: 'Formación universitaria',
          texto:
            'Todo el equipo son Técnicos Universitarios en Programación recibidos en la UTN. Eso es lo que hace que un diseño cuidado además cargue rápido y no falle.',
        },
        {
          titulo: 'Trato directo',
          texto:
            'Hablás con quien programa tu sitio, no con un intermediario. Respuestas claras, sin tecnicismos innecesarios.',
        },
        {
          titulo: 'Diseño a medida',
          texto:
            'Nada de plantillas recicladas. Cada proyecto se dibuja desde cero según tu marca y tu rubro.',
        },
        {
          titulo: 'Compromiso local',
          texto:
            'Creemos en el talento argentino. Trabajamos para que las pymes y los emprendedores del país compitan de igual a igual.',
        },
      ],
    },

    ctaFinal: {
      titulo: 'Contanos qué necesita tu negocio',
      texto:
        'Escuchamos tu idea, te damos nuestra opinión honesta y te pasamos un presupuesto claro. Sin compromiso y sin letra chica.',
      boton: 'Empezar mi proyecto',
    },
  },

  contacto: {
    hero: {
      eyebrow: 'Contacto',
      titulo: 'Pedí tu presupuesto sin cargo',
      lead:
        'Contanos qué necesitás y te respondemos en menos de 24 horas hábiles con una propuesta concreta: alcance, plazos y precio. Atendemos a clientes de toda la Argentina.',
    },

    canales: {
      eyebrow: 'Escribinos',
      titulo: 'Elegí el canal que prefieras',
      whatsapp: { titulo: 'WhatsApp', nota: 'La vía más rápida. Respondemos en el día.' },
      email: { titulo: 'Email', nota: 'Ideal para enviarnos material o documentación.' },
      telefono: { titulo: 'Teléfono', nota: 'Lunes a viernes, de 9 a 19 h.' },
      instagram: { titulo: 'Instagram', nota: 'Mirá nuestros últimos trabajos.' },
    },

    formulario: {
      titulo: 'Contanos sobre tu proyecto',
      texto:
        'Completá el formulario y se abrirá WhatsApp con tu consulta ya redactada. Solo tenés que enviarla.',
      labelNombre: 'Nombre y apellido *',
      placeholderNombre: 'Ej.: María González',
      labelEmail: 'Email',
      placeholderEmail: 'tunombre@ejemplo.com',
      labelTipo: '¿Qué necesitás?',
      labelMensaje: 'Contanos un poco más *',
      placeholderMensaje:
        'A qué se dedica tu negocio, qué querés lograr con el sitio, si ya tenés dominio...',
      submit: 'Enviar por WhatsApp',
      notaAntes: '¿Preferís el correo?',
      notaEnlace: (email) => `Escribinos a ${email}`,
      tipos: [
        'Landing page',
        'Tienda online / E-commerce',
        'Sistema a medida',
        'Rediseño de un sitio existente',
        'Todavía no lo tengo definido',
      ],
      mensaje: {
        saludo: (nombre) => `Hola Shinka Studio, soy ${nombre}.`,
        tipo: (tipo) => `Tipo de proyecto: ${tipo}.`,
        email: (email) => `Mi email: ${email}.`,
      },
    },
  },

  noEncontrado: {
    titulo: 'No encontramos esta página',
    lead:
      'Puede que el enlace esté roto o que la página haya cambiado de dirección. Probá desde el inicio o contanos qué estabas buscando.',
    botonInicio: 'Volver al inicio',
    botonContacto: 'Contactarnos',
  },

  seo: {
    home: { title: pages.home.title, description: pages.home.description },
    servicios: { title: pages.servicios.title, description: pages.servicios.description },
    nosotros: { title: pages.sobreNosotros.title, description: pages.sobreNosotros.description },
    contacto: { title: pages.contacto.title, description: pages.contacto.description },
    noEncontrado: {
      title: 'Página no encontrada | Shinka Studio',
      description:
        'La página que buscás no existe o cambió de dirección. Volvé al inicio para seguir navegando.',
    },
  },
};

export default es;
