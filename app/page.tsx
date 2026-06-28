'use client'

import { useState, useEffect } from 'react'
import CybercoreBackground from '@/components/ui/cybercore-section-hero'

// ---------- FAQ data ----------
const FAQS = [
  {
    q: "Is NEXUS right for me if I'm new to AI?",
    a: "Absolutely. NEXUS is designed for humans first, not engineers. Our onboarding meets you exactly where you are, and every automation can be set up in plain English — no code, no jargon. Most members aren't technical at all.",
  },
  {
    q: 'How much time does it take to set up?',
    a: "Most members are up and running in under an hour. You'll start by connecting the apps you already use, then choose the pillars that matter to you. From there, NEXUS learns your rhythm and improves gently over time.",
  },
  {
    q: 'Can I use all four pillars?',
    a: 'Yes. Soul Sync, Life Lens, Bright Care, and Tender Tech are all available from the free Explorer plan. You can turn each on independently and decide how hands-on or hands-off you\'d like it to be.',
  },
  {
    q: 'Is my personal data safe with NEXUS?',
    a: 'Your data belongs to you, always. NEXUS is built with privacy at its core — your information is never sold, and you can export or delete everything at any time. We treat your data the same way we treat you: with care.',
  },
  {
    q: 'Does NEXUS replace my other apps?',
    a: "No — it connects them. NEXUS sits gently on top of the tools you already use, weaving them together with humane automation. Think of it as the kind, capable layer that makes everything else work better for you.",
  },
]

export default function Page() {
  const [billingMode, setBillingMode] = useState<'monthly' | 'annual'>('monthly')
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  // Scroll reveal via IntersectionObserver
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal:not(.in)')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    reveals.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      {/* ============ NAV ============ */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-ink/60 border-b border-white/5">
        <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3" aria-label="NEXUS AI Community — home">
            <span className="logo-chip">
              <img src="/Brand/NEXUS AI Logo.png" alt="NEXUS AI Community" className="h-9 md:h-11 w-auto" />
            </span>
            <span className="hidden md:inline-flex items-center rounded-full border border-cyan/30 bg-cyan/[0.08] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">Community</span>
          </a>
          <div className="hidden md:flex items-center gap-9 text-sm font-medium">
            <a href="#pillars" className="nav-link">The pillars</a>
            <a href="#how" className="nav-link">How it works</a>
            <a href="#membership" className="nav-link">Membership</a>
            <a href="#stories" className="nav-link">Stories</a>
            <a href="#faq" className="nav-link">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="hidden sm:inline-flex nav-link text-sm font-medium">Sign in</a>
            <a href="#membership" className="btn btn-primary px-5 py-2.5 text-sm">Join free</a>
          </div>
        </nav>
      </header>

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden pt-40 pb-28 md:pt-48 md:pb-36">
        {/* Cybercore animated background — constrained to hero only */}
        <CybercoreBackground beamCount={70} />
        <div className="absolute inset-0 grid-tex opacity-60"></div>
        <div className="glow glow-blue pulse-glow" style={{ width: '680px', height: '680px', top: '-180px', left: '50%', transform: 'translateX(-50%)' }}></div>
        <div className="glow glow-cyan" style={{ width: '420px', height: '420px', top: '120px', right: '-120px', opacity: 0.7 }}></div>
        <div className="orbit spin-slow" style={{ width: '760px', height: '760px', top: '-80px', left: '50%', transform: 'translateX(-50%)' }}></div>
        <div className="orbit orbit-dashed" style={{ width: '980px', height: '980px', top: '-190px', left: '50%', transform: 'translateX(-50%)' }}></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="chip float-slow reveal in">
            <span className="w-2 h-2 rounded-full bg-cyan" style={{ boxShadow: '0 0 12px #25c4f0' }}></span>
            The community where AI automation changes your life
          </span>
          <h1 className="h-display grad-text text-5xl sm:text-6xl md:text-7xl mt-8 reveal in d1">AI automation,<br />with a soul</h1>
          <p className="mt-7 text-lg md:text-xl text-white/75 max-w-2xl mx-auto reveal in d2" style={{ lineHeight: 1.7 }}>
            Welcome to NEXUS AI — where intelligent automation does more than run your tasks;
            it <span className="text-white font-semibold">cares for your life</span>.
            <span className="text-sky font-semibold"> Soul Sync</span>,
            <span className="text-cyan font-semibold"> Life Lens</span>,
            <span className="text-white font-semibold"> Bright Care</span>,
            <span className="text-sky font-semibold"> Tender Tech</span> — four living pillars
            that turn everyday automation into genuine <span className="text-cyan font-semibold">life change</span>.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 reveal in d3">
            <a href="#membership" className="btn btn-primary px-8 py-4 text-base">
              Join the community
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
          </div>
          <p className="mt-5 text-sm text-white/50 reveal in d4">Free to start · No credit card required</p>
        </div>
      </section>

      {/* ============ THE FOUR PILLARS ============ */}
      <section id="pillars" className="relative py-24 md:py-32">
        <div className="glow glow-sky" style={{ width: '520px', height: '520px', top: '60px', left: '-160px', opacity: 0.5 }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl reveal">
            <span className="eyebrow">Why NEXUS</span>
            <h2 className="h-display text-3xl md:text-5xl mt-5">Automation that changes<br className="hidden md:block" /> <span className="grad-text">your life</span>, gently</h2>
            <p className="mt-6 text-white/65 text-lg" style={{ lineHeight: 1.7 }}>NEXUS is built on a simple belief: AI should serve the whole human — your time, your energy, your peace of mind. Four living pillars turn everyday automation into genuine life change.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-14">
            {/* PILLAR 1 */}
            <article className="surface p-7 md:p-9 reveal">
              <div className="mock mb-6">
                <div className="flex items-center justify-between mb-3"><span className="text-white/55">Inner alignment · today</span><span className="text-cyan font-bold">82%</span></div>
                <div className="bar mb-2"><i className="grow" style={{ width: '82%', background: 'linear-gradient(90deg,#2b8ef5,#8fc2ff)', animationDelay: '.3s' }}></i></div>
                <div className="flex items-center justify-between text-white/55"><span>Rhythm synced</span><span>Gentle nudges on</span></div>
              </div>
              <div className="text-xs uppercase tracking-widest text-sky/80 mb-2">Soul Sync</div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight">Sync your inner world</h3>
              <p className="mt-3 text-white/65" style={{ lineHeight: 1.65 }}>NEXUS reads your rhythm — your energy, your focus, your mood — and gently aligns your day with what matters most to you.</p>
            </article>
            {/* PILLAR 2 */}
            <article className="surface p-7 md:p-9 reveal d1">
              <div className="mock mb-6">
                <div className="flex items-center justify-between mb-3"><span className="text-white/55">Life areas · this week</span><span className="text-cyan font-bold">Clarity ↑</span></div>
                <div className="flex items-end gap-1.5 h-14">
                  <div style={{ height: '72%', width: '14%', background: '#2b8ef5', borderRadius: '4px 4px 0 0' }}></div>
                  <div style={{ height: '88%', width: '14%', background: '#25c4f0', borderRadius: '4px 4px 0 0' }}></div>
                  <div style={{ height: '46%', width: '14%', background: '#8fc2ff', borderRadius: '4px 4px 0 0' }}></div>
                  <div style={{ height: '94%', width: '14%', background: '#25c4f0', borderRadius: '4px 4px 0 0' }}></div>
                  <div style={{ height: '58%', width: '14%', background: '#f5b342', borderRadius: '4px 4px 0 0' }}></div>
                  <div style={{ height: '78%', width: '14%', background: '#2b8ef5', borderRadius: '4px 4px 0 0' }}></div>
                </div>
                <div className="text-white/45 mt-2">Rest needs a little love — NEXUS will protect your evenings.</div>
              </div>
              <div className="text-xs uppercase tracking-widest text-sky/80 mb-2">Life Lens</div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight">See your life in focus</h3>
              <p className="mt-3 text-white/65" style={{ lineHeight: 1.65 }}>A clearer lens on your time, energy, and habits — so you spend your attention where it counts most.</p>
            </article>
            {/* PILLAR 3 */}
            <article className="surface p-7 md:p-9 reveal d2">
              <div className="mock mb-6">
                <div className="text-white/55 mb-3">Care moments · this week</div>
                <div className="text-3xl font-extrabold mb-3">24 <span className="text-base text-white/55">warm check-ins</span></div>
                <div className="flex gap-1.5 h-2.5 rounded-full overflow-hidden">
                  <i style={{ width: '40%', background: '#25c4f0' }}></i><i style={{ width: '28%', background: '#2b8ef5' }}></i><i style={{ width: '20%', background: '#8fc2ff' }}></i><i style={{ width: '12%', background: '#9fd4ff' }}></i>
                </div>
                <div className="flex justify-between text-white/45 text-[0.7rem] mt-2"><span>You</span><span>Family</span><span>Work</span><span>Self</span></div>
              </div>
              <div className="text-xs uppercase tracking-widest text-sky/80 mb-2">Bright Care</div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight">Care that brightens your day</h3>
              <p className="mt-3 text-white/65" style={{ lineHeight: 1.65 }}>Gentle reminders, warm check-ins, and quiet automation that looks after you — not just your to-do list.</p>
            </article>
            {/* PILLAR 4 */}
            <article className="surface p-7 md:p-9 reveal d3">
              <div className="mock mb-6">
                <div className="flex items-center justify-between mb-3"><span className="text-white/55">Daily friction · 12 wks</span><span className="text-cyan font-bold">−41%</span></div>
                <svg viewBox="0 0 300 70" className="w-full h-16">
                  <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#25c4f0" stopOpacity={0.45} /><stop offset="100%" stopColor="#25c4f0" stopOpacity={0} /></linearGradient></defs>
                  <path d="M0,8 C40,12 55,30 90,28 C125,26 140,40 180,44 C220,48 245,58 300,62 L300,70 L0,70 Z" fill="url(#lg)" />
                  <path d="M0,8 C40,12 55,30 90,28 C125,26 140,40 180,44 C220,48 245,58 300,62" fill="none" stroke="#25c4f0" strokeWidth={2.5} strokeLinecap="round" />
                </svg>
              </div>
              <div className="text-xs uppercase tracking-widest text-sky/80 mb-2">Tender Tech</div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight">Technology that feels tender</h3>
              <p className="mt-3 text-white/65" style={{ lineHeight: 1.65 }}>Automations and interfaces designed to lower stress and remove friction — tech that treats you with kindness.</p>
            </article>
          </div>
          <div className="mt-12 text-center reveal"><a href="#membership" className="btn btn-primary px-8 py-4 text-base">Join the community</a></div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how" className="relative py-24 md:py-32 border-t border-white/5">
        <div className="glow glow-blue" style={{ width: '600px', height: '600px', top: '200px', right: '-220px', opacity: 0.45 }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl reveal">
            <span className="eyebrow">How it works</span>
            <h2 className="h-display text-3xl md:text-5xl mt-5">Three simple steps to <span className="grad-text">change your life</span></h2>
            <p className="mt-6 text-white/65 text-lg" style={{ lineHeight: 1.7 }}>NEXUS meets you where you are and grows with you — no technical setup, no overwhelm. Just gentle, human-centred automation from day one.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-14">
            <div className="surface p-8 reveal">
              <div className="text-5xl font-extrabold grad-text tracking-tight">01.</div>
              <h3 className="text-xl font-bold mt-4">Connect your world</h3>
              <ul className="mt-4 space-y-3 text-white/70 text-sm" style={{ lineHeight: 1.65 }}>
                <li className="flex gap-2.5"><span className="text-cyan mt-0.5">▹</span>Link the apps, calendars, and devices you already live by.</li>
                <li className="flex gap-2.5"><span className="text-cyan mt-0.5">▹</span>Let NEXUS gently map your routines, energy, and priorities in the background.</li>
              </ul>
              <div className="mt-6 p-4 rounded-2xl bg-white/[0.03] border border-blue/20">
                <div className="text-xs uppercase tracking-widest text-sky/80 mb-1.5">The result</div>
                <p className="text-sm text-white/75" style={{ lineHeight: 1.6 }}>A private picture of your life — and exactly where AI can help, on your terms.</p>
              </div>
            </div>
            <div className="surface p-8 reveal d1">
              <div className="text-5xl font-extrabold grad-text tracking-tight">02.</div>
              <h3 className="text-xl font-bold mt-4">Choose your pillars</h3>
              <ul className="mt-4 space-y-3 text-white/70 text-sm" style={{ lineHeight: 1.65 }}>
                <li className="flex gap-2.5"><span className="text-cyan mt-0.5">▹</span>Turn on Soul Sync, Life Lens, Bright Care, or Tender Tech — wherever you want AI to help.</li>
                <li className="flex gap-2.5"><span className="text-cyan mt-0.5">▹</span>Decide how hands-on or hands-off each pillar should be.</li>
                <li className="flex gap-2.5"><span className="text-cyan mt-0.5">▹</span>Set the boundaries NEXUS will always respect.</li>
              </ul>
              <div className="mt-6 p-4 rounded-2xl bg-white/[0.03] border border-blue/20">
                <div className="text-xs uppercase tracking-widest text-sky/80 mb-1.5">The result</div>
                <p className="text-sm text-white/75" style={{ lineHeight: 1.6 }}>Automation tailored to your values, not someone else&apos;s template.</p>
              </div>
            </div>
            <div className="surface p-8 reveal d2">
              <div className="text-5xl font-extrabold grad-text tracking-tight">03.</div>
              <h3 className="text-xl font-bold mt-4">Live the change</h3>
              <ul className="mt-4 space-y-3 text-white/70 text-sm" style={{ lineHeight: 1.65 }}>
                <li className="flex gap-2.5"><span className="text-cyan mt-0.5">▹</span>NEXUS quietly handles the repetitive, the forgettable, the draining.</li>
                <li className="flex gap-2.5"><span className="text-cyan mt-0.5">▹</span>You get your time and energy back for the things you love.</li>
                <li className="flex gap-2.5"><span className="text-cyan mt-0.5">▹</span>Tune anything, anytime — NEXUS adapts as your life evolves.</li>
              </ul>
              <div className="mt-6 p-4 rounded-2xl bg-white/[0.03] border border-blue/20">
                <div className="text-xs uppercase tracking-widest text-sky/80 mb-1.5">The result</div>
                <p className="text-sm text-white/75" style={{ lineHeight: 1.6 }}>Less busywork, more life — measured in hours returned to you.</p>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center reveal"><a href="#membership" className="btn btn-primary px-8 py-4 text-base">Join the community</a></div>
        </div>
      </section>

      {/* ============ WHO IT'S FOR ============ */}
      <section id="who" className="relative py-24 md:py-32 border-t border-white/5">
        <div className="glow glow-cyan" style={{ width: '500px', height: '500px', top: '120px', left: '-160px', opacity: 0.35 }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl reveal">
            <span className="eyebrow">Who it&apos;s for</span>
            <h2 className="h-display text-3xl md:text-5xl mt-5">Built for people who<br className="hidden md:block" /> believe AI can be <span className="grad-text">humane</span></h2>
            <p className="mt-6 text-white/65 text-lg" style={{ lineHeight: 1.7 }}>NEXUS is home to anyone who wants a warmer, wiser relationship with technology — where automation gives back more than it takes.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-14">
            <article className="surface p-8 md:p-10 relative overflow-hidden reveal">
              <div className="glow glow-blue" style={{ width: '260px', height: '260px', top: '-100px', right: '-80px', opacity: 0.4 }}></div>
              <div className="relative">
                <h3 className="text-2xl font-bold tracking-tight">The Curious Explorer<br /><span className="text-white/50 text-lg font-medium">(new to AI, ready to grow)</span></h3>
                <p className="mt-5 text-white/65" style={{ lineHeight: 1.7 }}>You sense AI could do more than save you a few minutes — it could help you live a calmer, more intentional life. You just want a gentle guide, not a steep learning curve.</p>
                <p className="mt-4 text-white/55" style={{ lineHeight: 1.7 }}>You&apos;re tired of cold, complicated tools, and you&apos;re ready for technology that finally feels like it&apos;s on your side.</p>
                <div className="mt-6"><div className="text-xs uppercase tracking-widest text-sky/80 mb-3">What NEXUS brings</div><ul className="space-y-2.5 text-white/75 text-sm"><li className="flex gap-2.5"><span className="text-cyan mt-0.5">✓</span>A friendly onboarding that meets you exactly where you are.</li><li className="flex gap-2.5"><span className="text-cyan mt-0.5">✓</span>Plain-English automations — no code, no jargon.</li><li className="flex gap-2.5"><span className="text-cyan mt-0.5">✓</span>A warm community learning right alongside you.</li></ul></div>
                <div className="mt-6 p-4 rounded-2xl bg-cyan/[0.06] border border-cyan/25"><div className="text-xs uppercase tracking-widest text-cyan mb-1.5">The real benefit</div><p className="text-sm text-white/85 font-medium" style={{ lineHeight: 1.6 }}>You go from AI-curious to AI-confident — without the overwhelm.</p></div>
              </div>
            </article>
            <article className="surface p-8 md:p-10 relative overflow-hidden reveal d1">
              <div className="glow glow-cyan" style={{ width: '260px', height: '260px', top: '-100px', right: '-80px', opacity: 0.3 }}></div>
              <div className="relative">
                <h3 className="text-2xl font-bold tracking-tight">The Creator &amp; Carer<br /><span className="text-white/50 text-lg font-medium">(builders, healers, teachers, parents)</span></h3>
                <p className="mt-5 text-white/65" style={{ lineHeight: 1.7 }}>You already give a lot — to your work, your people, your craft. You need automation that protects your energy and amplifies your care, not the other way around.</p>
                <p className="mt-4 text-white/55" style={{ lineHeight: 1.7 }}>You&apos;re carrying the mental load for others, and you&apos;re ready for technology to finally carry some of it with you.</p>
                <div className="mt-6"><div className="text-xs uppercase tracking-widest text-sky/80 mb-3">What NEXUS brings</div><ul className="space-y-2.5 text-white/75 text-sm"><li className="flex gap-2.5"><span className="text-cyan mt-0.5">✓</span>Automations that guard your time, focus, and rest.</li><li className="flex gap-2.5"><span className="text-cyan mt-0.5">✓</span>Gentle reminders and check-ins for the people you care for.</li><li className="flex gap-2.5"><span className="text-cyan mt-0.5">✓</span>A community of makers who believe in humane tech.</li></ul></div>
                <div className="mt-6 p-4 rounded-2xl bg-cyan/[0.06] border border-cyan/25"><div className="text-xs uppercase tracking-widest text-cyan mb-1.5">The real benefit</div><p className="text-sm text-white/85 font-medium" style={{ lineHeight: 1.6 }}>You care for others without running on empty — and reclaim energy for your own life.</p></div>
              </div>
            </article>
          </div>
          <div className="mt-12 text-center reveal"><a href="#membership" className="btn btn-primary px-8 py-4 text-base">Join the community</a><p className="mt-4 text-sm text-white/50">Free to start · No credit card required</p></div>
        </div>
      </section>

      {/* ============ MEMBERSHIP ============ */}
      <section id="membership" className="relative py-24 md:py-32 border-t border-white/5">
        <div className="glow glow-sky" style={{ width: '560px', height: '560px', top: '80px', right: '-180px', opacity: 0.4 }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto reveal">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Membership</span>
            <h2 className="h-display text-3xl md:text-5xl mt-5">Choose the membership<br className="hidden md:block" /> that fits your <span className="grad-text">journey</span></h2>
            <div className="seg inline-flex mt-9">
              <button className={billingMode === 'monthly' ? 'active' : ''} onClick={() => setBillingMode('monthly')}>Monthly</button>
              <button className={billingMode === 'annual' ? 'active' : ''} onClick={() => setBillingMode('annual')}>Annual <span className="text-cyan">(save 17%)</span></button>
            </div>
          </div>
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-14">
            <article className="surface p-7 flex flex-col reveal">
              <div className="text-xs uppercase tracking-widest text-sky/70 mb-2">Start free</div>
              <div className="text-lg font-bold">Explorer</div>
              <div className="mt-4 flex items-end gap-1"><span className="text-4xl font-extrabold">Free</span><span className="text-white/50 mb-1.5">forever</span></div>
              <p className="mt-3 text-sm text-white/60" style={{ lineHeight: 1.6 }}>For the curious — a gentle first step into humane AI.</p>
              <ul className="mt-5 space-y-2.5 text-sm text-white/70 flex-1"><li className="flex gap-2"><span className="text-cyan">✓</span>All four pillars (intro)</li><li className="flex gap-2"><span className="text-cyan">✓</span>1 personal automation</li><li className="flex gap-2"><span className="text-cyan">✓</span>Full community access</li></ul>
              <a href="#" className="btn btn-ghost mt-6 py-3 text-sm">Start free</a>
              <p className="text-center text-xs text-white/40 mt-3">No credit card needed</p>
            </article>
            <article className="surface p-7 flex flex-col reveal d1">
              <div className="text-xs uppercase tracking-widest text-sky/70 mb-2">For everyday life</div>
              <div className="text-lg font-bold">Sync</div>
              <div className="mt-4 flex items-end gap-1"><span className="text-4xl font-extrabold">{billingMode === 'annual' ? '$15' : '$19'}</span><span className="text-white/50 mb-1.5">/month</span></div>
              <p className="mt-3 text-sm text-white/60" style={{ lineHeight: 1.6 }}>For everyday life-changers who want all four pillars working.</p>
              <ul className="mt-5 space-y-2.5 text-sm text-white/70 flex-1"><li className="flex gap-2"><span className="text-cyan">✓</span>All four pillars, fully unlocked</li><li className="flex gap-2"><span className="text-cyan">✓</span>Unlimited personal automations</li><li className="flex gap-2"><span className="text-cyan">✓</span>Weekly community prompts</li><li className="flex gap-2"><span className="text-cyan">✓</span>Priority support</li></ul>
              <a href="#" className="btn btn-ghost mt-6 py-3 text-sm">Get started</a>
              <p className="text-center text-xs text-white/40 mt-3">7-day free trial</p>
            </article>
            <article className="surface p-7 flex flex-col relative reveal d2" style={{ borderColor: 'rgba(43,142,245,0.55)', boxShadow: '0 0 0 1px rgba(43,142,245,0.3),0 40px 80px -30px rgba(43,142,245,0.35)' }}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-blue text-xs font-bold tracking-wide">Most chosen</div>
              <div className="text-xs uppercase tracking-widest text-sky/70 mb-2">For those who live it</div>
              <div className="text-lg font-bold">Bright</div>
              <div className="mt-4 flex items-end gap-1"><span className="text-4xl font-extrabold">{billingMode === 'annual' ? '$39' : '$49'}</span><span className="text-white/50 mb-1.5">/month</span></div>
              <p className="mt-3 text-sm text-white/60" style={{ lineHeight: 1.6 }}>A copilot that helps you truly live the change, every day.</p>
              <ul className="mt-5 space-y-2.5 text-sm text-white/70 flex-1"><li className="flex gap-2"><span className="text-cyan">✓</span>Everything in Sync</li><li className="flex gap-2"><span className="text-cyan">✓</span>Live workshops &amp; deep dives</li><li className="flex gap-2"><span className="text-cyan">✓</span>Advanced Life Lens insights</li><li className="flex gap-2"><span className="text-cyan">✓</span>Early access to new pillars</li></ul>
              <a href="#" className="btn btn-primary mt-6 py-3 text-sm">Choose Bright</a>
              <p className="text-center text-xs text-white/40 mt-3">Cancel anytime</p>
            </article>
            <article className="surface p-7 flex flex-col reveal d3">
              <div className="text-xs uppercase tracking-widest text-sky/70 mb-2">For those who guide</div>
              <div className="text-lg font-bold">Mentor</div>
              <div className="mt-4 flex items-end gap-1"><span className="text-4xl font-extrabold">{billingMode === 'annual' ? '$79' : '$99'}</span><span className="text-white/50 mb-1.5">/month</span></div>
              <p className="mt-3 text-sm text-white/60" style={{ lineHeight: 1.6 }}>A sparring partner for leaders who lift others up.</p>
              <ul className="mt-5 space-y-2.5 text-sm text-white/70 flex-1"><li className="flex gap-2"><span className="text-cyan">✓</span>Everything in Bright</li><li className="flex gap-2"><span className="text-cyan">✓</span>Mentor circle &amp; leadership tools</li><li className="flex gap-2"><span className="text-cyan">✓</span>Unlimited guided automations for others</li><li className="flex gap-2"><span className="text-cyan">✓</span>NEXUS Guide certification*</li></ul>
              <a href="#" className="btn btn-ghost mt-6 py-3 text-sm">Become a Mentor</a>
              <p className="text-center text-xs text-white/40 mt-3">Exclusive community access</p>
            </article>
          </div>
          <p className="text-xs text-white/40 mt-8 max-w-3xl mx-auto" style={{ lineHeight: 1.6 }}>*NEXUS Guide certification is awarded to members who actively support the community for at least 6 months, contribute generously, and complete a short mentor orientation — recognising them as trusted guides within NEXUS.</p>
        </div>
      </section>

      {/* ============ THE NEXUS STORY ============ */}
      <section id="story" className="relative py-24 md:py-32 border-t border-white/5 overflow-hidden">
        <div className="glow glow-blue" style={{ width: '620px', height: '620px', top: '-100px', left: '-200px', opacity: 0.4 }}></div>
        <div className="orbit orbit-dashed spin-slow" style={{ width: '480px', height: '480px', top: '-60px', right: '-120px' }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal order-2 md:order-1">
            <h2 className="h-display text-3xl md:text-5xl">We started NEXUS<br />to give life <span className="grad-text">back to people</span></h2>
            <h3 className="text-lg text-cyan font-semibold mt-4">On a mission to make AI serve the whole human</h3>
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div><div className="text-3xl md:text-4xl font-extrabold grad-text">10k+</div><div className="text-xs text-white/55 mt-1" style={{ lineHeight: 1.4 }}>community members</div></div>
              <div><div className="text-3xl md:text-4xl font-extrabold grad-text">4</div><div className="text-xs text-white/55 mt-1" style={{ lineHeight: 1.4 }}>living pillars</div></div>
              <div><div className="text-3xl md:text-4xl font-extrabold grad-text">1M+</div><div className="text-xs text-white/55 mt-1" style={{ lineHeight: 1.4 }}>hours returned to life</div></div>
            </div>
            <div className="mt-8 space-y-4 text-white/70 text-sm md:text-base" style={{ lineHeight: 1.75 }}>
              <p>Technology was supposed to give us more life. Somewhere along the way, it started taking it — our attention, our evenings, our peace.</p>
              <p>We built NEXUS on a different idea: that AI&apos;s highest purpose isn&apos;t faster work, but fuller lives. Automation that syncs with your soul, brings your life into focus, brightens your care, and treats you with tenderness.</p>
              <p>Soul Sync, Life Lens, Bright Care, Tender Tech — these aren&apos;t features we invented on a roadmap. They emerged from real conversations with real people who wanted their technology to feel human again. <span className="text-white font-semibold">That&apos;s the community we&apos;re building — and there&apos;s room for you in it.</span></p>
            </div>
          </div>
          <div className="reveal d1 order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="glow glow-cyan pulse-glow" style={{ width: '340px', height: '340px', top: '40px', left: '30px', opacity: 0.5 }}></div>
              <div className="relative w-64 h-80 md:w-80 md:h-96 rounded-[2rem] overflow-hidden border border-white/10" style={{ background: 'linear-gradient(180deg,#0a1638,#050b1a)' }}>
                <img src="https://placehold.co/600x720/07112a/9fd4ff?text=NEXUS+AI+Community&font=raleway" alt="The NEXUS AI community" className="w-full h-full object-cover opacity-90" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ COMMUNITY STORIES ============ */}
      <section id="stories" className="relative py-24 md:py-32 border-t border-white/5">
        <div className="glow glow-sky" style={{ width: '560px', height: '560px', top: '100px', right: '-200px', opacity: 0.35 }}></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto reveal">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Community stories</span>
            <h2 className="h-display text-3xl md:text-5xl mt-5">Less busywork.<br />More <span className="grad-text">life.</span></h2>
            <p className="mt-6 text-white/65 text-lg" style={{ lineHeight: 1.7 }}>Members across the world are using NEXUS to reclaim time, energy, and peace of mind.</p>
          </div>
          <div className="text-center mt-14 reveal">
            <div className="text-6xl md:text-7xl font-extrabold grad-text">+11 hrs</div>
            <p className="text-white/60 mt-2 max-w-md mx-auto">given back to life each week, on average</p>
          </div>
          <div className="surface p-8 md:p-12 mt-14 reveal">
            <div className="text-5xl leading-none grad-text font-extrabold">&ldquo;</div>
            <p className="text-lg md:text-xl text-white/85 -mt-4" style={{ lineHeight: 1.7 }}>I came in skeptical — I&apos;d tried every productivity app and felt more drained, not less. NEXUS was the first thing that felt like it actually <span className="text-cyan font-semibold">cared how I was doing</span>. After a month I&apos;d cut my busywork in half and finally had my evenings back. It&apos;s automation that respects you.</p>
            <div className="flex items-center gap-4 mt-7"><img src="https://placehold.co/80x80/07112a/9fd4ff?text=PN&font=raleway" alt="" className="w-12 h-12 rounded-full border border-white/15" /><div><div className="font-bold">Priya N.</div><div className="text-sm text-white/55">Designer &amp; community member</div></div></div>
          </div>
          <div className="surface p-8 md:p-12 mt-6 reveal d1">
            <div className="flex flex-wrap items-end gap-x-6 gap-y-2 mb-5"><div className="text-5xl md:text-6xl font-extrabold grad-text">6 min</div><p className="text-white/60 pb-2">to set up my first Soul Sync routine — and it just runs</p></div>
            <p className="text-lg text-white/85" style={{ lineHeight: 1.7 }}>&ldquo;Bright Care reminds me to check in on my mum, pause before meetings, and actually take lunch. Small things that quietly changed everything.&rdquo;</p>
            <div className="flex items-center gap-4 mt-7"><img src="https://placehold.co/80x80/07112a/25c4f0?text=MT&font=raleway" alt="" className="w-12 h-12 rounded-full border border-white/15" /><div><div className="font-bold">Marcus T.</div><div className="text-sm text-white/55">Founder &amp; carer</div></div></div>
          </div>
          <div className="surface p-8 md:p-12 mt-6 reveal d2">
            <div className="flex flex-wrap items-end gap-x-6 gap-y-2 mb-5"><div className="text-5xl md:text-6xl font-extrabold grad-text">80%</div><p className="text-white/60 pb-2">of members say they feel less mental load since joining</p></div>
            <p className="text-lg text-white/85" style={{ lineHeight: 1.7 }}>&ldquo;Tender Tech took the friction out of my mornings — automations handle the repetitive stuff and I start the day calmly. I didn&apos;t know tech could feel this kind.&rdquo;</p>
            <div className="flex items-center gap-4 mt-7"><img src="https://placehold.co/80x80/07112a/2b8ef5?text=ER&font=raleway" alt="" className="w-12 h-12 rounded-full border border-white/15" /><div><div className="font-bold">Elena R.</div><div className="text-sm text-white/55">Wellness creator</div></div></div>
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="relative py-28 md:py-40 border-t border-white/5 overflow-hidden">
        <div className="absolute inset-0 grid-tex opacity-50"></div>
        <div className="glow glow-blue pulse-glow" style={{ width: '680px', height: '680px', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', opacity: 0.5 }}></div>
        <div className="glow glow-cyan" style={{ width: '360px', height: '360px', top: '30%', left: '20%', opacity: 0.3 }}></div>
        <div className="orbit spin-slow" style={{ width: '560px', height: '560px', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }}></div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center reveal">
          <h2 className="h-display text-3xl md:text-5xl">Technology should give<br />your life <span className="grad-text">back to you</span></h2>
          <p className="mt-6 text-white/70 text-lg" style={{ lineHeight: 1.7 }}>Join NEXUS AI and let humane automation handle the rest — so you have more time, more energy, and more of yourself for what matters.</p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"><a href="#membership" className="btn btn-primary px-8 py-4 text-base">Join the community</a><a href="#membership" className="btn btn-ghost px-8 py-4 text-base">See membership</a></div>
          <p className="mt-5 text-sm text-white/50">Free to start · No credit card required</p>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="relative py-24 md:py-32 border-t border-white/5">
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <div className="text-center reveal">
            <h2 className="h-display text-3xl md:text-5xl">Questions,<br className="hidden md:block" /> answered <span className="grad-text">with care</span></h2>
          </div>
          <div className="mt-12" id="faq-list">
            {FAQS.map((item, i) => (
              <div key={i} className={`faq-item py-6 ${openFaq === i ? 'open' : ''}`}>
                <div className="faq-q flex items-start justify-between gap-6" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <h3 className="text-lg font-bold pr-4">{item.q}</h3>
                  <span className="faq-icon text-2xl text-blue font-light leading-none mt-0.5">+</span>
                </div>
                <div className="faq-a"><p className="pt-4 text-white/65" style={{ lineHeight: 1.7 }}>{item.a}</p></div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center reveal">
            <p className="text-white/60">Can&apos;t find your answer?</p>
            <a href="#" className="btn btn-ghost mt-4 px-7 py-3.5 text-sm">Talk to the community</a>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-white/5 py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10">
            <div className="md:col-span-1">
              <span className="logo-chip" style={{ padding: '7px 12px 7px 9px', borderRadius: '14px' }}>
                <img src="/Brand/NEXUS AI Logo.png" alt="NEXUS AI Community" className="h-8 md:h-9 w-auto" />
              </span>
              <p className="mt-4 text-sm text-white/50 max-w-xs" style={{ lineHeight: 1.6 }}>Automation that changes your life — gently. The community where AI serves the whole human.</p>
            </div>
            <div>
              <div className="text-sm font-bold mb-4">Community</div>
              <ul className="space-y-2.5 text-sm text-white/55"><li><a href="#pillars" className="nav-link">The pillars</a></li><li><a href="#membership" className="nav-link">Membership</a></li><li><a href="#" className="nav-link">Join free</a></li><li><a href="#" className="nav-link">Sign in</a></li></ul>
            </div>
            <div>
              <div className="text-sm font-bold mb-4">Resources</div>
              <ul className="space-y-2.5 text-sm text-white/55"><li><a href="#faq" className="nav-link">FAQ</a></li><li><a href="#stories" className="nav-link">Community stories</a></li><li><a href="#" className="nav-link">Blog</a></li><li><a href="#" className="nav-link">Contact</a></li></ul>
            </div>
            <div>
              <div className="text-sm font-bold mb-4">Legal</div>
              <ul className="space-y-2.5 text-sm text-white/55"><li><a href="#" className="nav-link">Terms</a></li><li><a href="#" className="nav-link">Privacy</a></li><li><a href="#" className="nav-link">Community guidelines</a></li></ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/40">© 2026 NEXUS AI Community. Built with care.</p>
            <div className="flex items-center gap-3 text-xs text-white/40">
              <span className="w-2 h-2 rounded-full bg-cyan" style={{ boxShadow: '0 0 10px #25c4f0' }}></span>
              Made tenderly.
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}