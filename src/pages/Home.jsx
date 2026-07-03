import { motion } from 'framer-motion'
import { ArrowRight, Briefcase, Code2, Sparkles, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { profile, projects, services, skills, experience } from '../data/siteData'

const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: profile.fullName,
      jobTitle: profile.role,
      description: profile.summary,
      url: profile.website,
      sameAs: [profile.linkedin, profile.github],
      email: profile.email,
      telephone: profile.phone,
      worksFor: {
        '@type': 'Organization',
        name: profile.organizationName,
        url: profile.organizationUrl,
      },
    },
    {
      '@type': 'Organization',
      name: profile.organizationName,
      url: profile.organizationUrl,
      description: 'Founder-led digital platform and food delivery brand.',
    },
    {
      '@type': 'WebSite',
      name: profile.fullName,
      url: profile.website,
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://www.ermehakmittal.com/?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
  ],
}

export default function Home() {
  return (
    <>
      <SEO title="Home" description="Er. Mehak Mittal is an AI engineer, full stack developer, freelancer, and founder of Yumontheway building premium digital products." path="/" schema={homeSchema} />
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3 py-2 text-sm font-medium text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-500/10 dark:text-indigo-200">
            <Sparkles size={15} />
            AI Engineer · Full Stack Developer · Freelancer
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white">
            {profile.fullName}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
            {profile.role}
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            {profile.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/projects" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-slate-200 transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950">
              View Projects <ArrowRight size={16} />
            </Link>
            <Link to="/freelance" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-5 py-3 text-sm font-medium text-slate-800 shadow-sm transition hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              Hire Me <Briefcase size={16} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-5 py-3 text-sm font-medium text-slate-800 shadow-sm transition hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              Contact Me <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/20">
          <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-cyan-400/10 p-6 dark:border-indigo-400/20">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-700 dark:text-indigo-300">Freelance Highlights</p>
            <p className="mt-4 text-lg leading-8 text-slate-700 dark:text-slate-300">
              I provide freelance full-stack development, AI integration, and SaaS development services for startups and businesses worldwide.
            </p>
            <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-400">
              {services.slice(0, 4).map((service) => (
                <div key={service} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/70">
                  <Code2 size={14} />
                  {service}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Featured Projects</p>
          <div className="mt-4 space-y-3">
            {projects.slice(0, 3).map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="block rounded-2xl border border-slate-200 bg-slate-50/80 p-3 text-sm text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
                {project.title}
              </Link>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Skills Preview</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {skills.flatMap((group) => group.items).slice(0, 8).map((skill) => (
              <span key={skill} className="rounded-full border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-950/70">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Founder Highlight</p>
          <p className="mt-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
            Founder of Yumontheway, building products that are useful, scalable, and well-crafted for modern users and businesses.
          </p>
        </div>
      </section>

      <section className="mt-16 rounded-3xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-300">
          <TrendingUp size={16} />
          Experience Timeline
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {experience.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.company}</p>
              <p className="mt-1 text-sm text-indigo-600 dark:text-indigo-300">{item.period}</p>
              <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
