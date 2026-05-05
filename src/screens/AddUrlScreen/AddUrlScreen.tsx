import { useState } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import type { ScreenProps } from '../../types';
import './AddUrlScreen.css';

const IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif|svg)(\?.*)?$/i;

function isPinterestUrl(url: string) {
    return /pinterest\.[a-z]+\/pin\//i.test(url) || /^https?:\/\/pin\.it\//i.test(url);
}

function extractPinId(url: string): string | null {
    const match = url.match(/pinterest\.[a-z]+\/pin\/(\d+)/i);
    return match ? match[1] : null;
}

interface MicrolinkData {
    title?: string;
    description?: string;
    image?: { url?: string };
    url?: string;
}

async function fetchOpenGraph(pageUrl: string): Promise<MicrolinkData> {
    const endpoint = `https://api.microlink.io/?url=${encodeURIComponent(pageUrl)}`;
    const res = await fetch(endpoint);
    if (!res.ok) throw new Error('OG fetch failed');
    const json = await res.json();
    return (json?.data ?? {}) as MicrolinkData;
}

export default function AddUrlScreen({ navigate }: ScreenProps) {
    const { addItem, updateItem } = useLibrary();
    const [url, setUrl] = useState('');
    const [error, setError] = useState('');

    const isValidUrl = (val: string) => {
        try {
            const u = new URL(val.startsWith('http') ? val : `https://${val}`);
            return u.protocol === 'https:' || u.protocol === 'http:';
        } catch {
            return false;
        }
    };

    const handleSubmit = () => {
        const raw = url.trim();
        if (!raw) {
            setError('Please enter a URL.');
            return;
        }
        const normalized = raw.startsWith('http') ? raw : `https://${raw}`;
        if (!isValidUrl(normalized)) {
            setError("That doesn't look like a valid URL.");
            return;
        }

        let domain = '';
        try {
            domain = new URL(normalized).hostname.replace(/^www\./, '');
        } catch { /* ignore */ }

        if (IMAGE_EXT.test(normalized)) {
            // Direct image URL
            const isPinImg = /pinimg\.com/i.test(normalized);
            addItem({
                src: normalized,
                type: 'image',
                url: normalized,
                caption: '',
                description: '',
                tags: [],
                ...(isPinImg ? { metaTags: ['pinterest'] } : {}),
                colors: ['#888', '#aaa', '#ccc', '#eee'],
            });
            navigate({ screen: 'home' });
        } else if (isPinterestUrl(normalized)) {
            // Pinterest pin — unchanged behaviour
            const pinId = extractPinId(normalized);
            addItem({
                src: normalized,
                type: 'url',
                url: normalized,
                siteTitle: 'Pinterest',
                siteDomain: 'PINTEREST.COM',
                pinId: pinId ?? undefined,
                caption: 'Pinterest',
                description: '',
                tags: [],
                metaTags: ['pinterest'],
                colors: ['#e60023', '#ad081b', '#ff6d76', '#ffd0d3'],
            });
            navigate({ screen: 'home' });
        } else {
            // Website URL — add immediately with loading state, fetch OG in background
            const id = addItem({
                src: '',
                type: 'url',
                url: normalized,
                siteTitle: domain,
                siteDomain: domain,
                caption: domain,
                description: '',
                tags: [],
                metaTags: ['website', 'resource'],
                colors: ['#666', '#999', '#ccc', '#eee'],
                loading: true,
            });
            navigate({ screen: 'home' });
            fetchOpenGraph(normalized).then(og => {
                updateItem(id, {
                    src: og.image?.url ?? '',
                    siteTitle: og.title ?? domain,
                    caption: og.title ?? domain,
                    description: og.description ?? '',
                    loading: false,
                });
            }).catch(() => {
                updateItem(id, { loading: false });
            });
        }
    };

    const handlePasteClipboard = async () => {
        try {
            const text = await navigator.clipboard.readText();
            if (text) { setUrl(text); setError(''); }
        } catch {
            setError('Clipboard access denied. Paste manually.');
        }
    };

    return (
        <div className="add-url-screen">
            <div className="status-bar-spacer" />

            <div className="add-url-back-row">
                <button
                    className="add-url-back-btn"
                    onClick={() => navigate({ screen: 'home' })}
                    aria-label="Back"
                >
                    <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="#1a1a1a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="8 2 2 8 8 14" />
                    </svg>
                </button>
            </div>

            <div className="add-url-spacer" />

            <div className="add-url-bottom">
                <button className="add-url-paste-btn" onClick={handlePasteClipboard}>
                    Paste from clipboard
                </button>

                {error && <p className="add-url-error">{error}</p>}

                <div className="add-url-field-wrap">
                    <svg className="add-url-field-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
                    </svg>
                    <input
                        className="add-url-input"
                        type="url"
                        inputMode="url"
                        autoComplete="url"
                        placeholder="Enter URL"
                        value={url}
                        onChange={e => { setUrl(e.target.value); setError(''); }}
                        onKeyDown={e => { if (e.key === 'Enter') handleSubmit(); }}
                        autoFocus
                    />
                    {url && (
                        <button className="add-url-clear" onClick={() => setUrl('')} aria-label="Clear">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth="2.5" strokeLinecap="round">
                                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
