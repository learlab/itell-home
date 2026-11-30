import { type Metadata } from 'next'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/Footer'
import { ChallengePrompt } from '@/components/acte-careertech-vision/challenge-prompt'

export const metadata: Metadata = {
  title: 'ACTE CareerTech VISION 2026',
  description:
    'Slides and the AI challenge prompt from "From Static Text to Active Learning: Using AI in CTE".',
  robots: { index: false, follow: false },
}

export default function ActeCareerTechVision2026Page() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8">
        <p className="text-sm font-medium text-primary">
          ACTE CareerTech VISION 2026
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-slate-900">
          From Static Text to Active Learning: Using AI in CTE
        </h1>

        <Button asChild size="lg" className="mt-8">
          <a
            href="/presentations/acte-careertech-vision-2026.pptx"
            download="From Static Text to Active Learning Using AI in CTE.pptx"
          >
            <Download />
            Download the slides
          </a>
        </Button>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            Try it: ask AI to challenge your explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
            <li>
              Write one sentence explaining the passage. Keep it in front of
              you.
            </li>
            <li>
              Copy the prompt below into a chat tool and replace the
              placeholder with your sentence.
            </li>
            <li>
              Rewrite your explanation. Note what changed and whether the AI
              was right.
            </li>
          </ol>
          <div className="mt-8">
            <ChallengePrompt />
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
