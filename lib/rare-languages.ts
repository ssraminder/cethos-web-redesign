/**
 * Less widely spoken languages that get their own landing page at
 * /services/languages/<slug>. Each entry carries facts specific to that
 * language (where it is spoken, script, variants, pitfalls) so the pages are
 * genuinely different from each other, not one template with the name swapped.
 *
 * Only add a language here when the vendor pool in the portal can deliver it
 * (checked 2026-12-09). Keep claims to the approved public facts: no vendor
 * counts, prices or turnaround promises per language.
 */

export interface RareLanguageFaq {
  q: string
  a: string
}

export interface RareLanguage {
  slug: string
  /** Display name, e.g. "Amharic" */
  name: string
  /** Name in its own script, shown under the H1 */
  nativeName: string
  /** <title> and H1 keyword phrase */
  metaTitle: string
  metaDescription: string
  intro: string
  /** Where the language is spoken (countries / regions) */
  spokenIn: string[]
  script: string
  /** Variants, dialects or related languages buyers must choose between */
  variants: string
  /** Language-specific points that change how a translation is done */
  pitfalls: string[]
  /** Life sciences angle: COA, consent forms, cognitive debriefing */
  lifeSciences: string
  faqs: RareLanguageFaq[]
}

export const RARE_LANGUAGES: RareLanguage[] = [
  {
    slug: 'farsi-translation',
    name: 'Farsi (Persian)',
    nativeName: 'فارسی',
    metaTitle: 'Farsi Translation Services | Persian Certified & Medical Translation',
    metaDescription:
      'Professional Farsi (Persian) translation by native linguists: certified documents, legal, medical and clinical trial materials. Iranian Farsi and Dari. ISO 17100:2015 certified.',
    intro:
      'Farsi, also called Persian, is the official language of Iran and one of the most widely spoken languages of the Middle East and Central Asia. We translate Farsi documents, websites, patient materials and clinical trial content with native linguists who know the differences between Iranian Farsi, Afghan Dari and Tajik.',
    spokenIn: ['Iran', 'Afghanistan (as Dari)', 'Tajikistan (as Tajik)', 'Diaspora communities in Canada, the US, the UK, Germany and the Gulf'],
    script: 'Perso-Arabic script, written right to left. Tajik is written in Cyrillic.',
    variants:
      'Iranian Farsi, Afghan Dari and Tajik are varieties of one language, but vocabulary, spelling and formal register differ. A patient questionnaire written in Iranian Farsi can read as foreign to a reader in Kabul, so tell us the target country and we assign a linguist from it.',
    pitfalls: [
      'Iranian documents use the Solar Hijri calendar. Dates on birth certificates, degrees and court records need converting to the Gregorian calendar, with the original date kept for reference.',
      'Right-to-left layout, mixed with left-to-right numbers and Latin product names, must be checked in the final format, not just in a word file.',
      'Persian uses its own digits (۱۲۳) as well as Western digits. We match the convention your audience expects.',
    ],
    lifeSciences:
      'For clinical trials we translate informed consent forms, patient diaries and clinical outcome assessments (COAs) into Farsi, and support linguistic validation steps such as back translation, clinician review and cognitive debriefing. Respondents are recruited through our research panel and in-country recruiters.',
    faqs: [
      { q: 'Is Farsi the same as Persian?', a: 'Yes. Farsi is the name of the Persian language in Persian itself. In English both names are used for the language spoken in Iran.' },
      { q: 'Can one translation serve both Iran and Afghanistan?', a: 'For general content it often can, but for patient-facing or legal material we recommend a separate Dari version for Afghanistan, because vocabulary and register differ.' },
      { q: 'Do you provide certified Farsi translations?', a: 'Yes. Our certified translations include a signed translator statement and are prepared for immigration, academic and legal use.' },
    ],
  },
  {
    slug: 'urdu-translation',
    name: 'Urdu',
    nativeName: 'اردو',
    metaTitle: 'Urdu Translation Services | Certified, Legal & Medical Urdu Translation',
    metaDescription:
      'Urdu translation by native linguists: certified documents, legal, medical and clinical trial materials, in Nastaliq script. ISO 17100:2015 certified. Request a quote.',
    intro:
      'Urdu is the national language of Pakistan and an official language in several Indian states, with large communities in the UK, Canada, the US and the Gulf. We translate Urdu documents and content with native linguists, typeset in the Nastaliq style readers expect.',
    spokenIn: ['Pakistan', 'India (including Jammu and Kashmir, Telangana, Uttar Pradesh and Bihar)', 'Diaspora communities in the UK, Canada, the US and the Gulf states'],
    script: 'Perso-Arabic script in the Nastaliq style, written right to left.',
    variants:
      'Spoken Urdu and Hindi are close, but they are written in different scripts and draw formal vocabulary from different sources (Persian and Arabic for Urdu, Sanskrit for Hindi). A Hindi translation is not a substitute for Urdu readers, and the reverse is also true.',
    pitfalls: [
      'Nastaliq needs proper font support. A file that looks correct on screen can break in a PDF or an eCOA device, so we check the final output.',
      'Pakistani documents often mix English and Urdu. We translate both parts and keep names spelled consistently with passports.',
      'Many readers are more comfortable with everyday words borrowed from English than with formal Urdu terms. We choose terms for the intended audience, especially in patient materials.',
    ],
    lifeSciences:
      'We translate patient-facing trial documents, informed consent forms and COAs into Urdu for Pakistan, India and the UK, and support linguistic validation steps including cognitive debriefing with native-speaking respondents.',
    faqs: [
      { q: 'Can you translate Urdu documents from Pakistan for immigration?', a: 'Yes. We translate birth, marriage and police certificates, degrees and court documents, with a signed translator statement.' },
      { q: 'Is a Hindi translation enough for Urdu speakers?', a: 'No. The spoken languages are close, but the scripts differ and many formal words differ, so Urdu readers need an Urdu translation.' },
      { q: 'Do you handle Urdu for the UK as well as Pakistan?', a: 'Yes. We adapt terminology and examples to the country where the material will be used.' },
    ],
  },
  {
    slug: 'swahili-translation',
    name: 'Swahili',
    nativeName: 'Kiswahili',
    metaTitle: 'Swahili Translation Services | Kiswahili Certified & Medical Translation',
    metaDescription:
      'Swahili (Kiswahili) translation by native East African linguists: documents, NGO and public health content, clinical trial materials. Kenyan and Tanzanian Swahili.',
    intro:
      'Swahili, or Kiswahili, is the main shared language of East Africa and an official language of the African Union. We translate Swahili for businesses, NGOs, public health programmes and clinical research, with native linguists from Kenya and Tanzania.',
    spokenIn: ['Tanzania', 'Kenya', 'Uganda', 'Rwanda and Burundi', 'Eastern Democratic Republic of the Congo', 'Parts of Mozambique and Somalia'],
    script: 'Latin alphabet.',
    variants:
      'Standard Swahili is based on the Zanzibar dialect and is used in Tanzania, while Kenyan usage borrows more from English and from Sheng, Nairobi slang. Congo Swahili differs again. We match the linguist to the country your readers live in.',
    pitfalls: [
      'Many readers speak Swahili as a second language after their home language, so plain wording matters more than formal style.',
      'Medical vocabulary varies by country. Some concepts have a formal Swahili term that few patients use and an English loanword that most understand.',
      'Swahili words are often longer than English ones, so text in forms and apps can run over its space.',
    ],
    lifeSciences:
      'East Africa hosts many vaccine, HIV, malaria and tuberculosis trials. We translate consent forms, patient materials and COAs into Swahili and support linguistic validation, including cognitive debriefing with respondents in the target country.',
    faqs: [
      { q: 'Should I use Kenyan or Tanzanian Swahili?', a: 'Use the variety of the country where the material will be used. For a document used in both, we write in standard Swahili and avoid country-specific slang.' },
      { q: 'Do you translate public health and NGO materials?', a: 'Yes, including posters, leaflets, surveys and training materials.' },
      { q: 'Can you provide Swahili back translation?', a: 'Yes. An independent linguist back translates into English so your team can check the meaning.' },
    ],
  },
  {
    slug: 'amharic-translation',
    name: 'Amharic',
    nativeName: 'አማርኛ',
    metaTitle: 'Amharic Translation Services | Certified & Medical Amharic Translation',
    metaDescription:
      'Amharic translation by native Ethiopian linguists: certified documents, legal, medical and clinical trial materials in Ge\'ez script, with Ethiopian calendar dates converted.',
    intro:
      'Amharic is the working language of the Ethiopian federal government and one of the most widely spoken languages in Africa. We translate Amharic documents and content with native Ethiopian linguists, including certified translations, patient materials and clinical trial documents.',
    spokenIn: ['Ethiopia', 'Diaspora communities in the US, Canada, Israel, the UK and the Gulf'],
    script: 'Ge\'ez (Ethiopic) script, a syllabary in which each character stands for a consonant and vowel together.',
    variants:
      'Amharic is fairly uniform in writing, but Ethiopia has many other major languages, including Afaan Oromo, Tigrinya and Somali. For health or public materials, confirm which languages your audience reads; Amharic alone may not reach everyone.',
    pitfalls: [
      'Ethiopian documents use the Ethiopian calendar, which runs about seven to eight years behind the Gregorian calendar and starts its year in September. Dates must be converted carefully.',
      'Ethiopian names follow a given name plus father\'s name pattern, with no family surname. We keep names exactly as they appear in passports.',
      'Ge\'ez script needs proper font support in PDFs, websites and eCOA devices, so we check the final format.',
    ],
    lifeSciences:
      'We translate informed consent forms, patient materials and COAs into Amharic and support linguistic validation steps including clinician review and cognitive debriefing with native-speaking respondents.',
    faqs: [
      { q: 'Can you translate Ethiopian birth and marriage certificates?', a: 'Yes. We translate Amharic civil documents with a signed translator statement and convert Ethiopian calendar dates.' },
      { q: 'Do you also translate Afaan Oromo and Tigrinya?', a: 'Yes. Tell us your audience and we will advise which Ethiopian languages you need.' },
      { q: 'How are Ethiopian calendar dates handled?', a: 'We convert each date to the Gregorian calendar and keep the original date, so officials can check both.' },
    ],
  },
  {
    slug: 'tagalog-translation',
    name: 'Tagalog (Filipino)',
    nativeName: 'Tagalog / Filipino',
    metaTitle: 'Tagalog Translation Services | Filipino Certified & Medical Translation',
    metaDescription:
      'Tagalog and Filipino translation by native linguists: certified documents, healthcare and clinical trial materials, and business content. ISO 17100:2015 certified.',
    intro:
      'Filipino, based on Tagalog, is the national language of the Philippines and one of the most spoken languages among immigrants in Canada and the US. We translate Tagalog and Filipino documents, healthcare materials and business content with native linguists.',
    spokenIn: ['The Philippines', 'Diaspora communities in the US, Canada, the Gulf states, Hong Kong and Singapore'],
    script: 'Latin alphabet.',
    variants:
      'Filipino is the standardised national language and is based on Tagalog. The Philippines also has other major languages, such as Cebuano and Ilocano, so materials for a specific region may need them too.',
    pitfalls: [
      'Everyday speech mixes Tagalog and English ("Taglish"). Patient materials usually read better with common English loanwords than with rarely used pure Tagalog terms.',
      'Filipino uses respectful forms (po and opo) to address elders and strangers. Getting the tone wrong makes patient and customer materials sound rude or stiff.',
      'Most Philippine civil documents are issued in English, so check whether you need a translation at all before ordering.',
    ],
    lifeSciences:
      'We translate patient materials, consent forms and COAs into Filipino and support linguistic validation, including cognitive debriefing that tests whether respondents understand terms in Tagalog or prefer English loanwords.',
    faqs: [
      { q: 'Is Tagalog the same as Filipino?', a: 'Filipino is the national language and is based on Tagalog. For most purposes they are the same; we follow the standard Filipino spelling.' },
      { q: 'Do I need a translation for Philippine documents?', a: 'Many Philippine civil documents are already in English. Send us a copy and we will tell you whether any part needs translating.' },
      { q: 'Do you translate into Cebuano or Ilocano?', a: 'Yes, on request. Ask us about the regions your materials will be used in.' },
    ],
  },
  {
    slug: 'somali-translation',
    name: 'Somali',
    nativeName: 'Af-Soomaali',
    metaTitle: 'Somali Translation Services | Certified, Medical & Community Translation',
    metaDescription:
      'Somali translation by native linguists: certified documents, healthcare, public service and clinical trial materials. Maxaa and Maay Somali. ISO 17100:2015 certified.',
    intro:
      'Somali is spoken across the Horn of Africa and by large communities in North America and Europe. We translate Somali documents, healthcare and public service materials, and clinical trial content with native linguists.',
    spokenIn: ['Somalia', 'Somaliland', 'Djibouti', 'The Somali Region of Ethiopia', 'North-eastern Kenya', 'Diaspora communities in the US (notably Minnesota), Canada, the UK and Scandinavia'],
    script: 'Latin alphabet, the official script since 1972.',
    variants:
      'Standard Somali is based on the northern Maxaa (Af-Maxaa) dialect. Maay (Af-Maay), spoken in southern Somalia, differs enough that many Maay speakers need their own translation. Tell us your audience and we will advise.',
    pitfalls: [
      'Somali spelling was standardised only in 1972 and many adults learned to read later in life, so short sentences and plain words work best.',
      'Somali names usually combine a given name, father\'s name and grandfather\'s name. We keep them exactly as in official documents.',
      'Some communities prefer audio or video materials because oral communication is strong; we can advise on formats.',
    ],
    lifeSciences:
      'We translate patient materials, consent forms and COAs into Somali and support linguistic validation, including cognitive debriefing with respondents whose literacy levels reflect the real study population.',
    faqs: [
      { q: 'What is the difference between Maxaa and Maay Somali?', a: 'Maxaa is the standard written form. Maay is spoken mainly in southern Somalia and is different enough that a separate translation is often needed.' },
      { q: 'Do you translate for public services and hospitals?', a: 'Yes, including health leaflets, consent forms, letters and signs.' },
      { q: 'Can you provide certified Somali translations?', a: 'Yes, with a signed translator statement for immigration, academic and legal use.' },
    ],
  },
  {
    slug: 'pashto-translation',
    name: 'Pashto',
    nativeName: 'پښتو',
    metaTitle: 'Pashto Translation Services | Certified & Medical Pashto Translation',
    metaDescription:
      'Pashto translation by native linguists from Afghanistan and Pakistan: certified documents, legal, medical and humanitarian materials. ISO 17100:2015 certified.',
    intro:
      'Pashto is an official language of Afghanistan and the main language of Khyber Pakhtunkhwa in Pakistan. We translate Pashto documents, humanitarian and healthcare materials, and legal content with native linguists from both countries.',
    spokenIn: ['Afghanistan', 'Pakistan (Khyber Pakhtunkhwa and parts of Balochistan)', 'Diaspora communities in the UK, Germany, Canada, the US and the Gulf'],
    script: 'A Perso-Arabic based script with extra letters for Pashto sounds, written right to left.',
    variants:
      'Northern (Peshawar) and southern (Kandahar) Pashto differ in pronunciation and some vocabulary, and spelling conventions differ between Afghanistan and Pakistan. We assign a linguist from the region your audience comes from.',
    pitfalls: [
      'Afghan documents are often bilingual in Pashto and Dari, and use the Solar Hijri calendar. We translate both languages and convert dates.',
      'Pashto letters that do not exist in Arabic or Persian need correct fonts; we check them in the final format.',
      'Literacy levels vary widely, so patient and humanitarian materials need plain wording.',
    ],
    lifeSciences:
      'We translate consent forms, patient materials and COAs into Pashto and support linguistic validation steps including cognitive debriefing with native-speaking respondents.',
    faqs: [
      { q: 'Can you translate Afghan documents in both Pashto and Dari?', a: 'Yes. Many Afghan documents use both, and we translate them together.' },
      { q: 'Do you translate Pashto for Pakistan as well as Afghanistan?', a: 'Yes. We match spelling and vocabulary to the country of use.' },
      { q: 'Do you provide certified Pashto translations?', a: 'Yes, with a signed translator statement for immigration, academic and legal use.' },
    ],
  },
  {
    slug: 'tigrinya-translation',
    name: 'Tigrinya',
    nativeName: 'ትግርኛ',
    metaTitle: 'Tigrinya Translation Services | Certified & Medical Tigrinya Translation',
    metaDescription:
      'Tigrinya translation by native linguists: certified documents, healthcare and public service materials for Eritrean and Ethiopian readers, in Ge\'ez script.',
    intro:
      'Tigrinya is the most widely spoken language of Eritrea and the language of the Tigray region of Ethiopia. We translate Tigrinya documents, healthcare and community materials with native linguists who know both Eritrean and Ethiopian usage.',
    spokenIn: ['Eritrea', 'The Tigray region of Ethiopia', 'Diaspora communities in Europe, Israel, Canada and the US'],
    script: 'Ge\'ez (Ethiopic) script, shared with Amharic.',
    variants:
      'Eritrean and Ethiopian Tigrinya share a script but differ in vocabulary and some spelling. Eritrean Tigrinya borrows some words from Italian. Tell us where your readers are from and we match the linguist.',
    pitfalls: [
      'Ethiopian documents use the Ethiopian calendar, which needs careful conversion to Gregorian dates.',
      'Ge\'ez script needs proper font support in PDFs and digital forms.',
      'Many recent arrivals have limited formal schooling, so community and health materials need short, plain sentences.',
    ],
    lifeSciences:
      'We translate patient materials, consent forms and COAs into Tigrinya and support linguistic validation, including cognitive debriefing where respondents can be recruited.',
    faqs: [
      { q: 'Is Tigrinya the same as Amharic?', a: 'No. They share the Ge\'ez script, but they are separate languages.' },
      { q: 'Do you translate Eritrean documents?', a: 'Yes, including civil and academic documents, with a signed translator statement.' },
      { q: 'Should I use Eritrean or Ethiopian Tigrinya?', a: 'Use the variety of your main audience. If both groups will read it, we write in a neutral form and avoid country-specific words.' },
    ],
  },
  {
    slug: 'burmese-translation',
    name: 'Burmese (Myanmar)',
    nativeName: 'မြန်မာဘာသာ',
    metaTitle: 'Burmese Translation Services | Myanmar Language Certified & Medical',
    metaDescription:
      'Burmese (Myanmar) translation by native linguists: certified documents, healthcare, humanitarian and clinical materials, delivered in Unicode, not Zawgyi.',
    intro:
      'Burmese, also called Myanmar, is the official language of Myanmar and a shared language for its many ethnic groups. We translate Burmese documents, healthcare and humanitarian materials with native linguists, and deliver them in standard Unicode.',
    spokenIn: ['Myanmar', 'Refugee and diaspora communities in Thailand, Malaysia, the US, Canada and Australia'],
    script: 'Burmese script, a rounded script derived from Brahmi.',
    variants:
      'Myanmar has many other languages, including Karen, Chin, Shan, Kachin and Rohingya. Many people from these groups read Burmese as a second language, but some do not. Tell us your audience and we will advise.',
    pitfalls: [
      'For years Myanmar used Zawgyi, a font encoding that is not compatible with Unicode. Text that looks fine on one phone can be unreadable on another. We deliver in Unicode and can convert Zawgyi source files.',
      'Burmese has no spaces between words, so word counts and line breaks behave differently from English.',
      'Formal written Burmese differs from everyday spoken Burmese. Patient materials should use the spoken style.',
    ],
    lifeSciences:
      'We translate consent forms, patient materials and COAs into Burmese and support linguistic validation, including cognitive debriefing with native-speaking respondents.',
    faqs: [
      { q: 'Is Burmese the same as Myanmar language?', a: 'Yes. Myanmar is the official name; Burmese is the traditional English name.' },
      { q: 'What is Zawgyi and why does it matter?', a: 'Zawgyi is an older font encoding that conflicts with Unicode. We deliver in Unicode so text displays correctly on modern devices.' },
      { q: 'Do you also translate Karen or Chin?', a: 'Ask us about your audience. Some ethnic minority languages are available on request.' },
    ],
  },
  {
    slug: 'khmer-translation',
    name: 'Khmer (Cambodian)',
    nativeName: 'ភាសាខ្មែរ',
    metaTitle: 'Khmer Translation Services | Cambodian Certified & Medical Translation',
    metaDescription:
      'Khmer (Cambodian) translation by native linguists: certified documents, healthcare, legal and clinical trial materials, checked for correct Khmer script rendering.',
    intro:
      'Khmer is the official language of Cambodia, with established communities in the US, France, Australia and Canada. We translate Khmer documents, healthcare and legal materials with native Cambodian linguists.',
    spokenIn: ['Cambodia', 'Parts of southern Vietnam and north-eastern Thailand', 'Diaspora communities in the US (including Long Beach and Lowell), France, Australia and Canada'],
    script: 'Khmer script, with stacked consonant clusters and no spaces between words.',
    variants:
      'Standard Khmer is based on the Phnom Penh variety. Older diaspora readers may use some different terms from readers in Cambodia today, so tell us whether your audience is in Cambodia or abroad.',
    pitfalls: [
      'Khmer has no spaces between words, which affects word counts, line breaks and search on websites.',
      'Stacked consonants need full font support. We check the final PDF, website or device, not just the source file.',
      'Khmer has different registers for speaking to monks, elders and royalty. Patient materials use a respectful, plain register.',
    ],
    lifeSciences:
      'We translate consent forms, patient materials and COAs into Khmer and support linguistic validation steps including cognitive debriefing with native-speaking respondents.',
    faqs: [
      { q: 'Is Khmer the same as Cambodian?', a: 'Yes. Khmer is the language of Cambodia; Cambodian is the common English name.' },
      { q: 'Can you translate Cambodian civil documents?', a: 'Yes, with a signed translator statement for immigration, academic and legal use.' },
      { q: 'Will Khmer text display correctly on our website?', a: 'We test the final pages or files for correct rendering of stacked consonants before delivery.' },
    ],
  },
]

export function getRareLanguage(slug: string): RareLanguage | undefined {
  return RARE_LANGUAGES.find((l) => l.slug === slug)
}
