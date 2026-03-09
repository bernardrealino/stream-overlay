import OverlayView from '@/components/OverlayView';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Stream Overlay',
};

export default function OverlayPage() {
    return <OverlayView />;
}
