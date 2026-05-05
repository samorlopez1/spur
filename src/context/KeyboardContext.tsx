import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from 'react';

interface KeyboardContextType {
    isOpen: boolean;
}

const KeyboardContext = createContext<KeyboardContextType>({ isOpen: false });

export function KeyboardProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        const onFocusIn = (e: FocusEvent) => {
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
                if (blurTimer.current) clearTimeout(blurTimer.current);
                setIsOpen(true);
            }
        };

        const onFocusOut = () => {
            blurTimer.current = setTimeout(() => {
                const active = document.activeElement;
                if (
                    !(active instanceof HTMLInputElement) &&
                    !(active instanceof HTMLTextAreaElement)
                ) {
                    setIsOpen(false);
                }
            }, 150);
        };

        document.addEventListener('focusin', onFocusIn);
        document.addEventListener('focusout', onFocusOut);
        return () => {
            document.removeEventListener('focusin', onFocusIn);
            document.removeEventListener('focusout', onFocusOut);
            if (blurTimer.current) clearTimeout(blurTimer.current);
        };
    }, []);

    // Scroll focused element into view after keyboard opens
    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => {
                const focused = document.activeElement as HTMLElement | null;
                focused?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 280);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    return (
        <KeyboardContext.Provider value={{ isOpen }}>
            {children}
        </KeyboardContext.Provider>
    );
}

export function useKeyboard() {
    return useContext(KeyboardContext);
}
