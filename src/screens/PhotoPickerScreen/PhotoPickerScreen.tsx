import { useState } from 'react';
import StatusBar from '../../components/StatusBar/StatusBar';
import { useLibrary } from '../../context/LibraryContext';
import { ALL_PICKER_IMAGES } from '../../data/initialImages';
import type { ScreenProps } from '../../types';
import './PhotoPickerScreen.css';

export default function PhotoPickerScreen({ navigate }: ScreenProps) {
    const { addItem } = useLibrary();
    const [multiSelect, setMultiSelect] = useState(false);
    const [selected, setSelected] = useState<Set<number>>(new Set());

    const toggleSelect = (i: number) => {
        setSelected(prev => {
            const next = new Set(prev);
            next.has(i) ? next.delete(i) : next.add(i);
            return next;
        });
    };

    const handleTap = (i: number) => {
        if (multiSelect) {
            toggleSelect(i);
            return;
        }
        // Single select — add immediately and go home
        addItem({
            src: ALL_PICKER_IMAGES[i],
            type: 'image',
            caption: '',
            description: '',
            tags: [],
            colors: ['#888', '#aaa', '#ccc', '#eee'],
        });
        navigate({ screen: 'home' });
    };

    const handleUpload = () => {
        selected.forEach(i => {
            addItem({
                src: ALL_PICKER_IMAGES[i],
                type: 'image',
                caption: '',
                description: '',
                tags: [],
                colors: ['#888', '#aaa', '#ccc', '#eee'],
            });
        });
        navigate({ screen: 'home' });
    };

    return (
        <div className="picker-screen">
            <StatusBar />

            {/* Back row */}
            <div className="picker-top-row">
                <button
                    className="picker-back-btn"
                    onClick={() => navigate({ screen: 'home' })}
                    aria-label="Back"
                >
                    <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="#1a1a1a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="8 2 2 8 8 14" />
                    </svg>
                </button>
                <span className="picker-title">Camera Roll</span>
                <button
                    className={`picker-multi-btn${multiSelect ? ' picker-multi-btn--active' : ''}`}
                    onClick={() => {
                        setMultiSelect(v => !v);
                        setSelected(new Set());
                    }}
                >
                    {multiSelect ? 'Cancel' : 'Select multiple'}
                </button>
            </div>

            {/* Photo grid */}
            <div className="picker-grid-wrap">
                <div className="picker-grid">
                    {ALL_PICKER_IMAGES.map((src, i) => (
                        <button
                            key={i}
                            className={`picker-cell${selected.has(i) ? ' picker-cell--selected' : ''}`}
                            onClick={() => handleTap(i)}
                        >
                            <img src={src} alt="" className="picker-cell-img" />
                            {multiSelect && (
                                <span className={`picker-check${selected.has(i) ? ' picker-check--on' : ''}`}>
                                    {selected.has(i) && (
                                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="2 6 5 9 10 3" />
                                        </svg>
                                    )}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Upload bar (multi-select mode) */}
            {multiSelect && (
                <div className="picker-upload-bar">
                    <button
                        className="picker-upload-btn"
                        onClick={handleUpload}
                        disabled={selected.size === 0}
                    >
                        {selected.size === 0
                            ? 'Select photos to add'
                            : `Add ${selected.size} photo${selected.size !== 1 ? 's' : ''}`}
                    </button>
                </div>
            )}
        </div>
    );
}
