import SEO from '../components/SEO'
import { education } from '../data/siteData'

export default function Education() {
  return (
    <>
      <SEO title="Education" description="Educational background and continuous learning path for Er. Mehak Mittal." path="/education" />
      <section className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Education</h1>
        <div className="mt-8 space-y-5">
          {education.map((item) => (
            <div key={item.degree} className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300">{item.period}</p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{item.degree}</h2>
              <p className="mt-2 text-base text-slate-600 dark:text-slate-400">{item.institution}</p>
              <p className="mt-3 text-base leading-8 text-slate-700 dark:text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
