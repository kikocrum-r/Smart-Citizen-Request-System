import { ArrowRight, MapPin, ShieldCheck, Sparkles, ClipboardList, Landmark } from "lucide-react";

const highlights = [
  { icon: ClipboardList, title: "Report an issue", text: "Share a civic concern with clear details and supporting evidence." },
  { icon: MapPin, title: "Track every step", text: "Follow the request lifecycle with transparent status updates." },
  { icon: ShieldCheck, title: "Accountable action", text: "Give administrators a structured workflow to review and resolve issues." }
];

export default function Home() {
  return (
    <main>
      <header className="nav">
        <a className="brand" href="/">
          <span className="brand-mark"><Landmark size={20} /></span>
          <span>Smart<span className="brand-blue">Citizen</span><small>CIVIC SERVICES</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#impact">Our impact</a>
          <a className="nav-login" href="/login">Sign in <ArrowRight size={15} /></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> A BETTER WAY TO BUILD BETTER COMMUNITIES</div>
          <h1>Your City.<br /><span>Your Voice.</span><br />Your Impact.</h1>
          <p className="hero-text">Civic issues deserve to be heard. Report local problems, follow their progress and help make your community a better place.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="/report">Report an issue <ArrowRight size={17} /></a>
            <a className="button button-ghost" href="/track">Track a request</a>
          </div>
          <div className="trust-line"><ShieldCheck size={16} /> A transparent, citizen-first civic experience</div>
        </div>
        <div className="hero-visual" aria-label="Illustrative civic request status card">
          <div className="visual-top"><span className="visual-dot" /> LIVE REQUEST PREVIEW <span className="preview-tag">DEMO</span></div>
          <div className="request-card">
            <div className="request-icon"><MapPin size={21} /></div>
            <div><small>PUBLIC INFRASTRUCTURE</small><h3>Road maintenance</h3><p>Request #SCRS-00124</p></div>
            <span className="status">In progress</span>
          </div>
          <div className="progress-head"><span>Resolution progress</span><b>65%</b></div>
          <div className="progress"><span /></div>
          <div className="timeline">
            <div className="timeline-step done"><i /> <span><b>Request submitted</b><small>Received by the civic team</small></span></div>
            <div className="timeline-step done"><i /> <span><b>Under review</b><small>Issue details verified</small></span></div>
            <div className="timeline-step active"><i /> <span><b>Work in progress</b><small>Assigned team is on it</small></span></div>
            <div className="timeline-step"><i /> <span><b>Resolved</b><small>Awaiting completion</small></span></div>
          </div>
          <div className="secure-note"><ShieldCheck size={15} /> Your request. Your reference. Clear updates.</div>
        </div>
        <div className="hero-footnote">A clearer connection between citizens and civic services.</div>
      </section>

      <section className="intro" id="how-it-works">
        <div className="section-kicker"><Sparkles size={15} /> CIVIC PARTICIPATION, REIMAGINED</div>
        <h2>Small actions. <span>Meaningful change.</span></h2>
        <p className="section-lead">A simple, transparent journey from reporting a problem to seeing progress.</p>
        <div className="feature-grid">
          {highlights.map(({ icon: Icon, title, text }, index) => (
            <article className="feature-card" key={title}>
              <div className="feature-icon"><Icon size={21} /></div>
              <div className="feature-number">0{index + 1}</div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <footer id="impact"><span>© {new Date().getFullYear()} Smart Citizen Request System</span><span>Report. Track. Resolve. Improve.</span></footer>
    </main>
  );
}
