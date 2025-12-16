// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import Sidebar from "./assets/components/sidebar.jsx";
import Header from "./assets/components/header.jsx"; 
import Videolist from "./assets/components/videolist.jsx";

function App() {
    const [headerVisible, setHeaderVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const mainRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = mainRef.current?.scrollTop || 0;
            
            if (currentScrollY > lastScrollY && currentScrollY > 50) {
                // Прокрутка вниз и достаточно далеко от верха
                setHeaderVisible(false);
            } else if (currentScrollY < lastScrollY) {
                // Прокрутка вверх
                setHeaderVisible(true);
            }
            
            setLastScrollY(currentScrollY);
        };

        const mainElement = mainRef.current;
        if (mainElement) {
            mainElement.addEventListener('scroll', handleScroll);
        }

        return () => {
            if (mainElement) {
                mainElement.removeEventListener('scroll', handleScroll);
            }
        };
    }, [lastScrollY]);

    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                <Header headerVisible={headerVisible} />
                <main ref={mainRef}>
                    <Videolist/>
                </main>
            </div>
        </div>
    )
}

export default App;