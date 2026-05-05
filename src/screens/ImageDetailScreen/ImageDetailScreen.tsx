import { useState } from 'react';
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
    const [editingDescription, setEditingDescription] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);

    const extractMentions = (text: string): string[] => {
        const matches = text.match(/@(\w+)/g) || [];
        return [...new Set(matches.map(m => m.slice(1).toLowerCase()))];
    };

    const renderDescriptionDisplay = (text: string) => {
        const parts = text.split(/(@\w+)/g);
        return parts.map((part, i) =>
            /^@\w+$/.test(part)
                ? <span key={i} className="description-mention">{part.slice(1)}</span>
                : part
        );
    };

    if (!item) {
        return (
            <div className="detail-screen detail-screen--not-found">
                <div className="status-bar-spacer" />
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
        setEditingDescription(false);
        const mentions = extractMentions(description);
        const currentTags = item.tags;
        const newTags = mentions.filter(m => !currentTags.includes(m));
        updateItem(item.id, {
            description,
            tags: newTags.length > 0 ? [...currentTags, ...newTags] : currentTags,
        });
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
            <div className="status-bar-spacer" />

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
                </div>

                {/* Info card */}
                <div className="detail-card">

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
                        {editingDescription ? (
                            <textarea
                                className="detail-description"
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                onBlur={handleDescriptionBlur}
                                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.blur(); } }}
                                placeholder="Add a description. @ to tag."
                                rows={3}
                                autoFocus
                            />
                        ) : (
                            <div
                                className="detail-description-display"
                                onClick={() => setEditingDescription(true)}
                            >
                                {description ? renderDescriptionDisplay(description) : (
                                    <span className="detail-description-placeholder">Add a description. @ to tag.</span>
                                )}
                            </div>
                        )}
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
