'use client';

import { useOverlayStore, VALORANT_RANKS, MLBB_RANKS, RANK_COLORS, MLBB_RANK_COLORS } from '@/hooks/useOverlayStore';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const panelStyle: React.CSSProperties = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 50%, #0a0a0f 100%)',
    padding: '24px',
    fontFamily: "'Inter', sans-serif",
};

const cardStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '16px',
    padding: '24px',
    backdropFilter: 'blur(20px)',
};

const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '11px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#64748b',
    marginBottom: '8px',
};

const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    padding: '10px 14px',
    color: '#f1f5f9',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
};

const btnPrimaryStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    border: 'none',
    borderRadius: '10px',
    padding: '10px 20px',
    color: '#fff',
    fontWeight: 600,
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'opacity 0.2s, transform 0.1s',
};

const btnSecondStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    padding: '10px 20px',
    color: '#f1f5f9',
    fontWeight: 600,
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'background 0.2s',
};

const selectStyle: React.CSSProperties = {
    ...inputStyle,
    cursor: 'pointer',
};

type Toast = { id: number; msg: string };

export default function ControlPanel() {
    const { state, update } = useOverlayStore();
    const [toasts, setToasts] = useState<Toast[]>([]);

    const toast = (msg: string) => {
        const id = Date.now();
        setToasts(t => [...t, { id, msg }]);
        setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2000);
    };

    const modeBtn = (label: string, value: typeof state.mode, emoji: string) => (
        <button
            style={{
                flex: 1,
                padding: '10px',
                borderRadius: '10px',
                border: state.mode === value ? 'none' : '1px solid rgba(255,255,255,0.1)',
                background: state.mode === value
                    ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                    : 'rgba(255,255,255,0.04)',
                color: '#f1f5f9',
                fontWeight: 600,
                fontSize: '13px',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                transition: 'all 0.2s',
            }}
            onClick={() => { update({ mode: value }); toast(`Mode: ${label}`); }}
        >
            <span>{emoji}</span> {label}
        </button>
    );

    const ScoreBtn = ({ delta, label, field }: { delta: number; label: string; field: 'wins' | 'losses' }) => (
        <button
            style={{
                ...btnSecondStyle,
                padding: '8px 14px',
                fontSize: '20px',
                lineHeight: 1,
            }}
            onClick={() => {
                update(prev => ({ [field]: Math.max(0, prev[field] + delta) }));
                toast(`${field === 'wins' ? 'Wins' : 'Losses'} ${delta > 0 ? '+' : '-'}1`);
            }}
        >{label}</button>
    );

    return (
        <div style={panelStyle}>
            {/* Toast */}
            <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <AnimatePresence>
                    {toasts.map(t => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.9 }}
                            style={{
                                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                borderRadius: '10px',
                                padding: '10px 18px',
                                color: '#fff',
                                fontWeight: 600,
                                fontSize: '13px',
                                boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
                            }}
                        >{t.msg}</motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div style={{ maxWidth: 600, margin: '0 auto' }}>
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 28 }}>
                    <h1 style={{ fontSize: '26px', fontWeight: 800, background: 'linear-gradient(135deg, #6366f1, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        🎮 Stream Overlay
                    </h1>
                    <p style={{ color: '#64748b', fontSize: '13px', marginTop: 4 }}>Control Panel — updates are instant</p>
                </motion.div>

                {/* Mode Selector */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} style={{ ...cardStyle, marginBottom: 16 }}>
                    <span style={labelStyle}>Overlay Mode</span>
                    <div style={{ display: 'flex', gap: 8 }}>
                        {modeBtn('Custom', 'custom', '✏️')}
                        {modeBtn('Valorant', 'valorant', '🔫')}
                        {modeBtn('Mobile Legends', 'mlbb', '⚔️')}
                    </div>
                </motion.div>

                {/* Scores */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ ...cardStyle, marginBottom: 16 }}>
                    <span style={labelStyle}>Win / Loss Score</span>
                    <div style={{ display: 'flex', gap: 16 }}>
                        <div style={{ flex: 1 }}>
                            <span style={{ ...labelStyle, color: '#4ade80' }}>Wins</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <ScoreBtn delta={-1} label="−" field="wins" />
                                <span style={{
                                    flex: 1, textAlign: 'center', fontSize: '32px', fontWeight: 800,
                                    color: '#4ade80', fontFamily: "'Rajdhani', sans-serif",
                                }}>{state.wins}</span>
                                <ScoreBtn delta={1} label="+" field="wins" />
                            </div>
                        </div>
                        <div style={{ width: 1, background: 'rgba(255,255,255,0.06)' }} />
                        <div style={{ flex: 1 }}>
                            <span style={{ ...labelStyle, color: '#f87171' }}>Losses</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <ScoreBtn delta={-1} label="−" field="losses" />
                                <span style={{
                                    flex: 1, textAlign: 'center', fontSize: '32px', fontWeight: 800,
                                    color: '#f87171', fontFamily: "'Rajdhani', sans-serif",
                                }}>{state.losses}</span>
                                <ScoreBtn delta={1} label="+" field="losses" />
                            </div>
                        </div>
                    </div>
                    <button
                        style={{ ...btnSecondStyle, marginTop: 14, fontSize: '12px', padding: '8px 14px' }}
                        onClick={() => { update({ wins: 0, losses: 0 }); toast('Score reset!'); }}
                    >Reset Scores</button>
                </motion.div>

                {/* Conditional Sections */}
                <AnimatePresence mode="wait">
                    {state.mode === 'custom' && (
                        <motion.div key="custom"
                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                            style={{ ...cardStyle, marginBottom: 16 }}
                        >
                            <span style={labelStyle}>Custom Text</span>
                            <textarea
                                value={state.customText}
                                onChange={e => update({ customText: e.target.value })}
                                style={{ ...inputStyle, resize: 'vertical', minHeight: 80 }}
                                placeholder="Enter text to display on overlay..."
                            />
                        </motion.div>
                    )}

                    {state.mode === 'valorant' && (
                        <motion.div key="val"
                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                            style={{ ...cardStyle, marginBottom: 16 }}
                        >
                            <span style={labelStyle}>Valorant Rank</span>
                            <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
                                <div style={{ flex: 2 }}>
                                    <span style={labelStyle}>Rank</span>
                                    <select
                                        style={selectStyle}
                                        value={state.valorant.rank}
                                        onChange={e => update({ valorant: { ...state.valorant, rank: e.target.value as typeof state.valorant.rank } })}
                                    >
                                        {VALORANT_RANKS.map(r => <option key={r} value={r}>{r}</option>)}
                                    </select>
                                </div>
                                {state.valorant.rank !== 'Radiant' && (
                                    <div style={{ flex: 1 }}>
                                        <span style={labelStyle}>Tier</span>
                                        <select
                                            style={selectStyle}
                                            value={state.valorant.tier}
                                            onChange={e => update({ valorant: { ...state.valorant, tier: Number(e.target.value) } })}
                                        >
                                            <option value={1}>1</option>
                                            <option value={2}>2</option>
                                            <option value={3}>3</option>
                                        </select>
                                    </div>
                                )}
                            </div>
                            <span style={labelStyle}>RR — Rank Rating</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <button style={{ ...btnSecondStyle, padding: '8px 14px' }} onClick={() => update({ valorant: { ...state.valorant, rr: Math.max(0, state.valorant.rr - 5) } })}>−5</button>
                                <button style={{ ...btnSecondStyle, padding: '8px 14px' }} onClick={() => update({ valorant: { ...state.valorant, rr: Math.max(0, state.valorant.rr - 1) } })}>−1</button>
                                <span style={{ flex: 1, textAlign: 'center', fontSize: '28px', fontWeight: 800, fontFamily: "'Rajdhani', sans-serif" }}>{state.valorant.rr}</span>
                                <button style={{ ...btnSecondStyle, padding: '8px 14px' }} onClick={() => update({ valorant: { ...state.valorant, rr: Math.min(100, state.valorant.rr + 1) } })}>+1</button>
                                <button style={{ ...btnSecondStyle, padding: '8px 14px' }} onClick={() => update({ valorant: { ...state.valorant, rr: Math.min(100, state.valorant.rr + 5) } })}>+5</button>
                            </div>
                            {/* Rank color preview */}
                            <div style={{
                                marginTop: 12,
                                padding: '10px 14px',
                                borderRadius: 10,
                                background: `linear-gradient(135deg, ${RANK_COLORS[state.valorant.rank].from}, ${RANK_COLORS[state.valorant.rank].to})`,
                                color: '#fff',
                                fontWeight: 700,
                                fontSize: '13px',
                                display: 'flex', alignItems: 'center', gap: 8,
                            }}>
                                <span>🎯</span> {state.valorant.rank} {state.valorant.rank !== 'Radiant' ? state.valorant.tier : ''} — {state.valorant.rr} RR
                            </div>
                        </motion.div>
                    )}

                    {state.mode === 'mlbb' && (
                        <motion.div key="mlbb"
                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                            style={{ ...cardStyle, marginBottom: 16 }}
                        >
                            <span style={labelStyle}>Mobile Legends Rank</span>
                            <div style={{ marginBottom: 14 }}>
                                <span style={labelStyle}>Rank</span>
                                <select
                                    style={selectStyle}
                                    value={state.mlbb.rank}
                                    onChange={e => update({ mlbb: { ...state.mlbb, rank: e.target.value as typeof state.mlbb.rank } })}
                                >
                                    {MLBB_RANKS.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>
                            {state.mlbb.rank !== 'Mythical Glory' && (
                                <>
                                    <span style={labelStyle}>Stars</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <button style={{ ...btnSecondStyle, padding: '8px 14px' }} onClick={() => update({ mlbb: { ...state.mlbb, stars: Math.max(0, state.mlbb.stars - 1) } })}>−</button>
                                        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: 8 }}>
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <button
                                                    key={i}
                                                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '24px', transition: 'transform 0.1s' }}
                                                    onClick={() => update({ mlbb: { ...state.mlbb, stars: i + 1 } })}
                                                >
                                                    {i < state.mlbb.stars ? '⭐' : '☆'}
                                                </button>
                                            ))}
                                        </div>
                                        <button style={{ ...btnSecondStyle, padding: '8px 14px' }} onClick={() => update({ mlbb: { ...state.mlbb, stars: Math.min(5, state.mlbb.stars + 1) } })}>+</button>
                                    </div>
                                </>
                            )}
                            <div style={{
                                marginTop: 12,
                                padding: '10px 14px',
                                borderRadius: 10,
                                background: `linear-gradient(135deg, ${MLBB_RANK_COLORS[state.mlbb.rank].from}, ${MLBB_RANK_COLORS[state.mlbb.rank].to})`,
                                color: '#fff',
                                fontWeight: 700,
                                fontSize: '13px',
                                display: 'flex', alignItems: 'center', gap: 8,
                            }}>
                                <span>⚔️</span> {state.mlbb.rank} {state.mlbb.rank !== 'Mythical Glory' ? `— ${'⭐'.repeat(state.mlbb.stars)}` : ''}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Color Customization */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} style={{ ...cardStyle, marginBottom: 16 }}>
                    <span style={labelStyle}>🎨 Appearance</span>
                    <div style={{ display: 'flex', gap: 16 }}>
                        <div style={{ flex: 1 }}>
                            <span style={labelStyle}>Primary Text Color</span>
                            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                <input
                                    type="color"
                                    value={state.colors.primary}
                                    onChange={e => update({ colors: { ...state.colors, primary: e.target.value } })}
                                    style={{ width: 40, height: 40, padding: 0, border: 'none', background: 'none', cursor: 'pointer' }}
                                />
                                <input
                                    type="text"
                                    value={state.colors.primary}
                                    onChange={e => update({ colors: { ...state.colors, primary: e.target.value } })}
                                    style={{ ...inputStyle, flex: 1 }}
                                />
                            </div>
                        </div>
                        <div style={{ flex: 1 }}>
                            <span style={labelStyle}>Accent Color</span>
                            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                <input
                                    type="color"
                                    value={state.colors.accent}
                                    onChange={e => update({ colors: { ...state.colors, accent: e.target.value } })}
                                    style={{ width: 40, height: 40, padding: 0, border: 'none', background: 'none', cursor: 'pointer' }}
                                />
                                <input
                                    type="text"
                                    value={state.colors.accent}
                                    onChange={e => update({ colors: { ...state.colors, accent: e.target.value } })}
                                    style={{ ...inputStyle, flex: 1 }}
                                />
                            </div>
                        </div>
                    </div>
                    <button
                        style={{ ...btnSecondStyle, marginTop: 14, fontSize: '11px', padding: '6px 12px' }}
                        onClick={() => update({ colors: { primary: '#ffffff', accent: '#6366f1' } })}
                    >Reset Colors</button>
                </motion.div>

                {/* Overlay Link */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} style={{ ...cardStyle, textAlign: 'center' }}>
                    <p style={{ color: '#64748b', fontSize: '12px', marginBottom: 12 }}>Open the overlay in a separate tab or OBS browser source</p>
                    <a href="/overlay" target="_blank" style={{ ...btnPrimaryStyle, display: 'inline-block', textDecoration: 'none' }}>
                        🖥️ Open Overlay View
                    </a>
                </motion.div>
            </div>
        </div>
    );
}
