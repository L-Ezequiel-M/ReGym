import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { AppButton, Card, IconButton, LabeledInput, Page, PageHeading, PageTop, Pill, SectionTitle } from '@/components/design';
import { useFitness } from '@/state/fitness-context';
import { usePalette } from '@/hooks/use-palette';
import { formatDate, isValidPastOrToday, todayISO } from '@/utils/dates';
import { displayToKg, formatWeight } from '@/utils/units';

function optionalNumber(value: string) {
  if (!value.trim()) return null;
  const parsed = Number(value.replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : null;
}

export default function MeasurementScreen() {
  const router = useRouter();
  const colors = usePalette();
  const { metrics, addMetric, updateMetric, deleteMetric, weightUnit } = useFitness();
  const [weight, setWeight] = useState('');
  const [bodyFat, setBodyFat] = useState('');
  const [date, setDate] = useState(todayISO());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const previousUnit = useRef(weightUnit);
  const enteredWeight = optionalNumber(weight);
  const numericWeight = enteredWeight === null ? null : displayToKg(enteredWeight, weightUnit);
  const numericBodyFat = optionalNumber(bodyFat);
  const invalidBodyFat = bodyFat.trim().length > 0 && numericBodyFat === null;
  const validDate = isValidPastOrToday(date);
  const canSave = numericWeight !== null && numericWeight > 0 && !invalidBodyFat && validDate;

  useEffect(() => {
    if (previousUnit.current === weightUnit) return;
    const currentVisibleWeight = optionalNumber(weight);
    if (currentVisibleWeight !== null) {
      setWeight(formatWeight(displayToKg(currentVisibleWeight, previousUnit.current), weightUnit));
    }
    previousUnit.current = weightUnit;
  }, [weightUnit]);

  const resetForm = () => {
    setWeight('');
    setBodyFat('');
    setDate(todayISO());
    setEditingId(null);
    setMessage('');
  };

  const save = () => {
    if (numericWeight === null || numericWeight <= 0 || invalidBodyFat || !validDate) return;
    const bodyFatValue = numericBodyFat;
    if (editingId) updateMetric(editingId, numericWeight, bodyFatValue, date);
    else addMetric(numericWeight, bodyFatValue, date);
    setMessage(editingId ? 'Medición actualizada.' : 'Medición guardada localmente.');
    setWeight('');
    setBodyFat('');
    setDate(todayISO());
    setEditingId(null);
  };

  const startEdit = (metricId: string) => {
    const metric = metrics.find((item) => item.id === metricId);
    if (!metric) return;
    setEditingId(metric.id);
    setWeight(formatWeight(metric.weight, weightUnit));
    setBodyFat(metric.bodyFat === null ? '' : String(metric.bodyFat));
    setDate(metric.date);
    setConfirmDeleteId(null);
    setMessage('');
  };

  const confirmDelete = () => {
    if (!confirmDeleteId) return;
    deleteMetric(confirmDeleteId);
    if (editingId === confirmDeleteId) resetForm();
    setConfirmDeleteId(null);
    setMessage('Medición eliminada.');
  };

  return (
    <Page insetWebNav={false}>
      <PageTop />
      <PageHeading eyebrow="Medición corporal" title={editingId ? 'Editar medida' : 'Registrar medida'} subtitle="Guardá tu peso corporal y, si lo sabés, tu porcentaje de grasa." />
      <Card style={styles.form}>
        <View style={styles.inputs}>
          <LabeledInput label="Peso corporal" value={weight} onChangeText={setWeight} placeholder="Ej. 75,5" keyboardType="decimal-pad" suffix={weightUnit} />
          <LabeledInput label="Grasa corporal" value={bodyFat} onChangeText={setBodyFat} placeholder="Opcional" keyboardType="decimal-pad" suffix="%" />
        </View>
        <LabeledInput label="Fecha (AAAA-MM-DD)" value={date} onChangeText={setDate} placeholder="AAAA-MM-DD" />
        {date && !validDate ? <Text style={[styles.error, { color: colors.red }]}>Ingresá una fecha válida que no sea futura.</Text> : null}
        {invalidBodyFat ? <Text style={[styles.error, { color: colors.red }]}>El porcentaje debe ser un número.</Text> : null}
        <AppButton onPress={save} disabled={!canSave}>{editingId ? 'Guardar cambios' : 'Guardar medida'}</AppButton>
        {editingId ? <AppButton variant="quiet" onPress={resetForm}>Cancelar edición</AppButton> : null}
        {message ? <Pill tone="green">{message}</Pill> : null}
      </Card>

      <View>
        <SectionTitle title="Historial de peso corporal" />
        {metrics.length ? (
          <Card style={{ gap: 0 }}>
            {[...metrics].sort((a, b) => b.date.localeCompare(a.date)).map((metric, index) => (
              <View key={metric.id} style={[styles.metricRow, { borderBottomColor: colors.line }, index === metrics.length - 1 && { borderBottomWidth: 0 }]}>
                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.metricTitleRow}>
                    <Text style={[styles.metricValue, { color: colors.text }]}>{formatWeight(metric.weight, weightUnit)} {weightUnit}</Text>
                    {metric.source === 'demo' ? <Pill>DEMO</Pill> : null}
                  </View>
                  <Text style={[styles.meta, { color: colors.muted }]}>{formatDate(metric.date)}{metric.bodyFat === null ? '' : ' · ' + metric.bodyFat.toFixed(1) + '% grasa'}</Text>
                  {confirmDeleteId === metric.id ? (
                    <View style={[styles.confirm, { backgroundColor: colors.surfaceSoft }]}>
                      <Text style={[styles.meta, { color: colors.text }]}>¿Eliminar esta medición? Los gráficos se actualizarán.</Text>
                      <View style={styles.actions}>
                        <AppButton variant="danger" onPress={confirmDelete}>Eliminar</AppButton>
                        <AppButton variant="quiet" onPress={() => setConfirmDeleteId(null)}>Cancelar</AppButton>
                      </View>
                    </View>
                  ) : null}
                </View>
                <IconButton label="Editar medición" symbol="✎" onPress={() => startEdit(metric.id)} />
                <IconButton label="Eliminar medición" symbol="×" tone="danger" onPress={() => setConfirmDeleteId(metric.id)} />
              </View>
            ))}
          </Card>
        ) : <Card><Text style={[styles.meta, { color: colors.muted }]}>Todavía no hay mediciones guardadas.</Text></Card>}
      </View>
      <AppButton variant="secondary" onPress={() => router.back()}>Volver</AppButton>
    </Page>
  );
}

const styles = StyleSheet.create({
  form: { maxWidth: 700 },
  inputs: { flexDirection: 'row', gap: 12 },
  error: { fontSize: 12, lineHeight: 17 },
  metricRow: { minHeight: 74, paddingVertical: 12, borderBottomWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  metricTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  metricValue: { fontSize: 15, fontWeight: '700' },
  meta: { fontSize: 12, lineHeight: 17 },
  confirm: { padding: 10, borderRadius: 12, marginTop: 8, gap: 8 },
  actions: { flexDirection: 'row', gap: 8 },
});



