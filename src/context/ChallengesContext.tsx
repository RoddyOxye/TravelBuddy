import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { loadCheckIns, saveCheckIns } from '../services/checkInsService';
import { CHALLENGES } from '../constants/challenges';
import { toDateKey } from '../utils/dates';
import type { Challenge, CheckIn } from '../types/challenge';

export type ChallengeProgress = { done: number; total: number; completed: boolean };

type ChallengesContextValue = {
  checkIns: CheckIn[];
  loading: boolean;
  completedCount: number;
  isVisited: (placeId: string) => boolean;
  progressOf: (challenge: Challenge) => ChallengeProgress;
  addCheckIn: (placeId: string, photoUri: string) => void;
};

const ChallengesContext = createContext<ChallengesContextValue | null>(null);

export function ChallengesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const uid = user?.uid;
  const [checkIns, setCheckIns] = useState<CheckIn[]>([]);
  // De que conta são as visitas carregadas (enquanto não for a atual, está a carregar)
  const [loadedUid, setLoadedUid] = useState<string | null>(null);

  // Carrega as visitas da conta com sessão iniciada
  useEffect(() => {
    if (!uid) return;

    let cancelled = false;

    loadCheckIns(uid)
      .then(data => {
        if (cancelled) return;
        setCheckIns(data);
        setLoadedUid(uid);
      })
      .catch(error => {
        console.error('Erro ao carregar visitas:', error);
        if (!cancelled) setLoadedUid(uid);
      });

    return () => {
      cancelled = true;
    };
  }, [uid]);

  // Os ids dos locais visitados, num Set (procurar num Set é mais rápido do que numa lista)
  const visitedIds = useMemo(() => new Set(checkIns.map(checkIn => checkIn.placeId)), [checkIns]);

  // Quantos desafios estão concluídos (= quantas medalhas)
  const completedCount = useMemo(
    () =>
      CHALLENGES.filter(challenge => challenge.places.every(place => visitedIds.has(place.id)))
        .length,
    [visitedIds]
  );

  const isVisited = (placeId: string) => visitedIds.has(placeId);

  const progressOf = (challenge: Challenge): ChallengeProgress => {
    const done = challenge.places.filter(place => visitedIds.has(place.id)).length;
    const total = challenge.places.length;
    return { done, total, completed: done === total };
  };

  // Regista uma visita (se o local ainda não tinha sido visitado) e grava
  const addCheckIn = (placeId: string, photoUri: string) => {
    if (!uid || visitedIds.has(placeId)) return;

    const updated = [...checkIns, { placeId, photoUri, date: toDateKey(new Date()) }];
    setCheckIns(updated);
    saveCheckIns(uid, updated).catch(error => console.error('Erro ao guardar visitas:', error));
  };

  return (
    <ChallengesContext
      value={{
        checkIns,
        loading: loadedUid !== uid,
        completedCount,
        isVisited,
        progressOf,
        addCheckIn,
      }}
    >
      {children}
    </ChallengesContext>
  );
}

export function useChallenges() {
  const context = useContext(ChallengesContext);

  if (!context) {
    throw new Error('useChallenges tem de ser usado dentro de <ChallengesProvider>');
  }

  return context;
}