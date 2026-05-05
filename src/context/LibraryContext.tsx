import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { ImageItem } from '../types';
import { INITIAL_IMAGES } from '../data/initialImages';

// ─── State & Actions ────────────────────────────────────────────────────────

interface State {
    items: ImageItem[];
    originalItems: ImageItem[];
    isShuffled: boolean;
    sessionAddedCount: number;
}

type Action =
    | { type: 'SHUFFLE' }
    | { type: 'RESET_ORDER' }
    | { type: 'UPDATE_ITEM'; id: string; patch: Partial<ImageItem> }
    | { type: 'ADD_ITEM'; item: ImageItem }
    | { type: 'REMOVE_ITEM'; id: string };

function fisherYates<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'SHUFFLE':
            return { ...state, items: fisherYates(state.originalItems), isShuffled: true };

        case 'RESET_ORDER':
            return { ...state, items: [...state.originalItems], isShuffled: false };

        case 'UPDATE_ITEM': {
            const apply = (arr: ImageItem[]) =>
                arr.map(item => (item.id === action.id ? { ...item, ...action.patch } : item));
            return { ...state, items: apply(state.items), originalItems: apply(state.originalItems) };
        }

        case 'ADD_ITEM': {
            const next = [action.item, ...state.originalItems];
            return { items: next, originalItems: next, isShuffled: false, sessionAddedCount: state.sessionAddedCount + 1 };
        }

        case 'REMOVE_ITEM':
            return {
                ...state,
                items: state.items.filter(i => i.id !== action.id),
                originalItems: state.originalItems.filter(i => i.id !== action.id),
            };

        default:
            return state;
    }
}

// ─── Context ─────────────────────────────────────────────────────────────────

interface LibraryContextValue {
    items: ImageItem[];
    isShuffled: boolean;
    shuffle: () => void;
    resetOrder: () => void;
    updateItem: (id: string, patch: Partial<ImageItem>) => void;
    addItem: (item: Omit<ImageItem, 'id' | 'addedAt'>) => string;
    removeItem: (id: string) => void;
    getItem: (id: string) => ImageItem | undefined;
    recentCount: number;
    unreviewedRecent: ImageItem[];
    sessionAddedCount: number;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

export function LibraryProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(reducer, {
        items: INITIAL_IMAGES,
        originalItems: INITIAL_IMAGES,
        isShuffled: false,
        sessionAddedCount: 0,
    });

    const unreviewedRecent = state.items.filter(
        i => Date.now() - i.addedAt < 86_400_000 && !i.reviewed,
    );

    const recentCount = unreviewedRecent.length;

    const value: LibraryContextValue = {
        items: state.items,
        isShuffled: state.isShuffled,
        shuffle: () => dispatch({ type: 'SHUFFLE' }),
        resetOrder: () => dispatch({ type: 'RESET_ORDER' }),
        updateItem: (id, patch) => dispatch({ type: 'UPDATE_ITEM', id, patch }),
        addItem: partial => {
            const id = crypto.randomUUID();
            dispatch({ type: 'ADD_ITEM', item: { ...partial, id, addedAt: Date.now() } });
            return id;
        },
        removeItem: id => dispatch({ type: 'REMOVE_ITEM', id }),
        getItem: id => state.items.find(i => i.id === id) ?? state.originalItems.find(i => i.id === id),
        recentCount,
        unreviewedRecent,
        sessionAddedCount: state.sessionAddedCount,
    };

    return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary(): LibraryContextValue {
    const ctx = useContext(LibraryContext);
    if (!ctx) throw new Error('useLibrary must be used within LibraryProvider');
    return ctx;
}
