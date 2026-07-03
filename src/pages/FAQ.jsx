import SEO from '../components/SEO'
import { faqs } from '../data/siteData'

export default function FAQ() {
  return (
    <>
      <SEO title="FAQ" description="Frequently asked questions about Er. Mehak Mittal, her freelance services, and her work at Yumontheway." path="/faq" />
      <section className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Frequently Asked Questions</h1>
        <div className="mt-8 space-y-4">
          {faqs.map((faq) => (
            <details key={faq.question} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
              <summary className="cursor-pointer font-semibold text-slate-900 dark:text-white">{faq.question}</summary>
              <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
