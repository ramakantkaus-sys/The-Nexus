"use client"
import { Layers, Target, BarChart, Rocket, Zap, Check } from 'lucide-react'

export function AgencyStack() {
  const stacks = [
    {
      title: 'Lead Gen Engine',
      icon: Target,
      tools: ['LinkedIn Scraper', 'GPT-4o Personalizer', 'Instantly.ai', 'Smartlead'],
      benefit: '3.2% Response Rate Avg',
      color: 'var(--cyan-200)',
    },
    {
      title: 'Ops & Onboarding',
      icon: Layers,
      tools: ['Make.com', 'Slack API', 'Google Drive', 'Trello/Asana'],
      benefit: 'Kickoff in < 5 Mins',
      color: 'var(--violet-400)',
    },
    {
      title: 'Reporting Bot',
      icon: BarChart,
      tools: ['Meta Ads API', 'Google Ads API', 'HighLevel', 'Anthropic Claude'],
      benefit: '100% Autonomous',
      color: 'var(--ember-400)',
    },
  ]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
      {stacks.map((stack) => (
        <div
          key={stack.title}
          style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-xl)',
            padding: '32px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Accent Glow */}
          <div style={{ position: 'absolute', top: 0, right: 0, width: '100px', height: '100px', background: `${stack.color}10`, filter: 'blur(40px)', zIndex: 0 }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div style={{ width: '40px', height: '40px', background: `${stack.color}20`, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <stack.icon size={20} color={stack.color} />
              </div>
              <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{stack.title}</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
              {stack.tools.map(tool => (
                <div key={tool} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Check size={10} color={stack.color} />
                  </div>
                  <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)' }}>{tool}</span>
                </div>
              ))}
            </div>

            <div style={{ paddingTop: '20px', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Performance</span>
              <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '14px', fontWeight: 700, color: stack.color }}>{stack.benefit}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
