import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { services, testimonials, faqs } from '../data/siteData'

const freelanceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Freelance Development Services',
  provider: {
    '@type': 'Person',
    name: 'Er. Mehak Mittal',
  },
  description: 'Freelance full-stack development, React frontend engineering, backend APIs, AI integration, SaaS development, SEO, and performance optimization.',
  areaServed: 'Worldwide',
}

export default function Freelance() {
  return (
    <>
      <SEO title="Freelance Services" description="Hire Er. Mehak Mittal for full-stack development, AI integration, SaaS development, and SEO-focused digital product work." path="/freelance" schema={freelanceSchema} />
      <section className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Freelance Services</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700 dark:text-slate-300">
          I help startups and businesses launch faster with premium websites, AI-powered products, SaaS platforms, and thoughtfully optimized digital experiences.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white dark:bg-white dark:text-slate-950">Hire Me</Link>
          <Link to="/contact" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200">Contact Me</Link>
        </div>
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Services overview</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
                {service}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Why hire Mehak Mittal?</h2>
          <ul className="mt-6 space-y-3 text-base leading-8 text-slate-700 dark:text-slate-300">
            <li>• Premium product thinking with startup-level execution.</li>
            <li>• Strong focus on performance, SEO, and conversion.</li>
            <li>• Clear communication and a simple delivery workflow.</li>
            <li>• Experience building AI systems and scalable web apps.</li>
          </ul>
        </div>
      </section>

      <section className="mt-8 rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Client workflow</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {['Requirement', 'Design', 'Development', 'Deployment'].map((step, index) => (
            <div key={step} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
              <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Step {index + 1}</p>
              <p className="mt-2 text-base font-semibold text-slate-900 dark:text-white">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Pricing placeholders</h2>
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/70">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300">Starter</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">INR 5k+</p>
            <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">Landing pages, simple web experiences, and quick launches.</p>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Testimonials</h2>
          <div className="mt-6 space-y-4">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">“{item.quote}”</p>
                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{item.name} · {item.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-3xl border border-slate-200/80 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Freelance FAQ</h2>
        <div className="mt-6 space-y-4">
          {faqs.map((faq) => (
            <details key={faq.question} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
              <summary className="cursor-pointer font-semibold text-slate-900 dark:text-white">{faq.question}</summary>
              <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
