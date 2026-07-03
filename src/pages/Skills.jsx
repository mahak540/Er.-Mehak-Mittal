import SEO from '../components/SEO'
import { skills } from '../data/siteData'

export default function Skills() {
  return (
    <>
      <SEO title="Skills" description="Core skills and capabilities of Er. Mehak Mittal across frontend, backend, AI, and product development." path="/skills" />
      <section className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Skills</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {skills.map((group) => (
            <div key={group.title} className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{group.title}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
