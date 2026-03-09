'use client';

import { useOverlayStore } from '@/hooks/useOverlayStore';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

// Animated number counter
function AnimatedNumber({ value, style }: { value: number; style?: React.CSSProperties }) {
    const [displayed, setDisplayed] = useState(value);
    useEffect(() => {
        const timer = setTimeout(() => setDisplayed(value), 50);
        return () => clearTimeout(timer);
    }, [value]);
    return (
        <AnimatePresence mode="wait">
            <motion.span
                key={displayed}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 10, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                style={style}
            >{displayed}</motion.span>
        </AnimatePresence>
    );
}

export default function OverlayView() {
    const { state, initialized } = useOverlayStore();

    if (!initialized) return null;

    const { primary, accent } = state.colors;

    const textShadow = `0 2px 4px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.3)`;

    return (
        <div style={{
            width: '100vw',
            minHeight: '100vh',
            background: 'transparent',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            padding: '40px',
            fontFamily: "'Inter', sans-serif",
            color: primary,
            textShadow: textShadow,
        }}>
            <AnimatePresence mode="wait">
                <motion.div
                    key={state.mode}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
                >
                    {/* Top Row: Wins/Losses always aesthetic */}
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                        <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.1em', opacity: 0.7 }}>SCORE</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontSize: 32, fontWeight: 900, color: '#4ade80' }}>
                                <AnimatedNumber value={state.wins} />
                            </span>
                            <span style={{ fontSize: 24, fontWeight: 300, opacity: 0.3 }}>/</span>
                            <span style={{ fontSize: 32, fontWeight: 900, color: '#f87171' }}>
                                <AnimatedNumber value={state.losses} />
                            </span>
                        </div>
                    </div>

                    {/* Bottom Row: Dynamic Content */}
                    <div style={{ height: 1, width: '100%', background: `linear-gradient(90deg, ${accent}, transparent)`, opacity: 0.3, margin: '4px 0' }} />

                    {state.mode === 'custom' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>{state.customText}</span>
                        </motion.div>
                    )}

                    {state.mode === 'valorant' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                        >
                            <span style={{ fontSize: 14, fontWeight: 800, color: accent, letterSpacing: '0.05em' }}>VALORANT</span>
                            <span style={{ fontSize: 20, fontWeight: 700 }}>
                                {state.valorant.rank} {state.valorant.rank !== 'Radiant' ? state.valorant.tier : ''}
                                <span style={{ opacity: 0.6, marginLeft: 8, fontSize: 16 }}>
                                    — <AnimatedNumber value={state.valorant.rr} /> RR
                                </span>
                            </span>
                        </motion.div>
                    )}

                    {state.mode === 'mlbb' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                        >
                            <span style={{ fontSize: 14, fontWeight: 800, color: '#eab308', letterSpacing: '0.05em' }}>MLBB</span>
                            <span style={{ fontSize: 20, fontWeight: 700 }}>
                                {state.mlbb.rank}
                                {state.mlbb.rank !== 'Mythical Glory' && (
                                    <span style={{ marginLeft: 8, display: 'inline-flex', gap: 2 }}>
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <span key={i} style={{ opacity: i < state.mlbb.stars ? 1 : 0.2 }}>⭐</span>
                                        ))}
                                    </span>
                                )}
                            </span>
                        </motion.div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
