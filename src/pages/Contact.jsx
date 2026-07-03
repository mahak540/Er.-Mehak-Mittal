import SEO from '../components/SEO'
import { profile } from '../data/siteData'

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.fullName,
  email: profile.email,
  telephone: profile.phone,
  url: profile.website,
}

export default function Contact() {
  return (
    <>
      <SEO title="Contact" description="Contact Er. Mehak Mittal for freelance projects, AI integrations, SaaS builds, and product consulting." path="/contact" schema={contactSchema} />
      <section className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Contact</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700 dark:text-slate-300">
          If you are looking to hire a freelance developer, build an AI product, or shape a modern web experience, I would love to connect.
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Reach out</h2>
            <ul className="mt-6 space-y-4 text-base text-slate-700 dark:text-slate-300">
              <li><span className="font-semibold">Email:</span> {profile.email}</li>
              <li><span className="font-semibold">Phone:</span> {profile.phone}</li>
              <li><span className="font-semibold">LinkedIn:</span> <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-300">{profile.linkedin}</a></li>
              <li><span className="font-semibold">GitHub:</span> <a href={profile.github} target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-300">{profile.github}</a></li>
            </ul>
          </div>
          <form className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Name
                <input type="text" className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900" placeholder="Your name" />
              </label>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Email
                <input type="email" className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900" placeholder="you@example.com" />
              </label>
            </div>
            <label className="mt-4 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Project details
              <textarea className="mt-2 min-h-32 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900" placeholder="Tell me about your idea, timeline, and goals." />
            </label>
            <button type="button" className="mt-5 rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white dark:bg-white dark:text-slate-950">Send Inquiry</button>
          </form>
        </div>
      </section>
    </>
  )
}
