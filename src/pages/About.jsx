import SEO from '../components/SEO'
import { profile, experience, education, skills } from '../data/siteData'

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.fullName,
  description: profile.summary,
  jobTitle: profile.role,
  url: profile.website,
  sameAs: [profile.linkedin, profile.github],
  hasOccupation: {
    '@type': 'Occupation',
    name: 'AI Engineer and Full Stack Developer',
  },
}

export default function About() {
  return (
    <>
      <SEO title="About" description="Learn about Er. Mehak Mittal, her career path, startup journey, and technical expertise." path="/about" schema={aboutSchema} />
      <section className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">About Me</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700 dark:text-slate-300">{profile.summary}</p>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Career journey</h2>
            <p className="mt-4 text-base leading-8 text-slate-700 dark:text-slate-300">
              I combine product thinking, technical execution, and growth strategy to create powerful digital products. My work moves from scratch to launch with a strong focus on clarity, performance, and business impact.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-700 dark:text-slate-300">
              As the founder of Yumontheway, I also build for real-world operations, helping local businesses and customers connect through thoughtful digital experiences.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Mission & vision</h2>
            <p className="mt-4 text-base leading-8 text-slate-700 dark:text-slate-300">
              My mission is to help founders and businesses build premium digital products faster, smarter, and more intelligently with AI and modern web architecture.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Technical expertise</h2>
          <div className="mt-6 space-y-6">
            {skills.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300">{group.title}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-950">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Experience</h2>
          <div className="mt-6 space-y-4">
            {experience.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.company} · {item.period}</p>
                <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Education</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {education.map((item) => (
            <div key={item.degree} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
              <p className="font-semibold text-slate-900 dark:text-white">{item.degree}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.institution} · {item.period}</p>
              <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
