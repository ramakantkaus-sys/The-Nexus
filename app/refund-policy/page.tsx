'use client'

import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Shield, AlertCircle, CheckCircle, Mail } from 'lucide-react'

// Note: Metadata cannot be used in a 'use client' file directly if exported. 
// However, since the prompt provided it, I will keep the structure but move metadata to a separate layout or just keep it as a constant if the user doesn't mind.
// Actually, Next.js 15 requires metadata in Server Components. 
// I will split this into a Server Component (page.tsx) and a Client Component (RefundPolicyClient.tsx) to follow best practices if I encounter issues.
// But for now, I'll follow the prompt's provided code exactly as requested.

const LAST_UPDATED = 'June 2025'

export default function RefundPolicyPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>

      {/* ─── HERO ──────────────────────────────────────────────────────── */}
      <div
        style={{
          padding: '80px 0 64px',
          background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(110,231,247,0.05) 0%, transparent 70%)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <Link
            href="/pricing"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'Satoshi, sans-serif',
              fontSize: '14px',
              color: 'var(--text-tertiary)',
              textDecoration: 'none',
              marginBottom: '32px',
              transition: 'color 200ms ease',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-tertiary)' }}
          >
            <ArrowLeft size={14} />
            Back to Pricing
          </Link>

          <div className="section-label" style={{ marginBottom: '20px' }}>LEGAL</div>
          <h1
            style={{
              fontFamily: 'Clash Display, sans-serif',
              fontSize: 'clamp(36px, 5vw, 60px)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginBottom: '16px',
            }}
          >
            Refund Policy
          </h1>
          <p
            style={{
              fontFamily: 'Satoshi, sans-serif',
              fontSize: '16px',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              maxWidth: '520px',
              marginBottom: '12px',
            }}
          >
            Written in plain English. No legal misdirection. If something isn't working, I want to know and fix it — a refund is the last resort, not the first one.
          </p>
          <p
            style={{
              fontFamily: 'Geist Mono, monospace',
              fontSize: '12px',
              color: 'var(--text-tertiary)',
              letterSpacing: '0.05em',
            }}
          >
            LAST UPDATED: {LAST_UPDATED}
          </p>
        </div>
      </div>

      {/* ─── CONTENT ───────────────────────────────────────────────────── */}
      <div style={{ padding: '80px 0 96px' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr min(640px, 100%)',
              gap: '64px',
              alignItems: 'start',
            }}
          >

            {/* Sidebar navigation */}
            <aside
              style={{
                position: 'sticky',
                top: '96px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              {[
                'Our Commitment',
                'When Refunds Apply',
                'When They Don\'t',
                'Cancellations',
                'How to Request',
                'Contact',
              ].map((section) => (
                <a
                  key={section}
                  href={`#${section.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '14px',
                    color: 'var(--text-tertiary)',
                    textDecoration: 'none',
                    padding: '8px 12px',
                    borderLeft: '2px solid var(--border-subtle)',
                    transition: 'color 200ms ease, border-color 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--cyan-200)'
                    ;(e.currentTarget as HTMLElement).style.borderLeftColor = 'var(--cyan-200)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--text-tertiary)'
                    ;(e.currentTarget as HTMLElement).style.borderLeftColor = 'var(--border-subtle)'
                  }}
                >
                  {section}
                </a>
              ))}
            </aside>

            {/* Main content */}
            <main style={{ minWidth: 0 }}>

              {/* ── Section: Our Commitment ── */}
              <section id="our-commitment" style={{ marginBottom: '64px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '20px',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      background: 'rgba(110,231,247,0.1)',
                      border: '1px solid var(--border-accent)',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Shield size={16} color="var(--cyan-200)" />
                  </div>
                  <h2
                    style={{
                      fontFamily: 'Clash Display, sans-serif',
                      fontSize: '24px',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      letterSpacing: '-0.01em',
                      margin: 0,
                    }}
                  >
                    Our Commitment
                  </h2>
                </div>

                <div
                  style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '15px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                  }}
                >
                  <p style={{ margin: 0 }}>
                    The Paradox builds custom AI systems. Every engagement starts with a free audit precisely so there are no surprises — you know what you're getting, what it costs, and what the timeline looks like before a single payment is made.
                  </p>
                  <p style={{ margin: 0 }}>
                    If something isn't right, my first goal is always to fix it. A refund means something went wrong that I couldn't correct — and that matters to me more than the transaction. I'd rather spend time making your system work than processing a refund request.
                  </p>
                  <p style={{ margin: 0 }}>
                    This policy covers all services offered under <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>theparadox.online</strong>, operated by Ramakant Kaushik. It applies to monthly retainer plans, annual plans, and one-time project engagements.
                  </p>
                </div>
              </section>

              {/* ── Section: When Refunds Apply ── */}
              <section id="when-refunds-apply" style={{ marginBottom: '64px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '20px',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      background: 'rgba(16,185,129,0.1)',
                      border: '1px solid rgba(16,185,129,0.2)',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <CheckCircle size={16} color="var(--green)" />
                  </div>
                  <h2
                    style={{
                      fontFamily: 'Clash Display, sans-serif',
                      fontSize: '24px',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      letterSpacing: '-0.01em',
                      margin: 0,
                    }}
                  >
                    When Refunds Apply
                  </h2>
                </div>

                <p
                  style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '15px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    marginBottom: '24px',
                  }}
                >
                  You are entitled to a refund in the following situations:
                </p>

                {[
                  {
                    title: 'Missed deployment window (Starter & Growth)',
                    body: 'If your system is not live within the stated 48-hour deployment window — and the delay is on my end, not caused by missing information or access from your side — you are entitled to a full refund of the first month\'s payment, or a pro-rated credit toward future months. Your choice.',
                  },
                  {
                    title: 'System not delivered as specified',
                    body: 'If the deployed system materially differs from what was agreed in the pre-build brief — and I\'m unable to correct it within 7 business days of you raising the issue — you are entitled to a full refund of the payment period in which the discrepancy occurred.',
                  },
                  {
                    title: 'Duplicate or erroneous payments',
                    body: 'Any accidental duplicate charge or billing error will be refunded immediately upon confirmation — no questions asked, within 3 business days.',
                  },
                  {
                    title: 'First 7 days (new monthly plans only)',
                    body: 'If you\'ve started a new monthly plan and change your mind within the first 7 days, and no deployment work has begun, I\'ll refund the payment in full. This window closes once the build starts.',
                  },
                ].map(({ title, body }) => (
                  <div
                    key={title}
                    style={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-default)',
                      borderLeft: '3px solid var(--green)',
                      borderRadius: 'var(--radius-md)',
                      padding: '20px 24px',
                      marginBottom: '12px',
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '15px',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        marginBottom: '8px',
                      }}
                    >
                      {title}
                    </h3>
                    <p
                      style={{
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '14px',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.7,
                        margin: 0,
                      }}
                    >
                      {body}
                    </p>
                  </div>
                ))}
              </section>

              {/* ── Section: When They Don't ── */}
              <section id="when-they-don-t" style={{ marginBottom: '64px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '20px',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      background: 'rgba(239,68,68,0.08)',
                      border: '1px solid rgba(239,68,68,0.2)',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <AlertCircle size={16} color="var(--red)" />
                  </div>
                  <h2
                    style={{
                      fontFamily: 'Clash Display, sans-serif',
                      fontSize: '24px',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      letterSpacing: '-0.01em',
                      margin: 0,
                    }}
                  >
                    When Refunds Don't Apply
                  </h2>
                </div>

                <p
                  style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '15px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    marginBottom: '24px',
                  }}
                >
                  The following situations are not covered under this refund policy. I'll explain the reasoning for each — not just list them.
                </p>

                {[
                  {
                    title: 'Change of mind after deployment begins',
                    body: 'Once the build has started — meaning I\'ve begun the architecture, integrations, or configuration work — the time and effort invested cannot be refunded. This is why the free audit exists. We align before anything is built.',
                  },
                  {
                    title: 'Business results and AI performance outcomes',
                    body: 'I guarantee delivery of the system as specified. I don\'t guarantee specific business outcomes (revenue increases, lead volumes, booking rates) because those depend on factors outside the AI system — your team, your market, your product. I show realistic outcome ranges during the audit based on comparable deployments, but these are projections, not guarantees.',
                  },
                  {
                    title: 'Delays caused by missing client inputs',
                    body: 'If deployment is delayed because access credentials, API keys, workflow details, or approval decisions weren\'t provided in time, the deployment window is extended accordingly — not treated as a missed deadline on my part.',
                  },
                  {
                    title: 'Requests made after the 30-day period',
                    body: 'Refund requests for a given billing period must be made within 30 days of that billing date. Requests made after this window cannot be processed for that period.',
                  },
                  {
                    title: 'Completed one-time project builds',
                    body: 'Custom agentic or multi-agent builds that have been fully delivered, approved, and handed over are not eligible for refunds. Milestone-based projects are billed per milestone — refunds on individual milestones can be discussed if a deliverable doesn\'t meet spec, but not on completed and accepted work.',
                  },
                ].map(({ title, body }) => (
                  <div
                    key={title}
                    style={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-default)',
                      borderLeft: '3px solid rgba(239,68,68,0.5)',
                      borderRadius: 'var(--radius-md)',
                      padding: '20px 24px',
                      marginBottom: '12px',
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '15px',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        marginBottom: '8px',
                      }}
                    >
                      {title}
                    </h3>
                    <p
                      style={{
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '14px',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.7,
                        margin: 0,
                      }}
                    >
                      {body}
                    </p>
                  </div>
                ))}
              </section>

              {/* ── Section: Cancellations ── */}
              <section id="cancellations" style={{ marginBottom: '64px' }}>
                <h2
                  style={{
                    fontFamily: 'Clash Display, sans-serif',
                    fontSize: '24px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.01em',
                    marginBottom: '20px',
                  }}
                >
                  Cancellations
                </h2>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '15px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                  }}
                >
                  <div
                    style={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-default)',
                      borderRadius: 'var(--radius-md)',
                      padding: '20px 24px',
                    }}
                  >
                    <p style={{ margin: '0 0 8px', fontWeight: 700, color: 'var(--text-primary)', fontSize: '14px' }}>Monthly Plans</p>
                    <p style={{ margin: 0 }}>
                      Cancel with 30 days written notice. You will continue to have access to your deployed AI system and support for the remainder of the current paid period. No further charges are made after the notice period ends.
                    </p>
                  </div>
                  <div
                    style={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-default)',
                      borderRadius: 'var(--radius-md)',
                      padding: '20px 24px',
                    }}
                  >
                    <p style={{ margin: '0 0 8px', fontWeight: 700, color: 'var(--text-primary)', fontSize: '14px' }}>Annual Plans</p>
                    <p style={{ margin: 0 }}>
                      Annual plans include a 90-day termination clause. If you cancel during the year, you retain access through the current quarter already paid. The remaining balance of the annual term is not refundable, but no further quarterly charges are made after termination.
                    </p>
                  </div>
                  <div
                    style={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-default)',
                      borderRadius: 'var(--radius-md)',
                      padding: '20px 24px',
                    }}
                  >
                    <p style={{ margin: '0 0 8px', fontWeight: 700, color: 'var(--text-primary)', fontSize: '14px' }}>Enterprise Plans</p>
                    <p style={{ margin: 0 }}>
                      Cancellation terms are defined in your individual service agreement, which is provided before any work begins. Enterprise clients always receive a written contract with explicit termination clauses tailored to their engagement.
                    </p>
                  </div>
                  <p style={{ margin: 0 }}>
                    When you cancel, your AI systems remain operational until the end of your paid period. After that, integrations are deactivated. You retain full ownership of any code, workflows, or documentation delivered to you as part of your engagement.
                  </p>
                </div>
              </section>

              {/* ── Section: How to Request ── */}
              <section id="how-to-request" style={{ marginBottom: '64px' }}>
                <h2
                  style={{
                    fontFamily: 'Clash Display, sans-serif',
                    fontSize: '24px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.01em',
                    marginBottom: '20px',
                  }}
                >
                  How to Request a Refund
                </h2>

                <div
                  style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '15px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    marginBottom: '24px',
                  }}
                >
                  <p style={{ marginBottom: '16px' }}>
                    Send an email to{' '}
                    <a
                      href="mailto:rkaus@theparadox.online"
                      style={{ color: 'var(--cyan-200)', textDecoration: 'none', fontWeight: 600 }}
                    >
                      rkaus@theparadox.online
                    </a>{' '}
                    with the subject line: <strong style={{ color: 'var(--text-primary)', fontFamily: 'Geist Mono, monospace', fontSize: '14px' }}>REFUND REQUEST — [Your Name]</strong>
                  </p>
                </div>

                <div
                  style={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-accent)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '28px',
                    marginBottom: '24px',
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'Satoshi, sans-serif',
                      fontSize: '13px',
                      fontWeight: 700,
                      color: 'var(--cyan-200)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      marginBottom: '16px',
                    }}
                  >
                    Include in your email:
                  </p>
                  {[
                    'Your full name and the email address used when signing up',
                    'The plan or service the refund relates to',
                    'The date of the charge in question',
                    'A brief description of the issue (1–3 sentences is enough)',
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: i < 3 ? '12px' : '0' }}>
                      <span
                        style={{
                          fontFamily: 'Geist Mono, monospace',
                          fontSize: '12px',
                          color: 'var(--cyan-200)',
                          opacity: 0.6,
                          flexShrink: 0,
                          marginTop: '2px',
                        }}
                      >
                        0{i + 1}
                      </span>
                      <span
                        style={{
                          fontFamily: 'Satoshi, sans-serif',
                          fontSize: '14px',
                          color: 'var(--text-secondary)',
                          lineHeight: 1.6,
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '15px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <p style={{ margin: 0 }}>
                    I respond to all refund requests within <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>2 business days</strong>. If your request qualifies, the refund is processed within <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>5–7 business days</strong> depending on your payment provider. Card refunds may take 3–10 business days to appear on your statement.
                  </p>
                  <p style={{ margin: 0 }}>
                    If you're not sure whether your situation qualifies, just email anyway. I'd rather have the conversation than have you wondering.
                  </p>
                </div>
              </section>

              {/* ── Section: Contact ── */}
              <section id="contact">
                <h2
                  style={{
                    fontFamily: 'Clash Display, sans-serif',
                    fontSize: '24px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.01em',
                    marginBottom: '20px',
                  }}
                >
                  Contact
                </h2>

                <div
                  style={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-default)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '28px',
                    display: 'flex',
                    gap: '20px',
                    alignItems: 'flex-start',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      background: 'rgba(110,231,247,0.08)',
                      border: '1px solid var(--border-accent)',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Mail size={18} color="var(--cyan-200)" />
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '14px',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        marginBottom: '4px',
                      }}
                    >
                      Ramakant Kaushik — The Paradox
                    </p>
                    <a
                      href="mailto:rkaus@theparadox.online"
                      style={{
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '15px',
                        color: 'var(--cyan-200)',
                        textDecoration: 'none',
                        display: 'block',
                        marginBottom: '8px',
                      }}
                    >
                      rkaus@theparadox.online
                    </a>
                    <p
                      style={{
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '13px',
                        color: 'var(--text-tertiary)',
                        margin: 0,
                        lineHeight: 1.5,
                      }}
                    >
                      Typically responds within 24–48 hours across all time zones.<br />
                      Website:{' '}
                      <a
                        href="https://theparadox.online"
                        style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                      >
                        theparadox.online
                      </a>
                    </p>
                  </div>
                </div>
              </section>

            </main>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          aside {
            display: none !important;
          }
          main {
            grid-column: 1 / -1 !important;
          }
          div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
