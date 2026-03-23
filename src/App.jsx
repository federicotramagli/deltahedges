import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const navItems = ["Benefits", "Features", "Workflow", "Contact"];

const supportItems = [
  "MetaApi",
  "MT4 / MT5",
  "Dedicated IPv4",
  "Cross-region",
  "Live logs",
];

const proofItems = [
  { label: "Execution", value: "Server-side only" },
  { label: "Control", value: "MetaApi-native routing" },
  { label: "Reliability", value: "Health checks + replicas" },
  { label: "Visibility", value: "Desk-grade monitoring" },
];

const featureRows = [
  {
    id: "benefits",
    eyebrow: "Unified routing",
    label: "Global control",
    title: "Instant access to all accounts and routes.",
    text: "Provision broker and prop endpoints from one surface, apply routing presets, and keep every paired workflow visible without touching a local terminal.",
    cta: "Explore platform",
    visual: "connections",
  },
  {
    id: "features",
    eyebrow: "Actionable data",
    label: "Operational intelligence",
    title: "Data that drives instant execution decisions.",
    text: "Track pair health, routing latency, account state, and control rules in one visual system built for operators who need answers in seconds.",
    cta: "See analytics",
    visual: "analytics",
  },
  {
    id: "contact",
    eyebrow: "Fast provisioning",
    label: "Infrastructure flow",
    title: "Effortless provisioning and instant control requests.",
    text: "Bring accounts online, validate credentials, assign a dedicated route, and observe every system event in an operating layer that feels closer to real infrastructure software.",
    cta: "Book a demo",
    visual: "requests",
  },
];

const featureCards = [
  {
    title: "Instant routing",
    text: "Push paired accounts through region-aware routes with one control surface.",
    stat: "3 regions",
  },
  {
    title: "Risk analysis",
    text: "Model rules, exposure limits, and protective checks before execution begins.",
    stat: "12 live rules",
  },
  {
    title: "Real-time alerts",
    text: "Receive state changes, auth failures, and sync events as they happen.",
    stat: "24/7 stream",
  },
  {
    title: "Health monitoring",
    text: "Track cloud replicas, dedicated IP assignment, and endpoint availability.",
    stat: "99.98% uptime",
  },
  {
    title: "Activity logs",
    text: "Inspect every request, validation, and mirrored event from one timeline.",
    stat: "Full trace",
  },
  {
    title: "Operator workflows",
    text: "Build a repeatable operational process for setup, checks, review, and escalation.",
    stat: "4-stage flow",
  },
];

const workflow = [
  {
    step: "1",
    title: "Connect accounts",
    text: "Register MT4 or MT5 endpoints and validate credentials in the control room.",
  },
  {
    step: "2",
    title: "Assign routing",
    text: "Choose region, dedicated IPv4, health checks, and replication behavior.",
  },
  {
    step: "3",
    title: "Apply rules",
    text: "Set constraints, presets, and monitoring logic before the pair goes live.",
  },
  {
    step: "4",
    title: "Operate and review",
    text: "Follow logs, status changes, and timeline events from one dashboard.",
  },
];

const marketCards = [
  { pair: "PAIR A-103", value: "Healthy", delta: "18 ms" },
  { pair: "PAIR B-212", value: "Standby", delta: "24 ms" },
  { pair: "PAIR C-077", value: "Running", delta: "16 ms" },
  { pair: "PAIR D-511", value: "Synced", delta: "21 ms" },
  { pair: "PAIR E-004", value: "Healthy", delta: "19 ms" },
];

const testimonials = [
  {
    quote:
      "PairGrid changed how we operate multi-account infrastructure. The interface feels premium, but the real value is how quickly our desk can understand state, routes, and issues.",
    name: "Oliver Williams",
    role: "Operator at Longline",
  },
  {
    quote:
      "The control layer is clear, fast, and built around actual workflow. Provisioning, monitoring, and review now happen in one place instead of across disconnected tools.",
    name: "Mia Foster",
    role: "Execution Lead at North Axis",
  },
];

const plans = [
  {
    name: "Core",
    price: "EUR 199",
    suffix: "/month",
    text: "Start with one cloud desk and essential control workflows.",
    features: ["1 active pair", "Dedicated dashboard", "Basic logs", "Email support"],
  },
  {
    name: "Desk",
    price: "EUR 549",
    suffix: "/month",
    badge: "Popular",
    featured: true,
    text: "Unlock the full operating layer with advanced visibility and routing.",
    features: ["3 active pairs", "Advanced analytics", "Priority support", "Dedicated setup"],
  },
  {
    name: "Operator",
    price: "Custom",
    suffix: "",
    text: "For larger desks that need a tailored stack and onboarding path.",
    features: ["Multi-account mapping", "Replica strategy", "Managed onboarding", "Partner workflows"],
  },
];

const faqs = [
  {
    q: "How does PairGrid connect to trading infrastructure?",
    a: "The platform is positioned around a server-side operating layer and MetaApi-native execution infrastructure, with routing, validation, and monitoring managed in the cloud.",
  },
  {
    q: "Can this landing be migrated into a full app later?",
    a: "Yes. The landing is being built in code with a motion system already in place, so the same visual language can continue directly into the dashboard product.",
  },
  {
    q: "Is the platform designed for multi-account workflows?",
    a: "Yes. The content, information architecture, and control surfaces are all designed around desks that need to supervise multiple endpoints and routes.",
  },
  {
    q: "What comes after the landing page?",
    a: "Auth, billing, account provisioning, rules engine, live logs, analytics, partner area, and the rest of the operational stack.",
  },
];

const revealParent = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const revealItem = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Reveal({ children, className = "", amount = 0.25 }) {
  return (
    <motion.div
      className={className}
      variants={revealItem}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <Reveal className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </Reveal>
  );
}

function DashboardPreview() {
  return (
    <div className="dashboard-shell">
      <div className="dashboard-topbar">
        <div className="dashboard-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="dashboard-window-label">
          <span className="tiny-label">live control room</span>
          <strong>PairGrid Cloud Desk</strong>
        </div>
        <div className="dashboard-window-action">Healthy</div>
      </div>

      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          {["Overview", "Pairs", "Accounts", "Rules", "Logs"].map((item, index) => (
            <span className={`side-pill ${index === 0 ? "active" : ""}`} key={item}>
              {item}
            </span>
          ))}
        </aside>

        <div className="dashboard-main">
          <div className="dashboard-summary">
            <article className="summary-card summary-card-accent">
              <span>Running pair</span>
              <strong>FTMO 50K / ICMarkets Raw</strong>
              <small>Mirror execution active</small>
            </article>
            <article className="summary-card">
              <span>Connected endpoints</span>
              <strong>12</strong>
            </article>
            <article className="summary-card">
              <span>Latency profile</span>
              <strong>18 ms</strong>
            </article>
          </div>

          <div className="dashboard-grid">
            <motion.article
              className="panel panel-large"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="panel-head">
                <div>
                  <span className="tiny-label">pair performance</span>
                  <h3>Operational snapshot</h3>
                </div>
                <span className="status-chip">Synced</span>
              </div>

              <div className="bar-chart">
                {[40, 62, 54, 78, 86, 82].map((value, index) => (
                  <motion.span
                    key={value}
                    style={{ height: `${value}%` }}
                    initial={{ scaleY: 0.2, transformOrigin: "bottom" }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                ))}
              </div>

              <div className="metric-row">
                {[
                  ["Mode", "Server sync"],
                  ["Region", "London"],
                  ["Replica", "Warm standby"],
                  ["Risk preset", "Preset 03"],
                ].map(([label, value]) => (
                  <div className="metric-pill" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </motion.article>

            <motion.article
              className="panel"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="panel-head">
                <div>
                  <span className="tiny-label">status board</span>
                  <h3>Health checks</h3>
                </div>
              </div>
              <div className="stack-list">
                {[
                  ["Dedicated IP", "Allocated"],
                  ["Primary route", "Healthy"],
                  ["Replica node", "Standby"],
                  ["Rules engine", "Active"],
                ].map(([label, value]) => (
                  <div className="stack-item" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </motion.article>

            <motion.article
              className="panel panel-wide"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="panel-head">
                <div>
                  <span className="tiny-label">activity stream</span>
                  <h3>Recent events</h3>
                </div>
              </div>
              <div className="event-list">
                {[
                  ["09:41:12", "Mirror order acknowledged by both endpoints."],
                  ["09:41:16", "Dedicated route validated in eu-west."],
                  ["09:42:08", "Rules engine passed all loss constraints."],
                ].map(([time, text]) => (
                  <div className="event-row" key={time}>
                    <span>{time}</span>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConnectionsVisual() {
  return (
    <div className="visual-card visual-connections">
      <div className="connections-center">Control plane</div>
      <div className="connection-node node-top-left">Broker endpoint</div>
      <div className="connection-node node-top-right">Prop endpoint</div>
      <div className="connection-node node-bottom-left">Rules engine</div>
      <div className="connection-node node-bottom-right">Dedicated route</div>
      <span className="connection-line line-1"></span>
      <span className="connection-line line-2"></span>
      <span className="connection-line line-3"></span>
      <span className="connection-line line-4"></span>
    </div>
  );
}

function AnalyticsVisual() {
  return (
    <div className="visual-card visual-analytics">
      <div className="analytics-ring">
        <div className="analytics-ring-inner">
          <span>Desk uptime</span>
          <strong>99.98%</strong>
        </div>
      </div>
      <div className="analytics-stats">
        <div className="analytics-stat">
          <span>Route efficiency</span>
          <strong>91%</strong>
        </div>
        <div className="analytics-stat">
          <span>Healthy replicas</span>
          <strong>03</strong>
        </div>
        <div className="analytics-stat">
          <span>Warnings today</span>
          <strong>02</strong>
        </div>
      </div>
    </div>
  );
}

function RequestsVisual() {
  return (
    <div className="visual-card visual-requests">
      <div className="request-header">
        <span className="tiny-label">provisioning queue</span>
        <strong>Infrastructure requests</strong>
      </div>
      <div className="request-list">
        {[
          ["Assign dedicated IPv4", "Completed"],
          ["Validate MT5 credentials", "Completed"],
          ["Create eu-west replica", "In progress"],
          ["Apply rule preset 03", "Queued"],
        ].map(([label, status]) => (
          <div className="request-row" key={label}>
            <div>
              <span>{label}</span>
            </div>
            <strong>{status}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureVisual({ type }) {
  if (type === "analytics") {
    return <AnalyticsVisual />;
  }

  if (type === "requests") {
    return <RequestsVisual />;
  }

  return <ConnectionsVisual />;
}

function InsightShowcase() {
  return (
    <div className="insight-grid">
      <div className="insight-block insight-copy-block">
        <span className="label-pill">Automation layer</span>
        <h3>Transactions automation</h3>
        <p>
          Coordinate repeatable flows for provisioning, checks, and operator
          actions from one visual system.
        </p>
      </div>

      <div className="insight-block insight-visual-block insight-chart-block">
        <div className="mini-bar-chart">
          {[34, 48, 52, 68, 80].map((value) => (
            <span key={value} style={{ height: `${value}%` }}></span>
          ))}
        </div>
      </div>

      <div className="insight-block insight-visual-block insight-integrations-block">
        <div className="integration-pill">MetaApi</div>
        <div className="integration-pill">Dedicated IPv4</div>
        <div className="integration-pill">Rules Engine</div>
        <div className="integration-pill">Live Logs</div>
      </div>

      <div className="insight-block insight-copy-block">
        <span className="label-pill">Tracking board</span>
        <h3>Keep your operating desk on track</h3>
        <p>
          Review state changes, route efficiency, and daily events in a layout
          that stays clear even as the stack grows.
        </p>
      </div>
    </div>
  );
}

function App() {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroStageY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroStageScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const heroStageRotate = useTransform(scrollYProgress, [0, 1], [0, -3]);
  const heroGlowY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const pillLeftY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const pillRightY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <div className="app-shell">
      <motion.div className="ambient-orb orb-left" style={{ y: heroGlowY }} />
      <motion.div className="ambient-orb orb-right" style={{ y: heroGlowY }} />

      <header className="topbar">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="PairGrid home">
            <span className="brand-mark">PG</span>
            <span className="brand-copy">
              <strong>PairGrid</strong>
              <small>Premium execution infrastructure</small>
            </span>
          </a>

          <nav className="nav">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}>
                {item}
              </a>
            ))}
            <a className="nav-cta" href="#cta">
              Book Demo
            </a>
          </nav>
        </div>
      </header>

      <main id="home">
        <section className="hero" ref={heroRef}>
          <div className="container hero-shell">
            <motion.div
              className="hero-copy"
              variants={revealParent}
              initial="hidden"
              animate="show"
            >
              <motion.span className="eyebrow" variants={revealItem}>
                Server-side pair execution platform
              </motion.span>
              <motion.h1 variants={revealItem}>
                Operate paired accounts through one control layer.
              </motion.h1>
              <motion.p className="hero-text" variants={revealItem}>
                PairGrid gives your desk a cloud-native operating surface for
                routing, provisioning, monitoring, and live control with
                MetaApi-based execution infrastructure.
              </motion.p>

              <motion.div className="hero-actions" variants={revealItem}>
                <a className="button button-primary" href="#cta">
                  Start for Demo
                </a>
                <a className="button button-secondary" href="#benefits">
                  View Platform
                </a>
              </motion.div>

              <motion.div className="hero-support" variants={revealItem}>
                <span>Supports platform-grade workflows</span>
                <div className="hero-support-row">
                  {supportItems.map((item) => (
                    <span className="support-chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-stage"
              style={{ y: heroStageY, scale: heroStageScale, rotateX: 10, rotateZ: heroStageRotate }}
              initial={{ opacity: 0, y: 44 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-stage-glow"></div>

              <motion.div className="floating-pill pill-left" style={{ y: pillLeftY }}>
                <span>Infrastructure</span>
                <strong>London / Dedicated IPv4</strong>
              </motion.div>

              <motion.div className="floating-pill pill-right" style={{ y: pillRightY }}>
                <span>Execution status</span>
                <strong>Healthy synchronization</strong>
              </motion.div>

              <DashboardPreview />
            </motion.div>

            <Reveal className="proof-strip">
              {proofItems.map((item) => (
                <div className="proof-card" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="section section-intro">
          <div className="container">
            <SectionTitle
              eyebrow="Benefits"
              title="Infrastructure built for paired execution desks."
              text="A cleaner structure, stronger hierarchy, and motion that feels closer to a real Framer product page."
            />
          </div>
        </section>

        <section className="section feature-rows">
          <div className="container">
            {featureRows.map((item, index) => (
              <div
                className={`feature-row ${index % 2 === 1 ? "feature-row-reverse" : ""}`}
                id={item.id}
                key={item.title}
              >
                <Reveal className="feature-copy">
                  <div className="feature-copy-head">
                    <span className="label-pill">{item.label}</span>
                    <span className="tiny-label">{item.eyebrow}</span>
                  </div>
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                  <a className="button button-secondary" href="#cta">
                    {item.cta}
                  </a>
                </Reveal>

                <motion.div
                  className="feature-visual-wrap"
                  initial={{ opacity: 0, y: 34, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FeatureVisual type={item.visual} />
                </motion.div>
              </div>
            ))}
          </div>
        </section>

        <section className="section section-matrix">
          <div className="container">
            <SectionTitle
              eyebrow="Features"
              title="Powerful features built for operational confidence."
              text="A stronger landing needs fewer sections and better ones. These cards now behave like product benefits, not filler."
            />

            <motion.div
              className="feature-grid"
              variants={revealParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              {featureCards.map((card) => (
                <motion.article className="feature-card" key={card.title} variants={revealItem}>
                  <span className="tiny-label">{card.stat}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="section section-workflow" id="workflow">
          <div className="container">
            <SectionTitle
              eyebrow="Workflow"
              title="Simple steps to a cleaner operating process."
              text="The page rhythm now closes with a compact workflow and a direct contact CTA instead of drifting into generic sections."
            />

            <motion.div
              className="workflow-grid"
              variants={revealParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              {workflow.map((item) => (
                <motion.article className="workflow-card" key={item.step} variants={revealItem}>
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="section section-live-board">
          <div className="container">
            <SectionTitle
              eyebrow="Overview"
              title="Stay on top of live desk moves in real time."
              text="A moving board of status cards mirrors the section rhythm of the reference template, but with PairGrid-specific content."
            />

            <div className="market-marquee">
              <motion.div
                className="market-track"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              >
                {[...marketCards, ...marketCards].map((item, index) => (
                  <article className="market-card" key={`${item.pair}-${index}`}>
                    <span>{item.pair}</span>
                    <strong>{item.value}</strong>
                    <small>{item.delta}</small>
                  </article>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section section-insights">
          <div className="container">
            <SectionTitle
              eyebrow="Deep Dive"
              title="Operate without guesswork."
              text="This section replaces the generic middle of the previous draft with a tighter, more template-like product mosaic."
            />

            <Reveal className="insight-shell">
              <InsightShowcase />
            </Reveal>
          </div>
        </section>

        <section className="section section-testimonials">
          <div className="container">
            <SectionTitle
              eyebrow="Testimonials"
              title="What other operators say."
              text="Two strong testimonial cards fit the same role as the reference without turning the page into a generic startup clone."
            />

            <div className="testimonial-grid">
              {testimonials.map((item) => (
                <Reveal className="testimonial-card" key={item.name}>
                  <p>{item.quote}</p>
                  <div className="testimonial-meta">
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-pricing" id="pricing">
          <div className="container">
            <SectionTitle
              eyebrow="Pricing"
              title="Simple and transparent pricing."
              text="Three plans, same hierarchy as the reference, but repurposed for a desk-grade SaaS instead of a crypto app."
            />

            <motion.div
              className="pricing-grid"
              variants={revealParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              {plans.map((item) => (
                <motion.article
                  className={`price-card ${item.featured ? "featured-plan" : ""}`}
                  key={item.name}
                  variants={revealItem}
                >
                  {item.badge ? <span className="plan-badge">{item.badge}</span> : null}
                  <p className="plan-name">{item.name}</p>
                  <h3>
                    {item.price}
                    {item.suffix ? <span>{item.suffix}</span> : null}
                  </h3>
                  <p>{item.text}</p>
                  <ul>
                    {item.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a className={`button ${item.featured ? "button-primary" : "button-secondary"}`} href="#cta">
                    {item.featured ? "Book Demo" : "Start Here"}
                  </a>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="section section-faq">
          <div className="container">
            <SectionTitle
              eyebrow="FAQ"
              title="Your questions, answered."
              text="The lower part of the page now follows the same close-out pattern as the template: pricing, FAQ, CTA, footer."
            />

            <div className="faq-list">
              {faqs.map((item, index) => (
                <Reveal className="faq-item" key={item.q}>
                  <details open={index === 0}>
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section cta-section" id="cta">
          <div className="container">
            <Reveal className="cta-card">
              <div>
                <span className="eyebrow">Contact</span>
                <h2>Build the real product stack after the landing is approved.</h2>
                <p>
                  Next step: refine the copy, connect the CTA flow, and build the
                  app dashboard that matches this visual language.
                </p>
              </div>

              <div className="cta-actions">
                <a className="button button-primary" href="mailto:hello@pairgrid.io">
                  Book Demo
                </a>
                <a className="button button-secondary" href="#home">
                  Back to Top
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#home" aria-label="PairGrid home">
              <span className="brand-mark">PG</span>
              <span className="brand-copy">
                <strong>PairGrid</strong>
                <small>Premium execution infrastructure</small>
              </span>
            </a>
            <p>Operate paired accounts through one control layer.</p>
            <small>© Copyright 2026 PairGrid. All rights reserved.</small>
          </div>

          <div className="footer-links">
            <div>
              <h4>Navigation</h4>
              <a href="#home">Overview</a>
              <a href="#benefits">Benefits</a>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
            </div>
            <div>
              <h4>Information</h4>
              <a href="#workflow">Workflow</a>
              <a href="#cta">Contact</a>
              <a href="#cta">Book Demo</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
