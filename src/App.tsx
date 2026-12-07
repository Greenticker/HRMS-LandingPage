import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeIndianRupee,
  BarChart3,
  Bot,
  CalendarDays,
  Check,
  Clock3,
  CloudUpload,
  FileCheck2,
  FileCog,
  FileText,
  Infinity as InfinityIcon,
  Layers,
  SlidersHorizontal,
  Gauge,
  MapPin,
  Menu,
  Megaphone,
  ShieldCheck,
  Sparkles,
  UserRoundPlus,
  Users,
  X,
} from 'lucide-react'
import './App.css'

const currentYear = new Date().getFullYear()

function GlowDecor({ variant }: { variant: 'hero' | 'panel' }) {
  return (
    <div className={`hero-decor decor-${variant}`} aria-hidden="true">
      <span className="hero-dots" />
      <span className="hero-glow hero-glow-main" />
      <span className="hero-glow hero-glow-violet" />
      <span className="hero-glow hero-glow-low" />
      <span className="hero-ring hero-ring-1" />
      <span className="hero-ring hero-ring-2" />
      <span className="hero-ring hero-ring-3" />
      <svg className="hero-waves" viewBox="0 0 1440 220" preserveAspectRatio="none">
        <path d="M0 150 C 260 60, 520 210, 820 130 S 1260 40, 1440 110" />
        <path d="M0 190 C 300 110, 600 230, 900 170 S 1280 90, 1440 150" />
      </svg>
    </div>
  )
}

const advantages = [
  {
    icon: FileCog,
    title: 'AI-Powered Policy Configuration',
    description: 'Create and configure HR policies effortlessly with AI assistance.',
  },
  {
    icon: FileText,
    badge: 'TDS',
    title: 'Quarterly Tax Return (FVU File)',
    description: 'Simplify quarterly TDS return filing with FVU file generation.',
  },
  {
    icon: InfinityIcon,
    title: 'One-Time Payment, Unlimited Scalability',
    description: 'Pay once and use the software without per-employee charges.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Fully Customisable',
    description: 'Tailor the HRMS to match your organisation’s unique processes and workflows.',
  },
  {
    icon: CloudUpload,
    title: 'On-Premises or Cloud Deployment',
    description: 'Choose the deployment option that works best for your organisation.',
  },
  {
    icon: Layers,
    title: 'Pay Only for What You Need',
    description: 'Select the features relevant to your business and keep your HRMS investment cost-effective.',
  },
]

const features = [
  {
    number: '01',
    title: 'Employee management',
    description:
      'Keep employee profiles, lifecycle history, organization charts, and role-based access in one place.',
    icon: Users,
    category: 'People',
  },
  {
    number: '02',
    title: 'Document management',
    description:
      'Organize employee documents with smart extraction, search, expiry tracking, and summaries.',
    icon: FileCheck2,
    category: 'People',
  },
  {
    number: '03',
    title: 'Attendance & location',
    description:
      'Manage shifts, breaks, overtime, and attendance with biometric, GPS, or selfie check-ins.',
    icon: MapPin,
    category: 'Time',
  },
  {
    number: '04',
    title: 'Leave & holidays',
    description:
      'Make leave policies, approval workflows, carry-forward rules, and holiday calendars easier.',
    icon: CalendarDays,
    category: 'Time',
  },
  {
    number: '05',
    title: 'Payroll & statutory',
    description:
      'Configure salary structures, allowances, bonuses, and monthly payroll processing.',
    icon: BadgeIndianRupee,
    category: 'Operations',
  },
  {
    number: '06',
    title: 'Overtime & expenses',
    description:
      'Calculate overtime, extract details from receipts, manage reimbursements, and route approvals.',
    icon: Clock3,
    category: 'Operations',
  },
  {
    number: '07',
    title: 'Field duty & communication',
    description:
      'Coordinate field assignments, GPS verification, announcements, and team notifications.',
    icon: Megaphone,
    category: 'Operations',
  },
  {
    number: '08',
    title: 'Employee self-service & AI',
    description:
      'Help employees manage their profiles and get answers from an AI assistant for HR policies.',
    icon: Bot,
    category: 'AI & insights',
  },
  {
    number: '09',
    title: 'Recruitment & onboarding',
    description:
      'Track requisitions and candidates, assist with screening, and guide new-hire checklists.',
    icon: UserRoundPlus,
    category: 'People',
  },
  {
    number: '10',
    title: 'Performance management',
    description:
      'Bring goals, reviews, 360-degree feedback, ratings, and improvement plans together.',
    icon: BarChart3,
    category: 'AI & insights',
  },
  {
    number: '11',
    title: 'Dashboards & AI copilot',
    description:
      'Explore workforce metrics with role-based dashboards, natural-language queries, and anomaly detection.',
    icon: Gauge,
    category: 'AI & insights',
  },
  {
    number: '12',
    title: 'Compliance, security & letters',
    description:
      'Support statutory workflows, data privacy, employee exits, and template-based e-sign letters.',
    icon: ShieldCheck,
    category: 'Operations',
  },
]

const benefits = [
  {
    icon: Gauge,
    title: 'Greater efficiency',
    description: 'Bring repeatable HR workflows into one connected platform.',
  },
  {
    icon: Users,
    title: 'Better employee experience',
    description: 'Give employees a simple place to find information and take action.',
  },
  {
    icon: BarChart3,
    title: 'Data-led decisions',
    description: 'Turn workforce information into clearer, more useful insights.',
  },
  {
    icon: ShieldCheck,
    title: 'Stronger compliance',
    description: 'Keep important records and processes organized as you grow.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All features')

  const categories = ['All features', 'People', 'Time', 'Operations', 'AI & insights']
  const filteredFeatures =
    activeFilter === 'All features'
      ? features
      : features.filter((feature) => feature.category === activeFilter)

  const openDemo = () => {
    setSubmitted(false)
    setDemoOpen(true)
    setMenuOpen(false)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="VetanAI home">
            <img src="/images/vetanai-logo.png" alt="VetanAI — AI-first HRMS platform" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a href="#platform" onClick={closeMenu}>Platform</a>
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#why-vetanai" onClick={closeMenu}>Why VetanAI</a>
            <a href="#contact" onClick={closeMenu}>Contact us</a>
            <button className="button button-primary nav-cta" type="button" onClick={openDemo}>
              Book a demo <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <GlowDecor variant="hero" />
          <div className="content-width hero-grid" id="platform">
            <div className="hero-text">
              <span className="hero-badge"><Sparkles size={16} aria-hidden="true" /> AI-first HRMS</span>
              <h1 className="hero-title">
                People-first HR.<br />
                <span>AI, built in.</span>
              </h1>
              <p className="hero-lead">
                Bring employee management, attendance, payroll, and everyday HR support
                together in one connected platform.
              </p>
              <div className="hero-cta">
                <button className="hero-btn hero-btn-solid" type="button" onClick={openDemo}>
                  Book a demo <ArrowUpRight size={18} aria-hidden="true" />
                </button>
                <a className="hero-btn hero-btn-ghost" href="#features">
                  Explore the platform <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
              <ul className="hero-points" aria-label="Platform highlights">
                <li><Check size={18} aria-hidden="true" /> Employee management</li>
                <li><Check size={18} aria-hidden="true" /> Payroll &amp; attendance</li>
                <li><Check size={18} aria-hidden="true" /> AI-powered support</li>
              </ul>
            </div>
            <figure className="hero-media">
              <div className="hero-device">
                <img
                  src="/images/vetanai-dashboard.png"
                  alt="VetanAI HR dashboard showing attendance, active shifts, and quick-access tools"
                  width="1674"
                  height="768"
                  fetchPriority="high"
                />
              </div>
              <div className="hero-float-card hero-attendance-card" aria-label="Today's attendance is 94.2 percent">
                <span className="hero-float-icon"><Gauge size={18} aria-hidden="true" /></span>
                <span className="hero-float-copy">
                  <small>Today&apos;s attendance</small>
                  <strong>94.2%</strong>
                </span>
                <span className="hero-live-dot" aria-hidden="true" />
              </div>
              <div className="hero-float-card hero-copilot-card" aria-label="VetanAI Copilot has 6 leave requests waiting for review">
                <span className="hero-float-icon hero-copilot-icon"><Bot size={19} aria-hidden="true" /></span>
                <span className="hero-float-copy">
                  <small>VetanAI Copilot</small>
                  <strong>6 leave requests</strong>
                  <em>Waiting for review</em>
                </span>
                <ArrowRight size={16} aria-hidden="true" />
              </div>
              <span className="hero-product-chip hero-chip-attendance" aria-hidden="true">
                <Clock3 size={14} /> Live shifts
              </span>
            </figure>
          </div>
        </section>

        <section className="intro-section section-pad">
          <div className="content-width intro-grid">
            <figure className="intro-visual">
              <img
                src="/images/vetanai-people-team.png"
                alt="Colleagues collaborating in an office"
                loading="lazy"
              />
            </figure>
            <div className="intro-copy">
              <span className="section-kicker">HR, all in one place</span>
              <h2>Less admin in the way.<br /><span>More room for people.</span></h2>
              <p>
                VetanAI brings essential HR workflows into one place, with AI-powered
                assistance to help teams spend less time chasing processes and more time
                supporting people.
              </p>
            </div>
          </div>
        </section>

        <section className="ai-section section-pad">
          <div className="content-width ai-panel">
            <GlowDecor variant="panel" />
            <div className="ai-copy">
              <span className="hero-badge"><Sparkles size={16} aria-hidden="true" /> Intelligence built in</span>
              <h2>Let AI take care<br />of the busywork.</h2>
              <p>
                Make everyday HR simpler with an AI assistant for policy questions,
                document discovery, and workforce insights—right where your team works.
              </p>
              <a className="hero-btn hero-btn-solid ai-cta" href="#features">
                Explore AI features <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="ai-assistant-card">
              <div className="assistant-header"><span className="assistant-avatar"><Bot size={19} /></span><span><b>VetanAI Copilot</b><small>HR assistant · Ready to help</small></span><span className="online-dot" /></div>
              <div className="chat-question">How many leave requests need approval?</div>
              <div className="chat-answer"><span className="answer-icon"><Sparkles size={14} /></span><p><b>There are 6 requests awaiting review.</b><br />You can review them in Leave &amp; Holidays.</p></div>
              <div className="chat-input"><span>Ask about your people...</span><span className="send-button"><ArrowRight size={14} /></span></div>
              <div className="assistant-footnote">AI responses can be reviewed before taking action.</div>
            </div>
          </div>
        </section>

        <section className="benefits-section section-pad" id="why-vetanai">
          <div className="content-width">
            <div className="section-heading benefits-heading">
              <div><span className="section-kicker">Why VetanAI</span><h2>Make work better<br /><span>for everyone.</span></h2></div>
              <p>Thoughtful HR technology that helps your people team stay focused on the work that matters.</p>
            </div>
            <div className="benefit-grid">
              {benefits.map(({ icon: Icon, title, description }, index) => (
                <article className="benefit-card" key={title}>
                  <span className="benefit-number">0{index + 1}</span>
                  <span className="benefit-icon"><Icon size={22} /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="advantages-section section-pad" aria-labelledby="advantages-title">
          <div className="advantages-panel">
            <div className="advantages-intro">
              <span className="hero-badge"><Sparkles size={16} aria-hidden="true" /> Key advantages</span>
              <h2 id="advantages-title">
                More Flexibility.<br />
                More Control.<br />
                <span>Greater Value.</span>
              </h2>
              <p>A powerful HRMS that adapts to your policies, people and growth.</p>
            </div>
            <ul className="advantages-grid">
              {advantages.map(({ icon: Icon, badge, title, description }) => (
                <li className="advantage-item" key={title}>
                  <span className="advantage-icon" aria-hidden="true">
                    <Icon size={36} strokeWidth={1.7} />
                    {badge && <b>{badge}</b>}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="features-section section-pad" id="features">
          <div className="content-width">
            <div className="section-heading">
              <div>
                <span className="section-kicker">A complete HR solution</span>
                <h2>Everything HR needs.<br /><span>Connected by design.</span></h2>
              </div>
              <p>From the first day to every milestone after, bring your people processes together.</p>
            </div>
            <div className="feature-filters" role="group" aria-label="Filter platform features">
              {categories.map((category) => (
                <button
                  type="button"
                  className={activeFilter === category ? 'filter-chip is-active' : 'filter-chip'}
                  key={category}
                  aria-pressed={activeFilter === category}
                  onClick={() => setActiveFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="feature-grid">
              {filteredFeatures.map(({ number, title, description, icon: Icon }) => (
                <article className="feature-card" key={number}>
                  <div className="feature-card-top">
                    <span className="feature-icon"><Icon size={21} strokeWidth={1.8} /></span>
                    <span className="feature-number">{number}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href="#contact" className="feature-link" onClick={() => setMenuOpen(false)}>
                    Learn more <ArrowRight size={14} />
                  </a>
                </article>
              ))}
            </div>
            <div className="feature-footer">
              <p>One connected HR experience, designed to grow with your organization.</p>
              <button type="button" className="text-link" onClick={openDemo}>See VetanAI in action <ArrowRight size={16} /></button>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="content-width contact-cta">
            <GlowDecor variant="panel" />
            <div className="contact-cta-text">
              <span className="hero-badge"><Sparkles size={16} aria-hidden="true" /> Ready when you are</span>
              <h2 className="contact-cta-title">
                Let’s make HR<br />
                <span>work better.</span>
              </h2>
              <p className="contact-cta-lead">See how VetanAI can bring your people operations together.</p>
              <button className="hero-btn hero-btn-solid" type="button" onClick={openDemo}>
                Book a demo <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="contact-cta-visual">
              <span className="cta-tile cta-tile-blue" aria-hidden="true"><Users size={28} /></span>
              <span className="cta-tile cta-tile-green" aria-hidden="true"><CalendarDays size={28} /></span>
              <span className="cta-tile cta-tile-violet" aria-hidden="true"><Bot size={28} /></span>
              <span className="cta-tile cta-tile-orange" aria-hidden="true"><BarChart3 size={28} /></span>
              <div className="ai-assistant-card contact-chat" aria-label="VetanAI Copilot chat preview">
                <div className="assistant-header"><span className="assistant-avatar"><Bot size={19} /></span><span><b>VetanAI Copilot</b><small>Ask me anything — I’m here to help!</small></span><span className="online-dot" /></div>
                <div className="chat-question">How many leave requests need approval?</div>
                <div className="chat-answer"><span className="answer-icon"><Sparkles size={14} /></span><p><b>There are 6 requests awaiting review.</b><br />You can review them in the Leave section.</p></div>
                <div className="chat-input"><span>Ask about your people...</span><span className="send-button"><ArrowRight size={14} /></span></div>
                <div className="assistant-footnote">AI responses can be inaccurate. Please verify actions.</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-inner">
          <a className="footer-brand" href="#home"><img src="/images/vetanai-logo.png" alt="VetanAI" /></a>
          <p>AI-first HRMS platform</p>
          <span>© {currentYear} VetanAI. All rights reserved.</span>
        </div>
      </footer>

      {demoOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setDemoOpen(false)
        }}>
          <section className="demo-dialog" role="dialog" aria-modal="true" aria-labelledby="demo-title">
            <button className="dialog-close" type="button" aria-label="Close demo request" onClick={() => setDemoOpen(false)}><X size={20} /></button>
            {submitted ? (
              <div className="form-confirmation">
                <span className="confirmation-icon"><Check size={23} /></span>
                <h2 id="demo-title">Thanks for your interest.</h2>
                <p>This preview doesn’t send requests yet. Connect the form to your inbox or a backend before publishing to receive demo bookings.</p>
                <button className="button button-primary" type="button" onClick={() => setDemoOpen(false)}>Done</button>
              </div>
            ) : (
              <>
                <span className="section-kicker">Let’s talk</span>
                <h2 id="demo-title">Book your VetanAI demo</h2>
                <p className="dialog-description">Tell us a little about your team and what you’re looking for.</p>
                <form onSubmit={(event) => {
                  event.preventDefault()
                  setSubmitted(true)
                }}>
                  <label htmlFor="demo-name">Full name <span aria-hidden="true">*</span></label>
                  <input id="demo-name" name="name" autoComplete="name" placeholder="Your name" required />
                  <label htmlFor="demo-email">Work email <span aria-hidden="true">*</span></label>
                  <input id="demo-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
                  <label htmlFor="demo-company">Company name</label>
                  <input id="demo-company" name="company" autoComplete="organization" placeholder="Your organization" />
                  <button className="button button-primary submit-button" type="submit">Request a demo <ArrowRight size={16} /></button>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
