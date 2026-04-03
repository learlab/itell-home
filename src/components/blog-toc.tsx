'use client'

import { useEffect, useRef, useState } from 'react'

type TocItem = {
  depth: 2 | 3
  text: string
  slug: string
}

type Props = {
  headings: TocItem[]
}

export function BlogToc({ headings }: Props) {
  const [activeId, setActiveId] = useState<string>('')
  const observerRef = useRef<IntersectionObserver | null>(null)
  const headingElementsRef = useRef<Map<string, IntersectionObserverEntry>>(
    new Map(),
  )

  useEffect(() => {
    if (headings.length === 0) return

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        headingElementsRef.current.set(entry.target.id, entry)
      })

      const visibleHeadings: IntersectionObserverEntry[] = []
      headingElementsRef.current.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleHeadings.push(entry)
        }
      })

      if (visibleHeadings.length > 0) {
        const sorted = visibleHeadings.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
        )
        setActiveId(sorted[0].target.id)
      }
    }

    observerRef.current = new IntersectionObserver(handleIntersect, {
      rootMargin: '-80px 0px -66% 0px',
    })

    const elements = headings
      .map((h) => document.getElementById(h.slug))
      .filter(Boolean) as HTMLElement[]

    elements.forEach((el) => observerRef.current?.observe(el))

    // Set first heading as active initially
    if (elements.length > 0) {
      setActiveId(elements[0].id)
    }

    return () => {
      observerRef.current?.disconnect()
      headingElementsRef.current.clear()
    }
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav aria-label="Table of contents" className="sticky top-24">
      <p className="mb-3 text-sm font-semibold text-gray-900">On this page</p>
      <ul className="border-l-2 border-gray-200">
        {headings.map((heading) => {
          const isActive = activeId === heading.slug
          return (
            <li key={heading.slug}>
              <a
                href={`#${heading.slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.getElementById(heading.slug)
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    history.replaceState(null, '', `#${heading.slug}`)
                  }
                }}
                className={`-ml-px block border-l-2 py-1.5 text-sm transition-colors duration-150 ease ${
                  heading.depth === 3 ? 'pl-4' : 'pl-3'
                } ${
                  isActive
                    ? 'border-blue-500 text-gray-900 font-medium'
                    : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
                }`}
                style={{
                  transitionProperty: 'color, border-color',
                }}
              >
                {heading.text}
              </a>
            </li>
          )
        })}
      </ul>
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          nav[aria-label="Table of contents"] a {
            transition: none;
          }
        }
      `}</style>
    </nav>
  )
}
