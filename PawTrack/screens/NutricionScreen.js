import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#4CAF82';

export default function NutricionScreen() {
  const comidas = [
    {
      nombre: 'Desayuno',
      recomendado: 150,
      alimentos: [{ nombre: 'Royal Canin Mini Adult', cantidad: '60g', kcal: 210 }],
    },
    { nombre: 'Almuerzo', recomendado: 150, alimentos: [] },
    { nombre: 'Cena', recomendado: 100, alimentos: [] },
    { nombre: 'Snacks', recomendado: 50, alimentos: [] },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.titulo}>Diario</Text>
          <Text style={styles.kcalTotal}>210 / 450 kcal</Text>
        </View>

        {/* Selector de fecha */}
        <View style={styles.fechaRow}>
          <TouchableOpacity>
            <Ionicons name="chevron-back" size={22} color="#6B7280" />
          </TouchableOpacity>
          <Text style={styles.fechaTexto}>Hoy, 23 de Mayo</Text>
          <TouchableOpacity>
            <Ionicons name="chevron-forward" size={22} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Comidas */}
        {comidas.map((comida) => {
          const totalKcal = comida.alimentos.reduce((sum, a) => sum + a.kcal, 0);
          return (
            <View key={comida.nombre} style={styles.comidaCard}>
              <View style={styles.comidaHeader}>
                <View>
                  <Text style={styles.comidaNombre}>{comida.nombre}</Text>
                  <Text style={styles.comidaSub}>Recomendado: {comida.recomendado} kcal</Text>
                </View>
                <Text style={[styles.comidaKcal, { color: totalKcal > 0 ? GREEN : '#6B7280' }]}>
                  {totalKcal} kcal
                </Text>
              </View>

              {comida.alimentos.map((alimento) => (
                <View key={alimento.nombre} style={styles.alimentoRow}>
                  <View>
                    <Text style={styles.alimentoNombre}>{alimento.nombre}</Text>
                    <Text style={styles.alimentoSub}>{alimento.cantidad}</Text>
                  </View>
                  <Text style={styles.alimentoKcal}>{alimento.kcal} kcal</Text>
                </View>
              ))}

              <TouchableOpacity style={styles.addBtn}>
                <Ionicons name="add" size={18} color={GREEN} />
                <Text style={styles.addBtnText}>Añadir alimento</Text>
              </TouchableOpacity>
            </View>
          );
        })}

        {/* Resumen del día */}
        <View style={styles.resumenCard}>
          <Text style={styles.resumenTitulo}>Resumen del día</Text>
          <View style={styles.resumenRow}>
            {[
              { label: 'Proteína', valor: '24g', color: '#EF4444' },
              { label: 'Grasa', valor: '18g', color: '#F97316' },
              { label: 'Carbs', valor: '12g', color: '#EAB308' },
              { label: 'Fibra', valor: '6g', color: GREEN },
            ].map((item) => (
              <View key={item.label} style={styles.resumenItem}>
                <Text style={[styles.resumenValor, { color: item.color }]}>{item.valor}</Text>
                <Text style={styles.resumenLabel}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F7F4' },
  header: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#1A1A2E' },
  kcalTotal: { fontSize: 15, fontWeight: '700', color: GREEN },
  fechaRow: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12,
    backgroundColor: '#fff', marginBottom: 12 },
  fechaTexto: { fontSize: 15, fontWeight: '600', color: '#1A1A2E' },
  comidaCard: { backgroundColor: '#fff', marginHorizontal: 16,
    marginBottom: 12, borderRadius: 16, padding: 16, elevation: 1 },
  comidaHeader: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 8 },
  comidaNombre: { fontSize: 16, fontWeight: '700', color: '#1A1A2E' },
  comidaSub: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  comidaKcal: { fontSize: 15, fontWeight: '700' },
  alimentoRow: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', backgroundColor: '#F9F7F4', borderRadius: 10,
    padding: 12, marginBottom: 8 },
  alimentoNombre: { fontSize: 14, fontWeight: '600', color: '#1A1A2E' },
  alimentoSub: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  alimentoKcal: { fontSize: 14, fontWeight: '600', color: '#1A1A2E' },
  addBtn: { flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', paddingVertical: 10, marginTop: 4 },
  addBtnText: { color: GREEN, fontWeight: '600', fontSize: 14, marginLeft: 4 },
  resumenCard: { backgroundColor: '#fff', marginHorizontal: 16,
    marginBottom: 24, borderRadius: 16, padding: 16, elevation: 1 },
  resumenTitulo: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 16 },
  resumenRow: { flexDirection: 'row', justifyContent: 'space-around' },
  resumenItem: { alignItems: 'center' },
  resumenValor: { fontSize: 20, fontWeight: 'bold' },
  resumenLabel: { fontSize: 12, color: '#6B7280', marginTop: 4 },
});