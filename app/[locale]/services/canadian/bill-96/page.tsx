import { Metadata } from 'next'
import Link from 'next/link'
import { withLocaleAlternates } from '@/lib/seo-alternates'
import { Container } from '@/components/ui'
import { FAQJsonLd, ServiceJsonLd } from '@/components/JsonLd'
import { Bill96CheckForm } from '@/components/forms/Bill96CheckForm'

// Quebec Bill 96 (Law 14) French compliance translation landing page.
// Facts and sources (checked 14 Dec 2026):
// - Non-compliant products made before 1 June 2025 may be sold until 1 June 2027
//   (DLA Piper, June 2025: dlapiper.com/en-us/insights/publications/2025/06/quebecs-language-laws-changed-this-week).
// - Fines, first offence, companies: CAD 3,000 to 30,000 per day (CFIB Law 14 page).
// - OQLF received more than 11,000 complaints in 2025-26 (OQLF statistics / newswire release).
// No prices on the page until Raminder approves the Bill 96 price table.
// No legal advice: the page says so in a visible note.

type L = 'en' | 'fr'
const PATH = '/services/canadian/bill-96'

const META: Record<L, { title: string; description: string }> = {
  en: {
    title: 'Bill 96 Translation Services | Quebec French Compliance',
    description:
      'French-Canadian translation for Quebec Bill 96: packaging, labels, websites, signs and contracts. Free check of 5 products or 10 web pages, with a gap list in 48 hours.',
  },
  fr: {
    title: 'Traduction Loi 96 | Conformité au français au Québec',
    description:
      'Traduction en français canadien pour la Loi 96 : emballages, étiquettes, sites web, affichage et contrats. Vérification gratuite de 5 produits ou 10 pages web, liste des écarts sous 48 heures.',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const l: L = params.locale === 'fr' ? 'fr' : 'en'
  return withLocaleAlternates(
    {
      title: { absolute: META[l].title },
      description: META[l].description,
      keywords: ['Bill 96 translation', 'Loi 96', 'Quebec French translation', 'French Canadian translation', 'OQLF compliance', 'Charter of the French Language'],
      openGraph: { title: META[l].title, description: META[l].description, url: `https://www.cethos.com${PATH}` },
    },
    PATH,
    params.locale,
  )
}

const C = {
  en: {
    eyebrow: 'Quebec Bill 96 (Law 14)',
    h1: 'French translation for Bill 96 compliance',
    lead:
      'Since 1 June 2025, products, packaging, websites, signs and customer documents sold or used in Quebec must meet the new French-language rules. Cethos Translation Services translates and checks them with native French-Canadian linguists, so you can keep selling in Quebec.',
    ctaCheck: 'Get a free check',
    ctaQuote: 'Request a quote',
    deadlineTitle: 'The stock deadline is 1 June 2027',
    deadlineText:
      'Non-compliant products made before 1 June 2025 can stay on Quebec shelves only until 1 June 2027, and only where no French version of the trademark was registered by 26 June 2024. After that date, every product sold in Quebec needs compliant French.',
    finesTitle: 'Fines start at CAD 3,000 a day',
    finesText:
      'For a company, a first offence carries a fine of CAD 3,000 to 30,000, and each day counts as a separate offence. The Office québécois de la langue française (OQLF) received more than 11,000 complaints in 2025-26, a new record.',
    coverTitle: 'What we translate and check',
    cover: [
      ['Packaging and labels', 'Generic terms and product descriptions next to your trademark, ingredients, instructions, warranties and inserts, in French.'],
      ['Websites and online stores', 'Product pages, checkout, emails and help content, so French-speaking customers get the same experience.'],
      ['Signs and storefronts', 'French wording that is markedly predominant, with the French text taking at least twice the space of other languages.'],
      ['Catalogues, brochures and ads', 'Commercial advertising and printed material, adapted for Quebec readers rather than translated word for word.'],
      ['Contracts and customer documents', 'Adhesion contracts, invoices, receipts, terms and conditions, and employment documents.'],
      ['Software and user interfaces', 'Interfaces, manuals and documentation for products sold in Quebec.'],
    ],
    howTitle: 'How it works',
    how: [
      ['Free check', 'Send up to 5 products or 10 web pages. Within 48 hours you get a list of what is missing or needs to change.'],
      ['Plan and quote', 'We scope the full catalogue or site, agree priorities and turnaround with you, and quote the work.'],
      ['Translate and review', 'Native French-Canadian linguists translate, a second linguist reviews, and we follow OQLF terminology.'],
      ['Deliver in your formats', 'Print-ready label text, website files or CMS content, ready for your designers or developers.'],
    ],
    whyTitle: 'Why Cethos',
    why: [
      'ISO 17100 certified translation process, with a second linguist reviewing every file.',
      'Native French-Canadian linguists from our network of 2,000+ vetted linguists.',
      'Quebec French, not France French: local terms, spelling and usage.',
      'Fast turnaround for large catalogues, with private, task-specific AI used only with your approval.',
    ],
    formTitle: 'Free Bill 96 check',
    formLead: 'Tell us what you sell or publish in Quebec. We review up to 5 products or 10 web pages and send you a gap list within 48 hours.',
    faqTitle: 'Bill 96 questions',
    faqs: [
      ['What is Bill 96?', 'Bill 96, now Law 14, amended Quebec’s Charter of the French Language. It strengthens the rules on French in commerce, signs, websites, contracts and the workplace. Many of the rules for products and signs took effect on 1 June 2025.'],
      ['Can my trademark stay in English?', 'A recognised trademark can stay in another language on a product if no French version is registered. Any generic term or product description that appears with it must also be in French.'],
      ['When do I need to be compliant?', 'The rules already apply. Products made before 1 June 2025 that do not comply can be sold only until 1 June 2027, and only where no French version of the trademark was registered by 26 June 2024.'],
      ['What are the fines?', 'For a company, a first offence carries a fine of CAD 3,000 to 30,000. Fines rise for repeat offences, and each day can count as a separate offence.'],
      ['Does my website need to be in French?', 'The OQLF treats commercial websites aimed at Quebec customers like catalogues and brochures, so their content must be available in French. Another language can be offered alongside it.'],
      ['Do you give legal advice?', 'No. We translate and check language. For legal interpretation of the Charter, please speak to a Quebec lawyer. We are happy to work with your legal team.'],
    ],
    legal: 'This page gives general information, not legal advice. Check your obligations with a Quebec lawyer or the OQLF.',
    related: 'See all Canadian translation services',
  },
  fr: {
    eyebrow: 'Loi 96 du Québec (Loi 14)',
    h1: 'Traduction française pour la conformité à la Loi 96',
    lead:
      'Depuis le 1er juin 2025, les produits, emballages, sites web, affiches et documents clients vendus ou utilisés au Québec doivent respecter les nouvelles règles sur la langue française. Cethos Translation Services les traduit et les vérifie avec des linguistes de langue maternelle française canadienne, pour que vous puissiez continuer à vendre au Québec.',
    ctaCheck: 'Obtenir une vérification gratuite',
    ctaQuote: 'Demander une soumission',
    deadlineTitle: 'L’échéance pour les stocks : 1er juin 2027',
    deadlineText:
      'Les produits non conformes fabriqués avant le 1er juin 2025 peuvent rester sur les tablettes au Québec seulement jusqu’au 1er juin 2027, et seulement si aucune version française de la marque n’était enregistrée au 26 juin 2024. Après cette date, tout produit vendu au Québec doit être conforme.',
    finesTitle: 'Des amendes à partir de 3 000 $ par jour',
    finesText:
      'Pour une entreprise, une première infraction entraîne une amende de 3 000 $ à 30 000 $, et chaque jour compte comme une infraction distincte. L’Office québécois de la langue française (OQLF) a reçu plus de 11 000 plaintes en 2025-2026, un nouveau record.',
    coverTitle: 'Ce que nous traduisons et vérifions',
    cover: [
      ['Emballages et étiquettes', 'Termes génériques et descriptions accompagnant votre marque, ingrédients, modes d’emploi, garanties et notices, en français.'],
      ['Sites web et boutiques en ligne', 'Pages produits, paiement, courriels et aide, pour offrir la même expérience à la clientèle francophone.'],
      ['Affichage et devantures', 'Un français nettement prédominant, le texte français occupant au moins deux fois l’espace des autres langues.'],
      ['Catalogues, brochures et publicités', 'Publicité commerciale et imprimés adaptés au lectorat québécois, pas traduits mot à mot.'],
      ['Contrats et documents clients', 'Contrats d’adhésion, factures, reçus, conditions générales et documents d’emploi.'],
      ['Logiciels et interfaces', 'Interfaces, manuels et documentation des produits vendus au Québec.'],
    ],
    howTitle: 'Notre démarche',
    how: [
      ['Vérification gratuite', 'Envoyez jusqu’à 5 produits ou 10 pages web. Sous 48 heures, vous recevez la liste de ce qui manque ou doit changer.'],
      ['Plan et soumission', 'Nous évaluons le catalogue ou le site complet, fixons avec vous les priorités et les délais, et vous remettons une soumission.'],
      ['Traduction et révision', 'Des linguistes de langue maternelle française canadienne traduisent, un second linguiste révise, et nous suivons la terminologie de l’OQLF.'],
      ['Livraison dans vos formats', 'Textes d’étiquettes prêts à imprimer, fichiers web ou contenu CMS, prêts pour vos graphistes ou développeurs.'],
    ],
    whyTitle: 'Pourquoi Cethos',
    why: [
      'Processus de traduction certifié ISO 17100, chaque fichier étant révisé par un second linguiste.',
      'Des linguistes de langue maternelle française canadienne issus de notre réseau de plus de 2 000 linguistes qualifiés.',
      'Le français du Québec, pas celui de France : termes, orthographe et usages locaux.',
      'Délais rapides pour les grands catalogues, avec une IA privée et spécialisée utilisée seulement avec votre accord.',
    ],
    formTitle: 'Vérification Loi 96 gratuite',
    formLead: 'Dites-nous ce que vous vendez ou publiez au Québec. Nous examinons jusqu’à 5 produits ou 10 pages web et vous envoyons la liste des écarts sous 48 heures.',
    faqTitle: 'Questions sur la Loi 96',
    faqs: [
      ['Qu’est-ce que la Loi 96 ?', 'Le projet de loi 96, devenu la Loi 14, a modifié la Charte de la langue française. Il renforce les règles sur le français dans le commerce, l’affichage, les sites web, les contrats et le travail. Plusieurs règles sur les produits et l’affichage sont en vigueur depuis le 1er juin 2025.'],
      ['Ma marque peut-elle rester en anglais ?', 'Une marque reconnue peut rester dans une autre langue sur un produit si aucune version française n’est enregistrée. Tout terme générique ou toute description qui l’accompagne doit aussi figurer en français.'],
      ['Quand dois-je être conforme ?', 'Les règles s’appliquent déjà. Les produits non conformes fabriqués avant le 1er juin 2025 peuvent être vendus seulement jusqu’au 1er juin 2027, et seulement si aucune version française de la marque n’était enregistrée au 26 juin 2024.'],
      ['Quelles sont les amendes ?', 'Pour une entreprise, une première infraction entraîne une amende de 3 000 $ à 30 000 $. Les amendes augmentent en cas de récidive, et chaque jour peut compter comme une infraction distincte.'],
      ['Mon site web doit-il être en français ?', 'L’OQLF considère les sites web commerciaux destinés à la clientèle québécoise comme des catalogues ou des brochures : leur contenu doit être offert en français. Une autre langue peut être offerte en parallèle.'],
      ['Donnez-vous des conseils juridiques ?', 'Non. Nous traduisons et vérifions la langue. Pour l’interprétation juridique de la Charte, consultez un avocat au Québec. Nous travaillons volontiers avec votre équipe juridique.'],
    ],
    legal: 'Cette page donne de l’information générale et non un avis juridique. Vérifiez vos obligations auprès d’un avocat au Québec ou de l’OQLF.',
    related: 'Voir tous nos services de traduction canadiens',
  },
} as const

export default function Bill96Page({ params }: { params: { locale: string } }) {
  const l: L = params.locale === 'fr' ? 'fr' : 'en'
  const t = C[l]
  const prefix = l === 'fr' ? '/fr' : ''
  return (
    <>
      <ServiceJsonLd name={t.h1} description={META[l].description} url={`https://www.cethos.com${prefix}${PATH}`} />
      <FAQJsonLd faqs={t.faqs.map(([question, answer]) => ({ question, answer }))} />

      <section className="bg-gradient-to-br from-[#0C2340] to-[#1a3a5c] text-white pt-32 pb-20">
        <Container>
          <p className="text-[#06B6D4] font-semibold uppercase tracking-wide text-sm">{t.eyebrow}</p>
          <h1 className="text-4xl md:text-5xl font-bold mt-3 max-w-3xl">{t.h1}</h1>
          <p className="text-lg text-gray-200 mt-6 max-w-3xl">{t.lead}</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <a href="#free-check" className="px-6 py-4 bg-[#0891B2] text-white rounded-lg hover:bg-[#06B6D4] transition-colors font-semibold">
              {t.ctaCheck}
            </a>
            <Link href={`${prefix}/get-quote`} className="px-6 py-4 bg-white text-[#0C2340] rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              {t.ctaQuote}
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-[#FFF7ED]">
        <Container>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 border border-orange-200">
              <h2 className="text-2xl font-bold text-[#0C2340]">{t.deadlineTitle}</h2>
              <p className="text-gray-700 mt-3">{t.deadlineText}</p>
            </div>
            <div className="bg-white rounded-xl p-8 border border-orange-200">
              <h2 className="text-2xl font-bold text-[#0C2340]">{t.finesTitle}</h2>
              <p className="text-gray-700 mt-3">{t.finesText}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-3xl font-bold text-[#0C2340]">{t.coverTitle}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {t.cover.map(([title, desc]) => (
              <div key={title} className="rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-[#0C2340]">{title}</h3>
                <p className="text-gray-600 mt-2">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 bg-[#F8FAFC]">
        <Container>
          <h2 className="text-3xl font-bold text-[#0C2340]">{t.howTitle}</h2>
          <ol className="grid md:grid-cols-4 gap-6 mt-8">
            {t.how.map(([title, desc], i) => (
              <li key={title} className="bg-white rounded-xl p-6 border border-gray-200">
                <span className="w-8 h-8 rounded-full bg-[#0891B2] text-white flex items-center justify-center font-semibold">{i + 1}</span>
                <h3 className="text-lg font-semibold text-[#0C2340] mt-3">{title}</h3>
                <p className="text-gray-600 mt-2">{desc}</p>
              </li>
            ))}
          </ol>
          <h2 className="text-3xl font-bold text-[#0C2340] mt-16">{t.whyTitle}</h2>
          <ul className="mt-6 space-y-3 max-w-3xl">
            {t.why.map((w) => (
              <li key={w} className="flex gap-3 text-gray-700">
                <span className="text-[#0891B2] font-bold">✓</span>
                {w}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="free-check" className="py-16 scroll-mt-24">
        <Container>
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <h2 className="text-3xl font-bold text-[#0C2340]">{t.formTitle}</h2>
            <p className="text-gray-600 mt-2 mb-6">{t.formLead}</p>
            <Bill96CheckForm locale={l} />
          </div>
        </Container>
      </section>

      <section className="py-16 bg-[#F8FAFC]">
        <Container>
          <h2 className="text-3xl font-bold text-[#0C2340]">{t.faqTitle}</h2>
          <div className="mt-8 space-y-6 max-w-3xl">
            {t.faqs.map(([q, a]) => (
              <div key={q}>
                <h3 className="text-lg font-semibold text-[#0C2340]">{q}</h3>
                <p className="text-gray-600 mt-2">{a}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-10 max-w-3xl">{t.legal}</p>
          <Link href={`${prefix}/services/canadian`} className="inline-block mt-4 text-[#0891B2] font-semibold hover:underline">
            {t.related} →
          </Link>
        </Container>
      </section>
    </>
  )
}
