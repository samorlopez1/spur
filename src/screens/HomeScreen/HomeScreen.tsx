import { useState, useMemo, useEffect } from 'react';
import BottomNav from '../../components/BottomNav/BottomNav';
import FeedCard from '../../components/FeedCard/FeedCard';
import ReviewFlow from '../ReviewFlow/ReviewFlow';
import { useLibrary } from '../../context/LibraryContext';
import type { ScreenProps } from '../../types';
import './HomeScreen.css';

export default function HomeScreen({ navigate }: ScreenProps) {
    const { items, isShuffled, shuffle, resetOrder, recentCount, unreviewedRecent, sessionAddedCount } = useLibrary();
    const [query, setQuery] = useState('');
    const [showRecentToast, setShowRecentToast] = useState(false);
    const [showReviewFlow, setShowReviewFlow] = useState(false);

    // Show toast only when items are added in this session
    useEffect(() => {
        if (sessionAddedCount > 0 && recentCount > 0) setShowRecentToast(true);
        else if (recentCount === 0) setShowRecentToast(false);
    }, [recentCount, sessionAddedCount]);

    const filtered = useMemo(() => {
        if (!query.trim()) return items;
        const q = query.toLowerCase();
        return items.filter(
            item =>
                item.caption.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q) ||
                item.siteTitle?.toLowerCase().includes(q) ||
                item.tags.some(t => t.includes(q)) ||
                item.metaTags?.some(t => t.includes(q)),
        );
    }, [items, query]);

    // Split into two columns for masonry layout
    const left = filtered.filter((_, i) => i % 2 === 0);
    const right = filtered.filter((_, i) => i % 2 === 1);

    return (
        <div className="home-screen">
            <div className="status-bar-spacer" />

            {/* Search row */}
            <div className="home-search-row">
                <div className="home-search-pill">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth="2.2" strokeLinecap="round">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        className="home-search-input"
                        type="search"
                        placeholder="Search your library…"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                    />
                    {query && (
                        <button className="home-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth="2.5" strokeLinecap="round">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    )}
                </div>

                <button
                    className="home-icon-btn"
                    onClick={shuffle}
                    aria-label="Shuffle"
                    title="Shuffle feed"
                >
                    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 1h4v4" />
                        <path d="M16 1L9 8M1 1l5 5" />
                        <path d="M12 13h4V9" />
                        <path d="M16 13L9 6M1 13l5-5" />
                    </svg>
                </button>
            </div>

            {/* Reset order pill — only visible when shuffled */}
            {isShuffled && (
                <div className="home-reset-row">
                    <button className="home-reset-pill" onClick={resetOrder}>
                        <svg width="13" height="13" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 9a7 7 0 1014 0 7 7 0 00-14 0" />
                            <polyline points="2 4 2 9 7 9" />
                        </svg>
                        Return to original order
                    </button>
                </div>
            )}

            {/* Masonry feed */}
            <div className="home-feed">
                {filtered.length === 0 ? (
                    <div className="home-empty">
                        <p>No items match "<strong>{query}</strong>"</p>
                    </div>
                ) : (
                    <div className="home-masonry">
                        <div className="home-masonry-col">
                            {left.map(item => (
                                <FeedCard
                                    key={item.id}
                                    item={item}
                                    onClick={() => navigate({ screen: 'image_detail', imageId: item.id })}
                                />
                            ))}
                        </div>
                        <div className="home-masonry-col">
                            {right.map(item => (
                                <FeedCard
                                    key={item.id}
                                    item={item}
                                    onClick={() => navigate({ screen: 'image_detail', imageId: item.id })}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Bottom fade */}
                <div className="home-feed-fade" />
            </div>

            {/* Recently added toast */}
            {recentCount > 0 && showRecentToast && !query && (
                <button
                    className="home-recent-toast"
                    onClick={() => setShowReviewFlow(true)}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span>View recently added ({recentCount})</span>
                </button>
            )}

            {/* Review flow overlay */}
            {showReviewFlow && unreviewedRecent.length > 0 && (
                <ReviewFlow
                    items={unreviewedRecent}
                    onClose={() => setShowReviewFlow(false)}
                />
            )}

            <BottomNav
                onCameraRoll={() => navigate({ screen: 'photo_picker' })}
                onLink={() => navigate({ screen: 'add_url' })}
            />
        </div>
    );
}
