'use client'

import Link from 'next/link'
import { Instagram, Twitter, Linkedin, Github, ArrowUpRight } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const links = [
    {
      title: 'Company',
      items: [
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'The Work', href: '/projects' },
        { label: 'Case Studies', href: '/case-studies' },
        { label: 'Blog', href: '/blog' },
      ],
    },
    {
      title: 'Services',
      items: [
        { label: 'All Services', href: '/services' },
        { label: 'Dental Practices', href: '/industries/dental' },
        { label: 'Real Estate', href: '/industries/real-estate' },
        { label: 'Restaurants', href: '/industries/restaurant' },
        { label: 'Agencies', href: '/industries/agency' },
      ],
    },
    {
      title: 'Resources',
      items: [
        { label: 'Free Resources', href: '/resources' },
        { label: 'Client Results', href: '/testimonials' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Book Free Audit', href: '/contact' },
      ],
    },
    {
      title: 'Legal',
      items: [
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms & Conditions', href: '/terms' },
        { label: 'Refund Policy', href: '/refund-policy' },
        { label: 'Cookie Policy', href: '/cookie-policy' },
        { label: 'Disclaimer', href: '/disclaimer' },
        { label: 'Accessibility', href: '/accessibility' },
      ],
    },
  ]

  const socials = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
  ]

  return (
    <footer
      style={{
        background: 'var(--bg-base)',
        borderTop: '1px solid var(--border-subtle)',
        padding: '80px 0 40px',
      }}
    >
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr repeat(4, 1fr)', gap: '40px', marginBottom: '64px' }} className="footer-grid">
          {/* Brand Col */}
          <div>
            <Link
              href="/"
              style={{
                fontFamily: 'Clash Display, sans-serif',
                fontSize: '24px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                textDecoration: 'none',
                display: 'block',
                marginBottom: '20px',
              }}
            >
              THE PARADOX<span style={{ color: 'var(--cyan-200)' }}>.</span>
            </Link>
            <p
              style={{
                fontFamily: 'Satoshi, sans-serif',
                fontSize: '15px',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                maxWidth: '280px',
                marginBottom: '28px',
              }}
            >
              Building the agentic infrastructure for the next generation of industry leaders.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-secondary)',
                    transition: 'all 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--cyan-200)'
                    e.currentTarget.style.borderColor = 'var(--cyan-200)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-secondary)'
                    e.currentTarget.style.borderColor = 'var(--border-subtle)'
                  }}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Cols */}
          {links.map((group) => (
            <div key={group.title}>
              <h4
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--text-tertiary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '24px',
                }}
              >
                {group.title}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      style={{
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '14px',
                        color: 'var(--text-secondary)',
                        textDecoration: 'none',
                        transition: 'color 200ms ease',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)' }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            paddingTop: '32px',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '13px', color: 'var(--text-tertiary)', margin: 0 }}>
            &copy; {currentYear} THE PARADOX AGENCY. ALL RIGHTS RESERVED.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--green)' }} />
            <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '12px', color: 'var(--text-secondary)' }}>
              SYSTEMS OPERATIONAL: v2.4.0
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}
