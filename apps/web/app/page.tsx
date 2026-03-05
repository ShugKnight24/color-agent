'use client'

import styles from '../styles/index.module.css'

/* ── SVG Icons ── */

function PaletteIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" width="36" height="36" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.18-.62-1.61-.37-.41-.58-.97-.58-1.59 0-1.24 1.01-2.25 2.25-2.25H17c2.76 0 5-2.24 5-5 0-4.42-4.49-8.05-10-8.05z"
                stroke="#d4af37"
                strokeWidth="1.5"
                fill="none"
            />
            <circle cx="7.5" cy="11.5" r="1.5" fill="#C41E3A" />
            <circle cx="10.5" cy="7.5" r="1.5" fill="#228B22" />
            <circle cx="15" cy="7.5" r="1.5" fill="#0050A0" />
            <circle cx="17.5" cy="11" r="1.5" fill="#D4AF37" />
        </svg>
    )
}

function ColorScienceIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" width="36" height="36" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M9 3v6.5L4.06 17.11A2 2 0 005.72 20h12.56a2 2 0 001.66-2.89L15 10.5V3"
                stroke="#d4af37"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path d="M9 3h6" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M5 15h14" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
            <circle cx="10" cy="17" r="1" fill="#C41E3A" />
            <circle cx="14" cy="17" r="1" fill="#0050A0" />
        </svg>
    )
}

function GlobeIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" width="36" height="36" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="#d4af37" strokeWidth="1.5" />
            <ellipse cx="12" cy="12" rx="4" ry="10" stroke="#d4af37" strokeWidth="1.5" />
            <path d="M2 12h20" stroke="#d4af37" strokeWidth="1.5" />
            <path d="M4 7h16" stroke="#d4af37" strokeWidth="1" opacity="0.35" />
            <path d="M4 17h16" stroke="#d4af37" strokeWidth="1" opacity="0.35" />
        </svg>
    )
}

const ICON_MAP: Record<string, React.FC> = {
    palette: PaletteIcon,
    science: ColorScienceIcon,
    globe: GlobeIcon,
}

const FEATURES = [
    {
        icon: 'palette',
        title: 'Compare Any Paint',
        desc: 'Search across vendors—Army Painter, Citadel, Vallejo, and more—side by side.',
    },
    {
        icon: 'science',
        title: 'OKLCH Color Science',
        desc: 'Perceptually uniform color matching means no more "close enough" guessing.',
    },
    {
        icon: 'globe',
        title: 'Multi-Locale Pricing',
        desc: 'See prices and availability for your region. Built global from day one.',
    },
]

const BAR_COLORS = [
    '#8B0000', '#C41E3A', '#D4AF37', '#228B22',
    '#0050A0', '#4B0082', '#2F4F4F', '#F5E6A3',
]

export default function Home() {
    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.heroBg} />
                <div className={styles.heroContent}>
                    <p className={styles.tagline}>The name&apos;s Agent. Color Agent.</p>
                    <h1 className={styles.title}>
                        Find Your <span className={styles.titleAccent}>Perfect Match</span>
                    </h1>
                    <p className={styles.subtitle}>
                        The open-source paint comparison tool for miniature painters.
                        Cross-vendor search, OKLCH color science, one mission.
                    </p>
                    <a
                        href={`${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000'}/api/docs`}
                        className={styles.heroCta}
                    >
                        Explore the API&nbsp;&rarr;
                    </a>
                </div>
            </section>

            {/* Color bar */}
            <div className={styles.colorBar}>
                {BAR_COLORS.map((c) => (
                    <span key={c} style={{ background: c }} />
                ))}
            </div>

            {/* Features */}
            <section className={styles.features}>
                <p className={styles.sectionLabel}>Dossier</p>
                <h2 className={styles.sectionTitle}>Mission Briefing</h2>
                <div className={styles.grid}>
                    {FEATURES.map((f) => {
                        const Icon = ICON_MAP[f.icon]
                        return (
                            <div key={f.title} className={styles.card}>
                                <div className={styles.cardIcon}>{Icon && <Icon />}</div>
                                <h3 className={styles.cardTitle}>{f.title}</h3>
                                <p className={styles.cardDesc}>{f.desc}</p>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* Footer */}
            <footer className={styles.footer}>
                Color Agent &mdash; Licensed to match. Open source under MIT.
            </footer>
        </div>
    )
}
