/* =====================================================================
   DATOS DEL PORTFOLIO — editá este archivo, no hace falta tocar el resto
   ===================================================================== */

/* 1) Tus datos de contacto */
window.PERFIL = {
	nombre:   "Enzo Gerino",
	ciudad:   "Rosario, Argentina",
	email:    "gerinoenzo@gmail.com",
	whatsapp: "5493416840888",             // código de país + número, sin + ni espacios
	workana:  "",                          // ← pegar el link cuando crees el perfil ("" = oculto)
	linkedin: "https://www.linkedin.com/in/enzo-gerino"
};

/* 2) Servicios (nichos). c = color del tema (se define en css/site.css para claro y oscuro). icon = nombre de ícono Lucide (lucide.dev/icons) */
window.NICHOS = {
	auto: { t: "Automatización de reportes y tableros", corto: "Automatización", c: "var(--c-auto)", icon: "bar-chart-3", size: "wide",
		d: "Tus planillas y exportaciones se convierten en tableros que se actualizan solos, con indicadores claros, filtros y exportación.",
		l: ["Excel y reportes → tablero automático", "Unificación de archivos en una base", "Informes listos para enviar"] },
	sist: { t: "Sistemas a medida", corto: "Sistemas", c: "var(--c-sist)", icon: "layout-dashboard",
		d: "Software de gestión diseñado para cómo trabaja tu negocio.",
		l: ["Turnos, inscripciones, portales", "Usuarios y permisos", "Documentos automáticos"] },
	mant: { t: "Mantenimiento de sistemas existentes", corto: "Mantenimiento", c: "var(--c-mant)", icon: "wrench",
		d: "Tomo sistemas hechos por otros, los corrijo y los hago crecer sin empezar de cero.",
		l: ["Análisis y documentación", "Errores y seguridad", "Nuevas funciones sin romper nada"] },
	web: { t: "Sitios web y landing pages", corto: "Web", c: "var(--c-web)", icon: "globe", size: "wide",
		d: "Sitios rápidos y modernos que generan consultas, no solo visitas. Adaptados a celular, con WhatsApp, formularios y posicionamiento en buscadores.",
		l: ["Landing pages de producto", "Sitios corporativos multipágina", "Blog autoadministrable"] },
	lab: { t: "Productos propios", corto: "Productos propios", c: "var(--c-lab)", icon: "flask-conical" }
};

/* 3) Estados posibles de un proyecto */
window.ESTADOS = {
	aprob: ["Aprobado · nota 10", "var(--st-ok)"],
	uso:   ["En uso", "var(--st-ok)"],
	live:  ["Online", "var(--st-ok)"],
	demo:  ["Demo", "var(--st-demo)"],
	proto: ["Prototipo", "var(--st-proto)"],
	proc:  ["En proceso", "var(--st-proto)"]
};

/* 4) Proyectos. n = servicios (el primero define el color), vis = dibujo de respaldo, img = captura (se desplaza al pasar el mouse),
      dom = texto de la barra del navegador, img2 + k2 = segunda captura ("phone", "win" o "phones"),
      feat = tarjeta ancha (ocupa 2 columnas en "Todos"), url = link "Ver online" */
window.PROYECTOS = [
	{ n: ["sist", "mant"], feat: true, st: "aprob", vis: "form", img: "img/urquiza.webp", dom: "inscripciones · alumno y bedelía", img2: "img/urquiza_m.webp", k2: "phone",
	  t: "Sistema de inscripciones para instituto terciario",
	  p: "El instituto gestionaba las inscripciones a 2.º y 3.º año con formularios y controles manuales. Extendí el sistema existente respetando su estructura original y sumé el circuito completo de inscripción y pago.",
	  r: ["Ingreso con correo institucional y claves por alumno", "Año de cursado calculado solo según materias aprobadas", "Comprobante de transferencia: el alumno lo sube y Bedelía aprueba o rechaza", "Documentación funcional, manual de usuario y video demo"],
	  ch: ["Proyecto final", "Sistema heredado", "Seguridad"] },
	{ n: ["auto"], st: "uso", vis: "dash", img: "img/tableros.webp", dom: "tablero · resumen de operación", fixed: true,
	  t: "Tableros de gestión e indicadores (Business Intelligence)",
	  p: "Soluciones de inteligencia de negocio que reúnen la información de la operación en tableros claros, actualizados sin trabajo manual, para decidir con datos.",
	  r: ["Indicadores clave en una sola vista", "Información de distintas fuentes unificada", "Reportes listos para compartir"],
	  ch: ["Business Intelligence", "Automatización"] },
	{ n: ["sist", "web"], st: "demo", vis: "portal", img: "img/portal.webp", dom: "consultora-ehs · sitio + portal", img2: "img/portal_panel.webp", k2: "win",
	  t: "Portal de clientes · consultora de seguridad e higiene",
	  p: "Sitio institucional con área privada para clientes y panel administrador para la consultora.",
	  r: ["Área de clientes con su documentación", "Panel administrador", "Informes descargables en PDF"],
	  ch: ["Portal", "Multiusuario"] },
	{ n: ["web", "sist"], feat: true, st: "live", vis: "portal", img: "img/integral.webp", dom: "consultora integral · inicio", img2: "img/integral_portal.webp", k2: "win",
	  t: "Sitio + portal de archivos · consultora integral para empresas",
	  p: "Una consultora de seguridad e higiene, medio ambiente y medicina laboral necesitaba mostrar sus servicios y compartir documentación con cada cliente sin depender del correo.",
	  r: ["Una página por cada servicio", "Portal de clientes con usuario y clave", "Carga y descarga de archivos por cliente"],
	  ch: ["Institucional", "Portal", "Online"] },
	{ n: ["web"], st: "live", vis: "site", img: "img/consultora.webp", dom: "redmarcs.com", url: "https://redmarcs.com",
	  t: "Sitio de consultora de software",
	  p: "Sitio comercial publicado, rápido y optimizado para buscadores y para compartir en redes.",
	  r: ["Formulario de contacto y WhatsApp", "Optimizado para buscadores", "57 verificaciones automáticas"],
	  ch: ["Landing", "SEO"] },
	{ n: ["web"], st: "demo", vis: "site2", img: "img/corporativo.webp", dom: "sitio corporativo · inicio", url: "https://bbdd-2026.github.io/redmar-demo",
	  t: "Sitio multipágina corporativo",
	  p: "Versión institucional completa con servicios, metodología y contacto, diseño moderno y animado.",
	  r: ["Multipágina con navegación clara", "Animaciones que reaccionan al cursor", "Adaptado a cualquier pantalla"],
	  ch: ["Corporativo", "Diseño"] },
	{ n: ["web"], st: "demo", vis: "blog", img: "img/estudio.webp", dom: "estudio jurídico · inicio + blog",
	  t: "Rediseño para estudio jurídico + blog",
	  p: "Propuesta de renovación completa para un estudio de abogados, con blog que el propio estudio puede actualizar.",
	  r: ["Panel para publicar novedades", "Diseño sobrio y profesional", "Propuesta de mantenimiento mensual"],
	  ch: ["Profesionales", "Autoadministrable"] },
	{ n: ["web", "sist"], feat: true, st: "demo", vis: "cal", img: "img/turnos.webp", dom: "turnos online · landing", img2: "img/landing.webp", k2: "win",
	  t: "Turnos online + landings de producto",
	  p: "Landings para vender un sistema de turnos online y sitios con tienda en la nube para negocios.",
	  r: ["Mensajes enfocados en conversión", "Llamados a la acción en cada sección", "Listas para campañas"],
	  ch: ["Turnos", "Ventas"] },
	{ n: ["lab", "web"], st: "proc", vis: "game2", img: "img/juego_1.webp", img2: "img/juego_2.webp", k2: "phones",
	  t: "Juego de estudio con ranking online",
	  p: "Juego web para estudiar un glosario: tarjetas, preguntas y ranking compartido entre compañeros.",
	  r: ["Ranking compartido entre compañeros", "Modos tarjetas, quiz y contra reloj", "Probado con un curso completo"],
	  ch: ["Educación", "Gamificación"] }
];

/* 5) Proceso de trabajo */
window.PASOS = [
	{ t: "Entender", icon: "search", d: "Charlamos del problema: cómo se hace hoy, cuánto tiempo lleva y qué resultado esperás." },
	{ t: "Proponer", icon: "file-text", d: "Te paso alcance, etapas, plazos y precio por escrito. Sin letra chica." },
	{ t: "Construir", icon: "blocks", d: "Entregas por etapas: ves avances reales desde la primera semana y opinás en el camino." },
	{ t: "Entregar", icon: "package-check", d: "Pruebas, documentación y guía de uso para que tu equipo lo use desde el día uno." },
	{ t: "Acompañar", icon: "life-buoy", d: "Soporte posterior y mejoras cuando las necesites.", last: true }
];
