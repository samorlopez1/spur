import { useState, useRef, useEffect, useCallback } from 'react';
import TagEditor from '../../components/TagEditor/TagEditor';
import { useLibrary } from '../../context/LibraryContext';
import type { ImageItem } from '../../types';
import './ReviewFlow.css';

interface ReviewFlowProps {
    items: ImageItem[];
    onClose: () => void;
}

export default function ReviewFlow({ items, onClose }: ReviewFlowProps) {
    const { updateItem } = useLibrary();
    // Snapshot items on mount so the array doesn't shrink as we mark items reviewed
    const [frozenItems] = useState<ImageItem[]>(() => [...items]);
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
    const [description, setDescription] = useState(frozenItems[0]?.description ?? '');
    const [tags, setTags] = useState<string[]>(frozenItems[0]?.tags ?? []);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const touchStartX = useRef<number | null>(null);
    const animKey = useRef(0);

    const current = frozenItems[index];
    const total = frozenItems.length;

    const extractMentions = (text: string): string[] => {
        const matches = text.match(/@(\w+)/g) || [];
        return [...new Set(matches.map(m => m.slice(1).toLowerCase()))];
    };

    const saveCurrent = useCallback((desc: string, tgs: string[]) => {
        if (!current) return;
        const mentions = extractMentions(desc);
        const merged = [...new Set([...tgs, ...mentions.filter(m => !tgs.includes(m))])];
        updateItem(current.id, { description: desc, tags: merged, reviewed: true });
    }, [current, updateItem]);

    const goTo = useCallback((nextIndex: number, dir: 'forward' | 'backward') => {
        saveCurrent(description, tags);
        if (nextIndex >= total) {
            onClose();
            return;
        }
        animKey.current += 1;
        setDirection(dir);
        setIndex(nextIndex);
        setDescription(frozenItems[nextIndex]?.description ?? '');
        setTags(frozenItems[nextIndex]?.tags ?? []);
    }, [saveCurrent, description, tags, total, frozenItems, onClose]);

    // Focus textarea whenever index changes
    useEffect(() => {
        const t = setTimeout(() => textareaRef.current?.focus(), 80);
        return () => clearTimeout(t);
    }, [index]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            goTo(index + 1, 'forward');
        }
    };

    const handleClose = () => {
        saveCurrent(description, tags);
        onClose();
    };

    const onTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const onTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (dx < -60) goTo(index + 1, 'forward');
        else if (dx > 60 && index > 0) goTo(index - 1, 'backward');
    };

    if (!current) return null;

    return (
        <div className="review-flow">
            <div className="status-bar-spacer" />
            {/* Header */}
            <div className="review-flow-header">
                <button className="review-flow-close" onClick={handleClose} aria-label="Close">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>
                <span className="review-flow-progress">{index + 1} / {total}</span>
                <button className="review-flow-skip" onClick={() => goTo(index + 1, 'forward')}>
                    {index === total - 1 ? 'Done' : 'Next'}
                    {index < total - 1 && (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Animated card */}
            <div
                key={`${index}-${animKey.current}`}
                className={`review-flow-card review-flow-card--${direction}`}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
            >
                {/* Hero image */}
                <div className="review-flow-image-wrap">
                    <img src={current.src} alt={current.caption || ''} className="review-flow-image" />
                    {(current.caption || current.siteTitle) && (
                        <div className="review-flow-caption">
                            {current.caption || current.siteTitle}
                        </div>
                    )}
                </div>

                {/* White card — matches ImageDetailScreen detail-card */}
                <div className="review-flow-detail-card">
                    {/* Color dots */}
                    {current.colors?.length > 0 && (
                        <div className="review-flow-colors">
                            {current.colors.map(color => (
                                <span
                                    key={color}
                                    className="review-flow-color-dot"
                                    style={{ background: color }}
                                />
                            ))}
                        </div>
                    )}

                    <div className="review-flow-section">
                        <TagEditor tags={tags} onChange={setTags} />
                    </div>

                    <div className="review-flow-section">
                        <textarea
                            ref={textareaRef}
                            className="review-flow-textarea"
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Add a description… @ to tag, Enter for next"
                            rows={3}
                            autoFocus
                        />
                    </div>
                </div>
            </div>

            {/* Dot indicators */}
            {total > 1 && (
                <div className="review-flow-dots">
                    {frozenItems.map((_, i) => (
                        <div
                            key={i}
                            className={`review-flow-dot${i === index ? ' review-flow-dot--active' : i < index ? ' review-flow-dot--done' : ''}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
