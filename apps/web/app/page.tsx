'use client'

import styles from '../styles/index.module.css'

const FEATURES = [
    {
        icon: '🎨',
        title: 'Compare Any Paint',
        desc: 'Search across vendors—Army Painter, Citadel, Vallejo, and more—side by side.',
    },
    {
        icon: '🔬',
        title: 'OKLCH Color Science',
        desc: 'Perceptually uniform color matching means no more "close enough" guessing.',
    },
    {
        icon: '🌍',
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
                    <a href="/api/docs" className={styles.heroCta}>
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
                    {FEATURES.map((f) => (
                        <div key={f.title} className={styles.card}>
                            <div className={styles.cardIcon}>{f.icon}</div>
                            <h3 className={styles.cardTitle}>{f.title}</h3>
                            <p className={styles.cardDesc}>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className={styles.footer}>
                Color Agent &mdash; Licensed to match. Open source under MIT.
            </footer>
        </div>
    )
}
