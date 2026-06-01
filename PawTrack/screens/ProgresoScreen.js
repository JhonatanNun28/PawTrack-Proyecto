import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#4CAF82';

export default function ProgresoScreen() {
  const periodos = ['30 días', '90 días', '180 días'];

  const puntosPeso = [7.0, 6.95, 6.9, 6.87, 6.83, 6.8];

  const logros = [
    { nombre: 'Primera semana', desc: '7 días seguidos', icono: 'trophy', ganado: true },
    { nombre: 'Meta cumplida', desc: 'Alcanza tu peso ideal', icono: 'flag', ganado: false },
    { nombre: '1 kg perdido', desc: 'Sigue así', icono: 'trending-down', ganado: false },
    { nombre: 'Atleta', desc: '10 actividades', icono: 'flash', ganado: false },
  ];

  const bcsDescripciones = {
    1: 'Muy delgado', 3: 'Delgado', 5: 'Ideal', 7: 'Sobrepeso', 9: 'Obeso'
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.titulo}>Progreso</Text>
        </View>

        {/* Selector de período */}
        <View style={styles.periodoRow}>
          {periodos.map((p, i) => (
            <TouchableOpacity key={p}
              style={[styles.periodoBtn, i === 0 && styles.periodoBtnActivo]}>
              <Text style={[styles.periodoTxt, i === 0 && styles.periodoTxtActivo]}>
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Card de peso */}
        <View style={styles.card}>
          <View style={styles.pesoRow}>
            <View>
              <Text style={styles.pesoLabel}>Peso actual</Text>
              <Text style={styles.pesoValor}>7.0 kg</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.pesoLabel}>Objetivo</Text>
              <Text style={[styles.pesoValor, { color: GREEN }]}>6.8 kg</Text>
            </View>
          </View>

          {/* Gráfica simple */}
          <View style={styles.graficaContainer}>
            <View style={styles.graficaLinea}>
              {puntosPeso.map((peso, i) => (
                <View key={i} style={styles.puntoWrapper}>
                  <View style={[styles.punto, {
                    marginBottom: (peso - 6.7) * 80,
                    backgroundColor: i === puntosPeso.length - 1 ? GREEN : '#86EFAC'
                  }]} />
                </View>
              ))}
            </View>
            <View style={styles.graficaEtiquetas}>
              {['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'].map((s) => (
                <Text key={s} style={styles.graficaEtiqueta}>{s}</Text>
              ))}
            </View>
          </View>

          <View style={styles.tendenciaRow}>
            <Ionicons name="trending-down" size={16} color={GREEN} />
            <Text style={styles.tendenciaTxt}>  Bajando 0.2 kg por semana — ¡buen ritmo!</Text>
          </View>
        </View>

        {/* BCS */}
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Condición corporal (BCS)</Text>
          <View style={styles.bcsRow}>
            {[1, 3, 5, 7, 9].map((val) => (
              <TouchableOpacity key={val}
                style={[styles.bcsBtn, val === 5 && styles.bcsBtnActivo]}>
                <Text style={[styles.bcsTxt, val === 5 && styles.bcsTxtActivo]}>
                  {val}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.bcsBarraContainer}>
            <View style={styles.bcsBarra} />
            <View style={[styles.bcsIndicador, { left: '42%' }]} />
          </View>
          <Text style={styles.bcsDesc}>
            ✅ Ideal. Costillas palpables sin exceso de cobertura grasa.
          </Text>
        </View>

        {/* Logros */}
        <View style={[styles.card, { marginBottom: 24 }]}>
          <Text style={styles.cardTitulo}>Logros</Text>
          <View style={styles.logrosGrid}>
            {logros.map((logro) => (
              <View key={logro.nombre}
                style={[styles.logroCard, !logro.ganado && styles.logroCardLocked]}>
                <View style={[styles.logroIconBox,
                  { backgroundColor: logro.ganado ? GREEN + '20' : '#F3F4F6' }]}>
                  <Ionicons name={logro.icono} size={24}
                    color={logro.ganado ? GREEN : '#D1D5DB'} />
                </View>
                <Text style={[styles.logroNombre,
                  { color: logro.ganado ? '#1A1A2E' : '#9CA3AF' }]}>
                  {logro.nombre}
                </Text>
                <Text style={styles.logroDesc}>{logro.desc}</Text>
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
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#1A1A2E' },
  periodoRow: { flexDirection: 'row', marginHorizontal: 16,
    marginBottom: 16, backgroundColor: '#fff', borderRadius: 12,
    padding: 4, elevation: 1 },
  periodoBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 10 },
  periodoBtnActivo: { backgroundColor: '#1A1A2E' },
  periodoTxt: { fontSize: 13, color: '#6B7280', fontWeight: '500' },
  periodoTxtActivo: { color: '#fff', fontWeight: '700' },
  card: { backgroundColor: '#fff', marginHorizontal: 16,
    marginBottom: 16, borderRadius: 20, padding: 20, elevation: 1 },
  pesoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  pesoLabel: { fontSize: 13, color: '#6B7280', marginBottom: 4 },
  pesoValor: { fontSize: 28, fontWeight: 'bold', color: '#1A1A2E' },
  graficaContainer: { marginBottom: 12 },
  graficaLinea: { flexDirection: 'row', alignItems: 'flex-end',
    height: 80, justifyContent: 'space-around', marginBottom: 8 },
  puntoWrapper: { alignItems: 'center', justifyContent: 'flex-end', height: 80 },
  punto: { width: 10, height: 10, borderRadius: 5 },
  graficaEtiquetas: { flexDirection: 'row', justifyContent: 'space-around' },
  graficaEtiqueta: { fontSize: 11, color: '#9CA3AF' },
  tendenciaRow: { flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F0FBF6', padding: 10, borderRadius: 10 },
  tendenciaTxt: { fontSize: 13, color: '#1A1A2E', fontWeight: '500' },
  cardTitulo: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 16 },
  bcsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  bcsBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F3F4F6',
    alignItems: 'center', justifyContent: 'center' },
  bcsBtnActivo: { backgroundColor: GREEN },
  bcsTxt: { fontSize: 15, fontWeight: '600', color: '#6B7280' },
  bcsTxtActivo: { color: '#fff' },
  bcsBarraContainer: { height: 8, marginBottom: 12, position: 'relative' },
  bcsBarra: { height: 8, borderRadius: 4, width: '100%',
    backgroundColor: '#E5E7EB' },
  bcsIndicador: { position: 'absolute', top: -3, width: 14,
    height: 14, borderRadius: 7, backgroundColor: GREEN, borderWidth: 2, borderColor: '#fff' },
  bcsDesc: { fontSize: 13, color: '#6B7280', lineHeight: 20 },
  logrosGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  logroCard: { width: '46%', backgroundColor: '#F0FBF6',
    borderRadius: 14, padding: 14, alignItems: 'center' },
  logroCardLocked: { backgroundColor: '#F9F9F9' },
  logroIconBox: { width: 48, height: 48, borderRadius: 24,
    alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  logroNombre: { fontSize: 13, fontWeight: '700', textAlign: 'center', marginBottom: 4 },
  logroDesc: { fontSize: 11, color: '#9CA3AF', textAlign: 'center' },
});