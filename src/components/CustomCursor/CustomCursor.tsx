import { useEffect, useRef } from 'react';
import cursorImg from '../../assets/cursor.png';

export default function CustomCursor() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const move = (e: MouseEvent) => {
            el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        };

        window.addEventListener('mousemove', move, { passive: true });
        return () => window.removeEventListener('mousemove', move);
    }, []);

    return (
        <div
            ref={ref}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: 36,
                height: 36,
                marginLeft: -18,
                marginTop: -18,
                pointerEvents: 'none',
                zIndex: 99999,
                willChange: 'transform',
            }}
        >
            <img src={cursorImg} alt="" style={{ width: '100%', height: '100%' }} />
        </div>
    );
}
