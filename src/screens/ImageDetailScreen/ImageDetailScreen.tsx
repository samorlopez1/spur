import { useState } from 'react';
import StatusBar from '../../components/StatusBar/StatusBar';
import TagEditor from '../../components/TagEditor/TagEditor';
import { useLibrary } from '../../context/LibraryContext';
import type { ScreenProps } from '../../types';
import './ImageDetailScreen.css';

interface ImageDetailScreenProps extends ScreenProps {
    imageId: string;
}

export default function ImageDetailScreen({ imageId, navigate }: ImageDetailScreenProps) {
    const { getItem, updateItem, removeItem } = useLibrary();
    const item = getItem(imageId);

    // Local state for optimistic editing (synced to context on blur/enter)
    const [caption, setCaption] = useState(item?.caption ?? '');
    const [description, setDescription] = useState(item?.description ?? '');
    const [editingCaption, setEditingCaption] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);

    if (!item) {
        return (
            <div className="detail-screen detail-screen--not-found">
                <StatusBar />
                <div className="detail-not-found">
                    <p>Item not found</p>
                    <button onClick={() => navigate({ screen: 'home' })}>Go back</button>
                </div>
            </div>
        );
    }

    const handleCaptionBlur = () => {
        setEditingCaption(false);
        updateItem(item.id, { caption });
    };

    const handleDescriptionBlur = () => {
        updateItem(item.id, { description });
    };

    const handleTagsChange = (tags: string[]) => {
        updateItem(item.id, { tags });
    };

    const handleDelete = () => {
        if (!confirmDelete) {
            setConfirmDelete(true);
            return;
        }
        removeItem(item.id);
        navigate({ screen: 'home' });
    };

    return (
        <div className="detail-screen">
            <StatusBar />

            {/* Back button */}
            <div className="detail-back-row">
                <button
                    className="detail-back-btn"
                    onClick={() => navigate({ screen: 'home' })}
                    aria-label="Back"
                >
                    <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="10 2 2 10 10 18" />
                    </svg>
                </button>
            </div>

            {/* Scrollable content */}
            <div className="detail-scroll">
                {/* Hero image */}
                <div className="detail-image-wrap">
                    <img src={item.src} alt={item.caption || ''} className="detail-image" />
                    {/* Caption overlay — tappable to edit */}
                    <button
                        className="detail-caption-overlay"
                        onClick={() => setEditingCaption(true)}
                        aria-label="Edit caption"
                    >
                        {editingCaption ? (
                            <input
                                className="detail-caption-input"
                                value={caption}
                                onChange={e => setCaption(e.target.value)}
                                onBlur={handleCaptionBlur}
                                onKeyDown={e => e.key === 'Enter' && handleCaptionBlur()}
                                placeholder="Add a caption…"
                                autoFocus
                                onClick={e => e.stopPropagation()}
                            />
                        ) : (
                            <span className="detail-caption-text">
                                {item.caption || (
                                    <span className="detail-caption-placeholder">Tap to add caption…</span>
                                )}
                            </span>
                        )}
                    </button>
                </div>

                {/* Info card */}
                <div className="detail-card">
                    {/* Color palette */}
                    <div className="detail-colors">
                        {item.colors.map(color => (
                            <span
                                key={color}
                                className="detail-color-dot"
                                style={{ background: color }}
                                title={color}
                            />
                        ))}
                    </div>

                    {/* Tags */}
                    <div className="detail-section">
                        <TagEditor tags={item.tags} onChange={handleTagsChange} />
                    </div>

                    {/* URL link (url-type items) */}
                    {item.type === 'url' && item.url && (
                        <div className="detail-section detail-url-row">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                                <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
                            </svg>
                            <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="detail-url-link"
                            >
                                {item.url}
                            </a>
                        </div>
                    )}

                    {/* Description */}
                    <div className="detail-section">
                        <textarea
                            className="detail-description"
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            onBlur={handleDescriptionBlur}
                            placeholder="Add a description. @ to tag."
                            rows={3}
                        />
                    </div>

                    {/* Actions */}
                    <div className="detail-actions">
                        <button className="detail-action-btn detail-action-btn--secondary">
                            Album
                        </button>
                        <button className="detail-action-btn detail-action-btn--secondary">
                            Workspace
                        </button>
                        <button
                            className={`detail-action-btn detail-action-btn--delete${confirmDelete ? ' detail-action-btn--confirm' : ''}`}
                            onClick={handleDelete}
                        >
                            {confirmDelete ? 'Confirm delete' : 'Delete'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
