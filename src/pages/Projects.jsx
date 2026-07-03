import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { projects } from '../data/siteData'

const projectSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: projects.map((project, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'CreativeWork',
      name: project.title,
      description: project.short,
      url: `https://www.ermehakmittal.com/projects/${project.slug}`,
    },
  })),
}

export default function Projects() {
  return (
    <>
      <SEO title="Projects" description="Explore Er. Mehak Mittal’s projects spanning AI systems, full-stack products, and founder-led startups." path="/projects" schema={projectSchema} />
      <section className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Projects</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700 dark:text-slate-300">
          A portfolio of founder-led products, AI systems, and digital experiences built with a strong product and performance mindset.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.slug} className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-950/70">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300">{project.category}</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">{project.title}</h2>
              <p className="mt-3 text-base leading-7 text-slate-700 dark:text-slate-300">{project.short}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span key={tech} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to={`/projects/${project.slug}`} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-950">
                  View Details
                </Link>
                <a href={project.demo} target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200">
                  Live Demo
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
