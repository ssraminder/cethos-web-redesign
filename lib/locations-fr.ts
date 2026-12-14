/**
 * French text for the per-city props of the location pages. The shared
 * LocationPageTemplate is already translated through next-intl; these cover
 * the city-specific heading, features, languages and FAQs that each page
 * passes in English. Spread over the English props when locale === 'fr'.
 *
 * Machine-assisted translations, 14 Dec 2026, NOT REVIEWED by a linguist.
 */
type Faq = { question: string; answer: string }
export type LocationFrOverrides = {
  h1: string
  pnpProgram: string
  pnpName: string
  topLanguages: string[]
  uniqueFeatures: string[]
  faqs: Faq[]
}

const DELAY: Faq = {
  question: '',
  answer: "Le délai standard est de 2 à 3 jours ouvrables. Un service urgent (24 à 48 heures) est offert pour les échéances serrées.",
}
const delay = (city: string): Faq => ({ ...DELAY, question: `En combien de temps pouvez-vous traduire mes documents à ${city}?` })

export const LOCATION_FR: Record<string, Partial<LocationFrOverrides>> = {
  calgary: {
    h1: 'Traducteur certifié et services d’interprétation à Calgary',
    pnpProgram: "Programme d'immigration Alberta Advantage (AAIP)",
    pnpName: "Programme d'immigration Alberta Advantage",
    topLanguages: ['Tagalog', 'Pendjabi', 'Mandarin', 'Espagnol', 'Arabe', 'Hindi', 'Ourdou', 'Français', 'Vietnamien', 'Coréen'],
    uniqueFeatures: [
      'Siège social : consultations sur place (sur rendez-vous)',
      "Traducteur approuvé par le gouvernement de l'Alberta",
      'Service le jour même offert',
      'Récupération des documents en personne possible',
    ],
    faqs: [
      { question: 'Où se trouve votre bureau de traduction à Calgary?', answer: 'Notre siège social de Calgary est situé au 421 7 Avenue SW, Floor 30, Calgary (Alberta) T2P 4K9. Les consultations sur place se font sur rendez-vous.' },
      { question: 'Offrez-vous la traduction certifiée le jour même à Calgary?', answer: 'Oui! Calgary est notre siège social et nous offrons un service de traduction certifiée le jour même. Envoyez vos documents en matinée pour les recevoir le jour même.' },
      { question: 'Votre service de traduction à Calgary est-il accepté par IRCC?', answer: "Absolument. Nos traductions certifiées sont acceptées à 100 % par IRCC pour toutes les demandes d'immigration, y compris Entrée express, le parrainage familial et la citoyenneté." },
      { question: 'Combien coûte une traduction certifiée à Calgary?', answer: 'La traduction certifiée commence à 55 $ par document (prix pour une durée limitée). Ce prix comprend la traduction, la certification et la notarisation. Obtenez une soumission instantanée gratuite en ligne.' },
      { question: 'Quelles langues traduisez-vous à Calgary?', answer: "Nous traduisons à partir de plus de 200 langues à Calgary. Les plus demandées sont le tagalog, le pendjabi, le mandarin, l'espagnol, l'arabe, l'hindi, l'ourdou et le français. Consultez nos pages consacrées à l'arabe, au français, à l'hindi, au mandarin, au pendjabi et à l'espagnol." },
      { question: 'Puis-je récupérer mes documents traduits à Calgary?', answer: 'Oui! Vous pouvez récupérer vos documents à notre bureau de Calgary, ou nous pouvons vous les envoyer par courriel et par la poste. La récupération le jour même est possible pour les commandes urgentes.' },
      { question: "Offrez-vous des services d'interprétation à Calgary?", answer: "Oui, nous offrons des services d'interprétation professionnelle à Calgary : sur place, par téléphone (OPI) et par vidéo (VRI), dans plus de 200 langues. Pour les milieux médical, juridique, des affaires et des conférences." },
    ],
  },
  edmonton: {
    h1: 'Services de traduction à Edmonton',
    pnpProgram: "Programme d'immigration Alberta Advantage (AAIP)",
    pnpName: "Programme d'immigration Alberta Advantage",
    topLanguages: ['Tagalog', 'Pendjabi', 'Arabe', 'Mandarin', 'Espagnol', 'Ukrainien', 'Hindi', 'Français', 'Vietnamien', 'Somali'],
    uniqueFeatures: [
      "Traducteur approuvé par le gouvernement de l'Alberta",
      'Livraison par messagerie à Edmonton et dans les environs',
      'Livraison numérique en quelques heures',
      "Au service de la communauté immigrante grandissante d'Edmonton",
    ],
    faqs: [
      { question: 'Avez-vous un bureau de traduction à Edmonton?', answer: 'Nous servons Edmonton depuis notre siège social de Calgary, avec une livraison rapide par messagerie et en format numérique. La plupart des clients reçoivent leurs documents en 24 à 48 heures.' },
      { question: 'Comment recevoir mes documents traduits à Edmonton?', answer: "Nous livrons par courriel sécurisé (instantané) et par Postes Canada ou messagerie pour les copies papier. La livraison urgente est offerte à Edmonton et dans les environs." },
      { question: "Vos traductions sont-elles acceptées pour le PCP de l'Alberta (AAIP)?", answer: "Oui! Nos traductions certifiées sont acceptées pour le Programme d'immigration Alberta Advantage et toutes les demandes auprès d'IRCC." },
      delay('Edmonton'),
      { question: "Traduisez-vous des documents pour les demandes d'admission à l'Université de l'Alberta?", answer: "Oui! Nous offrons la traduction certifiée des relevés de notes, diplômes et autres documents exigés pour les demandes d'admission universitaire." },
      { question: "Et si j'ai besoin d'une notarisation à Edmonton?", answer: 'Toutes nos traductions certifiées comprennent la notarisation. Les documents notariés sont valides partout au Canada, à toutes fins gouvernementales.' },
    ],
  },
  halifax: {
    h1: 'Services de traduction à Halifax',
    pnpProgram: "Programme des candidats de la Nouvelle-Écosse (NSNP) et Programme d'immigration au Canada atlantique (PICA)",
    pnpName: "Programme des candidats de la Nouvelle-Écosse et Programme d'immigration au Canada atlantique",
    topLanguages: ['Arabe', 'Mandarin', 'Tagalog', 'Coréen', 'Espagnol', 'Farsi', 'Français', 'Hindi', 'Ourdou', 'Arabe libanais'],
    uniqueFeatures: [
      "Expertise du Programme d'immigration au Canada atlantique (PICA)",
      'Expérience du Programme des candidats de la Nouvelle-Écosse (NSNP)',
      'Au service de toutes les provinces maritimes (N.-É., N.-B., Î.-P.-É.)',
      'Livraison numérique rapide dans tout le Canada atlantique',
    ],
    faqs: [
      { question: 'Avez-vous un bureau de traduction à Halifax?', answer: "Nous servons Halifax et tout le Canada atlantique avec une livraison rapide en format numérique et par messagerie. La plupart des clients reçoivent leurs documents en 24 à 48 heures." },
      { question: "Vos traductions sont-elles acceptées pour le Programme d'immigration au Canada atlantique (PICA)?", answer: "Oui! Nos traductions certifiées sont acceptées à 100 % pour le Programme d'immigration au Canada atlantique, le Programme des candidats de la Nouvelle-Écosse et toutes les demandes auprès d'IRCC." },
      { question: "Servez-vous le Nouveau-Brunswick et l'Île-du-Prince-Édouard?", answer: "Absolument! Nous servons toutes les provinces maritimes : la Nouvelle-Écosse, le Nouveau-Brunswick et l'Île-du-Prince-Édouard." },
      { question: 'Quelles langues traduisez-vous à Halifax?', answer: "Nous traduisons à partir de plus de 200 langues. À Halifax, les plus demandées sont l'arabe, le mandarin, le tagalog, le coréen et le farsi." },
      delay('Halifax'),
      { question: "Pouvez-vous traduire des documents pour une demande d'admission à l'Université Dalhousie?", answer: "Oui! Nous offrons la traduction certifiée des relevés de notes, diplômes et autres documents exigés pour les demandes d'admission dans les universités des Maritimes." },
    ],
  },
  montreal: {
    h1: 'Services de traduction à Montréal',
    pnpProgram: "Programmes d'immigration du Québec (PRTQ, PEQ)",
    pnpName: "Programme régulier des travailleurs qualifiés et Programme de l'expérience québécoise",
    topLanguages: ['Français', 'Arabe', 'Espagnol', 'Mandarin', 'Créole haïtien', 'Portugais', 'Italien', 'Vietnamien', 'Roumain', 'Russe', 'Grec'],
    uniqueFeatures: [
      'Approche axée sur le français, service bilingue',
      "Expertise des programmes d'immigration du Québec (PRTQ, PEQ)",
      "Connaissance de l'OQLF et de la conformité à la Loi 96",
      'Au service de toutes les communautés du Grand Montréal',
    ],
    faqs: [
      { question: 'Avez-vous un bureau de traduction à Montréal?', answer: 'Nous servons Montréal avec une livraison rapide en format numérique et par messagerie. La plupart des clients reçoivent leurs documents en 24 à 48 heures.' },
      { question: "Vos traductions sont-elles acceptées pour l'immigration au Québec?", answer: "Oui! Nos traductions certifiées sont acceptées pour le Programme régulier des travailleurs qualifiés (PRTQ), le Programme de l'expérience québécoise (PEQ) et toutes les demandes auprès d'IRCC." },
      { question: "Traduisez-vous du français vers l'anglais?", answer: "Oui! Nous traduisons dans les deux sens, du français vers l'anglais et de l'anglais vers le français, ainsi que dans plus de 200 autres langues." },
      { question: 'Traduisez-vous les documents en créole haïtien?', answer: "Oui! Nous traduisons le créole haïtien, le français, l'arabe, l'espagnol et plus de 200 autres langues." },
      { question: 'Servez-vous Laval et la Rive-Sud?', answer: 'Oui! Nous servons tout le Grand Montréal, y compris Laval, Longueuil, Brossard et toutes les municipalités voisines.' },
    ],
  },
  ottawa: {
    h1: 'Services de traduction à Ottawa',
    pnpProgram: "Programme ontarien des candidats à l'immigration (POCI)",
    pnpName: "Programme ontarien des candidats à l'immigration",
    topLanguages: ['Arabe', 'Mandarin', 'Français', 'Espagnol', 'Somali', 'Farsi', 'Vietnamien', 'Tagalog', 'Hindi', 'Amharique'],
    uniqueFeatures: [
      'Expertise bilingue anglais-français',
      "Au service de la région d'Ottawa-Gatineau (Ontario et Québec)",
      'Expérience des documents du gouvernement fédéral',
      'Livraison numérique rapide dans toute la région de la capitale nationale',
    ],
    faqs: [
      { question: 'Avez-vous un bureau de traduction à Ottawa?', answer: "Nous servons Ottawa et Gatineau avec une livraison rapide en format numérique et par messagerie. La plupart des clients de la région de la capitale nationale reçoivent leurs documents en 24 à 48 heures." },
      { question: 'Traduisez-vous les documents en anglais et en français?', answer: "Oui! Nous offrons un service entièrement bilingue, de l'anglais vers le français et du français vers l'anglais, ainsi que dans plus de 200 autres langues." },
      { question: "Vos traductions sont-elles acceptées pour le PCP de l'Ontario?", answer: "Oui! Nos traductions certifiées sont acceptées à 100 % pour le POCI et toutes les demandes d'immigration auprès d'IRCC." },
      { question: 'Servez-vous Gatineau et les résidents du Québec?', answer: "Absolument! Nous servons toute la région d'Ottawa-Gatineau, des deux côtés de la frontière provinciale." },
      { question: 'Pouvez-vous traduire des documents pour des demandes auprès du gouvernement fédéral?', answer: "Oui! Nous fournissons des traductions certifiées à toutes fins gouvernementales, y compris la citoyenneté, l'immigration et les autres demandes fédérales." },
      delay('Ottawa'),
    ],
  },
  saskatoon: {
    h1: 'Services de traduction à Saskatoon',
    pnpProgram: 'Programme des candidats immigrants de la Saskatchewan (SINP)',
    pnpName: 'Programme des candidats immigrants de la Saskatchewan',
    topLanguages: ['Tagalog', 'Pendjabi', 'Mandarin', 'Ukrainien', 'Hindi', 'Arabe', 'Vietnamien', 'Espagnol', 'Allemand', 'Français'],
    uniqueFeatures: [
      'Expertise du Programme des candidats immigrants de la Saskatchewan (SINP)',
      'Au service de Saskatoon et de Regina',
      'Solide expertise en tagalog et en pendjabi',
      'Livraison numérique rapide partout en Saskatchewan',
    ],
    faqs: [
      { question: 'Avez-vous un bureau de traduction à Saskatoon?', answer: 'Nous servons Saskatoon et toute la Saskatchewan avec une livraison rapide en format numérique et par messagerie. La plupart des clients reçoivent leurs documents en 24 à 48 heures.' },
      { question: 'Vos traductions sont-elles acceptées pour le PCP de la Saskatchewan (SINP)?', answer: "Oui! Nos traductions certifiées sont acceptées à 100 % pour le Programme des candidats immigrants de la Saskatchewan et toutes les demandes auprès d'IRCC." },
      { question: 'Servez-vous aussi Regina?', answer: 'Absolument! Nous servons toutes les grandes villes de la Saskatchewan, dont Saskatoon, Regina, Prince Albert et Moose Jaw.' },
      { question: 'Traduisez-vous les documents en tagalog et en pendjabi?', answer: "Oui! Nous avons une vaste expertise du tagalog, du pendjabi et des autres langues courantes au sein des communautés immigrantes de la Saskatchewan." },
      delay('Saskatoon'),
      { question: "Pouvez-vous traduire des documents pour une demande d'admission à l'Université de la Saskatchewan?", answer: "Oui! Nous offrons la traduction certifiée des relevés de notes, diplômes et autres documents exigés pour les demandes d'admission dans les universités de la Saskatchewan." },
    ],
  },
  toronto: {
    h1: 'Services de traduction à Toronto',
    pnpProgram: "Programme ontarien des candidats à l'immigration (POCI)",
    pnpName: "Programme ontarien des candidats à l'immigration",
    topLanguages: ['Mandarin', 'Cantonais', 'Pendjabi', 'Tamoul', 'Ourdou', 'Arabe', 'Tagalog', 'Hindi', 'Farsi', 'Coréen', 'Portugais', 'Espagnol'],
    uniqueFeatures: [
      'Au service de la plus grande communauté immigrante du Canada',
      'Toute la RGT desservie',
      'Livraison numérique pour des délais rapides',
      "Plus de 200 langues, dont toutes les langues d'Asie du Sud, du Moyen-Orient et d'Asie de l'Est",
    ],
    faqs: [
      { question: 'Avez-vous un bureau de traduction à Toronto?', answer: "Nous servons Toronto avec une livraison rapide en format numérique et par messagerie depuis nos opérations nationales. La plupart des clients de la RGT reçoivent leurs documents en 24 à 48 heures." },
      { question: 'Comment recevoir mes documents traduits à Toronto?', answer: 'Les documents sont livrés par courriel sécurisé (instantané) et par Postes Canada ou messagerie pour les copies papier. Nous servons toute la RGT, y compris Mississauga, Brampton et Markham.' },
      { question: "Vos traductions sont-elles acceptées pour le PCP de l'Ontario (POCI)?", answer: "Oui! Nos traductions certifiées sont acceptées à 100 % pour le Programme ontarien des candidats à l'immigration et toutes les demandes d'immigration auprès d'IRCC." },
      { question: 'Traduisez-vous les documents en mandarin et en pendjabi à Toronto?', answer: "Absolument! Nous traduisons à partir de plus de 200 langues, dont le mandarin, le cantonais, le pendjabi, le tamoul, l'hindi, l'ourdou, l'arabe, le tagalog et bien d'autres." },
      { question: "Pouvez-vous traduire des documents pour une demande d'admission à U of T ou à TMU?", answer: "Oui! Nous offrons la traduction certifiée des relevés de notes, diplômes et autres documents exigés pour les demandes d'admission universitaire partout en Ontario." },
      { question: 'Servez-vous Mississauga et Brampton?', answer: 'Oui! Nous servons toute la région du Grand Toronto, y compris Mississauga, Brampton, Markham, Richmond Hill, Vaughan et toutes les villes voisines.' },
    ],
  },
  vancouver: {
    h1: 'Services de traduction à Vancouver',
    pnpProgram: 'Programme des candidats de la Colombie-Britannique (BC PNP)',
    pnpName: 'Programme des candidats de la Colombie-Britannique',
    topLanguages: ['Mandarin', 'Cantonais', 'Pendjabi', 'Tagalog', 'Coréen', 'Farsi', 'Hindi', 'Japonais', 'Vietnamien', 'Espagnol', 'Français'],
    uniqueFeatures: [
      'Au service de toutes les communautés du Lower Mainland',
      'Grande expertise des langues asiatiques (mandarin, cantonais, coréen, japonais)',
      'Livraison numérique rapide partout en C.-B.',
      'Expertise des demandes au BC PNP',
    ],
    faqs: [
      { question: 'Avez-vous un bureau de traduction à Vancouver?', answer: 'Nous servons Vancouver et le Lower Mainland avec une livraison rapide en format numérique et par messagerie. La plupart des clients reçoivent leurs documents en 24 à 48 heures.' },
      { question: 'Comment recevoir mes documents à Vancouver?', answer: 'Les documents sont livrés par courriel sécurisé (instantané) et par Postes Canada ou messagerie. Nous servons tout le Lower Mainland, y compris Burnaby, Richmond et Surrey.' },
      { question: 'Vos traductions sont-elles acceptées pour le BC PNP?', answer: "Oui! Nos traductions certifiées sont acceptées à 100 % pour le Programme des candidats de la Colombie-Britannique et toutes les demandes d'immigration auprès d'IRCC." },
      { question: 'Traduisez-vous les documents en mandarin et en cantonais?', answer: 'Absolument! Nous avons une vaste expertise du mandarin, du cantonais et des autres variétés de chinois, ainsi que de plus de 200 autres langues.' },
      { question: "Pouvez-vous traduire des documents pour une demande d'admission à SFU ou à UBC?", answer: "Oui! Nous offrons la traduction certifiée des relevés de notes, diplômes et autres documents exigés pour les demandes d'admission dans les universités de la C.-B." },
      { question: 'Servez-vous Surrey et Richmond?', answer: 'Oui! Nous servons tout le Lower Mainland, y compris Surrey, Richmond, Burnaby, Coquitlam et toutes les communautés voisines.' },
    ],
  },
  winnipeg: {
    h1: 'Services de traduction à Winnipeg',
    pnpProgram: 'Programme des candidats du Manitoba (PCM)',
    pnpName: 'Programme des candidats du Manitoba',
    topLanguages: ['Tagalog', 'Pendjabi', 'Mandarin', 'Ukrainien', 'Allemand', 'Hindi', 'Arabe', 'Français', 'Vietnamien', 'Espagnol'],
    uniqueFeatures: [
      "Expertise du PCM (l'un des programmes provinciaux les plus populaires au Canada)",
      'Solide expertise en tagalog et en langues philippines',
      'Expertise de la traduction de documents ukrainiens',
      'Livraison numérique rapide partout au Manitoba',
    ],
    faqs: [
      { question: 'Avez-vous un bureau de traduction à Winnipeg?', answer: 'Nous servons Winnipeg avec une livraison rapide en format numérique et par messagerie. La plupart des clients du Manitoba reçoivent leurs documents en 24 à 48 heures.' },
      { question: 'Vos traductions sont-elles acceptées pour le Programme des candidats du Manitoba (PCM)?', answer: "Oui! Nos traductions certifiées sont acceptées à 100 % pour le Programme des candidats du Manitoba et toutes les demandes auprès d'IRCC." },
      { question: 'Traduisez-vous les documents philippins et en tagalog?', answer: 'Absolument! Nous avons une vaste expertise du tagalog et des autres langues des Philippines, au service de la grande communauté philippine de Winnipeg.' },
      { question: 'De quels documents ai-je besoin pour le PCM?', answer: "Les documents courants comprennent les actes de naissance, les certificats de mariage, les certificats de police, les diplômes et les références d'emploi. Tous les documents en langue étrangère doivent être accompagnés d'une traduction certifiée." },
      { question: 'Traduisez-vous les documents ukrainiens?', answer: 'Oui! Nous avons une solide expertise de la traduction de documents ukrainiens, au service de la communauté ukrainienne du Manitoba.' },
      delay('Winnipeg'),
    ],
  },
}
