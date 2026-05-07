"use client"
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

import { UserButton, useAuth } from '@clerk/nextjs'

const NAV_LINKS = [
  { href: '/projects', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products', isNew: true },
  { href: '/testimonials', label: 'Results' },
  { href: '/about', label: 'About' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' },
  { href: '/resources', label: 'Resources' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const { isSignedIn } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <nav
        className="navbar-container"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '64px',
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          backgroundColor: scrolled ? 'var(--bg-glass)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
          transition: 'background-color 300ms ease, backdrop-filter 300ms ease, border-color 300ms ease',
        }}
      >
        <div
          className="container"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span
              style={{
                fontFamily: 'Clash Display, sans-serif',
                fontWeight: 600,
                fontSize: '11px',
                color: 'var(--text-tertiary)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              The
            </span>
            <span
              style={{
                fontFamily: 'Clash Display, sans-serif',
                fontWeight: 700,
                fontSize: '18px',
                color: 'var(--cyan-200)',
                letterSpacing: '-0.01em',
                textShadow: '0 0 20px rgba(110,231,247,0.4)',
              }}
            >
              PARADOX
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex" style={{ alignItems: 'center', gap: '40px' }}>
            {NAV_LINKS.map(({ href, label, isNew }) => (
              <Link
                key={href}
                href={href}
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontSize: '15px',
                  fontWeight: 500,
                  color: pathname === href ? 'var(--cyan-200)' : 'var(--text-secondary)',
                  textDecoration: 'none',
                  transition: 'color 200ms ease',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                }}
                className="nav-link"
              >
                {label}
                {isNew && (
                  <span
                    style={{
                      marginLeft: '6px',
                      background: 'var(--ember-400)',
                      color: 'var(--text-inverse)',
                      fontFamily: 'Geist Mono, monospace',
                      fontSize: '9px',
                      fontWeight: 700,
                      padding: '2px 6px',
                      borderRadius: 'var(--radius-full)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.02em',
                    }}
                  >
                    NEW
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Right */}
          <div className="hidden md:flex" style={{ alignItems: 'center', gap: '24px' }}>
            {!isSignedIn && (
              <>
                <Link
                  href="/contact"
                  style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '15px',
                    fontWeight: 500,
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                  }}
                >
                  Contact
                </Link>
                <Link
                  href="/contact"
                  style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '14px',
                    fontWeight: 700,
                    color: 'var(--text-inverse)',
                    background: 'var(--gradient-cyan)',
                    padding: '10px 20px',
                    borderRadius: 'var(--radius-full)',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    transition: 'transform 200ms ease, box-shadow 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.transform = 'scale(1.03)'
                    ;(e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-cyan)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.transform = 'scale(1)'
                    ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
                  }}
                >
                  Book Free AI Audit
                </Link>
              </>
            )}

            {isSignedIn && (
              <>
                <Link
                  href="/dashboard"
                  style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '14px',
                    fontWeight: 700,
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    padding: '8px 16px',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid var(--border-default)',
                    transition: 'all 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)'
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border-default)'
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'
                  }}
                >
                  Dashboard
                </Link>
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: {
                        width: '36px',
                        height: '36px',
                        border: '2px solid rgba(110,231,247,0.3)',
                        borderRadius: '50%',
                      },
                    },
                  }}
                />
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              padding: '8px',
            }}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'var(--bg-base)',
              zIndex: 49,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '40px',
            }}
          >
            {[...NAV_LINKS, { href: '/contact', label: 'Contact' }].map(({ href, label }, i) => (
              <motion.div
                key={href}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.07, type: 'spring', stiffness: 200, damping: 20 }}
              >
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: 'Clash Display, sans-serif',
                    fontSize: '40px',
                    fontWeight: 600,
                    color: pathname === href ? 'var(--cyan-200)' : 'var(--text-primary)',
                    textDecoration: 'none',
                  }}
                >
                  {label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.42 }}
            >
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontSize: '16px',
                  fontWeight: 700,
                  color: 'var(--text-inverse)',
                  background: 'var(--gradient-cyan)',
                  padding: '14px 36px',
                  borderRadius: 'var(--radius-full)',
                  textDecoration: 'none',
                }}
              >
                Book Free AI Audit
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .nav-link:hover {
          color: var(--text-primary) !important;
        }
      `}</style>
    </>
  )
}
