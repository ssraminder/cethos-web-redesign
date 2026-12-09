import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/routing'
import { ArrowRight, Briefcase, Users, MapPin, Clock, Stethoscope } from 'lucide-react'
import { fullTimeRoles, roleApplyUrl } from '@/lib/careers'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const VENDOR_APPLY_URL = 'https://join.cethos.com/apply'

const baseMetadata: Metadata = {
  title: 'Apply to Cethos — Full-time roles & freelance network',
  description:
    'Apply to Cethos: explore full-time, fully-remote positions, or join our global freelance/vendor network of translators, interpreters, transcribers, and clinical reviewers.',
  alternates: { canonical: 'https://www.cethos.com/apply' },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/apply', params.locale)
}


export default function ApplyPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale)

  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[#0C2340] to-[#1a3a5c]">
        <div className="max-w-[1100px] mx-auto px-8 text-center">
          <h1 className="text-[44px] leading-[1.1] font-bold text-white mb-4">
            Apply to Cethos
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Two ways to work with us — choose the path that fits.
          </p>
        </div>
      </section>

      {/* Two paths */}
      <section className="py-20 bg-white">
        <div className="max-w-[1100px] mx-auto px-8 grid md:grid-cols-2 gap-6">
          {/* Full-time */}
          <div className="border border-gray-200 rounded-2xl p-8 flex flex-col">
            <div className="w-12 h-12 rounded-lg bg-[#0891B2]/10 flex items-center justify-center mb-4">
              <Briefcase className="w-6 h-6 text-[#0891B2]" />
            </div>
            <h2 className="text-2xl font-bold text-[#0C2340] mb-2">Full-time roles</h2>
            <p className="text-[#4B5563] mb-6">
              Remote and on-site staff positions. View the description and apply directly on this site.
            </p>
            <div className="space-y-3 mb-2">
              {/* Freelance postings (externalApplyUrl) apply via the vendor
                  network column instead — this column is staff positions only. */}
              {fullTimeRoles.filter((role) => !role.externalApplyUrl).map((role) => (
                <Link
                  key={role.slug}
                  href={roleApplyUrl(role.slug)}
                  className="group block rounded-xl border border-gray-100 bg-[#F8FAFC] p-4 hover:border-[#0891B2] transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-[#0C2340] leading-snug">{role.title}</h3>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#4B5563] mt-1.5">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {role.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {role.type}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0891B2] flex-shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
            <Link
              href="/careers"
              className="mt-4 inline-flex items-center gap-1 text-[#0891B2] font-semibold text-sm hover:text-[#06B6D4]"
            >
              See all open positions <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Freelance / vendor */}
          <div className="border border-gray-200 rounded-2xl p-8 flex flex-col">
            <div className="w-12 h-12 rounded-lg bg-[#0891B2]/10 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-[#0891B2]" />
            </div>
            <h2 className="text-2xl font-bold text-[#0C2340] mb-2">Freelance / vendor network</h2>
            <p className="text-[#4B5563] mb-6">
              Join our global network of freelance translators, cognitive debriefing interviewers,
              clinician reviewers, recruitment consultants, and QA &amp; project coordinators across 200+ languages.
            </p>
            <ul className="space-y-2 text-sm text-[#4B5563] mb-8">
              {[
                'Translator / Reviewer',
                'Cognitive Debriefing Interviewer',
                'Clinician Reviewer',
                'CD & Clinician Review Consultant',
                'LV QA & Project Coordinator',
              ].map((r) => (
                <li key={r} className="flex gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0891B2] flex-shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <a
              href={VENDOR_APPLY_URL}
              className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0891B2] text-white font-semibold rounded-lg hover:bg-[#06B6D4] transition-colors"
            >
              Apply to the vendor network <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Clinicians — dedicated self-registration channel */}
      <section className="py-16 bg-[#F8FAFC] border-t border-gray-100">
        <div className="max-w-[1100px] mx-auto px-8">
          <div className="flex items-center gap-2.5 mb-2">
            <Stethoscope className="w-6 h-6 text-[#0891B2]" />
            <h2 className="text-2xl font-bold text-[#0C2340]">Clinicians &amp; allied-health professionals</h2>
          </div>
          <p className="text-[#4B5563] max-w-2xl mb-8">
            Review translated COA/PRO instruments for clinical accuracy. Register directly with
            your degrees and professional registration — there&rsquo;s no translation test.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { profession: 'physician', title: 'Physician', hint: 'MD / DO / MBBS / MBChB' },
              { profession: 'nurse', title: 'Nurse', hint: 'RN / NP' },
              { profession: 'pharmacist', title: 'Pharmacist', hint: 'PharmD / RPh' },
            ].map((c) => (
              <a
                key={c.profession}
                href={`${VENDOR_APPLY_URL}?role=clinician_reviewer&profession=${c.profession}`}
                className="group block rounded-xl border border-gray-200 bg-white p-6 hover:border-[#0891B2] transition-colors"
              >
                <h3 className="font-semibold text-[#0C2340] text-lg">{c.title}</h3>
                <p className="text-sm text-[#4B5563] mt-1">{c.hint}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[#0891B2] font-semibold text-sm">
                  Register <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
            ))}
          </div>
          <p className="text-sm text-[#4B5563] mt-6">
            Also recruiting allied-health clinicians:{' '}
            <a href={`${VENDOR_APPLY_URL}?role=clinician_reviewer&profession=speech_language_therapist`} className="text-[#0891B2] font-semibold hover:text-[#06B6D4] underline">Speech &amp; Language Therapists</a>,{' '}
            <a href={`${VENDOR_APPLY_URL}?role=clinician_reviewer&profession=physiotherapist`} className="text-[#0891B2] font-semibold hover:text-[#06B6D4] underline">Physiotherapists</a>,{' '}
            <a href={`${VENDOR_APPLY_URL}?role=clinician_reviewer&profession=occupational_therapist`} className="text-[#0891B2] font-semibold hover:text-[#06B6D4] underline">Occupational Therapists</a>,{' '}
            <a href={`${VENDOR_APPLY_URL}?role=clinician_reviewer&profession=dietitian`} className="text-[#0891B2] font-semibold hover:text-[#06B6D4] underline">Dietitians</a>, or{' '}
            <a href={`${VENDOR_APPLY_URL}?role=clinician_reviewer&profession=other`} className="text-[#0891B2] font-semibold hover:text-[#06B6D4] underline">another regulated clinician</a>.
          </p>
        </div>
      </section>
    </main>
  )
}
