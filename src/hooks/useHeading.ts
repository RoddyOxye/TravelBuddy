import { useEffect, useState } from 'react';
import type { LocationSubscription } from 'expo-location';
import { watchHeading } from '../services/locationService';

// Direção da bússola em graus (null enquanto o sensor não responde)
export function useHeading(){
    const [heading, setHeading] = useState<number | null>(null);

    useEffect(() => {
        let cancelled = false;
        let subscription: LocationSubscription | null = null;

        watchHeading(degrees => {
            if (!cancelled) setHeading(degrees);
        })
            .then(sub => {
                // Se já saímos do ecrã quando a subscrição ficou pronta, cancela-a logo
                if (cancelled) sub.remove();
                else subscription = sub;
            })
            .catch(error => console.warn('Bússola indisponível', error));

        // Ao sair do ecrã, desliga o sensor (poupa bateria)
        return () => {
            cancelled = true;
            subscription?.remove();
        };
    }, []);

    return heading;
}

// Posição da direção na lista das traduções: 0 = N, 1 = NE, 2 = E, ... 7 = NO
export const toDirectionIndex = (degrees: number) => Math.round(degrees / 45) % 8;