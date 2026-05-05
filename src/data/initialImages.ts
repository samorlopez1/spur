import type { ImageItem } from '../types';
import img44 from '../assets/example-images/image 44.png';
import img49 from '../assets/example-images/image 49.png';
import img50 from '../assets/example-images/image 50.png';
import img27 from '../assets/example-images/image 27.png';
import img47 from '../assets/example-images/image 47.png';
import img52 from '../assets/example-images/image 52.png';
import img55 from '../assets/example-images/image 55.png';
import img46 from '../assets/example-images/image 46.png';
import img471 from '../assets/example-images/image 47-1.png';

const t = (offsetDays: number) => Date.now() - offsetDays * 86_400_000;

export const INITIAL_IMAGES: ImageItem[] = [
    {
        id: '1',
        src: img44,
        type: 'image',
        caption: 'Illustrated candle in front of a blue background',
        description: '',
        tags: ['blue', 'art', 'illustration'],
        colors: ['#1e2060', '#4a7fd4', '#e8a0b0', '#e8561e'],
        addedAt: t(7),
        reviewed: true,
    },
    {
        id: '2',
        src: img49,
        type: 'image',
        caption: '',
        description: '',
        tags: ['warm', 'texture'],
        colors: ['#c07850', '#e8c098', '#6b4020', '#a06030'],
        addedAt: t(6),
        reviewed: true,
    },
    {
        id: '3',
        src: img50,
        type: 'image',
        caption: '',
        description: '',
        tags: ['cool', 'minimal'],
        colors: ['#4a6080', '#c0d0e0', '#203050', '#8090a0'],
        addedAt: t(5),
        reviewed: true,
    },
    {
        id: '5',
        src: img27,
        type: 'image',
        caption: '',
        description: '',
        tags: ['nature', 'green'],
        colors: ['#708050', '#b0c880', '#405020', '#90a060'],
        addedAt: t(3),
        reviewed: true,
    },
    {
        id: '6',
        src: img47,
        type: 'image',
        caption: '',
        description: '',
        tags: ['red', 'bold'],
        colors: ['#e05040', '#f09080', '#802030', '#c04050'],
        addedAt: t(2),
        reviewed: true,
    },
    {
        id: '7',
        src: img55,
        type: 'image',
        caption: '',
        description: '',
        tags: ['warm', 'earthy'],
        colors: ['#e8d0b0', '#c09870', '#804830', '#f0e8d8'],
        addedAt: t(1),
        reviewed: true,
    },
    {
        id: '8',
        src: img46,
        type: 'image',
        caption: '',
        description: '',
        tags: ['teal', 'fresh'],
        colors: ['#40a080', '#80d0b0', '#206050', '#a0e0c0'],
        addedAt: t(0),
        reviewed: true,
    },
    {
        id: '9',
        src: img471,
        type: 'image',
        caption: '',
        description: '',
        tags: ['gold', 'warm'],
        colors: ['#d0b060', '#a08040', '#604820', '#e8d090'],
        addedAt: t(0),
        reviewed: true,
    },
];

/** All images available in the photo picker (for adding new items) */
export const ALL_PICKER_IMAGES: string[] = [
    img44, img49, img50, img27, img47, img52, img55, img46, img471,
];
