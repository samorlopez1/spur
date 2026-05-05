export interface ImageItem {
    id: string;
    src: string;
    type: 'image' | 'url';
    url?: string;
    siteTitle?: string;
    siteDomain?: string;
    pinId?: string;
    caption: string;
    description: string;
    tags: string[];
    metaTags?: string[];
    colors: string[];
    addedAt: number;
    reviewed?: boolean;
    loading?: boolean;
}

export type NavState =
    | { screen: 'home' }
    | { screen: 'add_url' }
    | { screen: 'photo_picker' }
    | { screen: 'image_detail'; imageId: string };

export interface ScreenProps {
    navigate: (nav: NavState) => void;
}
