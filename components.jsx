// ADV Transport — multi-page React components (no build step)
// Routing: each HTML file sets <div id="root" data-page="..."></div>.
// The router at the bottom of this file picks the right page component.

const { useState, useEffect, useMemo } = React;

// ---------- Brand tokens ----------
const BRAND = {
  accent: '#C9A24B',
  accentHover: '#A47F2C',
  accentSoft: '#E3C77A',
  action: '#1E2126',
  actionHover: '#121418',
  ink: '#121418',
  inkDeep: '#0A0B0E',
  inkSoft: '#1E2126',
  paper: '#FFFFFF',
  paperWarm: '#F6F4F0',
  paperGrey: '#EEECE7',
  muted: '#5D6370',
  line: '#E3E1DC',
  gold: '#C9A24B',
  goldDeep: '#A47F2C',
  goldLight: '#E3C77A',
  get red() { return this.accent; },
  get navy() { return this.ink; },
  get cream() { return this.paperWarm; },
};

const CONTACT = {
  email: 'adv-transport@outlook.com',
  phonePrimaryDisplay: '06 40 71 28 67',
  phonePrimaryTel: 'tel:+31640712867',
  phoneSecondaryDisplay: '06 24 60 04 24',
  phoneSecondaryTel: 'tel:+31624600424',
  waNumber: '31640712867',
  waMessage: 'Hallo, ik heb een vraag over een transport.',
};
const WA_URL = `https://wa.me/${CONTACT.waNumber}?text=${encodeURIComponent(CONTACT.waMessage)}`;
const URGENT_RED = '#E11D48';
const URGENT_RED_HOVER = '#BE123C';

// Page registry — used by the header nav and router.
const PAGES = [
  { id: 'home',      label: 'Home',       href: 'index.html' },
  { id: 'diensten',  label: 'Diensten',   href: 'diensten.html' },
  { id: 'werkwijze', label: 'Werkwijze',  href: 'werkwijze.html' },
  { id: 'over-ons',  label: 'Over Ons',   href: 'over-ons.html' },
  { id: 'regio',     label: 'Regio',      href: 'regio.html' },
  { id: 'contact',   label: 'Contact',    href: 'contact.html' },
];

// ---------- Reusable bits ----------
const SectionLabel = ({ children, light = false }) => (
  <div
    className="flex items-center gap-3"
    style={{
      color: light ? '#fff' : BRAND.accent,
      letterSpacing: '0.14em',
      fontSize: 12,
      fontWeight: 700,
      textTransform: 'uppercase',
    }}
  >
    <span aria-hidden style={{ width: 28, height: 2, background: light ? '#fff' : BRAND.accent, display: 'inline-block' }} />
    {children}
  </div>
);

const Logo = ({ size = 64 }) => (
  <a href="index.html" className="flex items-center gap-3 group" aria-label="ADV Transport — home">
    <img
      src="assets/adv-logo.png"
      alt="ADV Transport"
      style={{ height: size, width: 'auto', display: 'block' }}
      className="transition-transform group-hover:scale-[1.02]"
    />
  </a>
);

const GoldButton = ({ children, href = 'contact.html', icon: Icon, variant = 'solid', onClick, tone }) => {
  const base = 'inline-flex items-center gap-2.5 px-7 py-4 text-[14px] font-bold tracking-[0.1em] uppercase transition-all duration-200';
  if (variant === 'solid') {
    const isGold = tone === 'gold';
    const solidBg = isGold ? BRAND.accent : BRAND.action;
    const solidBgHover = isGold ? BRAND.accentHover : BRAND.actionHover;
    return (
      <a
        href={href}
        onClick={onClick}
        className={`${base} hover:-translate-y-0.5`}
        style={{
          background: solidBg,
          color: '#fff',
          boxShadow: '0 10px 26px -10px rgba(0,0,0,0.35), inset 0 -3px 0 rgba(0,0,0,0.18)',
          fontFamily: '"Barlow Condensed", "Inter", sans-serif',
          letterSpacing: '0.12em',
          fontSize: 16,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = solidBgHover)}
        onMouseLeave={(e) => (e.currentTarget.style.background = solidBg)}
      >
        {children}
        {Icon && <Icon size={16} strokeWidth={2.6} />}
      </a>
    );
  }
  const ghostColor = tone === 'light' ? '#fff' : BRAND.ink;
  return (
    <a
      href={href}
      onClick={onClick}
      className={`${base} hover:-translate-y-0.5`}
      style={{
        border: `2px solid ${tone === 'light' ? 'rgba(255,255,255,0.8)' : BRAND.accent}`,
        color: ghostColor,
        background: tone === 'light' ? 'transparent' : '#fff',
        fontFamily: '"Barlow Condensed", "Inter", sans-serif',
        letterSpacing: '0.12em',
        fontSize: 16,
      }}
    >
      {children}
      {Icon && <Icon size={16} strokeWidth={2.6} />}
    </a>
  );
};

// ---------- Header ----------
const Header = ({ current }) => {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="sticky top-0 z-50"
      style={{ background: '#fff', borderBottom: `1px solid ${BRAND.line}` }}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 flex items-center justify-between" style={{ height: 108 }}>
        <Logo size={88} />
        <nav className="hidden md:flex items-center gap-8">
          {PAGES.map((p) => {
            const active = p.id === current;
            return (
              <a
                key={p.id}
                href={p.href}
                className="relative py-2 transition-colors"
                style={{
                  color: active ? BRAND.accentHover : BRAND.ink,
                  fontSize: 15,
                  fontWeight: active ? 700 : 600,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = BRAND.accentHover)}
                onMouseLeave={(e) => (e.currentTarget.style.color = active ? BRAND.accentHover : BRAND.ink)}
              >
                {p.label}
                {active && (
                  <span
                    aria-hidden
                    style={{
                      position: 'absolute',
                      left: 0, right: 0, bottom: -2,
                      height: 2, background: BRAND.accent,
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a
            href={CONTACT.phonePrimaryTel}
            aria-label="Bel direct voor spoed"
            className="inline-flex items-center gap-2 px-5 py-3 transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: URGENT_RED,
              color: '#fff',
              fontFamily: '"Barlow Condensed", "Inter", sans-serif',
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              boxShadow: '0 10px 22px -12px rgba(225,29,72,0.55), inset 0 -3px 0 rgba(0,0,0,0.18)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = URGENT_RED_HOVER)}
            onMouseLeave={(e) => (e.currentTarget.style.background = URGENT_RED)}
          >
            <lucide.Siren size={16} strokeWidth={2.6} />
            Spoed
          </a>
          <GoldButton href="contact.html" icon={lucide.ArrowRight} tone="gold">Direct Offerte</GoldButton>
        </div>
        <button
          className="md:hidden p-2"
          onClick={() => setOpen((v) => !v)}
          style={{ color: BRAND.ink }}
          aria-label="Menu"
        >
          {open ? <lucide.X size={24} /> : <lucide.Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-6 pb-6" style={{ background: '#fff', borderBottom: `1px solid ${BRAND.line}` }}>
          <div className="flex flex-col gap-4 pt-2">
            {PAGES.map((p) => (
              <a
                key={p.id}
                href={p.href}
                onClick={() => setOpen(false)}
                className="py-2"
                style={{
                  color: p.id === current ? BRAND.accentHover : BRAND.ink,
                  borderBottom: `1px solid ${BRAND.line}`,
                  fontSize: 17,
                  fontWeight: p.id === current ? 700 : 600,
                }}
              >
                {p.label}
              </a>
            ))}
            <a
              href={CONTACT.phonePrimaryTel}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 py-3"
              style={{
                background: URGENT_RED,
                color: '#fff',
                fontFamily: '"Barlow Condensed", "Inter", sans-serif',
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              <lucide.Siren size={16} strokeWidth={2.6} />
              Spoed bellen
            </a>
            <GoldButton href="contact.html" icon={lucide.ArrowRight}>Direct Offerte</GoldButton>
          </div>
        </div>
      )}
    </header>
  );
};

// ---------- Breadcrumb + PageHero ----------
const Breadcrumb = ({ trail }) => (
  <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2" style={{ fontSize: 12.5, color: BRAND.muted, letterSpacing: '0.06em' }}>
    {trail.map((item, i) => (
      <span key={item.label} className="flex items-center gap-2">
        {item.href ? (
          <a href={item.href} style={{ color: BRAND.muted }} className="hover:underline">{item.label}</a>
        ) : (
          <span style={{ color: BRAND.ink, fontWeight: 600 }}>{item.label}</span>
        )}
        {i < trail.length - 1 && <lucide.ChevronRight size={12} style={{ color: BRAND.muted }} />}
      </span>
    ))}
  </nav>
);

const PageHero = ({ eyebrow, title, subtitle, breadcrumb }) => (
  <section className="relative overflow-hidden" style={{ background: BRAND.paperWarm, borderBottom: `1px solid ${BRAND.line}` }}>
    <div
      aria-hidden
      style={{
        position: 'absolute',
        left: '-10%', top: '-30%',
        width: 520, height: 520,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,162,75,0.16), rgba(201,162,75,0) 65%)',
        pointerEvents: 'none',
      }}
    />
    <div className="relative max-w-[1320px] mx-auto px-6 md:px-10 py-16 md:py-20">
      {breadcrumb && <Breadcrumb trail={breadcrumb} />}
      <div className={breadcrumb ? 'mt-5' : ''}>
        <SectionLabel>{eyebrow}</SectionLabel>
      </div>
      <h1 className="mt-4" style={{ fontSize: 'clamp(36px, 5vw, 60px)', lineHeight: 1.08, color: BRAND.ink, fontWeight: 700, maxWidth: 880 }}>
        {title}
      </h1>
      {subtitle && (
        <p className="mt-5" style={{ color: BRAND.muted, fontSize: 18, lineHeight: 1.65, maxWidth: 680 }}>
          {subtitle}
        </p>
      )}
    </div>
  </section>
);

// ---------- Home: Hero ----------
const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden" style={{ background: BRAND.paperWarm, color: BRAND.ink }}>
      <div className="relative max-w-[1320px] mx-auto px-6 md:px-10 pt-14 pb-20 md:pt-20 md:pb-24">
        <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-center">
          <div className="md:col-span-7 relative">
            <div
              aria-hidden
              style={{
                position: 'absolute',
                left: -40, top: 24,
                width: 320, height: 320,
                borderRadius: 18,
                background: 'linear-gradient(135deg, rgba(201,162,75,0.12) 0%, rgba(201,162,75,0) 68%)',
                pointerEvents: 'none',
              }}
            />
            <div className="mb-4 inline-flex items-center gap-2 px-3 py-1.5" style={{ background: '#fff', color: BRAND.accentHover, border: `1px solid ${BRAND.line}`, fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Premium koeriersdienst · Regio Roosendaal
            </div>
            <h1 style={{ fontSize: 'clamp(40px, 5vw, 62px)', lineHeight: 1.05, fontWeight: 700, maxWidth: 640 }}>
              Van spoedkoerier tot maatwerktransport.
            </h1>
            <p className="mt-5 max-w-xl" style={{ color: '#555', fontSize: 18, lineHeight: 1.65 }}>
              Persoonlijke planning, snelle routes door heel Nederland en de Benelux, en bevestiging bij elke aflevering.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <GoldButton href="contact.html" icon={lucide.ArrowRight} tone="gold">Direct offerte aanvragen</GoldButton>
              <GoldButton href="diensten.html" variant="ghost" icon={lucide.ArrowRight}>Bekijk diensten</GoldButton>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5" style={{ borderTop: `1px solid ${BRAND.line}`, paddingTop: 12, maxWidth: 460 }}>
              <span style={{ fontSize: 12.5, color: BRAND.accent, fontWeight: 700 }}>★★★★★</span>
              <span style={{ fontSize: 12.5, color: BRAND.ink, fontWeight: 600 }}>9.2/10 klantbeoordeling</span>
              <span style={{ fontSize: 12.5, color: BRAND.muted }}>·</span>
              <span style={{ fontSize: 12.5, color: BRAND.ink, fontWeight: 600 }}>24/7 bereikbaar</span>
            </div>
          </div>

          <div className="md:col-span-5">
            <div
              className="relative overflow-hidden"
              style={{
                aspectRatio: '4/5',
                background: '#fff',
                border: `1px solid ${BRAND.line}`,
                borderRadius: 6,
                boxShadow: '0 22px 40px -30px rgba(0,0,0,0.35)',
              }}
            >
              <img
                src="assets/ADV%20Delivery%20driver.png"
                alt="ADV Transport koerier"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
              />
              <div style={{
                position: 'absolute',
                inset: '60% 0 0 0',
                background: 'linear-gradient(to top, rgba(0,0,0,0.32), rgba(0,0,0,0))',
                pointerEvents: 'none',
              }} />
              <div className="absolute bottom-4 left-4 px-4 py-2" style={{ background: BRAND.accent, color: '#fff', fontSize: 11.5, fontWeight: 700, letterSpacing: '0.04em' }}>
                Spoedkoerier in heel NL &amp; Benelux
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {[
            { n: '24/7', l: 'Bereikbaar', icon: lucide.Clock3 },
            { n: '100%', l: 'Verzekerd', icon: lucide.ShieldCheck },
            { n: 'Benelux', l: 'Netwerk', icon: lucide.Globe2 },
            { n: '8+ jaar', l: 'Ervaring', icon: lucide.Award },
          ].map(({ n, l, icon: StatIcon }) => (
            <div
              key={l}
              style={{
                background: '#fff',
                border: `1px solid ${BRAND.line}`,
                boxShadow: '0 10px 20px -16px rgba(0,0,0,0.25)',
                padding: 16,
              }}
            >
              <div style={{ width: 36, height: 4, background: BRAND.accent, marginBottom: 12 }} />
              <StatIcon size={18} style={{ color: BRAND.accentHover }} />
              <div style={{ fontSize: 28, color: BRAND.ink, fontWeight: 700, marginTop: 10, lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 4, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Diensten ----------
const ServiceCard = ({ index, icon: Icon, title, tag, description, bullets, cta, ctaHref = 'contact.html', expanded = false }) => (
  <article
    className="p-7 md:p-8 flex flex-col"
    style={{
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      boxShadow: '0 12px 28px -24px rgba(0,0,0,0.35)',
      transition: 'transform .2s, box-shadow .2s',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-3px)';
      e.currentTarget.style.boxShadow = '0 18px 36px -20px rgba(0,0,0,0.35)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 12px 28px -24px rgba(0,0,0,0.35)';
    }}
  >
    <div className="flex items-center gap-4">
      <div
        className="flex items-center justify-center"
        style={{ width: 52, height: 52, background: BRAND.paperWarm, color: BRAND.accentHover, border: `1px solid ${BRAND.line}` }}
      >
        <Icon size={22} strokeWidth={2} style={{ color: BRAND.accentHover }} />
      </div>
      <div style={{ fontSize: 12, color: BRAND.muted, fontWeight: 600 }}>Dienst {index}</div>
    </div>

    <div className="mt-6" style={{ fontSize: 12, color: BRAND.accentHover, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{tag}</div>
    <h3 className="mt-2" style={{ fontSize: 28, color: BRAND.ink, lineHeight: 1.15, fontWeight: 700 }}>{title}</h3>
    <p className="mt-3" style={{ color: BRAND.muted, fontSize: 15, lineHeight: 1.7 }}>{description}</p>

    <ul className="mt-5 space-y-2">
      {(expanded ? bullets : bullets.slice(0, 2)).map((b) => (
        <li key={b} className="flex items-start gap-3" style={{ fontSize: 14, color: BRAND.ink }}>
          <lucide.Check size={14} strokeWidth={3} style={{ color: BRAND.accentHover, marginTop: 5, flexShrink: 0 }} />
          <span>{b}</span>
        </li>
      ))}
    </ul>

    <div className="mt-7 pt-5" style={{ borderTop: `1px solid ${BRAND.line}` }}>
      <a href={ctaHref} className="inline-flex items-center gap-2" style={{ color: BRAND.ink, fontSize: 14, fontWeight: 600 }}>
        {cta}
        <lucide.ArrowRight size={16} strokeWidth={2.4} />
      </a>
    </div>
  </article>
);

const SERVICES = [
  {
    index: 1,
    icon: 'Zap',
    tag: 'Sneldienst',
    title: 'Spoedkoerier',
    description: 'Directe inzet bij urgente zendingen. Onze koeriers staan 24 uur per dag, 7 dagen per week klaar om uw pakket per direct op te halen en te bezorgen.',
    bullets: ['Dispatch binnen 30 minuten', '24/7 inzetbaar, ook in het weekend', 'Directe rit — geen tussenstops', 'Realtime track & trace'],
    cta: 'Plan een spoedrit',
  },
  {
    index: 2,
    icon: 'Globe2',
    tag: 'Internationaal',
    title: 'Buitenland Koerier',
    description: 'Betrouwbaar vervoer naar heel Europa. Van geplande wekelijkse ritten tot expresleveringen — uw lading komt aan waar en wanneer afgesproken.',
    bullets: ['Vaste en expresroutes door Europa', 'Douaneafhandeling geregeld', 'CMR-verzekerd transport', 'Meertalig chauffeurscontact'],
    cta: 'Bereken Europese rit',
  },
  {
    index: 3,
    icon: 'Truck',
    tag: 'Wagenpark',
    title: 'Bus Verhuur',
    description: 'Bedrijfsbussen in meerdere maten, beschikbaar voor kort- en langdurige verhuur. Goed onderhouden, volledig verzekerd, klaar voor gebruik.',
    bullets: ['Klein, middel, groot — u kiest', 'Vanuit depot Roosendaal', 'Per dag, week of maand', 'Inclusief pechhulp & verzekering'],
    cta: 'Bekijk Bussen',
  },
  {
    index: 4,
    icon: 'Package',
    tag: 'Regulier',
    title: 'Normale Diensten',
    description: 'Dagelijkse en geplande leveringen zonder spoedtoeslag. Ideaal voor bedrijven met vaste routes of terugkerende ritten binnen NL en de Benelux.',
    bullets: ['Dagelijkse en geplande ritten', 'Vaste tijdsvensters mogelijk', 'Transparante kilometerprijs', 'Vaste contactpersoon'],
    cta: 'Bekijk mogelijkheden',
  },
];

const DienstenGrid = ({ expanded = false, intro }) => (
  <section id="diensten" className="relative" style={{ background: BRAND.paper }}>
    <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-28">
      {intro && (
        <div className="grid md:grid-cols-12 gap-8 md:items-end mb-12">
          <div className="md:col-span-8">
            <SectionLabel>Onze Diensten</SectionLabel>
            <h2 className="mt-5" style={{ fontSize: 'clamp(32px, 4.2vw, 52px)', color: BRAND.ink, lineHeight: 1.15, fontWeight: 700 }}>
              Praktische oplossingen voor elke zending.
            </h2>
          </div>
          <div className="md:col-span-4" style={{ color: BRAND.muted, fontSize: 16, lineHeight: 1.6 }}>
            Of het nu gaat om een spoedzending binnen de regio, een Europese route of
            tijdelijk extra laadruimte — wij bieden een oplossing met persoonlijk contact.
          </div>
        </div>
      )}
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        {SERVICES.map((s) => (
          <ServiceCard key={s.title} {...s} icon={lucide[s.icon]} expanded={expanded} />
        ))}
      </div>
    </div>
  </section>
);

// ---------- Werkwijze (4 steps) ----------
const STEPS = [
  { n: '1', icon: 'MessageSquare', t: 'Aanvraag', d: 'Bel of stuur uw aanvraag via het formulier. U krijgt doorgaans binnen het uur een persoonlijke offerte.' },
  { n: '2', icon: 'CalendarCheck', t: 'Inplannen', d: 'Wij bevestigen ophaaltijd, route en chauffeur. U kent vooraf het kostenplaatje en de aankomstvensters.' },
  { n: '3', icon: 'Truck',         t: 'Ophalen & rijden', d: 'Onze koerier haalt de zending op, bevestigt het ophaalmoment en rijdt de directe route — met track & trace.' },
  { n: '4', icon: 'CheckCircle2',  t: 'Bevestigd geleverd', d: 'Levering met handtekening of fotobevestiging. U ontvangt een bevestiging zodra het pakket binnen is.' },
];

const Werkwijze = ({ compact = false }) => (
  <section id="werkwijze" style={{ background: BRAND.paper, borderTop: `1px solid ${BRAND.line}` }}>
    <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-28">
      <div className="max-w-3xl">
        <SectionLabel>Hoe Het Werkt</SectionLabel>
        <h2 className="mt-5" style={{ fontSize: 'clamp(30px, 4vw, 48px)', color: BRAND.ink, lineHeight: 1.15, fontWeight: 700 }}>
          Van aanvraag tot bevestigde levering in 4 stappen.
        </h2>
      </div>
      <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-4 gap-5">
        {STEPS.map((s, i) => {
          const Icon = lucide[s.icon];
          return (
            <div
              key={s.n}
              className="relative p-7"
              style={{ background: BRAND.paperWarm, border: `1px solid ${BRAND.line}` }}
            >
              <div className="flex items-center gap-3">
                <div style={{ width: 38, height: 38, background: BRAND.accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 16 }}>
                  {s.n}
                </div>
                <Icon size={22} style={{ color: BRAND.accentHover }} />
              </div>
              <h3 className="mt-5" style={{ fontSize: 22, fontWeight: 700, color: BRAND.ink, lineHeight: 1.2 }}>{s.t}</h3>
              {!compact && (
                <p className="mt-3" style={{ color: BRAND.muted, fontSize: 14.5, lineHeight: 1.65 }}>{s.d}</p>
              )}
              {i < STEPS.length - 1 && (
                <lucide.ArrowRight size={20} className="hidden xl:block" style={{ position: 'absolute', right: -18, top: '50%', transform: 'translateY(-50%)', color: BRAND.accent, background: BRAND.paper, padding: 2, borderRadius: 999 }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

// ---------- Voordelen ----------
const Voordelen = () => {
  const items = [
    { icon: 'MapPin',       title: 'Lokale Expert',     body: 'Geboren en getogen in Roosendaal — wij kennen elke route, elke afslag, elke verkeersluwe tijd in West-Brabant.' },
    { icon: 'Clock3',       title: 'Snel & Stipt',      body: 'Duidelijke ophaal- en leverwindows. Bij ons is "op tijd" geen belofte maar een standaard.' },
    { icon: 'Sparkles',     title: 'Modern Wagenpark',  body: 'Jong, schoon en goed onderhouden. Uw lading verdient een vervoermiddel dat net zo representatief is als uw merk.' },
    { icon: 'ShieldCheck',  title: '100% Verzekerd',    body: 'Volledig CMR- en transportverzekerd vervoer. Rust in de wetenschap dat alles is afgedekt.' },
  ];
  return (
    <section id="voordelen" className="relative" style={{ background: '#1a1a1a', color: '#fff' }}>
      <div className="relative max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="max-w-3xl">
          <SectionLabel light>Onze Voordelen</SectionLabel>
          <h2 className="mt-5" style={{ fontSize: 'clamp(32px, 4.2vw, 52px)', lineHeight: 1.15, fontWeight: 700 }}>
            Waarom bedrijven kiezen voor ADV Transport.
          </h2>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-4">
          {items.map((it, i) => {
            const Icon = lucide[it.icon];
            return (
              <div
                key={it.title}
                className="p-7 md:p-8"
                style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.16)` }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="flex items-center justify-center flex-shrink-0"
                    style={{ width: 50, height: 50, background: 'rgba(255,255,255,0.08)', border: `1px solid rgba(255,255,255,0.16)` }}
                  >
                    <Icon size={22} strokeWidth={2} style={{ color: BRAND.accent }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: BRAND.accent, fontWeight: 700 }}>{`0${i + 1}`}</div>
                    <h3 className="mt-1" style={{ fontSize: 26, fontWeight: 700, color: '#fff', lineHeight: 1.15 }}>{it.title}</h3>
                    <p className="mt-3" style={{ color: 'rgba(255,255,255,0.82)', fontSize: 15, lineHeight: 1.7, maxWidth: 440 }}>{it.body}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ---------- Over Ons ----------
const OverOnsIntro = () => (
  <section id="over-ons" style={{ background: BRAND.paperWarm }}>
    <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-28">
      <div className="grid md:grid-cols-12 gap-10 md:gap-12 items-center">
        <div className="md:col-span-5">
          <div
            className="relative overflow-hidden"
            style={{
              aspectRatio: '4/5',
              background: '#fff',
              border: `1px solid ${BRAND.line}`,
              borderRadius: 6,
              boxShadow: '0 22px 40px -30px rgba(0,0,0,0.35)',
            }}
          >
            <img
              src="assets/ADV%20Bus.png"
              alt="ADV Transport bestelbus"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
            />
          </div>
        </div>
        <div className="md:col-span-7">
          <SectionLabel>Over ons</SectionLabel>
          <h2 className="mt-5" style={{ fontSize: 'clamp(30px, 4vw, 48px)', color: BRAND.ink, lineHeight: 1.15, fontWeight: 700 }}>
            Betrouwbaar koeriersbedrijf met 8+ jaar ervaring.
          </h2>
          <p className="mt-5 max-w-xl" style={{ color: '#555', fontSize: 17, lineHeight: 1.7 }}>
            Al meer dan 8 jaar verzorgt ADV Transport koeriers- en transportdiensten door heel
            Nederland en de Benelux. Persoonlijke service, stipte levering en transparante
            communicatie staan centraal bij elke rit.
          </p>
          <ul className="mt-6 space-y-2.5 max-w-xl">
            {[
              '8+ jaar ervaring in koerierstransport',
              'Persoonlijke planning en vaste chauffeurs',
              'Duidelijke communicatie en bevestiging bij levering',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5" style={{ color: BRAND.ink, fontSize: 15 }}>
                <lucide.CheckCircle2 size={18} strokeWidth={2.4} style={{ color: BRAND.accentHover, marginTop: 2, flexShrink: 0 }} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3" style={{ borderTop: `1px solid ${BRAND.line}`, paddingTop: 12 }}>
            <span style={{ fontSize: 12.5, color: BRAND.accentHover, fontWeight: 700 }}>KvK geregistreerd</span>
            <span style={{ fontSize: 12.5, color: BRAND.muted }}>·</span>
            <span style={{ fontSize: 12.5, color: BRAND.ink, fontWeight: 600 }}>CMR-verzekerd</span>
            <span style={{ fontSize: 12.5, color: BRAND.muted }}>·</span>
            <span style={{ fontSize: 12.5, color: BRAND.ink, fontWeight: 600 }}>24/7 bereikbaar</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Tijdlijn = () => {
  const events = [
    { year: '2017', t: 'Oprichting', d: 'ADV Transport gestart in Roosendaal met een focus op spoedritten in West-Brabant.' },
    { year: '2019', t: 'Eerste internationale routes', d: 'Uitbreiding met geplande wekelijkse ritten naar België en Duitsland.' },
    { year: '2021', t: 'Wagenpark uitgebreid', d: 'Investering in nieuwe bedrijfsbussen — klein, middel en groot — voor flexibele inzet.' },
    { year: '2024', t: 'Bus Verhuur gelanceerd', d: 'Eigen verhuurservice opgezet voor bedrijven die tijdelijk extra laadruimte nodig hebben.' },
    { year: 'Nu',   t: 'Servicegebied: Benelux', d: 'Dagelijks actief in Nederland en de Benelux, met groeiend Europees netwerk.' },
  ];
  return (
    <section style={{ background: BRAND.paper, borderTop: `1px solid ${BRAND.line}` }}>
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <SectionLabel>Onze Tijdlijn</SectionLabel>
        <h2 className="mt-5" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', color: BRAND.ink, lineHeight: 1.15, fontWeight: 700 }}>
          Acht jaar onderweg.
        </h2>
        <ol className="mt-10 relative" style={{ borderLeft: `2px solid ${BRAND.line}` }}>
          {events.map((e) => (
            <li key={e.year} className="pl-6 pb-8 relative">
              <span aria-hidden style={{
                position: 'absolute', left: -8, top: 4,
                width: 14, height: 14, borderRadius: '50%',
                background: BRAND.accent, border: '3px solid #fff',
                boxShadow: '0 0 0 1px ' + BRAND.line,
              }}/>
              <div style={{ fontSize: 13, color: BRAND.accentHover, fontWeight: 700, letterSpacing: '0.08em' }}>{e.year}</div>
              <h3 className="mt-1" style={{ fontSize: 22, fontWeight: 700, color: BRAND.ink }}>{e.t}</h3>
              <p className="mt-2 max-w-2xl" style={{ color: BRAND.muted, fontSize: 15.5, lineHeight: 1.7 }}>{e.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const Waarden = () => {
  const items = [
    { icon: 'Handshake', t: 'Persoonlijk', d: 'Geen call-center. U spreekt altijd een vaste contactpersoon die uw zending kent.' },
    { icon: 'Clock3',    t: 'Stipt',       d: 'Beloofde ophaal- en levervensters zijn voor ons een harde verplichting.' },
    { icon: 'Lock',      t: 'Vertrouwd',   d: 'CMR-verzekering, vaste chauffeurs, NDA waar nodig — uw lading is in veilige handen.' },
  ];
  return (
    <section style={{ background: BRAND.paperWarm }}>
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <SectionLabel>Onze Waarden</SectionLabel>
        <h2 className="mt-5" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', color: BRAND.ink, lineHeight: 1.15, fontWeight: 700 }}>
          Wat ons drijft, elke dag.
        </h2>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {items.map((it) => {
            const Icon = lucide[it.icon] || lucide.Star;
            return (
              <div key={it.t} className="p-7" style={{ background: '#fff', border: `1px solid ${BRAND.line}` }}>
                <Icon size={26} style={{ color: BRAND.accentHover }} />
                <h3 className="mt-4" style={{ fontSize: 22, fontWeight: 700, color: BRAND.ink }}>{it.t}</h3>
                <p className="mt-2" style={{ color: BRAND.muted, fontSize: 15, lineHeight: 1.7 }}>{it.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ---------- Trust Signals (reviews only — no fake logos) ----------
const TrustSignals = () => {
  const reviews = [
    { name: 'S. Jansen',  stars: '★★★★★', quote: 'Snel en netjes geleverd, goede communicatie van begin tot eind.' },
    { name: 'M. de Vries',stars: '★★★★★', quote: 'Altijd op tijd en professioneel contact — vaste partner inmiddels.' },
    { name: 'L. Peters',  stars: '★★★★★', quote: 'Betrouwbare partner voor onze spoedzendingen, ook \'s avonds bereikbaar.' },
  ];
  return (
    <section id="vertrouwd" style={{ background: BRAND.paper, borderTop: `1px solid ${BRAND.line}` }}>
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <SectionLabel>Wat klanten zeggen</SectionLabel>
        <h2 className="mt-5" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', color: BRAND.ink, lineHeight: 1.15, fontWeight: 700 }}>
          1.200+ zendingen, 98% op tijd.
        </h2>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div key={r.name} style={{ border: `1px solid ${BRAND.line}`, background: BRAND.paperWarm, padding: 20 }}>
              <div style={{ fontSize: 16, color: BRAND.accent }}>{r.stars}</div>
              <p className="mt-3" style={{ fontSize: 15, color: BRAND.ink, lineHeight: 1.65 }}>"{r.quote}"</p>
              <div className="mt-4" style={{ fontSize: 13, color: BRAND.muted, fontWeight: 600 }}>— {r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Regio ----------
const Regio = () => {
  const cities = [
    { name: 'Roosendaal', hq: true, x: 50, y: 50 },
    { name: 'Bergen op Zoom', x: 30, y: 58 },
    { name: 'Breda', x: 72, y: 38 },
    { name: 'Etten-Leur', x: 62, y: 46 },
    { name: 'Oudenbosch', x: 52, y: 34 },
    { name: 'Zevenbergen', x: 68, y: 22 },
    { name: 'Steenbergen', x: 36, y: 40 },
    { name: 'Rucphen', x: 56, y: 64 },
    { name: 'Antwerpen', x: 24, y: 82 },
  ];
  return (
    <section id="regio" className="relative overflow-hidden" style={{ background: BRAND.paperWarm }}>
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <SectionLabel>Regio Roosendaal</SectionLabel>
            <h2 className="mt-5" style={{ fontSize: 'clamp(32px, 4.2vw, 52px)', color: BRAND.ink, lineHeight: 1.15, fontWeight: 700 }}>
              Wij kennen de regio.
            </h2>
            <p className="mt-6" style={{ color: BRAND.muted, fontSize: 17, lineHeight: 1.7 }}>
              Vanuit Roosendaal bedienen wij omliggende plaatsen snel en efficiënt. Onze chauffeurs
              rijden dagelijks door West-Brabant en over de grens — geen route is onbekend terrein.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                ['45+', 'Actieve routes/week'],
                ['< 30 min', 'Ophaal binnen regio'],
                ['3 landen', 'Europees netwerk'],
                ['8 jaar', 'Lokale ervaring'],
              ].map(([n, l]) => (
                <div key={l} style={{ borderTop: `2px solid ${BRAND.accent}` }} className="pt-4">
                  <div style={{ fontSize: 36, color: BRAND.ink, fontWeight: 700, lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 6, fontWeight: 600 }}>{l}</div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <GoldButton href="contact.html" icon={lucide.ArrowRight}>Plan een rit uit uw regio</GoldButton>
            </div>
          </div>

          <div className="md:col-span-7">
            <div
              className="relative"
              style={{
                aspectRatio: '5/4',
                background: '#fff',
                border: `1px solid ${BRAND.line}`,
                overflow: 'hidden',
                boxShadow: '0 16px 34px -24px rgba(0,0,0,0.25)',
              }}
            >
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                <defs>
                  <pattern id="dotsRegio" width="2.2" height="2.2" patternUnits="userSpaceOnUse">
                    <circle cx="1.1" cy="1.1" r="0.22" fill={BRAND.ink} opacity="0.15"/>
                  </pattern>
                  <radialGradient id="hubRegio" cx="0.5" cy="0.5" r="0.55">
                    <stop offset="0%" stopColor={BRAND.accent} stopOpacity="0.20"/>
                    <stop offset="100%" stopColor={BRAND.accent} stopOpacity="0"/>
                  </radialGradient>
                </defs>
                <rect width="100" height="100" fill="url(#dotsRegio)"/>
                <path d="M 0 60 Q 30 50 50 55 T 100 50" stroke={BRAND.ink} strokeWidth="0.25" fill="none" opacity="0.22"/>
                <path d="M 0 75 Q 25 80 50 72 T 100 78" stroke={BRAND.ink} strokeWidth="0.2"  fill="none" opacity="0.18"/>
                <path d="M 50 0 Q 45 30 50 50 Q 55 75 40 100" stroke={BRAND.ink} strokeWidth="0.2" fill="none" opacity="0.16"/>
                <circle cx="50" cy="50" r="28" fill="url(#hubRegio)"/>
                {cities.filter(c => !c.hq).map(c => (
                  <line key={`line-${c.name}`} x1="50" y1="50" x2={c.x} y2={c.y} stroke={BRAND.accent} strokeWidth="0.2" strokeDasharray="0.7 0.7" opacity="0.6"/>
                ))}
              </svg>

              {cities.map((c) => (
                <div key={c.name} className="absolute" style={{ left: `${c.x}%`, top: `${c.y}%`, transform: 'translate(-50%, -50%)' }}>
                  <div className="relative flex items-center gap-2">
                    <span className="relative flex items-center justify-center" style={{ width: c.hq ? 18 : 10, height: c.hq ? 18 : 10 }}>
                      <span
                        className="relative rounded-full"
                        style={{
                          width: c.hq ? 14 : 8,
                          height: c.hq ? 14 : 8,
                          background: c.hq ? BRAND.accent : BRAND.ink,
                          border: c.hq ? `2px solid #fff` : `1.5px solid #fff`,
                          boxShadow: c.hq ? `0 0 0 4px ${BRAND.accent}33` : '0 0 0 2px rgba(0,0,0,0.05)',
                        }}
                      />
                    </span>
                    <span style={{
                      fontSize: c.hq ? 12 : 11,
                      fontWeight: c.hq ? 800 : 600,
                      color: BRAND.ink,
                      letterSpacing: c.hq ? '0.06em' : '0.02em',
                      textTransform: c.hq ? 'uppercase' : 'none',
                      whiteSpace: 'nowrap',
                      background: 'rgba(255,255,255,0.9)',
                      padding: '2px 6px',
                    }}>
                      {c.name}{c.hq && ' · HQ'}
                    </span>
                  </div>
                </div>
              ))}

              <div className="absolute bottom-4 left-4 flex items-center gap-4 px-4 py-3" style={{ background: '#fff', border: `1px solid ${BRAND.line}` }}>
                <div className="flex items-center gap-2" style={{ fontSize: 11, color: BRAND.ink, fontWeight: 600 }}>
                  <span className="rounded-full" style={{ width: 10, height: 10, background: BRAND.accent }}></span>
                  Hoofdkantoor
                </div>
                <div className="flex items-center gap-2" style={{ fontSize: 11, color: BRAND.ink, fontWeight: 600 }}>
                  <span className="rounded-full" style={{ width: 8, height: 8, background: BRAND.ink }}></span>
                  Servicegebied
                </div>
              </div>

              <div className="absolute top-4 right-4 px-3 py-2" style={{ background: BRAND.accent, color: '#fff', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 800 }}>
                West-Brabant
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const RegioCities = () => {
  const groups = [
    { title: 'Direct rondom Roosendaal', cities: ['Roosendaal', 'Etten-Leur', 'Oudenbosch', 'Rucphen', 'Hoeven', 'Bosschenhoofd'] },
    { title: 'West-Brabant', cities: ['Bergen op Zoom', 'Steenbergen', 'Breda', 'Zevenbergen', 'Halsteren', 'Wouw'] },
    { title: 'Verder in NL & België', cities: ['Antwerpen', 'Tilburg', 'Dordrecht', 'Rotterdam', 'Eindhoven', 'Den Bosch'] },
  ];
  return (
    <section style={{ background: BRAND.paper, borderTop: `1px solid ${BRAND.line}` }}>
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <SectionLabel>Dekkingsplaatsen</SectionLabel>
        <h2 className="mt-5" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', color: BRAND.ink, lineHeight: 1.15, fontWeight: 700 }}>
          Waar wij rijden.
        </h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {groups.map((g) => (
            <div key={g.title} className="p-6" style={{ background: BRAND.paperWarm, border: `1px solid ${BRAND.line}` }}>
              <div style={{ fontSize: 12, color: BRAND.accentHover, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{g.title}</div>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {g.cities.map((c) => (
                  <li key={c} className="flex items-center gap-2" style={{ fontSize: 14, color: BRAND.ink }}>
                    <lucide.MapPin size={14} style={{ color: BRAND.accentHover }} />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8" style={{ color: BRAND.muted, fontSize: 14.5 }}>
          Staat uw locatie er niet bij? <a href="contact.html" style={{ color: BRAND.accentHover, fontWeight: 600 }}>Neem contact op</a> — we rijden naar elk adres in de Benelux.
        </p>
      </div>
    </section>
  );
};

// ---------- FAQ (services page) ----------
const FAQ_ITEMS = [
  { q: 'Hoe snel kunnen jullie een spoedrit oppakken?',     a: 'Bij een spoedrit zijn wij doorgaans binnen 30 minuten onderweg vanuit Roosendaal. Bel direct voor de snelste opvolging.' },
  { q: 'Is de zending verzekerd tijdens transport?',         a: 'Ja. Al ons vervoer is CMR-verzekerd en onze chauffeurs zijn aanvullend transportverzekerd. Voor hoogwaardige zendingen kunnen we extra dekking afsluiten.' },
  { q: 'Wat zijn de kosten?',                                a: 'De prijs hangt af van afstand, gewicht, urgentie en het type voertuig. Vraag een offerte aan en u krijgt doorgaans binnen het uur een transparant kostenplaatje.' },
  { q: 'Rijden jullie ook in het weekend en \'s nachts?',    a: 'Ja. Wij zijn 24/7 inzetbaar, ook in weekends en op feestdagen, voor spoedritten.' },
  { q: 'Kan ik een vaste route afspreken?',                  a: 'Zeker. Voor wekelijkse of dagelijkse routes maken we vaste afspraken met vaste chauffeurs en gunstige tarieven.' },
  { q: 'Hoe ontvang ik bevestiging van levering?',           a: 'Standaard via foto- of handtekeningbevestiging, plus een korte e-mail of WhatsApp na succesvolle levering.' },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" style={{ background: BRAND.paperWarm, borderTop: `1px solid ${BRAND.line}` }}>
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="mt-5" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', color: BRAND.ink, lineHeight: 1.15, fontWeight: 700 }}>
              Veelgestelde vragen.
            </h2>
            <p className="mt-5" style={{ color: BRAND.muted, fontSize: 16, lineHeight: 1.7 }}>
              Staat uw vraag er niet bij? <a href="contact.html" style={{ color: BRAND.accentHover, fontWeight: 600 }}>Stuur ons een bericht</a>.
            </p>
          </div>
          <div className="md:col-span-8">
            <ul style={{ borderTop: `1px solid ${BRAND.line}` }}>
              {FAQ_ITEMS.map((it, i) => {
                const isOpen = open === i;
                return (
                  <li key={it.q} style={{ borderBottom: `1px solid ${BRAND.line}` }}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="w-full flex items-center justify-between gap-4 py-5 text-left"
                      style={{ background: 'transparent', color: BRAND.ink, fontSize: 17, fontWeight: 600 }}
                    >
                      <span>{it.q}</span>
                      <lucide.Plus
                        size={18}
                        style={{
                          color: BRAND.accentHover,
                          transition: 'transform .2s',
                          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5" style={{ color: BRAND.muted, fontSize: 15.5, lineHeight: 1.75, maxWidth: 680 }}>
                        {it.a}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

// ---------- Offerte form ----------
const fieldWrap = { display: 'block', fontSize: 12, color: BRAND.accentHover, fontWeight: 700, marginBottom: 8, letterSpacing: '0.04em', textTransform: 'uppercase' };
const fieldInput = {
  width: '100%',
  padding: '14px 0',
  border: 'none',
  borderBottom: `2px solid ${BRAND.line}`,
  background: 'transparent',
  color: BRAND.ink,
  fontSize: 16,
  outline: 'none',
  transition: 'border-color .2s',
};
const Field = ({ label, required, value, onChange, placeholder, type = 'text' }) => (
  <label className="block">
    <span style={fieldWrap}>{label}{required && <span style={{ color: BRAND.accentHover }}> *</span>}</span>
    <input
      type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
      style={fieldInput}
      onFocus={(e) => (e.currentTarget.style.borderBottomColor = BRAND.accent)}
      onBlur={(e) => (e.currentTarget.style.borderBottomColor = BRAND.line)}
    />
  </label>
);
const SelectField = ({ label, value, onChange, options }) => (
  <label className="block">
    <span style={fieldWrap}>{label}</span>
    <div className="relative">
      <select value={value} onChange={onChange} style={{ ...fieldInput, appearance: 'none', paddingRight: 30 }}>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <lucide.ChevronDown size={16} style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', color: BRAND.accentHover, pointerEvents: 'none' }}/>
    </div>
  </label>
);
const TextAreaField = ({ label, value, onChange, placeholder }) => (
  <label className="block">
    <span style={fieldWrap}>{label}</span>
    <textarea
      rows={4} value={value} onChange={onChange} placeholder={placeholder}
      style={{ ...fieldInput, resize: 'vertical', minHeight: 100 }}
      onFocus={(e) => (e.currentTarget.style.borderBottomColor = BRAND.accent)}
      onBlur={(e) => (e.currentTarget.style.borderBottomColor = BRAND.line)}
    />
  </label>
);

const Offerte = () => {
  const [form, setForm] = useState({ naam: '', bedrijf: '', telefoon: '', email: '', dienst: 'Spoedkoerier', beschrijving: '' });
  const [sent, setSent] = useState(false);
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <section id="offerte" className="relative" style={{ background: BRAND.paper, color: BRAND.ink }}>
      <div className="relative max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <SectionLabel>Offerte Aanvragen</SectionLabel>
            <h2 className="mt-5" style={{ fontSize: 'clamp(32px, 4.2vw, 52px)', lineHeight: 1.15, fontWeight: 700 }}>
              Vertel ons wat u nodig heeft.
            </h2>
            <p className="mt-6" style={{ color: BRAND.muted, fontSize: 17, lineHeight: 1.75, maxWidth: 420 }}>
              Laat uw gegevens achter en u ontvangt doorgaans binnen het uur een
              persoonlijke offerte op maat. Voor spoed belt u ons direct.
            </p>

            <div className="mt-10 space-y-5">
              {[
                [lucide.Phone, 'Direct contact', `${CONTACT.phonePrimaryDisplay} · ${CONTACT.phoneSecondaryDisplay}`],
                [lucide.Mail, 'E-mail', CONTACT.email],
                [lucide.MapPin, 'Vestiging', 'Roosendaal, Nederland'],
                [lucide.Clock3, 'Openingstijden', '24/7 bereikbaar voor spoed · ma–vr 08:00–18:00 kantoor'],
              ].map(([Icon, label, val]) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="flex items-center justify-center flex-shrink-0" style={{ width: 42, height: 42, background: '#fff', border: `1px solid ${BRAND.line}` }}>
                    <Icon size={18} strokeWidth={2} style={{ color: BRAND.accentHover }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: BRAND.accentHover, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{label}</div>
                    <div style={{ fontSize: 16, color: BRAND.ink, marginTop: 2 }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-7">
            <div
              className="p-8 md:p-12"
              style={{ background: '#fff', color: BRAND.ink, boxShadow: '0 20px 45px -30px rgba(0,0,0,0.35)', border: `1px solid ${BRAND.line}` }}
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div className="flex items-center justify-center" style={{ width: 72, height: 72, background: BRAND.accent, border: `1px solid ${BRAND.accentHover}` }}>
                    <lucide.Check size={32} strokeWidth={2.6} style={{ color: '#fff' }} />
                  </div>
                  <h3 className="mt-6" style={{ fontSize: 32, fontWeight: 700 }}>Dank u wel, {form.naam || 'partner'}.</h3>
                  <p className="mt-3" style={{ color: BRAND.muted, fontSize: 16, maxWidth: 420 }}>
                    Wij hebben uw aanvraag ontvangen en nemen doorgaans binnen een uur contact met u op.
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <Field label="Uw naam" required value={form.naam} onChange={update('naam')} placeholder="Jan Jansen" />
                    <Field label="Bedrijfsnaam" value={form.bedrijf} onChange={update('bedrijf')} placeholder="Optioneel" />
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <Field label="Telefoon" required type="tel" value={form.telefoon} onChange={update('telefoon')} placeholder="+31 6 12 34 56 78" />
                    <Field label="E-mail" required type="email" value={form.email} onChange={update('email')} placeholder="u@voorbeeld.nl" />
                  </div>
                  <SelectField label="Type dienst" value={form.dienst} onChange={update('dienst')} options={['Spoedkoerier', 'Buitenland Koerier', 'Bus Verhuur', 'Normale Diensten', 'Overig']} />
                  <TextAreaField label="Omschrijving" value={form.beschrijving} onChange={update('beschrijving')} placeholder="Ophaaladres, leveradres, afmetingen en gewenste tijd..." />

                  <div className="flex items-center justify-between pt-4 flex-wrap gap-4">
                    <div className="flex items-center gap-2" style={{ color: BRAND.muted, fontSize: 13 }}>
                      <lucide.Lock size={14} strokeWidth={2} />
                      Uw gegevens zijn veilig bij ons.
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-3 px-8 py-4 transition-all hover:-translate-y-0.5"
                      style={{
                        background: BRAND.action,
                        color: '#fff',
                        fontSize: 15, fontWeight: 700,
                        boxShadow: '0 10px 30px -12px rgba(0,0,0,0.35), inset 0 -3px 0 rgba(0,0,0,0.18)',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = BRAND.actionHover)}
                      onMouseLeave={(e) => (e.currentTarget.style.background = BRAND.action)}
                    >
                      Verstuur aanvraag
                      <lucide.ArrowRight size={16} strokeWidth={2.6}/>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ---------- Big CTA strip ----------
const CTAStrip = () => (
  <section style={{ background: BRAND.ink, color: '#fff' }}>
    <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-14 md:py-16 grid md:grid-cols-12 gap-8 items-center">
      <div className="md:col-span-8">
        <h2 style={{ fontSize: 'clamp(26px, 3vw, 38px)', lineHeight: 1.15, fontWeight: 700 }}>
          Klaar om uw zending in vertrouwde handen te leggen?
        </h2>
        <p className="mt-3" style={{ color: 'rgba(255,255,255,0.78)', fontSize: 16, lineHeight: 1.65, maxWidth: 620 }}>
          Vraag een offerte aan of bel direct voor een spoedrit. We denken met u mee.
        </p>
      </div>
      <div className="md:col-span-4 flex md:justify-end flex-wrap gap-3">
        <GoldButton href="contact.html" icon={lucide.ArrowRight} tone="gold">Offerte aanvragen</GoldButton>
        <GoldButton href={CONTACT.phonePrimaryTel} variant="ghost" icon={lucide.PhoneCall} tone="light">Bel direct</GoldButton>
      </div>
    </div>
  </section>
);

// ---------- Footer ----------
const Footer = () => (
  <footer style={{ background: '#fff', color: BRAND.ink, borderTop: `1px solid ${BRAND.line}` }}>
    <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-14">
      <div className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <Logo size={62}/>
          <p className="mt-4 max-w-md" style={{ color: BRAND.muted, fontSize: 15, lineHeight: 1.7 }}>
            Koerier- en transportdiensten vanuit West-Brabant. Persoonlijk contact, snelle opvolging en duidelijke afspraken.
          </p>
        </div>
        <div className="md:col-span-3">
          <div style={{ fontSize: 12, color: BRAND.accentHover, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Pagina's</div>
          <ul className="mt-3 space-y-2" style={{ color: BRAND.ink, fontSize: 15 }}>
            {PAGES.map((p) => (
              <li key={p.id}><a href={p.href} className="hover:underline" style={{ color: BRAND.ink }}>{p.label}</a></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <div style={{ fontSize: 12, color: BRAND.accentHover, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Contact</div>
          <ul className="mt-3 space-y-2" style={{ color: BRAND.ink, fontSize: 15 }}>
            <li><a href={CONTACT.phonePrimaryTel} style={{ color: BRAND.ink }}>{CONTACT.phonePrimaryDisplay}</a></li>
            <li><a href={CONTACT.phoneSecondaryTel} style={{ color: BRAND.ink }}>{CONTACT.phoneSecondaryDisplay}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} style={{ color: BRAND.ink }}>{CONTACT.email}</a></li>
            <li>Roosendaal, Nederland</li>
            <li>24/7 Bereikbaar voor spoed</li>
          </ul>
        </div>
      </div>

      <div className="mt-10 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4" style={{ borderTop: `1px solid ${BRAND.line}` }}>
        <div style={{ fontSize: 12, color: BRAND.muted }}>
          © 2026 ADV Transport · KvK 00000000 · BTW NL000000000B01
        </div>
        <div className="flex items-center gap-6" style={{ fontSize: 12, color: BRAND.muted }}>
          <a href="#" className="hover:text-black">Privacybeleid</a>
          <a href="#" className="hover:text-black">Algemene Voorwaarden</a>
          <a href="#" className="hover:text-black">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

// ---------- Floating mobile spoed pill + WhatsApp ----------
const SpoedPill = () => (
  <a
    href={CONTACT.phonePrimaryTel}
    aria-label="Bel direct voor spoed"
    className="md:hidden inline-flex items-center gap-2"
    style={{
      position: 'fixed', left: 16, bottom: 16, zIndex: 60,
      padding: '12px 16px', borderRadius: 999,
      background: URGENT_RED, color: '#fff',
      fontSize: 14, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
      boxShadow: '0 14px 28px -10px rgba(225,29,72,0.55), 0 0 0 4px rgba(225,29,72,0.15)',
    }}
  >
    <lucide.PhoneCall size={16} strokeWidth={2.6} />
    Spoed bellen
  </a>
);

const WhatsAppBubble = () => (
  <a
    href={WA_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat met ons via WhatsApp"
    className="inline-flex items-center justify-center"
    style={{
      position: 'fixed', right: 16, bottom: 16, zIndex: 60,
      width: 56, height: 56, borderRadius: '50%',
      background: '#25D366', color: '#fff',
      boxShadow: '0 10px 24px -8px rgba(0,0,0,0.35)',
      transition: 'background 0.2s, transform 0.2s',
    }}
    onMouseEnter={(e) => { e.currentTarget.style.background = '#1DA851'; e.currentTarget.style.transform = 'scale(1.04)'; }}
    onMouseLeave={(e) => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.transform = 'scale(1)'; }}
  >
    <svg viewBox="0 0 32 32" width="28" height="28" fill="#fff" aria-hidden="true">
      <path d="M19.11 17.28c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47l-.52-.01c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27 0 1.34.98 2.63 1.12 2.81.14.18 1.93 2.95 4.68 4.13.65.28 1.16.45 1.56.57.65.21 1.25.18 1.72.11.52-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32zM16.02 5.33c-5.89 0-10.67 4.78-10.67 10.67 0 1.88.49 3.72 1.43 5.34L5.33 26.67l5.45-1.42a10.62 10.62 0 0 0 5.24 1.38h.01c5.88 0 10.67-4.78 10.67-10.67 0-2.85-1.11-5.53-3.13-7.55a10.6 10.6 0 0 0-7.55-3.08zm0 19.55h-.01a8.87 8.87 0 0 1-4.52-1.24l-.32-.19-3.24.85.86-3.16-.21-.33a8.86 8.86 0 0 1-1.36-4.72c0-4.9 3.99-8.88 8.89-8.88 2.37 0 4.6.92 6.28 2.6a8.84 8.84 0 0 1 2.6 6.28c0 4.9-3.99 8.89-8.87 8.89z"/>
    </svg>
  </a>
);

// ---------- Page layouts ----------
const Page = ({ current, children }) => (
  <div style={{ background: BRAND.paper, color: BRAND.ink, fontFamily: 'Inter, system-ui, sans-serif' }}>
    <Header current={current} />
    {children}
    <Footer />
    <SpoedPill />
    <WhatsAppBubble />
  </div>
);

const HomePage = () => (
  <Page current="home">
    <Hero />
    <DienstenGrid intro />
    <Werkwijze compact />
    <TrustSignals />
    <CTAStrip />
  </Page>
);

const DienstenPage = () => (
  <Page current="diensten">
    <PageHero
      eyebrow="Onze Diensten"
      title="Praktische oplossingen voor elke zending."
      subtitle="Van spoedritten binnen de regio tot Europese routes en flexibele busverhuur — vier diensten, één aanspreekpunt."
      breadcrumb={[{ label: 'Home', href: 'index.html' }, { label: 'Diensten' }]}
    />
    <DienstenGrid expanded />
    <FAQ />
    <CTAStrip />
  </Page>
);

const OverOnsPage = () => (
  <Page current="over-ons">
    <PageHero
      eyebrow="Over Ons"
      title="Betrouwbaar koeriersbedrijf met 8+ jaar ervaring."
      subtitle="ADV Transport is een Roosendaals familiebedrijf met focus op persoonlijke service, stipte levering en transparante communicatie."
      breadcrumb={[{ label: 'Home', href: 'index.html' }, { label: 'Over Ons' }]}
    />
    <OverOnsIntro />
    <Waarden />
    <Tijdlijn />
    <Voordelen />
    <CTAStrip />
  </Page>
);

const WerkwijzePage = () => (
  <Page current="werkwijze">
    <PageHero
      eyebrow="Werkwijze"
      title="Van eerste aanvraag tot bevestigde levering."
      subtitle="Vier heldere stappen — zonder verrassingen achteraf. U weet vooraf wat u krijgt, wanneer en voor welke prijs."
      breadcrumb={[{ label: 'Home', href: 'index.html' }, { label: 'Werkwijze' }]}
    />
    <Werkwijze />
    <FAQ />
    <CTAStrip />
  </Page>
);

const RegioPage = () => (
  <Page current="regio">
    <PageHero
      eyebrow="Servicegebied"
      title="Vanuit Roosendaal door heel de Benelux."
      subtitle="Dagelijks actief in West-Brabant en omliggende regio's, met geplande routes door Nederland, België en de buurlanden."
      breadcrumb={[{ label: 'Home', href: 'index.html' }, { label: 'Regio' }]}
    />
    <Regio />
    <RegioCities />
    <CTAStrip />
  </Page>
);

const ContactPage = () => (
  <Page current="contact">
    <PageHero
      eyebrow="Contact"
      title="Vertel ons wat u nodig heeft."
      subtitle="Doorgaans binnen het uur een persoonlijke offerte. Voor spoed belt u ons direct, 24/7."
      breadcrumb={[{ label: 'Home', href: 'index.html' }, { label: 'Contact' }]}
    />
    <Offerte />
  </Page>
);

const NotFoundPage = () => (
  <Page current={null}>
    <section style={{ background: BRAND.paperWarm }}>
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-28 text-center">
        <SectionLabel>404</SectionLabel>
        <h1 className="mt-5" style={{ fontSize: 'clamp(36px, 5vw, 60px)', lineHeight: 1.1, fontWeight: 700 }}>
          Pagina niet gevonden.
        </h1>
        <p className="mt-5" style={{ color: BRAND.muted, fontSize: 17 }}>De pagina die u zoekt bestaat niet of is verplaatst.</p>
        <div className="mt-8 inline-flex"><GoldButton href="index.html" icon={lucide.ArrowRight} tone="gold">Terug naar home</GoldButton></div>
      </div>
    </section>
  </Page>
);

// ---------- Router ----------
const PAGE_MAP = {
  'home':      HomePage,
  'diensten':  DienstenPage,
  'over-ons':  OverOnsPage,
  'werkwijze': WerkwijzePage,
  'regio':     RegioPage,
  'contact':   ContactPage,
};

const rootEl = document.getElementById('root');
const pageKey = rootEl && rootEl.dataset && rootEl.dataset.page ? rootEl.dataset.page : 'home';
const Selected = PAGE_MAP[pageKey] || NotFoundPage;

const root = ReactDOM.createRoot(rootEl);
root.render(<Selected />);
