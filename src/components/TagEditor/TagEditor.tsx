import { useState, useRef } from 'react';
import './TagEditor.css';

interface TagEditorProps {
    tags: string[];
    onChange: (tags: string[]) => void;
}

export default function TagEditor({ tags, onChange }: TagEditorProps) {
    const [adding, setAdding] = useState(false);
    const [input, setInput] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const commitTag = () => {
        const value = input.trim().toLowerCase();
        if (value && !tags.includes(value)) {
            onChange([...tags, value]);
        }
        setInput('');
        setAdding(false);
    };

    const removeTag = (tag: string) => {
        onChange(tags.filter(t => t !== tag));
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            commitTag();
        } else if (e.key === 'Escape') {
            setInput('');
            setAdding(false);
        }
    };

    return (
        <div className="tag-editor">
            {tags.map(tag => (
                <span key={tag} className="tag-pill">
                    {tag}
                    <button
                        className="tag-pill-remove"
                        onClick={() => removeTag(tag)}
                        aria-label={`Remove tag ${tag}`}
                    >
                        ×
                    </button>
                </span>
            ))}

            {adding ? (
                <input
                    ref={inputRef}
                    className="tag-input"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={commitTag}
                    placeholder="tag name…"
                    autoFocus
                    maxLength={24}
                />
            ) : (
                <button
                    className="tag-add-btn"
                    onClick={() => {
                        setAdding(true);
                        setTimeout(() => inputRef.current?.focus(), 0);
                    }}
                >
                    Add tag +
                </button>
            )}
        </div>
    );
}
