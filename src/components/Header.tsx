// src/components/Header.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  Popover,
  PopoverButton,
  PopoverBackdrop,
  PopoverPanel,
} from '@headlessui/react'
import clsx from 'clsx'

import { Newspaper, FlaskConical } from 'lucide-react'
import { DemoButton } from './demo-button'
import { Container } from '@/components/Container'
import { Logo } from '@/components/Logo'
import { NavLink } from '@/components/NavLink'
import { Button } from './ui/button'

function MobileNavLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <PopoverButton
      as={Link}
      href={href}
      className="block w-full p-3 text-lg md:text-xl"
    >
      {children}
    </PopoverButton>
  )
}

function MobileNavIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6 md:h-7 md:w-7 overflow-visible stroke-slate-700"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path
        d="M0 1H14M0 7H14M0 13H14"
        className={clsx(
          'origin-center transition',
          open && 'scale-90 opacity-0',
        )}
      />
      <path
        d="M2 2L12 12M12 2L2 12"
        className={clsx(
          'origin-center transition',
          !open && 'scale-90 opacity-0',
        )}
      />
    </svg>
  )
}

function MobileNavigation() {
  return (
    <Popover>
      <PopoverButton
        className="relative z-10 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center focus:not-data-focus:outline-hidden"
        aria-label="Toggle Navigation"
      >
        {({ open }) => <MobileNavIcon open={open} />}
      </PopoverButton>
      <PopoverBackdrop
        transition
        className="fixed inset-0 bg-slate-300/50 duration-150 data-closed:opacity-0 data-enter:ease-out data-leave:ease-in"
      />
      <PopoverPanel
        transition
        className="absolute inset-x-0 top-full mt-4 flex origin-top flex-col rounded-2xl bg-white p-6 text-xl tracking-tight text-slate-900 shadow-xl ring-1 ring-slate-900/5 data-closed:scale-95 data-closed:opacity-0 data-enter:duration-150 data-enter:ease-out data-leave:duration-100 data-leave:ease-in"
      >
        <MobileNavLink href="/#features">Features</MobileNavLink>
        <MobileNavLink href="/#testimonials">Testimonials</MobileNavLink>
        <MobileNavLink href="/#contacts">Contact Us</MobileNavLink>
        <MobileNavLink href="/#faq">FAQs</MobileNavLink>
        <hr className="m-3 border-slate-300/40" />
        <PopoverButton
          as={Link}
          href="/blog"
          className="block w-full p-3 text-lg md:text-xl font-semibold rounded-lg transition-colors mt-2"
        >
          Blog
        </PopoverButton>
        <PopoverButton
          as={Link}
          href="/research"
          className="block w-full p-3 text-lg md:text-xl font-semibold rounded-lg transition-colors mt-2"
        >
          Research
        </PopoverButton>
        <hr className="m-3 border-slate-300/40" />
      </PopoverPanel>
    </Popover>
  )
}

export function Header() {
  const [isVisible, setIsVisible] = useState(true)
  const [isScrolled, setIsScrolled] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Show shadow when scrolled
      setIsScrolled(currentScrollY > 10)
      
      // Hide header when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        // Scrolling down - hide header
        setIsVisible(false)
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up - show header
        setIsVisible(true)
      }
      
      lastScrollY.current = currentScrollY
    }

    // Throttle scroll events for better performance
    let ticking = false
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', throttledScroll, { passive: true })
    return () => window.removeEventListener('scroll', throttledScroll)
  }, [])

  return (
    <header className={clsx(
      "bg-white py-2 md:py-3 fixed top-0 left-0 right-0 z-50 transition-transform duration-300 shadow-sm",
      isScrolled && "shadow-lg bg-white/95 backdrop-blur-sm",
      !isVisible && "-translate-y-full" // This hides the header by moving it up
    )}>
      <Container>
        <nav className="relative z-50 flex justify-between items-center">
          <div className="flex items-center md:gap-x-14">
            <div className="relative">
              <Link href="/" aria-label="Home">
                <Logo className="h-32 w-auto md:h-40 relative z-10" />
              </Link>
            </div>
            <div className="hidden md:flex md:gap-x-8 text-lg md:text-xl">
              {/* In-page sections - normal styling */}
              <div className="flex gap-x-8">
                <NavLink href="/#features">Features</NavLink>
                <NavLink href="/#testimonials">Testimonials</NavLink>
                <NavLink href="/#contacts">Contact Us</NavLink>
                <NavLink href="/#faq">FAQs</NavLink>
              </div>
              
              {/* Vertical separator */}
              <div className="h-6 w-px bg-slate-300 mx-2" aria-hidden="true" />
              
              {/* Full pages - badge-like styling */}
              <div className="flex gap-x-4">
                <NavLink href="/blog" className="inline-flex items-center gap-1"><Newspaper className="size-4" /> Blog</NavLink>
                <NavLink href="/research" className="inline-flex items-center gap-1"><FlaskConical className="size-4" /> Research</NavLink>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-x-6 md:gap-x-10">
            <Button className="px-6 py-3 text-lg">
              <Link
                href={'/#contacts'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Contact Us</span>
              </Link>
            </Button>
            {/* Mobile nav */}
            <div className="md:hidden">
              <MobileNavigation />
            </div>
          </div>
        </nav>
      </Container>
    </header>
  )
}