'use client';

import { useState, useEffect, useCallback } from 'react';

export type ValorantRank =
    | 'Iron' | 'Bronze' | 'Silver' | 'Gold' | 'Platinum'
    | 'Diamond' | 'Ascendant' | 'Immortal' | 'Radiant';

export type MLBBRank =
    | 'Warrior' | 'Elite' | 'Master' | 'Grandmaster'
    | 'Epic' | 'Legend' | 'Mythic' | 'Mythical Glory';

export type OverlayMode = 'custom' | 'valorant' | 'mlbb';

export interface OverlayState {
    mode: OverlayMode;
    wins: number;
    losses: number;
    customText: string;
    valorant: {
        rank: ValorantRank;
        tier: number; // 1-3
        rr: number;
    };
    mlbb: {
        rank: MLBBRank;
        stars: number;
    };
    colors: {
        primary: string;
        accent: string;
    };
}

const DEFAULT_STATE: OverlayState = {
    mode: 'valorant',
    wins: 0,
    losses: 0,
    customText: 'Welcome to my stream! 🎮',
    valorant: {
        rank: 'Gold',
        tier: 1,
        rr: 0,
    },
    mlbb: {
        rank: 'Epic',
        stars: 3,
    },
    colors: {
        primary: '#ffffff',
        accent: '#6366f1',
    },
};

const STORAGE_KEY = 'stream-overlay-state';

export function useOverlayStore() {
    const [state, setState] = useState<OverlayState>(DEFAULT_STATE);
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                setState({ ...DEFAULT_STATE, ...parsed, colors: { ...DEFAULT_STATE.colors, ...parsed.colors } });
            } catch {
                setState(DEFAULT_STATE);
            }
        }
        setInitialized(true);
    }, []);

    useEffect(() => {
        const handler = (e: StorageEvent) => {
            if (e.key === STORAGE_KEY && e.newValue) {
                try {
                    const parsed = JSON.parse(e.newValue);
                    setState({ ...DEFAULT_STATE, ...parsed, colors: { ...DEFAULT_STATE.colors, ...parsed.colors } });
                } catch {
                    // ignore
                }
            }
        };
        window.addEventListener('storage', handler);
        return () => window.removeEventListener('storage', handler);
    }, []);

    const update = useCallback((partial: Partial<OverlayState> | ((prev: OverlayState) => Partial<OverlayState>)) => {
        setState(prev => {
            const changes = typeof partial === 'function' ? partial(prev) : partial;
            const next = { ...prev, ...changes };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            return next;
        });
    }, []);

    return { state, update, initialized };
}

export const VALORANT_RANKS: ValorantRank[] = [
    'Iron', 'Bronze', 'Silver', 'Gold', 'Platinum',
    'Diamond', 'Ascendant', 'Immortal', 'Radiant',
];

export const MLBB_RANKS: MLBBRank[] = [
    'Warrior', 'Elite', 'Master', 'Grandmaster',
    'Epic', 'Legend', 'Mythic', 'Mythical Glory',
];

export const RANK_COLORS: Record<ValorantRank, { from: string; to: string; text: string }> = {
    Iron: { from: '#6b7280', to: '#374151', text: '#9ca3af' },
    Bronze: { from: '#92400e', to: '#78350f', text: '#d97706' },
    Silver: { from: '#9ca3af', to: '#6b7280', text: '#e5e7eb' },
    Gold: { from: '#f59e0b', to: '#b45309', text: '#fcd34d' },
    Platinum: { from: '#06b6d4', to: '#0e7490', text: '#67e8f9' },
    Diamond: { from: '#818cf8', to: '#4f46e5', text: '#c7d2fe' },
    Ascendant: { from: '#34d399', to: '#059669', text: '#a7f3d0' },
    Immortal: { from: '#f87171', to: '#dc2626', text: '#fca5a5' },
    Radiant: { from: '#fde68a', to: '#f59e0b', text: '#fff7d4' },
};

export const MLBB_RANK_COLORS: Record<MLBBRank, { from: string; to: string; text: string }> = {
    Warrior: { from: '#6b7280', to: '#374151', text: '#9ca3af' },
    Elite: { from: '#92400e', to: '#78350f', text: '#d97706' },
    Master: { from: '#7c3aed', to: '#4c1d95', text: '#c4b5fd' },
    Grandmaster: { from: '#9ca3af', to: '#6b7280', text: '#e5e7eb' },
    Epic: { from: '#818cf8', to: '#4f46e5', text: '#c7d2fe' },
    Legend: { from: '#f59e0b', to: '#b45309', text: '#fcd34d' },
    Mythic: { from: '#f87171', to: '#dc2626', text: '#fca5a5' },
    'Mythical Glory': { from: '#fde68a', to: '#f59e0b', text: '#fff7d4' },
};
