import SEO from '../components/SEO'
import { profile, experience, education, skills } from '../data/siteData'

export default function Resume() {
  return (
    <>
      <SEO title="Resume" description="Resume overview for Er. Mehak Mittal covering experience, education, and expertise." path="/resume" />
      <section className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Resume</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700 dark:text-slate-300">{profile.summary}</p>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Experience</h2>
            <div className="mt-6 space-y-4">
              {experience.map((item) => (
                <div key={item.title}>
                  <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.company} · {item.period}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Education</h2>
            <div className="mt-6 space-y-4">
              {education.map((item) => (
                <div key={item.degree}>
                  <p className="font-semibold text-slate-900 dark:text-white">{item.degree}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.institution} · {item.period}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Technical stack</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {skills.flatMap((group) => group.items).map((skill) => (
              <span key={skill} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900">{skill}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
