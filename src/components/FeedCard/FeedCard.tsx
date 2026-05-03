import { useEffect, useRef } from 'react';
import type { ImageItem } from '../../types';
import './FeedCard.css';

interface FeedCardProps {
    item: ImageItem;
    onClick: () => void;
}

export default function FeedCard({ item, onClick }: FeedCardProps) {
    const pinRef = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
        if (item.pinId && pinRef.current) {
            // Ask Pinterest widget JS to build any new pins
            const w = window as unknown as { PinUtils?: { build: () => void } };
            if (w.PinUtils?.build) w.PinUtils.build();
        }
    }, [item.pinId]);

    if (item.type === 'url' && item.pinId) {
        return (
            <button className="feed-card feed-card--pinterest" onClick={onClick}>
                <iframe
                    src={`https://assets.pinterest.com/ext/embed.html?id=${item.pinId}`}
                    scrolling="no"
                    className="feed-card-pinterest-iframe"
                    title="Pinterest pin"
                />
            </button>
        );
    }

    if (item.type === 'url') {
        return (
            <button className="feed-card feed-card--url" onClick={onClick}>
                <img src={item.src} alt="" className="feed-card-url-thumb" />
                <div className="feed-card-url-body">
                    {item.siteDomain && (
                        <span className="feed-card-url-domain">{item.siteDomain}</span>
                    )}
                    <span className="feed-card-url-title">{item.siteTitle ?? item.url}</span>
                </div>
            </button>
        );
    }

    return (
        <button className="feed-card feed-card--image" onClick={onClick}>
            <img src={item.src} alt={item.caption || ''} className="feed-card-image" />
        </button>
    );
}
