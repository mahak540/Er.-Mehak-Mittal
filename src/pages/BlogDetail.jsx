import { useParams, Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { blogs } from '../data/siteData'

export default function BlogDetail() {
  const { slug } = useParams()
  const blog = blogs.find((item) => item.slug === slug)

  if (!blog) {
    return (
      <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">Article Not Found</h1>
        <Link to="/blogs" className="mt-6 inline-flex rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-950">Back to Blogs</Link>
      </div>
    )
  }

  return (
    <>
      <SEO title={blog.title} description={blog.excerpt} path={`/blogs/${blog.slug}`} />
      <article className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <Link to="/blogs" className="text-sm font-medium text-indigo-600 dark:text-indigo-300">← Back to all posts</Link>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">{blog.title}</h1>
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300">{blog.category}</p>
        <p className="mt-6 text-lg leading-9 text-slate-700 dark:text-slate-300">{blog.body}</p>
      </article>
    </>
  )
}
