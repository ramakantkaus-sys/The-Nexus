import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MessageSquare, Calendar, Mic, TrendingUp, Network, GitBranch } from 'lucide-react'

export const metadata: Metadata = {
  title: 'AI Services | The Paradox',
  description: 'Six AI services for businesses that are tired of losing revenue to missed calls, dead leads, and manual processes. Built and deployed by Ramakant Kaushik.',
}

const SERVICES = [
  {
    id: 'communication-hub',
    icon: MessageSquare,
    accent: 'var(--cyan-200)',
    tag: 'CHANNEL UNIFICATION',
    title: 'AI Communication Hub',
    tagline: 'One AI. Every channel. Under 60 seconds.',
    body: [
      'Your customers reach out through Instagram DMs, Facebook messages, Google Business, SMS, and your website chat — all at the same time, often after hours. Most businesses respond to maybe two of those channels in the next 24 hours. They lose the rest.',
      'The AI Communication Hub connects every inbound channel to a single AI that reads context, maintains conversation history, and responds in your brand voice within 60 seconds — whether it\'s 2pm or 2am.',
      'Every conversation is logged. Every outcome tracked. And when a conversation needs a human, the AI routes it with context already attached — so your team picks up mid-conversation, not from scratch.',
    ],
    included: ['All inbound channels (Instagram, Facebook, Google, SMS, website chat)', 'Brand voice training and tone calibration', 'Conversation history + CRM logging', 'Smart handoff to human team with context', '24/7 operation, zero downtime'],
    for: 'Businesses that receive inquiries across more than one channel and can\'t respond to all of them consistently.',
    time: '5–7 days',
    startingPrice: '$497/mo',
    link: null,
  },
  {
    id: 'no-show-prevention',
    icon: Calendar,
    accent: 'var(--green)',
    tag: 'APPOINTMENT OPTIMIZATION',
    title: 'No-Show Prevention System',
    tagline: 'Reduce no-shows by 35%. Guaranteed.',
    body: [
      'A missed appointment isn\'t just an empty slot — it\'s the full revenue value of that visit, plus the overhead of the time your staff spent on prep. For a dental practice seeing 30 patients per day at a 20% no-show rate, that\'s $900 in lost revenue before lunch.',
      'The No-Show Prevention System runs a multi-touch sequence for every upcoming appointment: 48-hour email, 24-hour SMS, day-of call. Each touchpoint requests explicit confirmation. Non-responses trigger escalation. Cancellations trigger waitlist filling.',
      'The AI also scores each appointment for no-show risk based on booking patterns, historical behavior, and confirmation response. High-risk appointments get additional touchpoints. The result is 35%+ fewer no-shows across all practice types.',
    ],
    included: ['48hr email + 24hr SMS + day-of call sequence', 'Explicit confirmation tracking', 'No-show risk scoring and escalation', 'Automatic waitlist activation on cancellation', 'Monthly optimization and A/B testing of sequences'],
    for: 'Any appointment-based business — dental, medical, salon, fitness, coaching, law — with a no-show rate above 10%.',
    time: '3–5 days',
    startingPrice: '$297/mo (add-on) or included in Growth',
    link: '/industries/dental',
  },
  {
    id: 'ai-voice',
    icon: Mic,
    accent: 'var(--violet-400)',
    tag: 'VOICE AUTOMATION',
    title: 'AI Voice Receptionist',
    tagline: 'Your phone line. Answered. Always.',
    body: [
      '62% of calls to small businesses go to voicemail after 5pm. Of those, 60% don\'t call back. The AI Voice Receptionist eliminates both problems.',
      'The voice agent handles inbound calls exactly like a trained human receptionist: it greets callers professionally, answers FAQs, collects appointment requests, handles basic scheduling, takes detailed messages with context, and routes urgent calls to a real human immediately.',
      'It sounds natural. Not robotic. We use ElevenLabs or Vapi.ai for voice synthesis and train the agent on your specific scripts, FAQs, pricing, and escalation protocols. The voice is yours — your brand, your tone.',
    ],
    included: ['Custom AI voice persona (tone, name, accent)', 'FAQ handling and appointment intake', 'Real-time call routing for urgent cases', 'Transcription + summary sent to your email after every call', 'Integration with your existing phone system (no hardware)'],
    for: 'Businesses that receive calls after hours, on weekends, or during busy periods and can\'t always have a human answer.',
    time: '5–7 days',
    startingPrice: 'Included in Growth and Enterprise',
    link: null,
  },
  {
    id: 'lead-resurrection',
    icon: TrendingUp,
    accent: 'var(--ember-400)',
    tag: 'LEAD REACTIVATION',
    title: 'Lead Resurrection Engine',
    tagline: 'Dead leads aren\'t dead. They\'re just unanswered.',
    body: [
      'Industry data says 73% of leads die in the first 72 hours. Not because they weren\'t interested — because no one got back to them fast enough, or consistently enough, to stay top of mind.',
      'The Lead Resurrection Engine identifies every lead older than 72 hours in your CRM, builds a personalized re-engagement sequence (SMS, email, voicemail drop), and runs it automatically. Messages reference the specific property they inquired about, the specific product they looked at — not a generic "just checking in."',
      'When a lead responds positively, the system routes them immediately to the right human with all context attached. The human picks up a warm conversation, not a cold one.',
    ],
    included: ['Dead lead detection and scoring', 'Personalized multi-channel re-engagement sequences', 'Positive response detection and hot lead routing', 'CRM sync (Follow Up Boss, Kvcore, Salesforce, HubSpot)', 'A/B testing of messages across segments'],
    for: 'Real estate teams, financial advisors, insurance brokers, or any sales-driven business with a CRM full of leads that went quiet.',
    time: '7–10 days',
    startingPrice: '$697/mo (standalone) or included in Growth+',
    link: '/industries/real-estate',
  },
  {
    id: 'multi-agent',
    icon: Network,
    accent: 'var(--cyan-200)',
    tag: 'ADVANCED AI ARCHITECTURE',
    title: 'Multi-Agent AI Systems',
    tagline: 'When one AI isn\'t enough.',
    body: [
      'Some problems require not one AI, but a team of AIs. A psychological profiling system. A research agent that reads 40 documents and synthesizes a brief. A compliance checker that cross-references against your full knowledge base. A customer support system where one agent triages, one researches, one drafts, one reviews.',
      'Multi-agent architectures use LangGraph to coordinate AI agents in real-time — each agent specialized for one task, collaborating on the output. The result is higher accuracy, better context retention, and outputs that a single model simply cannot achieve.',
      'This is the highest-complexity, highest-value service we offer. It starts with a deep discovery process where I map your specific problem and design the agent architecture from the ground up.',
    ],
    included: ['Custom agent architecture design', 'LangChain + LangGraph implementation', 'Vector database setup (ChromaDB, Pinecone)', 'Agent communication and error handling', 'API endpoints + frontend interface (if needed)', 'Documentation + maintenance guide'],
    for: 'Companies with complex information processing needs, researchers, platforms that need AI to coordinate across multiple tasks simultaneously.',
    time: '3–6 weeks depending on complexity',
    startingPrice: 'Enterprise pricing — starting from $5,000 project fee',
    link: '/projects',
  },
  {
    id: 'agentic-workflows',
    icon: GitBranch,
    accent: 'var(--violet-400)',
    tag: 'WORKFLOW AUTOMATION',
    title: 'Agentic Workflows',
    tagline: 'Trigger once. Complete entirely.',
    body: [
      'An agentic workflow is an AI pipeline that takes a single trigger — an incoming email, a new CRM record, a Slack message, a form submission — and executes an entire sequence of tasks without human involvement.',
      'Example: A new lead comes in via form → AI enriches the lead with LinkedIn data → scores the lead → if above threshold, drafts a personalized outreach email → schedules it for optimal send time → logs everything in the CRM → Slack-notifies the right rep.',
      'These workflows are built with n8n, Make.com, or custom Python + FastAPI, connected to your existing stack. Every step is auditable, every failure recoverable. No black boxes.',
    ],
    included: ['Workflow architecture design', 'Build in n8n / Make.com or custom stack', 'Integration with your existing tools (CRM, email, Slack, calendar)', 'Error handling and alerting', 'Trigger setup and testing', 'Documentation'],
    for: 'Businesses with repetitive, high-stakes processes that currently require human coordination to execute.',
    time: '5–14 days depending on complexity',
    startingPrice: 'From $1,500 project fee or included in Enterprise',
    link: null,
  },
]

export default function ServicesPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>
      {/* Hero */}
      <div style={{ padding: '80px 0 64px', background: 'var(--gradient-hero-bg)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: '20px' }}>THE SERVICES</div>
          <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.05, marginBottom: '20px', maxWidth: '700px' }}>
            Six Systems.<br />One Goal.
          </h1>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '520px' }}>
            Not chatbots. Not templates. Purpose-built AI infrastructure that handles what your team doesn\'t have time for — and never misses.
          </p>
        </div>
      </div>

      {/* Services list */}
      <div className="container" style={{ padding: '80px 24px', display: 'flex', flexDirection: 'column', gap: '0' }}>
        {SERVICES.map((service, i) => (
          <div
            key={service.id}
            id={service.id}
            style={{
              padding: '64px 0',
              borderBottom: i < SERVICES.length - 1 ? '1px solid var(--border-subtle)' : 'none',
              display: 'grid',
              gridTemplateColumns: '1fr 1.6fr',
              gap: '80px',
              alignItems: 'start',
            }}
            className="service-row"
          >
            {/* Left: Meta */}
            <div>
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: service.accent, display: 'block', marginBottom: '16px' }}>
                {service.tag}
              </span>
              <div style={{ width: '48px', height: '48px', background: `${service.accent}15`, border: `1px solid ${service.accent}30`, borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <service.icon size={24} color={service.accent} />
              </div>
              <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '8px' }}>
                {service.title}
              </h2>
              <p style={{ fontFamily: 'Instrument Serif, Georgia, serif', fontSize: '18px', fontStyle: 'italic', color: 'var(--text-secondary)', marginBottom: '28px' }}>
                {service.tagline}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                {[{ label: 'For', value: service.for }, { label: 'Timeline', value: service.time }, { label: 'Starting at', value: service.startingPrice }].map(({ label, value }) => (
                  <div key={label}>
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}: </span>
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)' }}>{value}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: 'var(--gradient-cyan)', color: 'var(--text-inverse)',
                  fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '14px',
                  padding: '12px 24px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
                }}
              >
                Start with Free Audit <ArrowRight size={14} />
              </Link>
            </div>

            {/* Right: Detail */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {service.body.map((para, pi) => (
                <p key={pi} style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: pi === 0 ? 'var(--text-primary)' : 'var(--text-secondary)', lineHeight: 1.75 }}>
                  {para}
                </p>
              ))}

              <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '24px', marginTop: '8px' }}>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>WHAT\'S INCLUDED</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {service.included.map((item) => (
                    <div key={item} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <span style={{ color: service.accent, fontSize: '14px', flexShrink: 0, marginTop: '2px' }}>✓</span>
                      <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div style={{ background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-accent)', padding: '80px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '16px' }}>Not Sure Which Service You Need?</h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '480px', margin: '0 auto 32px' }}>That\'s exactly what the audit is for. 15 minutes, honest conversation, no pitch. You\'ll know which system fits — and what it would take to build it.</p>
          <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'var(--gradient-primary)', color: '#FFFFFF', fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '17px', padding: '16px 40px', borderRadius: 'var(--radius-full)', textDecoration: 'none', boxShadow: 'var(--shadow-cyan)' }}>
            Book Free AI Audit <ArrowRight size={18} />
          </Link>
        </div>
      </div>

    </div>
  )
}
