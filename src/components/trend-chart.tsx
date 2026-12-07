import { useState } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import { usePalette } from '@/hooks/use-palette';

type Point = { label: string; value: number };
export function TrendChart({
  title,
  points,
  suffix = '',
  color,
}: {
  title?: string;
  points: Point[];
  suffix?: string;
  color?: string;
}) {
  const colors = usePalette();
  const [chartWidth, setChartWidth] = useState(0);
  const values = points.map((point) => point.value);
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const range = Math.max(maximum - minimum, 1);
  const left = 14;
  const right = Math.max(left + 1, chartWidth - 14);
  const top = 12;
  const bottom = 86;
  const lineColor = color ?? colors.chart;
  const formatted = (value: number) => Number.isInteger(value) ? String(value) : value.toFixed(1);
  const coordinates = points.map((point, index) => ({
    x: left + (points.length < 2 ? (right - left) / 2 : (right - left) * index / (points.length - 1)),
    y: bottom - (points.length < 2 ? 0.55 : (point.value - minimum) / range) * (bottom - top),
  }));

  const onLayout = (event: LayoutChangeEvent) => setChartWidth(event.nativeEvent.layout.width);

  return (
    <View style={styles.wrap}>
      {title ? <Text style={[styles.title, { color: colors.text }]}>{title}</Text> : null}
      <View
        accessibilityRole="image"
        accessibilityLabel={title ? title + ', gráfico de tendencia' : 'Gráfico de tendencia'}
        onLayout={onLayout}
        style={styles.chart}>
        {[0, 1, 2].map((index) => (
          <View key={index} style={[styles.gridLine, { top: 12 + index * 34, backgroundColor: colors.line }]} />
        ))}
        {coordinates.slice(1).map((point, index) => {
          const previous = coordinates[index];
          const dx = point.x - previous.x;
          const dy = point.y - previous.y;
          const length = Math.sqrt(dx * dx + dy * dy);
          const angle = Math.atan2(dy, dx) * 180 / Math.PI;
          return (
            <View
              key={'line-' + index}
              pointerEvents="none"
              style={[
                styles.segment,
                {
                  left: (previous.x + point.x) / 2 - length / 2,
                  top: (previous.y + point.y) / 2 - 1.5,
                  width: length,
                  backgroundColor: lineColor,
                  transform: [{ rotate: angle + 'deg' }],
                },
              ]}
            />
          );
        })}
        {coordinates.map((point, index) => (
          <View
            key={'point-' + index}
            style={[
              styles.point,
              {
                left: point.x - 5,
                top: point.y - 5,
                backgroundColor: colors.surface,
                borderColor: lineColor,
              },
            ]}
          />
        ))}
      </View>
      <View style={styles.labels}>
        {points.map((point, index) => (
          <View key={point.label + index} style={styles.labelCell}>
            <Text numberOfLines={1} style={[styles.label, { color: colors.muted }]}>{point.label}</Text>
            <Text style={[styles.value, { color: colors.text }]}>{formatted(point.value)}{suffix}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 2 },
  title: { fontSize: 14, fontWeight: '600', marginBottom: 4 },
  chart: { height: 104, position: 'relative' },
  gridLine: { position: 'absolute', left: 0, right: 0, height: 1 },
  segment: { position: 'absolute', height: 3, borderRadius: 4 },
  point: { position: 'absolute', width: 10, height: 10, borderRadius: 5, borderWidth: 2 },
  labels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 },
  labelCell: { flex: 1, alignItems: 'center', gap: 3 },
  label: { fontSize: 11 },
  value: { fontSize: 12, fontWeight: '600' },
});
