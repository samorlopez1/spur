/// <reference types="vite/client" />

// Allow plain CSS side-effect imports
declare module '*.css' {
    const stylesheet: string;
    export default stylesheet;
}

// Image assets
declare module '*.png' {
    const src: string;
    export default src;
}
declare module '*.jpg' {
    const src: string;
    export default src;
}
declare module '*.svg' {
    const src: string;
    export default src;
}
