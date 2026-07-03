import { useParams, Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { projects } from '../data/siteData'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return (
      <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">Project Not Found</h1>
        <p className="mt-4 text-slate-700 dark:text-slate-300">The requested project is not available.</p>
        <Link to="/projects" className="mt-6 inline-flex rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-950">Back to Projects</Link>
      </div>
    )
  }

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    url: `https://www.ermehakmittal.com/projects/${project.slug}`,
    author: {
      '@type': 'Person',
      name: 'Er. Mehak Mittal',
    },
  }

  return (
    <>
      <SEO title={project.title} description={project.summary} path={`/projects/${project.slug}`} schema={projectSchema} />
      <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <Link to="/projects" className="text-sm font-medium text-indigo-600 dark:text-indigo-300">← Back to all projects</Link>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">{project.title}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-700 dark:text-slate-300">{project.summary}</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Overview</h2>
            <p className="mt-3 text-base leading-8 text-slate-700 dark:text-slate-300">{project.summary}</p>
            <h2 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">Problem</h2>
            <p className="mt-3 text-base leading-8 text-slate-700 dark:text-slate-300">{project.problem}</p>
            <h2 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">Solution</h2>
            <p className="mt-3 text-base leading-8 text-slate-700 dark:text-slate-300">{project.solution}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Tech stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900">{tech}</span>
              ))}
            </div>
            <h2 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">Features</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-8 text-slate-700 dark:text-slate-300">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Architecture</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-8 text-slate-700 dark:text-slate-300">
              {project.architecture.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Learnings</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-8 text-slate-700 dark:text-slate-300">
              {project.learnings.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={project.github} target="_blank" rel="noreferrer" className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-950">GitHub</a>
          <a href={project.demo} target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200">Live Demo</a>
        </div>
      </div>
    </>
  )
}
