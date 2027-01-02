import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { loadTrips, saveTrips } from '../services/tripsService';
import { createId } from '../utils/createId';
import type { Activity, Trip } from '../types/trip';

// O que o formulário "Criar viagem" dá (o id e as listas são preenchidas aqui)
export type NewTrip = Omit<Trip, 'id' | 'activities' | 'checklist'>;

type TripsContextValue = {
    trips: Trip[];
    loading: boolean;
    addTrip: (data: NewTrip) => void;
    saveActivity: (tripId: string, activity: Activity) => void;
    removeActivity: (tripId: string, activityId: string) => void;
    addChecklistItem: (tripId: string, text: string) => void;
    toggleChecklistItem: (tripId: string, itemId: string) => void;
};

const TripsContext = createContext<TripsContextValue | null>(null);

export function TripsProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const uid = user?.uid;
    const [trips, setTrips] = useState<Trip[]>([]);
    // De que conta é a lista carregada (enquanto não for a atual, está a carregar)
    const [loadedUid, setLoadedUid] = useState<string | null>(null);

    // Carrega as viagens da conta com sessão iniciada
    useEffect(() => {
        if (!uid) return;

        let cancelled = false;

        loadTrips(uid)
            .then(data => {
                if (cancelled) return;
                setTrips(data);
                setLoadedUid(uid);
            })
            .catch(error => {
                console.error('Erro ao carregar viagens.', error);
                if (!cancelled) setLoadedUid(uid);
            });

        return () => {
            cancelled = true;
        };
    }, [uid]);

    // Muda a lista (o ecrâ atualiza logo) e grava
    const commit = (updated: Trip[]) => {
        if (!uid) return;
        setTrips(updated);
        saveTrips(uid, updated).catch(error => console.error('Erro ao guardar viagens:', error));
    };

    // Aplica uma alteração a uma só viagem; as outras ficam iguais
    const updateTrip = (tripId: string, change: (trip: Trip) => Trip) => {
        commit(trips.map(trip => (trip.id === tripId ? change(trip) : trip)));
    };

    const addTrip = (data: NewTrip) => {
        commit([...trips, { ...data, id: createId(), activities: [], checklist: [] }]);
    };

    // Acrescenta a atividade, ou substitui-a se já existir (editar)
    const saveActivity = (tripId: string, activity: Activity) => {
        updateTrip(tripId, trip => {
            const exists = trip.activities.some(item => item.id === activity.id);
            const activities = exists
                ? trip.activities.map(item => (item.id === activity.id ? activity : item))
                : [...trip.activities, activity];
            return { ...trip, activities };
        });
    };

    const removeActivity = (tripId: string, activityId: string) => {
        updateTrip(tripId, trip => ({
            ...trip,
            activities: trip.activities.filter(item => item.id !== activityId),
        }));
    };

    const addChecklistItem = (tripId: string, text: string) => {
        updateTrip(tripId, trip => ({
            ...trip,
            checklist: [...trip.checklist, { id: createId(), text, done: false }],
        }));
    };

    const toggleChecklistItem = (tripId: string, itemId: string) => {
        updateTrip(tripId, trip => ({
            ...trip,
            checklist: trip.checklist.map(item =>
                item.id === item.id ? { ...item, done: !item.done } : item
            ),
        }));
    };

    return (
        <TripsContext
            value={{
                trips,
                loading: loadedUid !== uid,
                addTrip,
                saveActivity,
                removeActivity,
                addChecklistItem,
                toggleChecklistItem,
            }}
        >
            {children}
        </TripsContext>
    );
}

export function useTrips() {
    const context = useContext(TripsContext);

    if (!context) {
        throw new Error('useTrips tem de ser usado dentro de <TripsProvider>');
    }

    return context;
}

