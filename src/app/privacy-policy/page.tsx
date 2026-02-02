import { Footer } from '@/components/Footer' // Make sure you have a Footer component
import { processMDX, getContentPath } from '@/lib/cms/mdx-processor'

export default async function PrivacyPolicyPage() {
  const mdxPath = getContentPath('privacy-policy')
  const { html } = await processMDX(mdxPath)

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8">
        <article className="prose prose-slate prose-lg max-w-none dark:prose-invert
          prose-headings:font-display prose-headings:font-semibold
          prose-h1:text-4xl prose-h1:mb-8 prose-h1:tracking-tight
          prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-b prose-h2:border-border prose-h2:pb-2
          prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4
          prose-a:text-primary prose-a:no-underline hover:prose-a:underline
          prose-strong:text-foreground prose-strong:font-semibold">
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      </div>
      <Footer />
    </div>
  )
}
