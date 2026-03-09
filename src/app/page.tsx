import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Stream Overlay — Home',
    description: 'Real-time stream overlay for Valorant, Mobile Legends, and custom text',
};

const styles = {
    page: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 50%, #0a0a0f 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Inter', sans-serif",
        padding: '24px',
        position: 'relative' as const,
        overflow: 'hidden',
    },
    card: {
        position: 'relative' as const,
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 24,
        padding: '48px',
        backdropFilter: 'blur(20px)',
        textAlign: 'center' as const,
        maxWidth: 560,
        width: '100%',
    },
};

const links = [
    {
        href: '/control',
        emoji: '🎮',
        title: 'Control Panel',
        desc: 'Update scores, ranks, and custom text in real time.',
        gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        glow: 'rgba(99,102,241,0.4)',
    },
    {
        href: '/overlay',
        emoji: '🖥️',
        title: 'Overlay View',
        desc: 'Add this URL as a browser source in OBS or Streamlabs.',
        gradient: 'linear-gradient(135deg, #06b6d4, #6366f1)',
        glow: 'rgba(6,182,212,0.4)',
    },
];

export default function HomePage() {
    return (
        <div style={styles.page}>
            {/* Orbs */}
            <div style={{ position: 'absolute', left: '-10%', top: '-10%', width: 400, height: 400, borderRadius: '50%', background: '#6366f1', filter: 'blur(100px)', opacity: 0.15, pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', left: '60%', top: '60%', width: 300, height: 300, borderRadius: '50%', background: '#8b5cf6', filter: 'blur(100px)', opacity: 0.15, pointerEvents: 'none' }} />

            <div style={styles.card}>
                <div style={{ marginBottom: 32 }}>
                    <h1 style={{
                        fontSize: 36, fontWeight: 900,
                        background: 'linear-gradient(135deg, #6366f1, #c084fc)',
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        marginBottom: 10,
                    }}>
                        🎮 Stream Overlay
                    </h1>
                    <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.6 }}>
                        Real-time stream overlay for{' '}
                        <strong style={{ color: '#818cf8' }}>Valorant</strong>,{' '}
                        <strong style={{ color: '#eab308' }}>Mobile Legends</strong>, and custom text.
                    </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {links.map(l => (
                        <Link key={l.href} href={l.href} style={{ textDecoration: 'none' }}>
                            <div style={{
                                background: l.gradient,
                                borderRadius: 14,
                                padding: '18px 24px',
                                display: 'flex', alignItems: 'center', gap: 16,
                                boxShadow: `0 4px 24px ${l.glow}`,
                                cursor: 'pointer',
                            }}>
                                <span style={{ fontSize: 28 }}>{l.emoji}</span>
                                <div style={{ textAlign: 'left' }}>
                                    <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 2 }}>{l.title}</div>
                                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>{l.desc}</div>
                                </div>
                                <span style={{ marginLeft: 'auto', color: 'rgba(255,255,255,0.5)', fontSize: 18 }}>→</span>
                            </div>
                        </Link>
                    ))}
                </div>

                <p style={{ marginTop: 28, color: '#334155', fontSize: 12 }}>
                    Open the Control Panel and Overlay in separate tabs for live updates.
                </p>
            </div>
        </div>
    );
}
