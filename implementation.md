# Implementation Plan — Hero, Over Ons & Normale Diensten

## Doel
Drie gerichte UI-wijzigingen doorvoeren op de ADV Transport landingspagina, geïnspireerd door [top-koeriers.nl](https://www.top-koeriers.nl/) (helder, operationeel, betrouwbaar, zakelijk):

1. **Hero**: vervang de collage (hoofdbeeld + 2 placeholderkaarten) door **1 beeld rechts** van de tekst (`ADV Delivery driver`).
2. **Over Ons (nieuw blok)**: direct onder de hero, met **ADV Bus links** + tekst rechts (8+ jaar ervaring, betrouwbaar).
3. **Normale Diensten (nieuwe kaart)**: toegevoegd aan de `Onze Diensten` sectie met focus op dagelijkse/geplande leveringen.

## Scope & bestanden
- `d:/ADV-transport/components.jsx` — alle UI-wijzigingen (Hero, OverOns, Diensten).
- `d:/ADV-transport/implementation.md` — dit document.
- Assets (al aanwezig):
  - `assets/ADV Delivery driver.png` → `assets/ADV%20Delivery%20driver.png`
  - `assets/ADV Bus.png` → `assets/ADV%20Bus.png`

---

## 1) Hero — 1 beeld rechts van de tekst

### Wat te wijzigen
In component `Hero` (rechterkolom `md:col-span-5`) de bestaande collage (grid `grid-cols-5` met één hoofdkaart + 2 placeholderkaarten) vervangen door **één** beeldkaart met `assets/ADV Delivery driver.png`.

### Behouden
- Linkerkolom tekststructuur: eyebrow, H1, intro paragraaf, bullets, CTA's, trustregel, 3-stats cards.
- `BRAND.paperWarm` achtergrond van de sectie.
- Subtiele radial/linear gradient shape achter de tekst.

### JSX — vervang de inhoud van `div.md:col-span-5`

```jsx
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
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
        display: 'block',
      }}
    />
    <div style={{
      position: 'absolute',
      inset: '60% 0 0 0',
      background: 'linear-gradient(to top, rgba(0,0,0,0.32), rgba(0,0,0,0))',
      pointerEvents: 'none',
    }} />
    <div
      className="absolute bottom-4 left-4 px-4 py-2"
      style={{ background: BRAND.accent, color: '#fff', fontSize: 11.5, fontWeight: 700, letterSpacing: '0.04em' }}
    >
      Spoedkoerier in heel NL &amp; Benelux
    </div>
  </div>
</div>
```

### Opruimen
- Variabelen `mercedesSprinterImage`, `placeholderA`, `placeholderB`, state `imageFailed` kunnen vervallen als ze niet elders worden gebruikt.

---

## 2) Over Ons — nieuwe sectie onder Hero

### Plaatsing
In component `App` direct **onder `<Hero />` en boven `<Diensten />`**:

```jsx
<Hero />
<OverOns />
<Diensten />
```

### Nieuwe component `OverOns`
Toevoegen in `components.jsx` tussen `Hero` en `Diensten`.

```jsx
const OverOns = () => (
  <section id="over-ons" style={{ background: BRAND.paperWarm, borderTop: `1px solid ${BRAND.line}` }}>
    <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-24">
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
```

### Stijl
- Sectie-achtergrond `BRAND.paperWarm`, kaart wit met `BRAND.line` border + subtiele shadow.
- Gold accenten (icon, label) via `BRAND.accent` / `BRAND.accentHover`.
- Fully responsive: op mobiel stapelen kolommen.

---

## 3) Diensten — Normale Diensten kaart toevoegen

### Wat te wijzigen in `Diensten`
- Wijzig grid van `md:grid-cols-3` naar `md:grid-cols-2 xl:grid-cols-4` zodat 4 kaarten netjes naast elkaar passen op wide en 2x2 op medium.
- Voeg een 4e `ServiceCard` toe na `Bus Verhuur`.

### JSX — grid update

```jsx
<div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
  {/* Spoedkoerier */}
  {/* Buitenland Koerier */}
  {/* Bus Verhuur */}
  <ServiceCard
    index={4}
    icon={lucide.Package}
    tag="Regulier"
    title="Normale Diensten"
    description="Dagelijkse en geplande leveringen zonder spoedtoeslag. Ideaal voor bedrijven met vaste routes of terugkerende ritten binnen NL en de Benelux."
    bullets={['Dagelijkse en geplande ritten', 'Vaste tijdsvensters mogelijk']}
    cta="Bekijk mogelijkheden"
  />
</div>
```

### Stijl
- Consistent met bestaande `ServiceCard` (witte achtergrond, gold icon-accent, 2 bullets, CTA-link).

---

## Acceptatiecriteria
- Hero toont één beeldkaart rechts (`ADV Delivery driver`) zonder collage. Tekstkolom blijft identiek qua opbouw.
- Nieuwe `Over Ons` sectie staat direct onder de hero en boven `Onze Diensten`, met `ADV Bus` links en tekst + bullets rechts.
- `Onze Diensten` toont 4 kaarten (Spoedkoerier, Buitenland Koerier, Bus Verhuur, Normale Diensten) in een 2x2 grid op medium en 1x4 op wide.
- Pagina laadt foutloos (geen JSX/console errors) en is responsive op desktop, tablet en mobiel.
- Geen nieuwe linter-errors geïntroduceerd.

## Validatie
1. Open de site (`python -m http.server`) en controleer dat geen console errors verschijnen.
2. Verifieer visueel op breedtes: ≥1280px (wide), 768–1024px (tablet), <768px (mobiel).
3. Klik door CTA's en ankerlinks om te bevestigen dat navigatie werkt (`#diensten`, `#offerte`).
