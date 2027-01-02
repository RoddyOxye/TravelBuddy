import { View, StyleSheet } from 'react-native';

type Props = {
  progress: number; // de 0 (vazia) a 1 (cheia)
  fillColor: string;
  trackColor: string;
};

// Barra de progresso reutilizável (desafios, caderneta)
export default function ProgressBar({ progress, fillColor, trackColor }: Props) {
  const percent = Math.min(Math.max(progress, 0), 1) * 100;

  return (
    <View style={[styles.track, { backgroundColor: trackColor }]}>
      <View style={[styles.fill, { width: `${percent}%`, backgroundColor: fillColor }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 8, borderRadius: 4, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
});