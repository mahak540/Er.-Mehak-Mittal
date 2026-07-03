import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, path = '/', image = '/og-image.jpg', type = 'website', schema }) {
  const canonical = `https://www.ermehakmittal.com${path}`
  const pageTitle = title ? `${title} | Er. Mehak Mittal` : 'Er. Mehak Mittal | AI Engineer & Full Stack Developer'
  const metaDescription = description || 'Er. Mehak Mittal is an AI engineer, full stack developer, freelancer, and founder of Yumontheway.'

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={image} />
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  )
}
