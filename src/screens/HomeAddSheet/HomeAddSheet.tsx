import FeedCard from '../../components/FeedCard/FeedCard';
import StatusBar from '../../components/StatusBar/StatusBar';
import { useLibrary } from '../../context/LibraryContext';
import type { ScreenProps } from '../../types';
import './HomeAddSheet.css';

export default function HomeAddSheet({ navigate }: ScreenProps) {
    const { items } = useLibrary();

    const left = items.filter((_, i) => i % 2 === 0);
    const right = items.filter((_, i) => i % 2 === 1);

    return (
        <div className="add-sheet-screen">
            <StatusBar />

            {/* Dimmed masonry feed */}
            <div className="add-sheet-feed" aria-hidden="true">
                <div className="add-sheet-masonry">
                    <div className="add-sheet-col">
                        {left.map(item => (
                            <FeedCard key={item.id} item={item} onClick={() => { }} />
                        ))}
                    </div>
                    <div className="add-sheet-col">
                        {right.map(item => (
                            <FeedCard key={item.id} item={item} onClick={() => { }} />
                        ))}
                    </div>
                </div>
                <div className="add-sheet-feed-fade" />
            </div>

            {/* Dim overlay */}
            <div className="add-sheet-dim" />

            {/* Floating action row */}
            <div className="add-sheet-action-row">
                <button
                    className="add-sheet-action-pill"
                    onClick={() => navigate({ screen: 'photo_picker' })}
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    From Camera Roll
                </button>

                <button
                    className="add-sheet-action-pill"
                    onClick={() => navigate({ screen: 'add_url' })}
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
                    </svg>
                    From Link
                </button>

                <button
                    className="add-sheet-close-btn"
                    onClick={() => navigate({ screen: 'home' })}
                    aria-label="Close"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
