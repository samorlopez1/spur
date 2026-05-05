import { useState, useEffect } from 'react';
import iphoneBezel from './assets/iphone_bezel.png';
import StatusBar from './components/StatusBar/StatusBar';
import CustomCursor from './components/CustomCursor/CustomCursor';
import { LibraryProvider } from './context/LibraryContext';
import { KeyboardProvider } from './context/KeyboardContext';
import SimulatedKeyboard from './components/SimulatedKeyboard/SimulatedKeyboard';
import HomeScreen from './screens/HomeScreen/HomeScreen';
import AddUrlScreen from './screens/AddUrlScreen/AddUrlScreen';
import PhotoPickerScreen from './screens/PhotoPickerScreen/PhotoPickerScreen';
import ImageDetailScreen from './screens/ImageDetailScreen/ImageDetailScreen';
import type { NavState } from './types';

function PhoneApp() {
    const [nav, setNav] = useState<NavState>({ screen: 'home' });

    const navigate = (next: NavState) => setNav(next);

    const renderScreen = () => {
        switch (nav.screen) {
            case 'home': return <HomeScreen navigate={navigate} />;
            case 'add_url': return <AddUrlScreen navigate={navigate} />;
            case 'photo_picker': return <PhotoPickerScreen navigate={navigate} />;
            case 'image_detail': return <ImageDetailScreen imageId={nav.imageId} navigate={navigate} />;
        }
    };

    return renderScreen();
}

export default function App() {
    const [scale, setScale] = useState(1);

    useEffect(() => {
        const compute = () => {
            const maxH = window.innerHeight - 32;
            const maxW = window.innerWidth - 32;
            setScale(Math.min(1, maxH / 844, maxW / 390));
        };
        compute();
        window.addEventListener('resize', compute);
        return () => window.removeEventListener('resize', compute);
    }, []);

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100vw',
            height: '100vh',
            background: '#e2e2e2',
            overflow: 'hidden',
        }}>
            <CustomCursor />
            {/* Wrapper: owns the scale transform and provides the stacking context */}
            <div style={{
                position: 'relative',
                width: 390,
                height: 844,
                transform: `scale(${scale})`,
                transformOrigin: 'center center',
                flexShrink: 0,
            }}>
                {/* Phone screen — clips content to rounded corners */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 54,
                    overflow: 'hidden',
                    boxShadow: '0 50px 120px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,0,0,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                }}>
                    <KeyboardProvider>
                        <StatusBar />
                        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', minHeight: 0 }}>
                            <LibraryProvider>
                                <PhoneApp />
                            </LibraryProvider>
                        </div>
                        <SimulatedKeyboard />
                    </KeyboardProvider>
                </div>

                {/* iPhone bezel — separate div, outside the clipping context, overlaid on top */}
                <img
                    src={iphoneBezel}
                    alt=""
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '111%',
                        pointerEvents: 'none',
                        zIndex: 9999,
                        objectFit: 'fill',
                    }}
                />
            </div>
        </div>
    );
}
