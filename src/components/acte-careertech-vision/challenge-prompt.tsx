'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

const PASSAGE =
  '“Lockout/tagout” refers to specific practices and procedures to safeguard employees from the unexpected energization or startup of machinery and equipment, or the release of hazardous energy during service or maintenance activities. This requires, in part, that a designated individual turns off and disconnects the machinery or equipment from its energy source(s) before performing service or maintenance and that the authorized employee(s) either lock or tag the energy-isolating device(s) to prevent the release of hazardous energy and take steps to verify that the energy has been isolated effectively. If the potential exists for the release of hazardous stored energy or for the reaccumulation of stored energy to a hazardous level, the employer must ensure that the employee(s) take steps to prevent injury that may result from the release of the stored energy.'
const EXPLANATION_PLACEHOLDER = '[paste your explanation here]'

// Colors match the highlight swatches on slide 12 of the deck.
const PARTS = {
  role: { label: 'Role', color: '#BFE0E2' },
  task: { label: 'Task', color: '#F6CF9F' },
  constraint: { label: 'Constraint', color: '#F2C4D0' },
  check: { label: 'Check', color: '#D6E8B4' },
  source: { label: 'Source', color: '#D4D9F2' },
} as const

type PromptPart = keyof typeof PARTS

const PROMPT_LINES: { part: PromptPart; text: string }[] = [
  { part: 'role', text: 'You are a reading tutor.' },
  { part: 'task', text: 'Tell me what my explanation misses or gets wrong.' },
  { part: 'constraint', text: 'Do not give me a better version.' },
  {
    part: 'check',
    text: 'For each point, quote the part of the passage it comes from.',
  },
  { part: 'source', text: `Passage: ${PASSAGE}` },
  { part: 'source', text: `My explanation: ${EXPLANATION_PLACEHOLDER}` },
]

const PROMPT_TEXT = PROMPT_LINES.map((line) => line.text).join('\n\n')

export function ChallengePrompt() {
  const [copied, setCopied] = useState(false)

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(PROMPT_TEXT)
      setCopied(true)
      toast.success('Prompt copied')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Could not copy. Select the text and copy it manually.')
    }
  }

  return (
    <div className="rounded-xl bg-slate-100 p-6 ring-1 ring-slate-200">
      <div className="mb-4 flex flex-wrap gap-2">
        {Object.values(PARTS).map(({ label, color }) => (
          <span
            key={label}
            className="rounded px-2 py-0.5 text-sm text-slate-900"
            style={{ backgroundColor: color }}
          >
            {label}
          </span>
        ))}
      </div>

      <div className="space-y-3 text-base text-slate-900">
        {PROMPT_LINES.map(({ part, text }) => (
          <p key={text} className="whitespace-pre-wrap">
            <span
              className="box-decoration-clone rounded px-1.5 py-0.5"
              style={{ backgroundColor: PARTS[part].color }}
            >
              {text}
            </span>
          </p>
        ))}
      </div>

      <Button onClick={copyPrompt} variant="outline" className="mt-6">
        {copied ? <Check /> : <Copy />}
        {copied ? 'Copied' : 'Copy prompt'}
      </Button>
    </div>
  )
}
