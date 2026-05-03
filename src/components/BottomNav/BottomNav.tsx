import { useState } from 'react';
import './BottomNav.css';

interface BottomNavProps {
    onCameraRoll: () => void;
    onLink: () => void;
}

export default function BottomNav({ onCameraRoll, onLink }: BottomNavProps) {
    const [open, setOpen] = useState(false);

    const handleCameraRoll = () => { setOpen(false); onCameraRoll(); };
    const handleLink = () => { setOpen(false); onLink(); };

    return (
        <div className="bottom-nav">
            {open ? (
                <>
                    <button className="bottom-nav-action-pill" onClick={handleCameraRoll}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                        From Camera Roll
                    </button>
                    <button className="bottom-nav-action-pill" onClick={handleLink}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                            <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
                        </svg>
                        From Link
                    </button>
                    <button className="bottom-nav-add bottom-nav-add--close" onClick={() => setOpen(false)} aria-label="Close">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </>
            ) : (
                <>
                    <div className="bottom-nav-pill">
                        <button className="bottom-nav-icon bottom-nav-icon--active" aria-label="Home">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 12L12 4l9 8" />
                                <path d="M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9" />
                            </svg>
                        </button>
                        <button className="bottom-nav-icon" aria-label="Albums">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="7" width="14" height="14" rx="2" />
                                <path d="M7 7V5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
                            </svg>
                        </button>
                        <button className="bottom-nav-icon" aria-label="Grid">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <rect x="3" y="3" width="7" height="7" rx="1" />
                                <rect x="14" y="3" width="7" height="7" rx="1" />
                                <rect x="3" y="14" width="7" height="7" rx="1" />
                                <rect x="14" y="14" width="7" height="7" rx="1" />
                            </svg>
                        </button>
                    </div>
                    <button className="bottom-nav-add" onClick={() => setOpen(true)} aria-label="Add item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                    </button>
                </>
            )}
        </div>
    );
}
