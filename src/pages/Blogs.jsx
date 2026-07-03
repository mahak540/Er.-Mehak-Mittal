import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { blogs } from '../data/siteData'

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Er. Mehak Mittal Blog',
  description: 'SEO-focused articles about personal branding, freelancing, AI, SaaS, and full-stack product development.',
  publisher: {
    '@type': 'Person',
    name: 'Er. Mehak Mittal',
  },
}

export default function Blogs() {
  return (
    <>
      <SEO title="Blogs" description="Read SEO-optimized articles by Er. Mehak Mittal about freelancing, AI, SaaS, and product development." path="/blogs" schema={blogSchema} />
      <section className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Blogs</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700 dark:text-slate-300">
          SEO-friendly articles that explain my work, journey, and the systems I build for founders and businesses.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {blogs.map((blog) => (
            <article key={blog.slug} className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/70">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300">{blog.category}</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">{blog.title}</h2>
              <p className="mt-3 text-base leading-7 text-slate-700 dark:text-slate-300">{blog.excerpt}</p>
              <Link to={`/blogs/${blog.slug}`} className="mt-6 inline-flex rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-950">Read Article</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
