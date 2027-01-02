
import { useMemo } from 'react';
import { useTrips } from '../context/TripsContext';
import { toDateKey, getTripDays } from '../utils/dates';
 
// Estatísticas do Perfil, calculadas a partir das viagens guardadas
export function useTravelStats() {
  const { trips } = useTrips();
  const today = toDateKey(new Date());
 
  return useMemo(() => {
    // Viagens concluídas (já acabaram), da mais recente para a mais antiga
    const completedTrips = trips
      .filter(trip => trip.endDate < today)
      .sort((a, b) => b.endDate.localeCompare(a.endDate))
      .map(trip => ({ trip, days: getTripDays(trip.startDate, trip.endDate).length }));
 
    // Locais visitados: atividades de dias que já passaram (ou de hoje), em todas as viagens
    const placesCount = trips.reduce(
      (total, trip) => total + trip.activities.filter(activity => activity.date <= today).length,
      0
    );
 
    return { completedTrips, tripsCount: completedTrips.length, placesCount };
  }, [trips, today]);
}