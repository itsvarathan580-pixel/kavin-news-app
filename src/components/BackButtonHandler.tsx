import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { toast } from 'sonner';

export const BackButtonHandler = () => {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (!Capacitor.isNativePlatform()) return;

        let lastTimeBackPress = 0;
        const timePeriodToExit = 2000;

        const backButtonListener = CapacitorApp.addListener('backButton', ({ canGoBack }) => {
            // If we are not on the root paths, go back nicely
            if (location.pathname !== '/' && location.pathname !== '/home') {
                navigate(-1);
            } else {
                // If we are on the home view, we might want to exit
                const currentTime = new Date().getTime();
                if (currentTime - lastTimeBackPress < timePeriodToExit) {
                    CapacitorApp.exitApp();
                } else {
                    toast("திரும்பவும் வெளியேற அழுத்தவும்", { duration: 2000 }); // "Press back again to exit" in Tamil
                    lastTimeBackPress = currentTime;
                }
            }
        });

        return () => {
            backButtonListener.then(listener => listener.remove());
        };
    }, [navigate, location]);

    return null;
};
