/**
 * Localized <title> and meta description per page path.
 *
 * Page metadata is written in English inside each page.tsx, so the /fr pages
 * were served with English titles and descriptions. withLocaleAlternates()
 * swaps them for the entries below when the locale has one. A page that
 * localizes its own metadata (home, Bill 96) is simply left out of this map.
 *
 * Machine-assisted translations, 14 Dec 2026, NOT REVIEWED by a linguist.
 */
export type LocalizedMeta = { title: string; description: string }

const fr: Record<string, LocalizedMeta> = {
  '/about': {
    title: 'À propos | Cethos Solutions Inc. - Entreprise de traduction mondiale',
    description: "Cethos Solutions Inc. est une entreprise canadienne de traduction établie à Calgary, avec des bureaux à Dubaï et en Inde. Plus de 200 langues, plus de 2 000 linguistes qualifiés dans 118 pays, certification ISO 17100:2015 et processus qualité rigoureux en plusieurs étapes. Spécialisée en sciences de la vie, traductions certifiées et solutions pour entreprises.",
  },
  '/apply': {
    title: 'Postuler chez Cethos — Postes à temps plein et réseau de pigistes',
    description: 'Postulez chez Cethos : découvrez nos postes à temps plein entièrement à distance ou rejoignez notre réseau mondial de traducteurs, interprètes, transcripteurs et réviseurs cliniques pigistes.',
  },
  '/blog': {
    title: 'Blogue sur la traduction | Analyses et conseils',
    description: "Analyses d'experts sur la traduction, la localisation et la communication internationale par Cethos Solutions Inc.",
  },
  '/careers': {
    title: 'Carrières',
    description: "Rejoignez notre équipe mondiale de professionnels des langues. Découvrez les possibilités de carrière chez Cethos Solutions Inc. en traduction, gestion de projets, assurance qualité et plus encore.",
  },
  '/contact': {
    title: 'Nous joindre | Cethos Solutions Inc.',
    description: 'Contactez Cethos Solutions pour des services de traduction professionnelle. Bureaux au Canada, à Dubaï et en Inde. Appelez le (587) 600-0786 ou écrivez à info@cethos.com.',
  },
  '/cookies': {
    title: 'Politique relative aux témoins',
    description: 'Découvrez comment Cethos Solutions Inc. utilise les témoins (cookies) et technologies de suivi similaires sur son site Web.',
  },
  '/get-quote': {
    title: 'Obtenir une soumission gratuite | Cethos Solutions Inc.',
    description: 'Demandez une soumission de traduction gratuite à Cethos. Sciences de la vie, traduction certifiée, traduction commerciale et localisation de logiciels dans plus de 200 langues. Réponse en moins de 2 heures.',
  },
  '/industries/ecommerce': {
    title: 'Traduction et localisation pour le commerce électronique',
    description: 'Traduction pour le commerce électronique : fiches produits, descriptions, service à la clientèle et marketing. Intégration Amazon, Shopify et Magento. Référencement multilingue inclus.',
  },
  '/industries/energy-mining': {
    title: "Traduction pour l'énergie et les mines | Pétrole et gaz",
    description: "Traduction technique pour les entreprises pétrolières, gazières, minières et d'énergie renouvelable. Documentation SSE, dépôts réglementaires et manuels techniques dans plus de 200 langues. Établie à Calgary, au Canada.",
  },
  '/industries/finance': {
    title: 'Traduction financière | Banque et investissement',
    description: "Traduction financière spécialisée pour la banque, l'investissement, l'assurance et la fintech. Conforme aux exigences SEC/FCA. Rapports annuels, prospectus, documents de fonds. Confidentielle et précise.",
  },
  '/industries/gaming': {
    title: 'Localisation de jeux vidéo | Traduction pour le jeu',
    description: 'Localisation de jeux vidéo AAA et indépendants : textes en jeu, interface, voix hors champ, sous-titres et marketing. Plus de 50 langues. Adaptation culturelle et LQA incluses.',
  },
  '/industries/government': {
    title: 'Traduction pour le gouvernement et le secteur public | Cethos',
    description: "Traduction certifiée pour le gouvernement et le secteur public : immigration (IRCC), tribunaux, langues officielles, services aux citoyens et documents de politique dans plus de 200 langues. Conforme à la LPRPDE.",
  },
  '/industries/healthcare': {
    title: 'Traduction en santé | Documents médicaux et pour patients',
    description: 'Traduction spécialisée en santé : documents pour patients, dossiers médicaux, télésanté et contenu clinique. Conforme HIPAA. Adaptée aux cultures. Plus de 100 langues.',
  },
  '/industries/legal': {
    title: 'Traduction juridique | Traductions certifiées pour les tribunaux',
    description: 'Traduction juridique certifiée de contrats, documents judiciaires, brevets, dépositions et pièces de litige. Traducteurs certifiés ATA. Notarisation offerte. Confidentielle et sécurisée.',
  },
  '/industries/manufacturing': {
    title: 'Traduction pour la fabrication | Technique et industrielle',
    description: "Traduction spécialisée pour la fabrication : manuels techniques, documents de sécurité, systèmes qualité et documentation de machinerie. Processus qualité rigoureux en plusieurs étapes. Plus de 50 langues. Spécialistes de l'industrie.",
  },
  '/industries/oil-gas': {
    title: 'Traduction pétrole et gaz | Amont, intermédiaire et aval',
    description: 'Traduction spécialisée pétrole et gaz : forage, pipelines, GNL, raffinage, documentation SSE et dépôts réglementaires dans plus de 200 langues. Experts en traduction énergétique établis à Calgary.',
  },
  '/industries': {
    title: 'Traduction par secteur',
    description: "Traduction et localisation pour les secteurs pharmaceutique, santé, juridique, finance, gouvernement, technologie, énergie, fabrication, commerce électronique et jeux vidéo.",
  },
  '/industries/pharmaceutical': {
    title: 'Traduction pharmaceutique | Clinique et réglementaire',
    description: 'Traduction pharmaceutique conforme FDA, EMA et PMDA. Essais cliniques, modes d’emploi, RCP, notices, dépôts réglementaires. Linguistes formés aux BPC. Plus de 50 clients pharmaceutiques dans le monde.',
  },
  '/industries/technology': {
    title: 'Traduction technologique et localisation de logiciels',
    description: 'Traduction spécialisée pour logiciels, applications, documentation, API et contenu technique. Localisation continue. Plus de 100 langues. Processus compatibles avec les méthodes agiles.',
  },
  '/locations/calgary': {
    title: 'Traducteur certifié à Calgary | Traduction et interprétation',
    description: "Traducteur certifié à Calgary : services de traduction et d'interprétation acceptés par IRCC. Actes de naissance, certificats de mariage, documents d'immigration. 146 avis 5 étoiles. Service le jour même. À partir de 55 $.",
  },
  '/locations/edmonton': {
    title: 'Traduction à Edmonton | Traduction certifiée IRCC',
    description: "Services de traduction certifiée à Edmonton. Acceptés par IRCC pour l'immigration, la résidence permanente et la citoyenneté. Traduction d'actes de naissance et de certificats de mariage. 139 avis 5 étoiles. À partir de 55 $.",
  },
  '/locations/halifax': {
    title: 'Traduction à Halifax | Traduction certifiée IRCC',
    description: "Services de traduction certifiée à Halifax et en Nouvelle-Écosse. Acceptés par IRCC. Traduction d'actes de naissance, de certificats de mariage et de documents d'immigration. 139 avis 5 étoiles. À partir de 55 $.",
  },
  '/locations/montreal': {
    title: 'Services de traduction à Montréal | Traduction certifiée IRCC',
    description: "Services de traduction certifiée à Montréal. Acceptés par IRCC. Traduction d'actes de naissance, de certificats de mariage et de documents d'immigration. 139 avis 5 étoiles. À partir de 55 $.",
  },
  '/locations/ottawa': {
    title: 'Traduction à Ottawa | Traduction certifiée IRCC',
    description: "Services de traduction certifiée à Ottawa-Gatineau. Acceptés par IRCC. Traduction d'actes de naissance, de certificats de mariage et de documents d'immigration. 139 avis 5 étoiles. À partir de 55 $.",
  },
  '/locations': {
    title: 'Services de traduction partout au Canada | Bureaux Cethos',
    description: 'Services de traduction certifiée IRCC partout au Canada : Calgary, Edmonton, Toronto, Vancouver, Ottawa, Montréal, Winnipeg, Halifax et Saskatoon. À partir de 55 $.',
  },
  '/locations/saskatoon': {
    title: 'Traduction à Saskatoon | Traduction certifiée IRCC',
    description: "Services de traduction certifiée à Saskatoon et en Saskatchewan. Acceptés par IRCC. Traduction d'actes de naissance, de certificats de mariage et de documents d'immigration. 139 avis 5 étoiles. À partir de 55 $.",
  },
  '/locations/toronto': {
    title: 'Traduction à Toronto | Traduction certifiée IRCC',
    description: "Services de traduction certifiée à Toronto et dans la RGT. Acceptés par IRCC. Traduction d'actes de naissance, de certificats de mariage et de documents d'immigration. 139 avis 5 étoiles. À partir de 55 $.",
  },
  '/locations/vancouver': {
    title: 'Traduction à Vancouver | Traduction certifiée IRCC',
    description: "Services de traduction certifiée à Vancouver et dans le Lower Mainland. Acceptés par IRCC. Traduction d'actes de naissance, de certificats de mariage et de documents d'immigration. 139 avis 5 étoiles. À partir de 55 $.",
  },
  '/locations/winnipeg': {
    title: 'Traduction à Winnipeg | Traduction certifiée IRCC',
    description: "Services de traduction certifiée à Winnipeg. Acceptés par IRCC pour le PCP du Manitoba et l'immigration. Traduction d'actes de naissance et de certificats de mariage. 139 avis 5 étoiles. À partir de 55 $.",
  },
  '/privacy': {
    title: 'Politique de confidentialité',
    description: 'Découvrez comment Cethos Solutions Inc. recueille, utilise et protège vos renseignements personnels. Consultez notre politique de confidentialité complète.',
  },
  '/services/apostille': {
    title: "Services d'apostille au Canada | Authentification selon la Convention de La Haye",
    description: "Service d'apostille partout au Canada. Nous récupérons, faisons notariser et soumettons vos documents à Affaires mondiales Canada ou à l'autorité provinciale compétente, puis vous les retournons authentifiés. Depuis toutes les provinces. À partir de 159 $.",
  },
  '/services/business': {
    title: 'Traduction commerciale | Cethos Solutions Inc.',
    description: 'Services de traduction commerciale professionnelle dans plus de 200 langues. Rapports annuels, matériel marketing, communications d’entreprise et plus encore. Processus qualité rigoureux en plusieurs étapes.',
  },
  '/services/canadian': {
    title: 'Services de traduction canadiens | Français du Québec et Loi 96',
    description: 'Services de traduction canadiens spécialisés : français du Québec (conformité OQLF), conformité à la Loi 96, dépôts auprès de Santé Canada, traduction gouvernementale et langues autochtones.',
  },
  '/services/certified/academic-transcript-translation': {
    title: 'Traduction de relevés de notes au Canada | Certifiée WES et IQAS',
    description: 'Traduction certifiée de relevés de notes pour WES, IQAS et Entrée express. Diplômes, grades, relevés. Service le jour même offert. Acceptation garantie à 100 %.',
  },
  '/services/certified/arabic-translation': {
    title: 'Traduction arabe au Canada | Certifiée IRCC',
    description: "Traduction certifiée de l'arabe pour IRCC partout au Canada. Expertise de l'écriture arabe, actes de naissance, contrats de mariage, relevés de notes. Service le jour même offert. Appelez le (587) 600-0786.",
  },
  '/services/certified/birth-certificate-translation': {
    title: "Traduction d'acte de naissance au Canada | Certifiée IRCC | Le jour même",
    description: "Traduction certifiée d'actes de naissance pour IRCC : résidence permanente, citoyenneté, parrainage de conjoint. Service le jour même offert. Plus de 95 langues. Acceptation garantie à 100 %. Appelez le (587) 600-0786.",
  },
  '/services/certified/divorce-certificate-translation': {
    title: 'Traduction de certificat de divorce au Canada | Certifiée IRCC | Le jour même',
    description: "Traduction certifiée de certificats de divorce pour IRCC : jugements de divorce, ententes de séparation, annulations. Service le jour même offert. Acceptation garantie à 100 %. Appelez le (587) 600-0786.",
  },
  '/services/certified/documents': {
    title: 'Documents traduits certifiés à Calgary | Acceptés par IRCC | À partir de 55 $',
    description: "Besoin d'un document traduit certifié? Cethos traduit actes de naissance, certificats de mariage, permis de conduire, relevés de notes, documents d'immigration et plus encore. Accepté par IRCC, service le jour même, à partir de 55 $.",
  },
  '/services/certified/drivers-license-translation/alberta-registries': {
    title: 'Traduction de permis de conduire pour les Alberta Registries | Cethos',
    description: 'Traductions certifiées de permis de conduire pour les Alberta Registries à Calgary, Lethbridge et Edmonton. Service le jour même offert. Reconnues par les bureaux d’immatriculation de l’Alberta. À partir de 35 $.',
  },
  '/services/certified/drivers-license-translation': {
    title: 'Traduction de permis de conduire | Approuvée par les Alberta Registries',
    description: "Traduction de permis de conduire approuvée par le gouvernement de l'Alberta. Traductions certifiées acceptées par Service Alberta, les Alberta Registries et toutes les autorités provinciales. À partir de 55 $, service le jour même.",
  },
  '/services/certified/edmonton-translation-agency': {
    title: 'Traduction à Edmonton | Certifiée IRCC | Service à distance',
    description: 'Services de traduction certifiée IRCC pour Edmonton. Téléversez vos documents en ligne et recevez vos traductions certifiées par courriel ou par messagerie. Service le jour même. Appelez le (587) 600-0786.',
  },
  '/services/certified/express-entry': {
    title: 'Traduction pour Entrée express au Canada | Certifiée IRCC',
    description: "Traduction complète des documents pour les demandes d'Entrée express. Traductions certifiées IRCC pour les points du SCG, résultats de tests linguistiques, lettres d'expérience de travail et diplômes. Service le jour même.",
  },
  '/services/certified/french-translation': {
    title: 'Traduction française au Canada | Certifiée IRCC',
    description: "Traduction certifiée du français pour IRCC partout au Canada. Documents du Québec, de France et d'Afrique francophone. Actes de naissance, relevés de notes. Service le jour même offert. Appelez le (587) 600-0786.",
  },
  '/services/certified/hindi-translation': {
    title: 'Traduction hindi au Canada | Acceptée par IRCC',
    description: "Traduction certifiée de l'hindi pour IRCC partout au Canada. Écriture devanagari, documents de l'Inde, actes de naissance, relevés de notes. Service le jour même offert. Appelez le (587) 600-0786.",
  },
  '/services/certified/immigration-translation-services': {
    title: "Traduction pour l'immigration au Canada | Certifiée IRCC",
    description: "Traductions certifiées IRCC pour l'immigration partout au Canada. Actes de naissance, documents de mariage, diplômes pour la résidence permanente, la citoyenneté et Entrée express. Service le jour même. Acceptation garantie à 100 %.",
  },
  '/services/certified/iqas-alberta': {
    title: "Traduction pour l'IQAS en Alberta | Évaluation des diplômes",
    description: "Traductions certifiées pour les évaluations de diplômes de l'IQAS en Alberta. Approuvées par IRCC et le gouvernement de l'Alberta. Relevés de notes, diplômes et titres professionnels. Le jour même, à partir de 55 $.",
  },
  '/services/certified/mandarin-translation': {
    title: 'Traduction chinoise (mandarin) au Canada | Certifiée IRCC',
    description: 'Traduction certifiée du mandarin (chinois simplifié) pour IRCC partout au Canada. Actes de naissance chinois, relevés de notes, hukou. Cantonais (chinois traditionnel) également offert. Service le jour même. Appelez le (587) 600-0786.',
  },
  '/services/certified/marriage-certificate-translation': {
    title: 'Traduction de certificat de mariage au Canada | Certifiée IRCC',
    description: 'Traduction certifiée de certificats de mariage pour le parrainage de conjoint auprès d’IRCC. Service le jour même offert. Jugements de divorce inclus. Acceptation garantie à 100 %. (587) 600-0786.',
  },
  '/services/certified': {
    title: 'Traducteur certifié à Calgary | Accepté par IRCC, à partir de 55 $',
    description: "Besoin d'un traducteur certifié à Calgary? Traductions acceptées par IRCC pour l'immigration, les diplômes et les actes de naissance. À partir de 55 $, service le jour même, acceptation garantie à 100 %.",
  },
  '/services/certified/police-clearance-translation': {
    title: 'Traduction de certificat de police au Canada | GRC et FBI',
    description: 'Traduction certifiée de certificats de police pour IRCC. GRC, FBI et certificats de police étrangers. Service le jour même offert. Acceptation garantie à 100 %. Appelez le (587) 600-0786.',
  },
  '/services/certified/pr-citizenship-translation': {
    title: 'Traduction pour la RP et la citoyenneté au Canada | Dossier complet',
    description: 'Forfaits de traduction complets pour les demandes de résidence permanente et de citoyenneté. Tous les documents traduits : naissance, mariage, diplômes, certificats de police. Tarifs groupés offerts.',
  },
  '/services/certified/punjabi-translation': {
    title: 'Traduction pendjabi au Canada | Acceptée par IRCC',
    description: 'Traduction certifiée du pendjabi pour IRCC partout au Canada. Écriture gurmukhi, documents du Pendjab, actes de naissance, certificats de mariage. Service le jour même offert. Appelez le (587) 600-0786.',
  },
  '/services/certified/spanish-translation': {
    title: 'Traduction espagnole au Canada | Certifiée IRCC',
    description: "Traduction certifiée de l'espagnol pour IRCC partout au Canada. Documents d'Amérique latine et d'Espagne, actes de naissance, relevés de notes. Service le jour même offert. Appelez le (587) 600-0786.",
  },
  '/services/certified/spousal-sponsorship': {
    title: 'Traduction pour le parrainage de conjoint | Certifiée IRCC',
    description: "Traductions certifiées IRCC pour les demandes de parrainage de conjoint ou de partenaire. Certificats de mariage, preuves de relation, certificats de police et pièces d'identité. Acceptation garantie à 100 %. À partir de 55 $.",
  },
  '/services/certified/wes-evaluation': {
    title: 'Traduction certifiée pour WES | Entrée express et PCP',
    description: "Traductions certifiées IRCC pour les évaluations de diplômes WES. Acceptées pour Entrée express, les programmes des candidats des provinces et les admissions universitaires au Canada. À partir de 55 $. Service le jour même.",
  },
  '/services/interpretation': {
    title: "Services d'interprétation partout au Canada | Sur place, téléphone et vidéo",
    description: "Services d'interprétation professionnelle partout au Canada : sur place, par téléphone (OPI) et par vidéo (VRI) dans plus de 200 langues. Disponibles 24 h sur 24, 7 jours sur 7. Interprètes médicaux conformes HIPAA, juridiques certifiés et de conférence.",
  },
  '/services/languages': {
    title: 'Services de traduction par langue | Plus de 200 langues',
    description: 'Services de traduction certifiée dans plus de 200 langues partout au Canada. Arabe, français, hindi, mandarin, pendjabi, espagnol et plus encore. Acceptés par IRCC. Service le jour même offert.',
  },
  '/services/legal': {
    title: 'Traduction juridique | Cethos Solutions Inc.',
    description: "Traduction juridique certifiée de contrats, documents judiciaires, brevets, documents d'immigration et dépôts réglementaires. Précise, confidentielle et certifiée.",
  },
  '/services/lifesciences/clinical-trials': {
    title: "Traduction pour les essais cliniques | Protocoles, FCE, CRF",
    description: "Traduction spécialisée de documents d'essais cliniques : protocoles, formulaires de consentement éclairé, CRF, documents pour patients et documentation des sites. Conforme aux BPC, avec des processus qualité rigoureux en plusieurs étapes.",
  },
  '/services/lifesciences/clinician-review': {
    title: 'Révision clinique | Révision de traductions par des experts médicaux',
    description: 'Révision clinique par des médecins, pharmaciens et infirmiers spécialisés qualifiés dans le pays cible. Vérification de l’exactitude médicale des instruments PRO, protocoles, formulaires de consentement et documents réglementaires.',
  },
  '/services/lifesciences/cognitive-debriefing': {
    title: 'Débriefing cognitif | Entretiens avec des patients conformes à l’ISPOR',
    description: 'Entretiens de débriefing cognitif pour la validation des instruments PRO, ClinRO et ObsRO dans plus de 200 langues, selon les bonnes pratiques de l’ISPOR. Participants issus de notre propre panel de recherche. Certification ISO 17100:2015.',
  },
  '/services/lifesciences/ecoa-migration': {
    title: 'Migration eCOA | Traduction de plateformes ePRO',
    description: 'Services spécialisés de migration eCOA et de traduction de plateformes ePRO. Révision de captures d’écran, enregistrements audio, localisation IVRS et adaptation de format pour les essais cliniques.',
  },
  '/services/lifesciences/linguistic-validation/clinician-review': {
    title: 'Révision clinique en validation linguistique | Méthode ISPOR',
    description: 'Révision clinique dans le pays cible, intégrée à une validation linguistique selon les lignes directrices ISPOR et PROMIS/FACIT. Des médecins qualifiés vérifient la terminologie médicale et l’équivalence conceptuelle des instruments PRO, ClinRO, ObsRO et PerfO.',
  },
  '/services/lifesciences/linguistic-validation': {
    title: 'Validation linguistique | Traduction de COA conforme à l’ISPOR',
    description: 'Validation linguistique des instruments PRO, ClinRO, ObsRO et PerfO selon les principes de bonnes pratiques de l’ISPOR : traduction et rétrotraduction, révision clinique, débriefing cognitif et harmonisation. Certification ISO 17100:2015.',
  },
  '/services/lifesciences/medical-devices': {
    title: 'Traduction de dispositifs médicaux | Conformité MDR/IVDR de l’UE',
    description: "Traduction spécialisée de dispositifs médicaux pour la conformité aux règlements MDR/IVDR de l'UE. Modes d'emploi, étiquettes IUD, documentation technique et rapports d'évaluation clinique dans plus de 150 langues.",
  },
  '/services/lifesciences': {
    title: 'Traduction pour les sciences de la vie | Cethos Solutions Inc.',
    description: "Traduction pour les sciences de la vie : validation linguistique, débriefing cognitif, documentation d'essais cliniques et dépôts réglementaires. Méthodologie conforme à l'ISPOR. Expertise FDA, EMA et Santé Canada.",
  },
  '/services/lifesciences/pharmacovigilance': {
    title: 'Traduction en pharmacovigilance | ICSR, PSUR, DSUR',
    description: 'Traduction spécialisée en pharmacovigilance : ICSR, rapports d’EIG, PSUR, DSUR et PBRER. Délais rapides pour la conformité réglementaire. Disponible 24 h sur 24, 7 jours sur 7.',
  },
  '/services/lifesciences/regulatory-affairs': {
    title: 'Traduction en affaires réglementaires | CTD, RCP, notices',
    description: "Traduction réglementaire spécialisée des modules 1 à 5 du CTD, des RCP, des notices et des étiquettes de médicaments expérimentaux. Dépôts FDA, EMA, PMDA et Santé Canada. Processus qualité rigoureux en plusieurs étapes.",
  },
  '/services/lifesciences/therapeutic-areas': {
    title: 'Domaines thérapeutiques | Expertise en traduction pour les sciences de la vie',
    description: 'Traduction clinique et réglementaire spécialisée dans plus de 25 domaines thérapeutiques : oncologie, neurosciences, cardiologie, maladies rares, vaccins, thérapie génique et cellulaire, et plus encore. Linguistes formés aux BPC et réviseurs cliniques.',
  },
  '/services/multimedia': {
    title: 'Traduction multimédia | Cethos Solutions Inc.',
    description: 'Sous-titrage vidéo, voix hors champ, doublage et adaptation multimédia pour diffuser votre contenu dans le monde entier. Localisation multimédia professionnelle dans plus de 200 langues.',
  },
  '/services': {
    title: 'Services de traduction professionnelle | Plus de 200 langues',
    description: 'Traduction pour les sciences de la vie, traduction certifiée, traduction de sites Web, de logiciels et juridique dans plus de 200 langues. Processus qualité rigoureux en plusieurs étapes. Service le jour même offert.',
  },
  '/services/software': {
    title: 'Localisation de logiciels | Cethos Solutions Inc.',
    description: 'Services spécialisés de localisation de logiciels. Adaptez vos applications, sites Web et produits numériques aux marchés mondiaux. Localisation de l’interface, documentation et tests de qualité.',
  },
  '/services/transcription': {
    title: 'Services de transcription professionnelle | Juridique, médicale, commerciale',
    description: 'Services de transcription professionnelle avec une précision de plus de 99 %. Transcription juridique de dépositions, d’audiences et de procès. Transcription médicale, commerciale et universitaire dans plus de 200 langues. Service urgent offert.',
  },
  '/services/website': {
    title: 'Localisation de sites Web | Cethos Solutions Inc.',
    description: 'Adaptation complète de sites Web : traduction du contenu, localisation du référencement et optimisation culturelle pour les marchés mondiaux. Localisation professionnelle de sites Web dans plus de 200 langues.',
  },
  '/site-map': {
    title: 'Plan du site',
    description: 'Toutes les pages de cethos.com : traduction pour les sciences de la vie et traduction certifiée, langues, secteurs, villes, guides et pages sur l’entreprise.',
  },
  '/terms': {
    title: "Conditions d'utilisation",
    description: "Consultez les conditions qui régissent l'utilisation des services de traduction et de localisation de Cethos Solutions Inc.",
  },
}

export const LOCALIZED_META: Record<string, Record<string, LocalizedMeta>> = { fr }

export function getLocalizedMeta(path: string, locale: string): LocalizedMeta | undefined {
  return LOCALIZED_META[locale]?.[path]
}
