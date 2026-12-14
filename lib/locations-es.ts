/**
 * Spanish text for the per-city props of the location pages (see
 * lib/locations-fr.ts). Spread over the English props when locale === 'es'.
 *
 * Machine-assisted translations, 14 Dec 2026, NOT REVIEWED by a linguist.
 */
import type { LocationFrOverrides } from './locations-fr'

type Faq = { question: string; answer: string }
const delay = (city: string): Faq => ({
  question: `¿En cuánto tiempo pueden traducir mis documentos en ${city}?`,
  answer: 'El plazo estándar es de 2 a 3 días hábiles. Ofrecemos un servicio urgente (24 a 48 horas) para fechas límite ajustadas.',
})

export const LOCATION_ES: Record<string, Partial<LocationFrOverrides>> = {
  calgary: {
    h1: 'Traductor certificado y servicios de interpretación en Calgary',
    pnpProgram: 'Alberta Advantage Immigration Program (AAIP)',
    pnpName: 'Alberta Advantage Immigration Program',
    topLanguages: ['Tagalo', 'Punyabí', 'Mandarín', 'Español', 'Árabe', 'Hindi', 'Urdu', 'Francés', 'Vietnamita', 'Coreano'],
    uniqueFeatures: [
      'Sede central: consultas presenciales (con cita previa)',
      'Traductor aprobado por el Gobierno de Alberta',
      'Servicio el mismo día',
      'Recogida de documentos en persona',
    ],
    faqs: [
      { question: '¿Dónde está su oficina de traducción en Calgary?', answer: 'Nuestra sede en Calgary está en 421 7 Avenue SW, Floor 30, Calgary, AB T2P 4K9. Las consultas presenciales son con cita previa.' },
      { question: '¿Ofrecen traducción certificada el mismo día en Calgary?', answer: 'Sí. Calgary es nuestra sede y ofrecemos traducción certificada el mismo día. Envíe sus documentos por la mañana para recibirlos ese mismo día.' },
      { question: '¿Su servicio de traducción en Calgary es aceptado por IRCC?', answer: 'Por supuesto. Nuestras traducciones certificadas son aceptadas al 100 % por IRCC para todas las solicitudes de inmigración, incluidos Express Entry, el patrocinio familiar y la ciudadanía.' },
      { question: '¿Cuánto cuesta una traducción certificada en Calgary?', answer: 'La traducción certificada cuesta desde 55 $ por documento (precio por tiempo limitado). Incluye la traducción, la certificación y la notarización. Obtenga una cotización instantánea gratuita en línea.' },
      { question: '¿Qué idiomas traducen en Calgary?', answer: 'Traducimos desde más de 200 idiomas en Calgary. Los más solicitados son tagalo, punyabí, mandarín, español, árabe, hindi, urdu y francés. Visite nuestras páginas de árabe, francés, hindi, mandarín, punyabí y español.' },
      { question: '¿Puedo recoger mis documentos traducidos en Calgary?', answer: 'Sí. Puede recoger sus documentos en nuestra oficina de Calgary, o se los enviamos por correo electrónico y por correo postal. La recogida el mismo día está disponible para pedidos urgentes.' },
      { question: '¿Ofrecen servicios de interpretación en Calgary?', answer: 'Sí, ofrecemos interpretación profesional en Calgary: presencial, telefónica (OPI) y por video (VRI) en más de 200 idiomas, para entornos médicos, jurídicos, empresariales y de conferencias.' },
    ],
  },
  edmonton: {
    h1: 'Servicios de traducción en Edmonton',
    pnpProgram: 'Alberta Advantage Immigration Program (AAIP)',
    pnpName: 'Alberta Advantage Immigration Program',
    topLanguages: ['Tagalo', 'Punyabí', 'Árabe', 'Mandarín', 'Español', 'Ucraniano', 'Hindi', 'Francés', 'Vietnamita', 'Somalí'],
    uniqueFeatures: [
      'Traductor aprobado por el Gobierno de Alberta',
      'Entrega por mensajería en Edmonton y alrededores',
      'Entrega digital en pocas horas',
      'Al servicio de la creciente comunidad inmigrante de Edmonton',
    ],
    faqs: [
      { question: '¿Tienen una oficina de traducción en Edmonton?', answer: 'Atendemos Edmonton desde nuestra sede en Calgary, con entrega rápida por mensajería y en formato digital. La mayoría de los clientes reciben sus documentos en 24 a 48 horas.' },
      { question: '¿Cómo recibo mis documentos traducidos en Edmonton?', answer: 'Entregamos por correo electrónico seguro (al instante) y por Canada Post o mensajería para las copias impresas. Hay entrega urgente en Edmonton y alrededores.' },
      { question: '¿Sus traducciones son aceptadas para el PNP de Alberta (AAIP)?', answer: 'Sí. Nuestras traducciones certificadas son aceptadas para el Alberta Advantage Immigration Program y todas las solicitudes ante IRCC.' },
      delay('Edmonton'),
      { question: '¿Traducen documentos para solicitudes de admisión a la Universidad de Alberta?', answer: 'Sí. Ofrecemos traducción certificada de certificados de estudios, diplomas y demás documentos requeridos para solicitudes universitarias.' },
      { question: '¿Y si necesito notarización en Edmonton?', answer: 'Todas nuestras traducciones certificadas incluyen la notarización. Los documentos notarizados son válidos en todo Canadá para cualquier trámite gubernamental.' },
    ],
  },
  halifax: {
    h1: 'Servicios de traducción en Halifax',
    pnpProgram: 'Nova Scotia Nominee Program (NSNP) y Atlantic Immigration Program (AIP)',
    pnpName: 'Nova Scotia Nominee Program y Atlantic Immigration Program',
    topLanguages: ['Árabe', 'Mandarín', 'Tagalo', 'Coreano', 'Español', 'Persa', 'Francés', 'Hindi', 'Urdu', 'Árabe libanés'],
    uniqueFeatures: [
      'Experiencia con el Atlantic Immigration Program (AIP)',
      'Experiencia con el Nova Scotia Nominee Program (NSNP)',
      'Al servicio de todas las provincias marítimas (NS, NB, PEI)',
      'Entrega digital rápida en todo el Atlántico canadiense',
    ],
    faqs: [
      { question: '¿Tienen una oficina de traducción en Halifax?', answer: 'Atendemos Halifax y todo el Atlántico canadiense con entrega rápida en formato digital y por mensajería. La mayoría de los clientes reciben sus documentos en 24 a 48 horas.' },
      { question: '¿Sus traducciones son aceptadas para el Atlantic Immigration Program (AIP)?', answer: 'Sí. Nuestras traducciones certificadas son aceptadas al 100 % para el Atlantic Immigration Program, el Nova Scotia Nominee Program y todas las solicitudes ante IRCC.' },
      { question: '¿Atienden Nuevo Brunswick y la Isla del Príncipe Eduardo?', answer: 'Por supuesto. Atendemos todas las provincias marítimas: Nueva Escocia, Nuevo Brunswick y la Isla del Príncipe Eduardo.' },
      { question: '¿Qué idiomas traducen en Halifax?', answer: 'Traducimos desde más de 200 idiomas. En Halifax los más solicitados son árabe, mandarín, tagalo, coreano y persa.' },
      delay('Halifax'),
      { question: '¿Pueden traducir documentos para solicitudes a la Universidad Dalhousie?', answer: 'Sí. Ofrecemos traducción certificada de certificados de estudios, diplomas y demás documentos requeridos por las universidades de las provincias marítimas.' },
    ],
  },
  montreal: {
    h1: 'Servicios de traducción en Montreal',
    pnpProgram: 'Programas de inmigración de Quebec (PRTQ, PEQ)',
    pnpName: 'Programa Regular de Trabajadores Calificados y Programa de Experiencia Quebequense',
    topLanguages: ['Francés', 'Árabe', 'Español', 'Mandarín', 'Criollo haitiano', 'Portugués', 'Italiano', 'Vietnamita', 'Rumano', 'Ruso', 'Griego'],
    uniqueFeatures: [
      'Enfoque centrado en el francés, servicio bilingüe',
      'Experiencia en los programas de inmigración de Quebec (PRTQ, PEQ)',
      'Conocimiento de la OQLF y del cumplimiento de la Ley 96',
      'Al servicio de todas las comunidades del Gran Montreal',
    ],
    faqs: [
      { question: '¿Tienen una oficina de traducción en Montreal?', answer: 'Atendemos Montreal con entrega rápida en formato digital y por mensajería. La mayoría de los clientes reciben sus documentos en 24 a 48 horas.' },
      { question: '¿Sus traducciones son aceptadas para los programas de inmigración de Quebec?', answer: 'Sí. Nuestras traducciones certificadas son aceptadas para el Programa Regular de Trabajadores Calificados (PRTQ), el Programa de Experiencia Quebequense (PEQ) y todas las solicitudes ante IRCC.' },
      { question: '¿Traducen del francés al inglés?', answer: 'Sí. Traducimos en ambos sentidos, del francés al inglés y del inglés al francés, además de más de 200 idiomas.' },
      { question: '¿Traducen documentos en criollo haitiano?', answer: 'Sí. Traducimos criollo haitiano, francés, árabe, español y más de 200 idiomas.' },
      { question: '¿Atienden Laval y la Rive-Sud?', answer: 'Sí. Atendemos todo el Gran Montreal, incluidos Laval, Longueuil, Brossard y todas las comunidades cercanas.' },
    ],
  },
  ottawa: {
    h1: 'Servicios de traducción en Ottawa',
    pnpProgram: 'Ontario Immigrant Nominee Program (OINP)',
    pnpName: 'Ontario Immigrant Nominee Program',
    topLanguages: ['Árabe', 'Mandarín', 'Francés', 'Español', 'Somalí', 'Persa', 'Vietnamita', 'Tagalo', 'Hindi', 'Amhárico'],
    uniqueFeatures: [
      'Experiencia bilingüe inglés-francés',
      'Al servicio de la región de Ottawa-Gatineau (Ontario y Quebec)',
      'Experiencia con documentos del gobierno federal',
      'Entrega digital rápida en toda la Región de la Capital Nacional',
    ],
    faqs: [
      { question: '¿Tienen una oficina de traducción en Ottawa?', answer: 'Atendemos Ottawa y Gatineau con entrega rápida en formato digital y por mensajería. La mayoría de los clientes de la Región de la Capital Nacional reciben sus documentos en 24 a 48 horas.' },
      { question: '¿Traducen documentos en inglés y en francés?', answer: 'Sí. Ofrecemos un servicio totalmente bilingüe, del inglés al francés y del francés al inglés, además de más de 200 idiomas.' },
      { question: '¿Sus traducciones son aceptadas para el PNP de Ontario?', answer: 'Sí. Nuestras traducciones certificadas son aceptadas al 100 % para el OINP y todas las solicitudes de inmigración ante IRCC.' },
      { question: '¿Atienden Gatineau y a residentes de Quebec?', answer: 'Por supuesto. Atendemos toda la región de Ottawa-Gatineau, a ambos lados de la frontera provincial.' },
      { question: '¿Pueden traducir documentos para trámites del gobierno federal?', answer: 'Sí. Ofrecemos traducciones certificadas para cualquier trámite gubernamental, incluidos ciudadanía, inmigración y otras solicitudes federales.' },
      delay('Ottawa'),
    ],
  },
  saskatoon: {
    h1: 'Servicios de traducción en Saskatoon',
    pnpProgram: 'Saskatchewan Immigrant Nominee Program (SINP)',
    pnpName: 'Saskatchewan Immigrant Nominee Program',
    topLanguages: ['Tagalo', 'Punyabí', 'Mandarín', 'Ucraniano', 'Hindi', 'Árabe', 'Vietnamita', 'Español', 'Alemán', 'Francés'],
    uniqueFeatures: [
      'Experiencia con el Saskatchewan Immigrant Nominee Program (SINP)',
      'Al servicio de Saskatoon y Regina',
      'Sólida experiencia en tagalo y punyabí',
      'Entrega digital rápida en toda Saskatchewan',
    ],
    faqs: [
      { question: '¿Tienen una oficina de traducción en Saskatoon?', answer: 'Atendemos Saskatoon y toda Saskatchewan con entrega rápida en formato digital y por mensajería. La mayoría de los clientes reciben sus documentos en 24 a 48 horas.' },
      { question: '¿Sus traducciones son aceptadas para el PNP de Saskatchewan (SINP)?', answer: 'Sí. Nuestras traducciones certificadas son aceptadas al 100 % para el Saskatchewan Immigrant Nominee Program y todas las solicitudes ante IRCC.' },
      { question: '¿También atienden Regina?', answer: 'Por supuesto. Atendemos todas las ciudades principales de Saskatchewan, incluidas Saskatoon, Regina, Prince Albert y Moose Jaw.' },
      { question: '¿Traducen documentos en tagalo y punyabí?', answer: 'Sí. Tenemos amplia experiencia en tagalo, punyabí y otros idiomas comunes en las comunidades inmigrantes de Saskatchewan.' },
      delay('Saskatoon'),
      { question: '¿Pueden traducir documentos para solicitudes a la Universidad de Saskatchewan?', answer: 'Sí. Ofrecemos traducción certificada de certificados de estudios, diplomas y demás documentos requeridos por las universidades de Saskatchewan.' },
    ],
  },
  toronto: {
    h1: 'Servicios de traducción en Toronto',
    pnpProgram: 'Ontario Immigrant Nominee Program (OINP)',
    pnpName: 'Ontario Immigrant Nominee Program',
    topLanguages: ['Mandarín', 'Cantonés', 'Punyabí', 'Tamil', 'Urdu', 'Árabe', 'Tagalo', 'Hindi', 'Persa', 'Coreano', 'Portugués', 'Español'],
    uniqueFeatures: [
      'Al servicio de la mayor comunidad inmigrante de Canadá',
      'Cobertura de todo el GTA',
      'Entrega digital para plazos rápidos',
      'Más de 200 idiomas, incluidos todos los del sur de Asia, Oriente Medio y Asia oriental',
    ],
    faqs: [
      { question: '¿Tienen una oficina de traducción en Toronto?', answer: 'Atendemos Toronto con entrega rápida en formato digital y por mensajería desde nuestras operaciones nacionales. La mayoría de los clientes del GTA reciben sus documentos en 24 a 48 horas.' },
      { question: '¿Cómo recibo mis documentos traducidos en Toronto?', answer: 'Los documentos se entregan por correo electrónico seguro (al instante) y por Canada Post o mensajería para las copias impresas. Atendemos todo el GTA, incluidos Mississauga, Brampton y Markham.' },
      { question: '¿Sus traducciones son aceptadas para el PNP de Ontario (OINP)?', answer: 'Sí. Nuestras traducciones certificadas son aceptadas al 100 % para el Ontario Immigrant Nominee Program y todas las solicitudes de inmigración ante IRCC.' },
      { question: '¿Traducen documentos en mandarín y punyabí en Toronto?', answer: 'Por supuesto. Traducimos desde más de 200 idiomas, entre ellos mandarín, cantonés, punyabí, tamil, hindi, urdu, árabe y tagalo.' },
      { question: '¿Pueden traducir documentos para solicitudes a U of T o TMU?', answer: 'Sí. Ofrecemos traducción certificada de certificados de estudios, diplomas y demás documentos requeridos por las universidades de Ontario.' },
      { question: '¿Atienden Mississauga y Brampton?', answer: 'Sí. Atendemos toda el Área Metropolitana de Toronto, incluidos Mississauga, Brampton, Markham, Richmond Hill, Vaughan y todas las ciudades cercanas.' },
    ],
  },
  vancouver: {
    h1: 'Servicios de traducción en Vancouver',
    pnpProgram: 'BC Provincial Nominee Program (BC PNP)',
    pnpName: 'British Columbia Provincial Nominee Program',
    topLanguages: ['Mandarín', 'Cantonés', 'Punyabí', 'Tagalo', 'Coreano', 'Persa', 'Hindi', 'Japonés', 'Vietnamita', 'Español', 'Francés'],
    uniqueFeatures: [
      'Al servicio de todas las comunidades del Lower Mainland',
      'Gran experiencia en idiomas asiáticos (mandarín, cantonés, coreano, japonés)',
      'Entrega digital rápida en toda la Columbia Británica',
      'Experiencia en solicitudes del BC PNP',
    ],
    faqs: [
      { question: '¿Tienen una oficina de traducción en Vancouver?', answer: 'Atendemos Vancouver y el Lower Mainland con entrega rápida en formato digital y por mensajería. La mayoría de los clientes reciben sus documentos en 24 a 48 horas.' },
      { question: '¿Cómo recibo mis documentos en Vancouver?', answer: 'Los documentos se entregan por correo electrónico seguro (al instante) y por Canada Post o mensajería. Atendemos todo el Lower Mainland, incluidos Burnaby, Richmond y Surrey.' },
      { question: '¿Sus traducciones son aceptadas para el BC PNP?', answer: 'Sí. Nuestras traducciones certificadas son aceptadas al 100 % para el BC Provincial Nominee Program y todas las solicitudes de inmigración ante IRCC.' },
      { question: '¿Traducen documentos en mandarín y cantonés?', answer: 'Por supuesto. Tenemos amplia experiencia en mandarín, cantonés y otras variedades del chino, además de más de 200 idiomas.' },
      { question: '¿Pueden traducir documentos para solicitudes a SFU o UBC?', answer: 'Sí. Ofrecemos traducción certificada de certificados de estudios, diplomas y demás documentos requeridos por las universidades de la Columbia Británica.' },
      { question: '¿Atienden Surrey y Richmond?', answer: 'Sí. Atendemos todo el Lower Mainland, incluidos Surrey, Richmond, Burnaby, Coquitlam y todas las comunidades cercanas.' },
    ],
  },
  winnipeg: {
    h1: 'Servicios de traducción en Winnipeg',
    pnpProgram: 'Manitoba Provincial Nominee Program (MPNP)',
    pnpName: 'Manitoba Provincial Nominee Program',
    topLanguages: ['Tagalo', 'Punyabí', 'Mandarín', 'Ucraniano', 'Alemán', 'Hindi', 'Árabe', 'Francés', 'Vietnamita', 'Español'],
    uniqueFeatures: [
      'Experiencia con el MPNP (uno de los programas provinciales más populares de Canadá)',
      'Sólida experiencia en tagalo e idiomas filipinos',
      'Experiencia en traducción de documentos ucranianos',
      'Entrega digital rápida en todo Manitoba',
    ],
    faqs: [
      { question: '¿Tienen una oficina de traducción en Winnipeg?', answer: 'Atendemos Winnipeg con entrega rápida en formato digital y por mensajería. La mayoría de los clientes de Manitoba reciben sus documentos en 24 a 48 horas.' },
      { question: '¿Sus traducciones son aceptadas para el PNP de Manitoba (MPNP)?', answer: 'Sí. Nuestras traducciones certificadas son aceptadas al 100 % para el Manitoba Provincial Nominee Program y todas las solicitudes ante IRCC.' },
      { question: '¿Traducen documentos filipinos y en tagalo?', answer: 'Por supuesto. Tenemos amplia experiencia en tagalo y otros idiomas de Filipinas, al servicio de la gran comunidad filipina de Winnipeg.' },
      { question: '¿Qué documentos necesito para el MPNP?', answer: 'Los documentos habituales incluyen actas de nacimiento, actas de matrimonio, antecedentes penales, títulos académicos y referencias laborales. Todo documento en otro idioma necesita una traducción certificada.' },
      { question: '¿Traducen documentos ucranianos?', answer: 'Sí. Tenemos sólida experiencia en la traducción de documentos ucranianos, al servicio de la comunidad ucraniana de Manitoba.' },
      delay('Winnipeg'),
    ],
  },
}
