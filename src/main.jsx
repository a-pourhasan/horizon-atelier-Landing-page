import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  Building2,
  Check,
  ChevronRight,
  CircleDot,
  DraftingCompass,
  Globe2,
  Layers3,
  Lightbulb,
  Mail,
  Menu,
  MoveRight,
  Palette,
  Ruler,
  Sparkles,
  X,
} from 'lucide-react';
import './styles.css';

const content = {
  en: {
    langLabel: 'English',
    nav: ['Work', 'Services', 'Process', 'Studio', 'Contact'],
    heroKicker: 'Interior design studio',
    heroTitle: 'Horizon Atelier',
    heroText:
      'We design atmospheric interiors where sculptural forms, precise materials, and quiet light become a complete living experience.',
    heroPrimary: 'Explore projects',
    heroSecondary: 'Book a consultation',
    metrics: [
      ['42', 'private and hospitality concepts'],
      ['12', 'cities represented in mood studies'],
      ['6', 'weeks to a complete concept book'],
    ],
    projectEyebrow: 'Selected render studies',
    projectTitle: 'Spaces shaped like composed light.',
    projectText:
      'Each project begins as an abstract spatial thesis, then becomes a practical interior system with custom finishes, furniture direction, lighting rhythm, and material logic.',
    projects: [
      {
        title: 'Solace Residence',
        type: 'Private apartment concept',
        location: 'Yerevan',
        image: '/assets/project-solace.png',
        alt: 'Warm rendered living room with curved seating and stone partitions',
      },
      {
        title: 'Nocturne Lounge',
        type: 'Boutique hospitality interior',
        location: 'Lisbon',
        image: '/assets/project-nocturne.png',
        alt: 'Moody lounge render with brass lighting and sculptural seating',
      },
      {
        title: 'Aperture Gallery',
        type: 'Cultural retail environment',
        location: 'Milan',
        image: '/assets/project-aperture.png',
        alt: 'Minimal gallery render with arched ceiling and furniture',
      },
    ],
    servicesEyebrow: 'What we design',
    servicesTitle:
      'Full concept-to-presentation interiors for ambitious spaces.',
    services: [
      {
        icon: Ruler,
        title: 'Spatial Strategy',
        text: 'Floor plans, flow logic, zoning, and the interior narrative that makes every room feel intentional.',
      },
      {
        icon: Palette,
        title: 'Material Direction',
        text: 'Stone, textile, wood, metal, and color systems selected as one coherent tactile language.',
      },
      {
        icon: Lightbulb,
        title: 'Lighting Atmosphere',
        text: 'Layered lighting scenes that make architecture, furniture, and art read with depth.',
      },
      {
        icon: Building2,
        title: 'Presentation Package',
        text: 'Portfolio-ready boards, visual direction, renders, and procurement notes for stakeholders.',
      },
    ],
    processEyebrow: 'Method',
    processTitle: 'A calm process for complex visual decisions.',
    process: [
      [
        '01',
        'Listen',
        'We map the use case, client identity, constraints, and emotional direction.',
      ],
      [
        '02',
        'Compose',
        'We build a spatial concept, palette, furniture language, and lighting plan.',
      ],
      [
        '03',
        'Render',
        'We create polished visual studies and a presentation kit ready to share.',
      ],
      [
        '04',
        'Refine',
        'We tighten the design into a clear, buildable, and memorable interior system.',
      ],
    ],
    studioTitle: 'A studio for interiors that feel collected, not decorated.',
    studioText:
      'Horizon Atelier works across residential, boutique hospitality, and cultural environments. Our visual language is abstract, but the deliverables are precise: every curve, material junction, and light source earns its place.',
    studioPoints: [
      'Custom visual identity and concept narrative',
      'Interior render direction and mood boards',
      'Furniture, art, and finish recommendations',
    ],
    ctaTitle: 'Ready to shape a memorable interior concept?',
    ctaText:
      'Send us a brief and we will respond with a curated first-step proposal.',
    ctaButton: 'Start the conversation',
    footer: 'Interiors, material systems, and atmospheric visual direction.',
  },
  hy: {
    langLabel: 'Հայերեն',
    nav: ['Նախագծեր', 'Ծառայություններ', 'Գործընթաց', 'Ստուդիա', 'Կապ'],
    heroKicker: 'ինտերիերի դիզայնի ստուդիա',
    heroTitle: 'Horizon Atelier',
    heroText:
      'Մենք ստեղծում ենք մթնոլորտային ինտերիերներ, որտեղ քանդակային ձեւերը, ճշգրիտ նյութերը եւ հանգիստ լույսը դառնում են ամբողջական փորձառություն։',
    heroPrimary: 'Դիտել նախագծերը',
    heroSecondary: 'Ամրագրել խորհրդատվություն',
    metrics: [
      ['42', 'բնակելի եւ հյուրանոցային կոնցեպտ'],
      ['12', 'քաղաք` mood study-ներում'],
      ['6', 'շաբաթ ամբողջական կոնցեպտ-փաթեթի համար'],
    ],
    projectEyebrow: 'Ընտրված ռենդեր-ուսումնասիրություններ',
    projectTitle: 'Տարածքներ, որոնք ձեւավորվում են լույսի կոմպոզիցիայով։',
    projectText:
      'Յուրաքանչյուր նախագիծ սկսվում է որպես տարածական գաղափար, ապա վերածվում է գործնական ինտերիերի համակարգի՝ ավարտական նյութերով, կահույքի ուղղությամբ, լուսավորության ռիթմով եւ նյութական տրամաբանությամբ։',
    projects: [
      {
        title: 'Solace Residence',
        type: 'Մասնավոր բնակարանի կոնցեպտ',
        location: 'Երեւան',
        image: '/assets/project-solace.png',
        alt: 'Տաք երանգներով հյուրասենյակի ռենդեր կոր բազմոցով եւ քարե բաժանումներով',
      },
      {
        title: 'Nocturne Lounge',
        type: 'Բուտիկ հյուրընկալության ինտերիեր',
        location: 'Լիսաբոն',
        image: '/assets/project-nocturne.png',
        alt: 'Մուգ lounge ռենդեր արույրե լույսերով եւ քանդակային նստարաններով',
      },
      {
        title: 'Aperture Gallery',
        type: 'Մշակութային retail միջավայր',
        location: 'Միլան',
        image: '/assets/project-aperture.png',
        alt: 'Մինիմալ պատկերասրահի ռենդեր կամարակապ առաստաղով եւ կահույքով',
      },
    ],
    servicesEyebrow: 'Ինչ ենք նախագծում',
    servicesTitle:
      'Ինտերիերներ՝ կոնցեպտից մինչեւ պրեզենտացիա, հավակնոտ տարածքների համար։',
    services: [
      {
        icon: Ruler,
        title: 'Տարածական ռազմավարություն',
        text: 'Հատակագծեր, շարժման տրամաբանություն, գոտեւորում եւ ինտերիերի պատմություն։',
      },
      {
        icon: Palette,
        title: 'Նյութերի ուղղություն',
        text: 'Քար, տեքստիլ, փայտ, մետաղ եւ գունային համակարգեր՝ մեկ ամբողջական շոշափելի լեզվով։',
      },
      {
        icon: Lightbulb,
        title: 'Լուսային մթնոլորտ',
        text: 'Շերտավորված լուսային սցենարներ, որոնք խորություն են տալիս ճարտարապետությանը եւ արվեստին։',
      },
      {
        icon: Building2,
        title: 'Պրեզենտացիոն փաթեթ',
        text: 'Պորտֆոլիոյին պատրաստ mood board-եր, վիզուալ ուղղություն, ռենդերներ եւ գնման նշումներ։',
      },
    ],
    processEyebrow: 'Մեթոդ',
    processTitle: 'Հանգիստ գործընթաց բարդ վիզուալ որոշումների համար։',
    process: [
      [
        '01',
        'Լսել',
        'Քարտեզագրում ենք նպատակները, ինքնությունը, սահմանափակումները եւ զգացողությունը։',
      ],
      [
        '02',
        'Կազմել',
        'Ստեղծում ենք տարածական կոնցեպտ, պալիտրա, կահույքի լեզու եւ լուսավորության պլան։',
      ],
      [
        '03',
        'Ռենդեր',
        'Պատրաստում ենք մշակված վիզուալ ուսումնասիրություններ եւ ներկայացման փաթեթ։',
      ],
      [
        '04',
        'Հստակեցնել',
        'Դիզայնը դարձնում ենք պարզ, իրագործելի եւ հիշվող ինտերիերի համակարգ։',
      ],
    ],
    studioTitle:
      'Ստուդիա ինտերիերների համար, որոնք հավաքված են, ոչ թե պարզապես զարդարված։',
    studioText:
      'Horizon Atelier-ը աշխատում է բնակելի, բուտիկ հյուրընկալության եւ մշակութային տարածքների հետ։ Մեր լեզուն աբստրակտ է, սակայն արդյունքները ճշգրիտ են. յուրաքանչյուր կոր, նյութական հանգույց եւ լույսի աղբյուր ունի իր պատճառը։',
    studioPoints: [
      'Անհատական վիզուալ ինքնություն եւ կոնցեպտի պատմություն',
      'Ինտերիերի ռենդերների ուղղություն եւ mood board-եր',
      'Կահույքի, արվեստի եւ ավարտական նյութերի առաջարկներ',
    ],
    ctaTitle: 'Պատրա՞ստ եք ձեւավորել հիշվող ինտերիերի կոնցեպտ։',
    ctaText:
      'Ուղարկեք մեզ brief, եւ մենք կպատասխանենք ընտրված առաջին քայլի առաջարկով։',
    ctaButton: 'Սկսել խոսակցությունը',
    footer:
      'ինտերիերներ, նյութական համակարգեր եւ մթնոլորտային վիզուալ ուղղություն։',
  },
};

function App() {
  const [lang, setLang] = useState('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[lang];
  const nextLang = lang === 'en' ? 'hy' : 'en';

  const navLinks = useMemo(
    () => [
      ['#work', t.nav[0]],
      ['#services', t.nav[1]],
      ['#process', t.nav[2]],
      ['#studio', t.nav[3]],
      ['#contact', t.nav[4]],
    ],
    [t.nav],
  );

  return (
    <div className="min-h-screen bg-linen text-ink">
      <Header
        lang={lang}
        nextLang={nextLang}
        navLinks={navLinks}
        menuOpen={menuOpen}
        setLang={setLang}
        setMenuOpen={setMenuOpen}
      />

      <main>
        <section className="relative isolate overflow-hidden">
          <img
            className="absolute inset-0 -z-20 h-full w-full object-cover"
            src="/assets/hero-interior.png"
            alt=""
            aria-hidden="true"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(21,21,19,0.86),rgba(21,21,19,0.54)_42%,rgba(21,21,19,0.18))]" />
          <div className="mx-auto grid min-h-[calc(100vh-56px)] max-w-7xl content-end px-5 pb-10 pt-28 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-14">
            <div className="max-w-3xl text-white">
              <div className="mb-5 inline-flex items-center gap-2 border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur">
                <CircleDot className="h-4 w-4 text-brass" />
                {t.heroKicker}
              </div>
              <h1 className="max-w-4xl font-display text-[clamp(4rem,9vw,9rem)] leading-[0.86] tracking-normal">
                {t.heroTitle}
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-xl">
                {t.heroText}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a className="btn-primary" href="#work">
                  {t.heroPrimary}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a className="btn-ghost" href="#contact">
                  {t.heroSecondary}
                  <MoveRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="mt-12 grid gap-3 self-end sm:grid-cols-3 lg:mt-0 lg:grid-cols-1 xl:grid-cols-3">
              {t.metrics.map(([value, label]) => (
                <div
                  className="border border-white/20 bg-white/10 p-4 text-white shadow-soft backdrop-blur-md"
                  key={label}
                >
                  <div className="font-display text-4xl">{value}</div>
                  <p className="mt-2 text-sm leading-5 text-white/70">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="section-pad bg-linen">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionIntro
              eyebrow={t.projectEyebrow}
              title={t.projectTitle}
              text={t.projectText}
            />
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {t.projects.map((project) => (
                <article
                  className="group overflow-hidden border border-ink/10 bg-white shadow-soft"
                  key={project.title}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-stone">
                    <img
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                      src={project.image}
                      alt={project.alt}
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-3xl leading-none">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-clay">
                          {project.location}
                        </p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-ink/50 transition group-hover:text-clay" />
                    </div>
                    <p className="mt-5 text-sm leading-6 text-graphite/70">
                      {project.type}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="services"
          className="section-pad relative overflow-hidden bg-ink text-white"
        >
          <img
            className="absolute inset-0 h-full w-full object-cover opacity-40"
            src="/assets/services-background.png"
            alt=""
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(21,21,19,0.92),rgba(21,21,19,0.74)_46%,rgba(21,21,19,0.58))]" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <SectionIntro
              eyebrow={t.servicesEyebrow}
              title={t.servicesTitle}
              dark
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {t.services.map(({ icon: Icon, title, text }) => (
                <article
                  className="border border-white/10 bg-white/[0.06] p-6"
                  key={title}
                >
                  <div className="flex h-11 w-11 items-center justify-center bg-brass text-ink">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-7 text-xl font-semibold">{title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/60">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="process"
          className="section-pad relative overflow-hidden bg-stone/70"
        >
          <img
            className="absolute inset-y-0 right-0 hidden w-1/2 object-cover opacity-45 lg:block"
            src="/assets/material-board.svg"
            alt=""
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="eyebrow">{t.processEyebrow}</p>
              <h2 className="mt-4 max-w-lg font-display text-5xl leading-[0.95] sm:text-6xl">
                {t.processTitle}
              </h2>
            </div>
            <div className="grid gap-3">
              {t.process.map(([number, title, text]) => (
                <div
                  className="grid gap-5 border border-ink/10 bg-linen/90 p-5 backdrop-blur md:grid-cols-[80px_150px_1fr]"
                  key={number}
                >
                  <span className="font-display text-4xl text-clay">
                    {number}
                  </span>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="text-sm leading-7 text-graphite/75">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="studio" className="section-pad bg-linen">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="relative min-h-[520px] overflow-hidden bg-ink">
              <img
                className="absolute inset-0 h-full w-full object-cover"
                src="/assets/studio-scene.png"
                alt="Interior studio scene with material samples and sculptural chairs"
              />
              <div className="absolute left-5 top-5 flex items-center gap-2 bg-white/92 px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-ink">
                <Sparkles className="h-4 w-4 text-clay" />
                Atelier view
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 text-clay">
                <Layers3 className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-[0.18em]">
                  Studio
                </span>
              </div>
              <h2 className="mt-5 font-display text-5xl leading-[0.95] sm:text-6xl">
                {t.studioTitle}
              </h2>
              <p className="mt-6 text-base leading-8 text-graphite/75">
                {t.studioText}
              </p>
              <div className="mt-7 grid gap-3">
                {t.studioPoints.map((point) => (
                  <div className="flex items-start gap-3" key={point}>
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-moss text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-sm leading-6 text-graphite/80">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="bg-graphite px-5 py-16 text-white sm:px-8"
        >
          <div className="mx-auto grid max-w-7xl gap-8 border border-white/10 bg-[url('/assets/brand-pattern.png')] bg-cover p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="font-display text-4xl leading-tight sm:text-6xl">
                {t.ctaTitle}
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/70">
                {t.ctaText}
              </p>
            </div>
            <a
              className="btn-primary w-full justify-center sm:w-auto"
              href="mailto:hello@horizonatelier.studio"
            >
              <Mail className="h-4 w-4" />
              {t.ctaButton}
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-ink px-5 py-8 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <BrandMark />
          <p className="max-w-xl text-sm leading-6 text-white/60">{t.footer}</p>
        </div>
      </footer>
    </div>
  );
}

function Header({ navLinks, lang, nextLang, setLang, menuOpen, setMenuOpen }) {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-linen/88 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a className="focus-ring" href="#" aria-label="Horizon Atelier home">
          <BrandMark />
        </a>
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          {navLinks.map(([href, label]) => (
            <a
              className="text-sm font-medium text-graphite/70 transition hover:text-ink"
              href={href}
              key={href}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            className="icon-button"
            type="button"
            onClick={() => setLang(nextLang)}
            aria-label={`Switch language to ${nextLang}`}
          >
            <Globe2 className="h-4 w-4" />
            <span>{lang === 'en' ? 'Հայերեն' : 'English'}</span>
          </button>
          <button
            className="icon-button lg:hidden"
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="border-t border-ink/10 bg-linen px-5 py-4 lg:hidden">
          <nav
            className="mx-auto grid max-w-7xl gap-2"
            aria-label="Mobile navigation"
          >
            {navLinks.map(([href, label]) => (
              <a
                className="flex items-center justify-between py-3 text-base font-semibold"
                href={href}
                key={href}
                onClick={() => setMenuOpen(false)}
              >
                {label}
                <ChevronRight className="h-4 w-4" />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function BrandMark() {
  return (
    <span className="flex items-center gap-3">
      <img
        className="h-8 w-8"
        src="/assets/logo.svg"
        alt=""
        aria-hidden="true"
      />
      <span className="leading-none">
        <span className="block font-display text-xl">Horizon</span>
        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-clay">
          Atelier
        </span>
      </span>
    </span>
  );
}

function SectionIntro({ eyebrow, title, text, dark = false }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
      <div>
        <p className={dark ? 'eyebrow text-brass' : 'eyebrow'}>{eyebrow}</p>
        <h2
          className={`mt-4 max-w-3xl font-display text-5xl leading-[0.95] sm:text-6xl ${dark ? 'text-white' : 'text-ink'}`}
        >
          {title}
        </h2>
      </div>
      {text && (
        <p
          className={`max-w-2xl text-base leading-8 ${dark ? 'text-white/60' : 'text-graphite/70'}`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
