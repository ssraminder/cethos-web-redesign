/**
 * Localized <title> and meta description per page path.
 *
 * Page metadata is written in English inside each page.tsx, so the /fr pages
 * were served with English titles and descriptions. withLocaleAlternates()
 * swaps them for the entries below when the locale has one. A page that
 * localizes its own metadata (Bill 96) is simply left out of this map.
 *
 * Machine-assisted translations, 14 Dec 2026, NOT REVIEWED by a linguist.
 */
export type LocalizedMeta = { title: string; description: string }

const fr: Record<string, LocalizedMeta> = {
  '/': {
    title: 'Cethos | Traduction certifiée et sciences de la vie',
    description: "Services de traduction certifiés ISO 17100:2015. Traducteur certifié et traduction pour les sciences de la vie, avec un processus qualité rigoureux en plusieurs étapes. Solutions pour entreprises au Canada, à Dubaï et en Inde.",
  },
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

const es: Record<string, LocalizedMeta> = {
  '/': { title: 'Cethos | Traducción certificada y ciencias de la vida', description: 'Servicios de traducción con certificación ISO 17100:2015. Traductor certificado y traducción para ciencias de la vida, con un riguroso proceso de calidad en varias etapas. Soluciones para empresas en Canadá, Dubái e India.' },
  '/about': { title: 'Quiénes somos | Cethos Solutions Inc. - Empresa global de traducción', description: 'Cethos Solutions Inc. es una empresa canadiense de traducción con sede en Calgary y oficinas en Dubái e India. Más de 200 idiomas, más de 2000 lingüistas evaluados en 118 países, certificación ISO 17100:2015 y un riguroso proceso de calidad en varias etapas. Especialistas en ciencias de la vida, traducción certificada y soluciones empresariales.' },
  '/apply': { title: 'Trabaje en Cethos — Puestos de tiempo completo y red de autónomos', description: 'Postúlese en Cethos: conozca nuestros puestos de tiempo completo 100 % remotos o únase a nuestra red global de traductores, intérpretes, transcriptores y revisores clínicos autónomos.' },
  '/blog': { title: 'Blog de traducción | Análisis y consejos', description: 'Análisis de expertos sobre traducción, localización y comunicación global, por Cethos Solutions Inc.' },
  '/careers': { title: 'Empleo', description: 'Únase a nuestro equipo global de profesionales de idiomas. Descubra oportunidades de carrera en Cethos Solutions Inc. en traducción, gestión de proyectos, control de calidad y más.' },
  '/contact': { title: 'Contacto | Cethos Solutions Inc.', description: 'Contacte a Cethos Solutions para servicios de traducción profesional. Oficinas en Canadá, Dubái e India. Llame al (587) 600-0786 o escriba a info@cethos.com.' },
  '/cookies': { title: 'Política de cookies', description: 'Conozca cómo Cethos Solutions Inc. utiliza cookies y tecnologías de seguimiento similares en su sitio web.' },
  '/get-quote': { title: 'Solicite una cotización gratuita | Cethos Solutions Inc.', description: 'Solicite una cotización de traducción gratuita a Cethos. Ciencias de la vida, traducción certificada, traducción comercial y localización de software en más de 200 idiomas. Respuesta en menos de 2 horas.' },
  '/industries/ecommerce': { title: 'Traducción y localización para comercio electrónico', description: 'Traducción para comercio electrónico: fichas de producto, descripciones, atención al cliente y marketing. Integración con Amazon, Shopify y Magento. SEO multilingüe incluido.' },
  '/industries/energy-mining': { title: 'Traducción para energía y minería | Petróleo y gas', description: 'Traducción técnica para empresas de petróleo, gas, minería y energías renovables. Documentación de SSA, trámites regulatorios y manuales técnicos en más de 200 idiomas. Con sede en Calgary, Canadá.' },
  '/industries/finance': { title: 'Traducción financiera | Banca e inversión', description: 'Traducción financiera especializada para banca, inversión, seguros y fintech. Conforme a SEC/FCA. Informes anuales, prospectos y documentos de fondos. Confidencial y precisa.' },
  '/industries/gaming': { title: 'Localización de videojuegos | Traducción para juegos', description: 'Localización de videojuegos AAA e independientes: textos del juego, interfaz, doblaje, subtítulos y marketing. Más de 50 idiomas. Adaptación cultural y LQA incluidas.' },
  '/industries/government': { title: 'Traducción para gobierno y sector público | Cethos', description: 'Traducción certificada para el gobierno y el sector público: inmigración (IRCC), tribunales, idiomas oficiales, servicios al ciudadano y documentos de políticas en más de 200 idiomas. Conforme a PIPEDA.' },
  '/industries/healthcare': { title: 'Traducción para el sector salud | Materiales médicos y para pacientes', description: 'Traducción especializada en salud: materiales para pacientes, historias clínicas, telemedicina y contenido clínico. Conforme a HIPAA. Culturalmente adecuada. Más de 100 idiomas.' },
  '/industries/legal': { title: 'Traducción jurídica | Traducciones certificadas para tribunales', description: 'Traducción jurídica certificada de contratos, documentos judiciales, patentes, declaraciones y litigios. Traductores certificados por la ATA. Notarización disponible. Confidencial y segura.' },
  '/industries/manufacturing': { title: 'Traducción para manufactura | Técnica e industrial', description: 'Traducción especializada para manufactura: manuales técnicos, documentos de seguridad, sistemas de calidad y documentación de maquinaria. Riguroso proceso de calidad en varias etapas. Más de 50 idiomas.' },
  '/industries/oil-gas': { title: 'Traducción para petróleo y gas | Upstream, midstream y downstream', description: 'Traducción especializada en petróleo y gas: perforación, oleoductos, GNL, refinación, documentación de SSA y trámites regulatorios en más de 200 idiomas. Expertos en traducción energética con sede en Calgary.' },
  '/industries': { title: 'Traducción por industria', description: 'Traducción y localización para las industrias farmacéutica, de salud, jurídica, financiera, gubernamental, tecnológica, energética, manufacturera, de comercio electrónico y de videojuegos.' },
  '/industries/pharmaceutical': { title: 'Traducción farmacéutica | Clínica y regulatoria', description: 'Traducción farmacéutica conforme a FDA, EMA y PMDA. Ensayos clínicos, instrucciones de uso, fichas técnicas, prospectos y presentaciones regulatorias. Lingüistas formados en BPC. Más de 50 clientes farmacéuticos en el mundo.' },
  '/industries/technology': { title: 'Traducción tecnológica y localización de software', description: 'Traducción especializada de software, aplicaciones, documentación, API y contenido técnico. Localización continua. Más de 100 idiomas. Procesos compatibles con metodologías ágiles.' },
  '/locations/calgary': { title: 'Traductor certificado en Calgary | Traducción e interpretación', description: 'Traductor certificado en Calgary: servicios de traducción e interpretación aceptados por IRCC. Actas de nacimiento, actas de matrimonio y documentos de inmigración. 146 reseñas de 5 estrellas. Servicio el mismo día. Desde 55 $.' },
  '/locations/edmonton': { title: 'Traducción en Edmonton | Traducción certificada IRCC', description: 'Servicios de traducción certificada en Edmonton. Aceptados por IRCC para inmigración, residencia permanente y ciudadanía. Traducción de actas de nacimiento y de matrimonio. 139 reseñas de 5 estrellas. Desde 55 $.' },
  '/locations/halifax': { title: 'Traducción en Halifax | Traducción certificada IRCC', description: 'Servicios de traducción certificada en Halifax y Nueva Escocia. Aceptados por IRCC. Traducción de actas de nacimiento, actas de matrimonio y documentos de inmigración. 139 reseñas de 5 estrellas. Desde 55 $.' },
  '/locations/montreal': { title: 'Traducción en Montreal | Traducción certificada IRCC', description: 'Servicios de traducción certificada en Montreal. Aceptados por IRCC. Traducción de actas de nacimiento, actas de matrimonio y documentos de inmigración. 139 reseñas de 5 estrellas. Desde 55 $.' },
  '/locations/ottawa': { title: 'Traducción en Ottawa | Traducción certificada IRCC', description: 'Servicios de traducción certificada en Ottawa-Gatineau. Aceptados por IRCC. Traducción de actas de nacimiento, actas de matrimonio y documentos de inmigración. 139 reseñas de 5 estrellas. Desde 55 $.' },
  '/locations': { title: 'Servicios de traducción en todo Canadá | Ubicaciones de Cethos', description: 'Servicios de traducción certificada IRCC en todo Canadá: Calgary, Edmonton, Toronto, Vancouver, Ottawa, Montreal, Winnipeg, Halifax y Saskatoon. Desde 55 $.' },
  '/locations/saskatoon': { title: 'Traducción en Saskatoon | Traducción certificada IRCC', description: 'Servicios de traducción certificada en Saskatoon y Saskatchewan. Aceptados por IRCC. Traducción de actas de nacimiento, actas de matrimonio y documentos de inmigración. 139 reseñas de 5 estrellas. Desde 55 $.' },
  '/locations/toronto': { title: 'Traducción en Toronto | Traducción certificada IRCC', description: 'Servicios de traducción certificada en Toronto y el GTA. Aceptados por IRCC. Traducción de actas de nacimiento, actas de matrimonio y documentos de inmigración. 139 reseñas de 5 estrellas. Desde 55 $.' },
  '/locations/vancouver': { title: 'Traducción en Vancouver | Traducción certificada IRCC', description: 'Servicios de traducción certificada en Vancouver y el Lower Mainland. Aceptados por IRCC. Traducción de actas de nacimiento, actas de matrimonio y documentos de inmigración. 139 reseñas de 5 estrellas. Desde 55 $.' },
  '/locations/winnipeg': { title: 'Traducción en Winnipeg | Traducción certificada IRCC', description: 'Servicios de traducción certificada en Winnipeg. Aceptados por IRCC para el PNP de Manitoba e inmigración. Traducción de actas de nacimiento y de matrimonio. 139 reseñas de 5 estrellas. Desde 55 $.' },
  '/privacy': { title: 'Política de privacidad', description: 'Conozca cómo Cethos Solutions Inc. recopila, utiliza y protege su información personal. Lea nuestra política de privacidad completa.' },
  '/services/apostille': { title: 'Servicios de apostilla en Canadá | Legalización según el Convenio de La Haya', description: 'Servicio de apostilla en todo Canadá. Recogemos, notarizamos y presentamos sus documentos ante Global Affairs Canada o la autoridad provincial competente, y se los devolvemos legalizados. Desde cualquier provincia. Desde 159 $.' },
  '/services/business': { title: 'Traducción comercial | Cethos Solutions Inc.', description: 'Servicios profesionales de traducción comercial en más de 200 idiomas. Informes anuales, material de marketing, comunicaciones corporativas y más. Riguroso proceso de calidad en varias etapas.' },
  '/services/canadian': { title: 'Servicios de traducción canadienses | Francés de Quebec y Ley 96', description: 'Servicios de traducción canadienses especializados: francés de Quebec (conformidad con la OQLF), cumplimiento de la Ley 96, presentaciones ante Health Canada, traducción gubernamental y lenguas indígenas.' },
  '/services/certified/academic-transcript-translation': { title: 'Traducción de certificados de estudios en Canadá | Certificada WES e IQAS', description: 'Traducción certificada de certificados de notas para WES, IQAS y Express Entry. Diplomas, títulos y expedientes académicos. Servicio el mismo día. Aceptación garantizada al 100 %.' },
  '/services/certified/arabic-translation': { title: 'Traducción de árabe en Canadá | Certificada IRCC', description: 'Traducción certificada del árabe para IRCC en todo Canadá. Dominio de la escritura árabe, actas de nacimiento, contratos de matrimonio y certificados de estudios. Servicio el mismo día. Llame al (587) 600-0786.' },
  '/services/certified/birth-certificate-translation': { title: 'Traducción de acta de nacimiento en Canadá | Certificada IRCC | Mismo día', description: 'Traducción certificada de actas de nacimiento para IRCC: residencia permanente, ciudadanía y patrocinio de cónyuge. Servicio el mismo día. Más de 95 idiomas. Aceptación garantizada al 100 %. Llame al (587) 600-0786.' },
  '/services/certified/divorce-certificate-translation': { title: 'Traducción de acta de divorcio en Canadá | Certificada IRCC | Mismo día', description: 'Traducción certificada de actas de divorcio para IRCC: sentencias de divorcio, acuerdos de separación y anulaciones. Servicio el mismo día. Aceptación garantizada al 100 %. Llame al (587) 600-0786.' },
  '/services/certified/documents': { title: 'Documentos traducidos certificados en Calgary | Aceptados por IRCC | Desde 55 $', description: '¿Necesita un documento traducido certificado? Cethos traduce actas de nacimiento, actas de matrimonio, licencias de conducir, certificados de estudios, documentos de inmigración y más. Aceptado por IRCC, servicio el mismo día, desde 55 $.' },
  '/services/certified/drivers-license-translation/alberta-registries': { title: 'Traducción de licencia de conducir para Alberta Registries | Cethos', description: 'Traducciones certificadas de licencias de conducir para Alberta Registries en Calgary, Lethbridge y Edmonton. Servicio el mismo día. De confianza para las oficinas de registro de Alberta. Desde 35 $.' },
  '/services/certified/drivers-license-translation': { title: 'Traducción de licencia de conducir | Aprobada por Alberta Registries', description: 'Traducción de licencias de conducir aprobada por el Gobierno de Alberta. Traducciones certificadas aceptadas por Service Alberta, Alberta Registries y todas las autoridades provinciales. Desde 55 $, servicio el mismo día.' },
  '/services/certified/edmonton-translation-agency': { title: 'Traducción en Edmonton | Certificada IRCC | Servicio a distancia', description: 'Servicios de traducción certificada IRCC para Edmonton. Suba sus documentos en línea y reciba sus traducciones certificadas por correo electrónico o mensajería. Servicio el mismo día. Llame al (587) 600-0786.' },
  '/services/certified/express-entry': { title: 'Traducción para Express Entry en Canadá | Certificada IRCC', description: 'Traducción completa de documentos para solicitudes de Express Entry. Traducciones certificadas IRCC para los puntos del CRS, resultados de exámenes de idioma, cartas de experiencia laboral y títulos. Servicio el mismo día.' },
  '/services/certified/french-translation': { title: 'Traducción de francés en Canadá | Certificada IRCC', description: 'Traducción certificada del francés para IRCC en todo Canadá. Documentos de Quebec, Francia y África francófona. Actas de nacimiento y certificados de estudios. Servicio el mismo día. Llame al (587) 600-0786.' },
  '/services/certified/hindi-translation': { title: 'Traducción de hindi en Canadá | Aceptada por IRCC', description: 'Traducción certificada del hindi para IRCC en todo Canadá. Escritura devanagari, documentos de la India, actas de nacimiento y certificados de estudios. Servicio el mismo día. Llame al (587) 600-0786.' },
  '/services/certified/immigration-translation-services': { title: 'Traducción para inmigración en Canadá | Certificada IRCC', description: 'Traducciones certificadas IRCC para inmigración en todo Canadá. Actas de nacimiento, documentos de matrimonio y diplomas para residencia permanente, ciudadanía y Express Entry. Servicio el mismo día. Aceptación garantizada al 100 %.' },
  '/services/certified/iqas-alberta': { title: 'Traducción para IQAS en Alberta | Evaluación de títulos', description: 'Traducciones certificadas para evaluaciones de títulos de IQAS en Alberta. Aprobadas por IRCC y el Gobierno de Alberta. Certificados de estudios, diplomas y títulos profesionales. Mismo día, desde 55 $.' },
  '/services/certified/mandarin-translation': { title: 'Traducción de chino mandarín en Canadá | Certificada IRCC', description: 'Traducción certificada del mandarín (chino simplificado) para IRCC en todo Canadá. Actas de nacimiento chinas, certificados de estudios y hukou. También cantonés (chino tradicional). Servicio el mismo día. Llame al (587) 600-0786.' },
  '/services/certified/marriage-certificate-translation': { title: 'Traducción de acta de matrimonio en Canadá | Certificada IRCC', description: 'Traducción certificada de actas de matrimonio para el patrocinio de cónyuge ante IRCC. Servicio el mismo día. Sentencias de divorcio incluidas. Aceptación garantizada al 100 %. (587) 600-0786.' },
  '/services/certified': { title: 'Traductor certificado en Calgary | Aceptado por IRCC, desde 55 $', description: '¿Necesita un traductor certificado en Calgary? Traducciones aceptadas por IRCC para inmigración, diplomas y actas de nacimiento. Desde 55 $, servicio el mismo día y aceptación garantizada al 100 %.' },
  '/services/certified/police-clearance-translation': { title: 'Traducción de antecedentes penales en Canadá | RCMP y FBI', description: 'Traducción certificada de certificados de antecedentes penales para IRCC. RCMP, FBI y certificados policiales de otros países. Servicio el mismo día. Aceptación garantizada al 100 %. Llame al (587) 600-0786.' },
  '/services/certified/pr-citizenship-translation': { title: 'Traducción para residencia permanente y ciudadanía | Paquete completo', description: 'Paquetes de traducción completos para solicitudes de residencia permanente y ciudadanía. Todos los documentos: nacimiento, matrimonio, diplomas y antecedentes penales. Precios por paquete disponibles.' },
  '/services/certified/punjabi-translation': { title: 'Traducción de punyabí en Canadá | Aceptada por IRCC', description: 'Traducción certificada del punyabí para IRCC en todo Canadá. Escritura gurmukhi, documentos del Punyab, actas de nacimiento y actas de matrimonio. Servicio el mismo día. Llame al (587) 600-0786.' },
  '/services/certified/spanish-translation': { title: 'Traducción de español en Canadá | Certificada IRCC', description: 'Traducción certificada del español para IRCC en todo Canadá. Documentos de América Latina y España, actas de nacimiento y certificados de estudios. Servicio el mismo día. Llame al (587) 600-0786.' },
  '/services/certified/spousal-sponsorship': { title: 'Traducción para patrocinio de cónyuge | Certificada IRCC', description: 'Traducciones certificadas IRCC para solicitudes de patrocinio de cónyuge o pareja. Actas de matrimonio, pruebas de la relación, antecedentes penales y documentos de identidad. Aceptación garantizada al 100 %. Desde 55 $.' },
  '/services/certified/wes-evaluation': { title: 'Traducción certificada para WES | Express Entry y PNP', description: 'Traducciones certificadas IRCC para evaluaciones de títulos de WES. Aceptadas para Express Entry, los programas provinciales de nominación (PNP) y admisiones académicas en Canadá. Desde 55 $. Servicio el mismo día.' },
  '/services/interpretation': { title: 'Servicios de interpretación en todo Canadá | Presencial, telefónica y por video', description: 'Servicios de interpretación profesional en todo Canadá: presencial, telefónica (OPI) y por video (VRI) en más de 200 idiomas. Disponibles las 24 horas, los 7 días. Intérpretes médicos conformes a HIPAA, jurídicos certificados y de conferencias.' },
  '/services/languages': { title: 'Servicios de traducción por idioma | Más de 200 idiomas', description: 'Servicios de traducción certificada en más de 200 idiomas en todo Canadá. Árabe, francés, hindi, mandarín, punyabí, español y más. Aceptados por IRCC. Servicio el mismo día.' },
  '/services/legal': { title: 'Traducción jurídica | Cethos Solutions Inc.', description: 'Servicios de traducción jurídica certificada de contratos, documentos judiciales, patentes, documentos de inmigración y trámites regulatorios. Precisa, confidencial y certificada.' },
  '/services/lifesciences/clinical-trials': { title: 'Traducción para ensayos clínicos | Protocolos, consentimientos, CRF', description: 'Traducción especializada de documentos de ensayos clínicos: protocolos, consentimientos informados, CRF, materiales para pacientes y documentación de centros. Conforme a las BPC, con rigurosos procesos de calidad en varias etapas.' },
  '/services/lifesciences/clinician-review': { title: 'Revisión clínica | Revisión de traducciones por expertos médicos', description: 'Revisión clínica a cargo de médicos, farmacéuticos y enfermeros especialistas cualificados en el país de destino. Verificación de la exactitud médica de instrumentos PRO, protocolos, consentimientos y documentos regulatorios.' },
  '/services/lifesciences/cognitive-debriefing': { title: 'Debriefing cognitivo | Entrevistas con pacientes según ISPOR', description: 'Entrevistas de debriefing cognitivo para la validación de instrumentos PRO, ClinRO y ObsRO en más de 200 idiomas, según las buenas prácticas de ISPOR. Participantes de nuestro propio panel de investigación. Certificación ISO 17100:2015.' },
  '/services/lifesciences/ecoa-migration': { title: 'Migración eCOA | Traducción de plataformas ePRO', description: 'Servicios especializados de migración eCOA y traducción de plataformas ePRO. Revisión de capturas de pantalla, grabaciones de audio, localización IVRS y adaptación de formato para ensayos clínicos.' },
  '/services/lifesciences/linguistic-validation/clinician-review': { title: 'Revisión clínica en la validación lingüística | Método ISPOR', description: 'Revisión clínica en el país de destino como parte de la validación lingüística según ISPOR y PROMIS/FACIT. Médicos cualificados verifican la terminología médica y la equivalencia conceptual de instrumentos PRO, ClinRO, ObsRO y PerfO.' },
  '/services/lifesciences/linguistic-validation': { title: 'Validación lingüística | Traducción de COA según ISPOR', description: 'Validación lingüística de instrumentos PRO, ClinRO, ObsRO y PerfO según los Principios de Buenas Prácticas de ISPOR: traducción directa e inversa, revisión clínica, debriefing cognitivo y armonización. Certificación ISO 17100:2015.' },
  '/services/lifesciences/medical-devices': { title: 'Traducción de dispositivos médicos | Cumplimiento MDR/IVDR de la UE', description: 'Traducción especializada de dispositivos médicos para cumplir los reglamentos MDR/IVDR de la UE. Instrucciones de uso, etiquetas UDI, documentación técnica e informes de evaluación clínica en más de 150 idiomas.' },
  '/services/lifesciences': { title: 'Traducción para ciencias de la vida | Cethos Solutions Inc.', description: 'Traducción para ciencias de la vida: validación lingüística, debriefing cognitivo, documentación de ensayos clínicos y presentaciones regulatorias. Metodología conforme a ISPOR. Experiencia con FDA, EMA y Health Canada.' },
  '/services/lifesciences/pharmacovigilance': { title: 'Traducción en farmacovigilancia | ICSR, PSUR, DSUR', description: 'Traducción especializada en farmacovigilancia: ICSR, informes de AAG, PSUR, DSUR y PBRER. Plazos rápidos para el cumplimiento regulatorio. Disponible las 24 horas, los 7 días.' },
  '/services/lifesciences/regulatory-affairs': { title: 'Traducción para asuntos regulatorios | CTD, fichas técnicas, prospectos', description: 'Traducción regulatoria especializada de los módulos 1 a 5 del CTD, fichas técnicas, prospectos y etiquetas de medicamentos en investigación. Presentaciones ante FDA, EMA, PMDA y Health Canada. Rigurosos procesos de calidad en varias etapas.' },
  '/services/lifesciences/therapeutic-areas': { title: 'Áreas terapéuticas | Experiencia en traducción para ciencias de la vida', description: 'Traducción clínica y regulatoria especializada en más de 25 áreas terapéuticas: oncología, neurociencias, cardiología, enfermedades raras, vacunas, terapia génica y celular, y más. Lingüistas formados en BPC y revisores clínicos.' },
  '/services/multimedia': { title: 'Traducción multimedia | Cethos Solutions Inc.', description: 'Subtitulado de video, locución, doblaje y adaptación multimedia para llevar su contenido a todo el mundo. Localización multimedia profesional en más de 200 idiomas.' },
  '/services': { title: 'Servicios de traducción profesional | Más de 200 idiomas', description: 'Traducción para ciencias de la vida, traducción certificada, de sitios web, de software y jurídica en más de 200 idiomas. Riguroso proceso de calidad en varias etapas. Servicio el mismo día.' },
  '/services/software': { title: 'Localización de software | Cethos Solutions Inc.', description: 'Servicios especializados de localización de software. Adapte sus aplicaciones, sitios web y productos digitales a los mercados globales. Localización de la interfaz, documentación y pruebas de calidad.' },
  '/services/transcription': { title: 'Servicios de transcripción profesional | Jurídica, médica, comercial', description: 'Servicios de transcripción profesional con más del 99 % de precisión. Transcripción jurídica de declaraciones, audiencias y juicios. Transcripción médica, comercial y académica en más de 200 idiomas. Servicio urgente disponible.' },
  '/services/website': { title: 'Localización de sitios web | Cethos Solutions Inc.', description: 'Adaptación completa de sitios web: traducción del contenido, localización SEO y optimización cultural para los mercados globales. Localización profesional de sitios web en más de 200 idiomas.' },
  '/site-map': { title: 'Mapa del sitio', description: 'Todas las páginas de cethos.com: traducción para ciencias de la vida y traducción certificada, idiomas, industrias, ubicaciones, guías y páginas de la empresa.' },
  '/terms': { title: 'Términos de servicio', description: 'Lea los términos y condiciones que rigen el uso de los servicios de traducción y localización de Cethos Solutions Inc.' },
}

export const LOCALIZED_META: Record<string, Record<string, LocalizedMeta>> = { fr, es }

export function getLocalizedMeta(path: string, locale: string): LocalizedMeta | undefined {
  return LOCALIZED_META[locale]?.[path]
}
