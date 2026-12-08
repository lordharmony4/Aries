import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/data/site';
import { Button } from '@/components/Button';
import { HeroStage } from '@/components/HeroStage';
import { MagicSlides } from '@/components/MagicSlides';
import { ServicePanes } from '@/components/ServicePanes';

const marqueeItems = [
  { tag: 'WEBSITE DEVELOPMENT', text: 'Next.js · React · TypeScript' },
  { tag: 'APP DEVELOPMENT', text: 'Web Apps · Mobile MVPs · Portals' },
  { tag: 'UI / UX DESIGN', text: 'Design Systems · Prototypes · Flows' },
  { tag: 'GRAPHIC DESIGN', text: 'Brand Identity · Posters · Art Direction' },
  { tag: 'INFLUENCER & CREATOR', text: '@badlikearies · 45K+ Reach' },
  { tag: 'EDUCATION', text: 'Ho Technical University · Volta Region, Ghana' },
];

export default function Home() {
  const bio = site.bioSnapshot;
  return (
    <>
      {/* 1. HERO (Obsidian Forest + Emerald Ambient Glow) */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">
                <span className="dot" aria-hidden="true" />
                {site.hero.eyebrow}
              </p>
              <h1>
                {site.hero.headline[0]}
                <br />
                <span className="serif">{site.hero.headline[1]}</span>
              </h1>
              <p className="muted measure" style={{ margin: '1.5rem 0 2rem' }}>
                {site.hero.text}
              </p>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Button href={site.hero.primary.href} solid>
                  {site.hero.primary.label}
                </Button>
                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  WhatsApp Direct ↗
                </a>
              </div>
            </div>
            <HeroStage />
          </div>
        </div>
      </section>

      {/* 2. KINETIC MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item">
              <b>✦ {item.tag}:</b> {item.text}
            </span>
          ))}
        </div>
      </div>

      {/* 3. WARM ALABASTER CONTRAST BAND: MAGIC SLIDES (Websites + UI/UX & App Vault + Graphic Design Vault + Upcoming) */}
      <section className="section band-light" aria-labelledby="work-h">
        <div className="wrap">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '2.5rem',
            }}
          >
            <div>
              <p className="eyebrow">01 / Multi-Discipline Portfolio</p>
              <h2 id="work-h">
                Websites, UI/UX, <span className="serif">apps & graphic craft.</span>
              </h2>
            </div>
            <Link className="link" href="/work">
              Open full portfolio index →
            </Link>
          </div>

          <MagicSlides />

          <div className="metrics" style={{ marginTop: '3.5rem', borderTop: '1px solid rgba(10, 23, 18, 0.12)' }}>
            {site.metrics.map((m) => (
              <div key={m.label}>
                <p className="metric-val">{m.value}</p>
                <p className="metric-lbl">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE SERVICE PANES (Website Dev, App Dev, UI/UX, Graphic Design, Others in the Works) */}
      <section className="section wrap" aria-labelledby="svc-h">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.25rem' }}>
          <div>
            <p className="eyebrow">02 / Interactive Service Panes</p>
            <h2 id="svc-h">
              Everything I <span className="serif">design & engineer.</span>
            </h2>
          </div>
          <Link className="link" href="/services">
            Compare full services →
          </Link>
        </div>

        <ServicePanes />
      </section>

      {/* 5. PROFILE HEADSHOT + BRIEF BIO SPOTLIGHT (Prominent editorial card right on the landing page!) */}
      <section className="section wrap rule" aria-labelledby="bio-h">
        <div className="bio-card">
          <div className="bio-avatar">
            <Image
              src={site.about.portrait}
              alt="Aries (@badlikearies) — Profile Headshot"
              width={640}
              height={720}
            />
          </div>

          <div className="bio-content">
            <p className="eyebrow">
              <span className="dot" aria-hidden="true" />
              03 / {bio.eyebrow}
            </p>
            <h2 id="bio-h">
              Meet {bio.name} — <span className="serif">builder & creator.</span>
            </h2>
            <p className="mono" style={{ color: 'var(--emerald-bright)', marginTop: '0.6rem' }}>
              {bio.role}
            </p>
            <p className="muted measure" style={{ marginTop: '1.1rem' }}>
              {bio.shortBio}
            </p>

            <div className="bio-pills">
              {bio.badges.map((b) => (
                <span key={b} className="pill">
                  {b}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '1.75rem' }}>
              <Link className="link" href="/about">
                Full story & Ho Technical University →
              </Link>
              <Link className="link" href="/creator">
                @badlikearies Media Kit →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLOSING CTA */}
      <section className="section wrap rule">
        <p className="eyebrow">04 / Start a Conversation</p>
        <h2 style={{ maxWidth: '16ch' }}>{site.closing.headline}</h2>
        <p className="muted measure" style={{ margin: '1.25rem 0 2rem' }}>
          {site.closing.text}
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Button href="/contact" solid>
            Start a project
          </Button>
          <a href={`mailto:${site.email}`} className="btn">
            {site.email}
          </a>
        </div>
      </section>
    </>
  );
}
