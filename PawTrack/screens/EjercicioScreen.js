import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#4CAF82';
const ORANGE = '#FF8C42';

export default function EjercicioScreen() {
  const categorias = ['Todos', 'Cardio', 'Fuerza', 'Relajación'];
  
  const actividades = [
    { nombre: 'Paseo moderado', intensidad: 'Media', duracion: '30 min',
      kcal: 80, tipo: 'Perro', icono: 'walk', color: '#10B981' },
    { nombre: 'Juego con pelota', intensidad: 'Alta', duracion: '15 min',
      kcal: 120, tipo: 'Perro', icono: 'tennisball', color: '#EF4444' },
    { nombre: 'Masaje relajante', intensidad: 'Baja', duracion: '20 min',
      kcal: 20, tipo: 'Gato', icono: 'heart', color: '#8B5CF6' },
    { nombre: 'Carrera libre', intensidad: 'Alta', duracion: '20 min',
      kcal: 150, tipo: 'Ambos', icono: 'flash', color: '#EF4444' },
    { nombre: 'Natación', intensidad: 'Media', duracion: '25 min',
      kcal: 100, tipo: 'Perro', icono: 'water', color: '#3B82F6' },
    { nombre: 'Yoga canino', intensidad: 'Baja', duracion: '30 min',
      kcal: 30, tipo: 'Ambos', icono: 'leaf', color: GREEN },
  ];

  const intensidadColor = { 'Alta': '#EF4444', 'Media': ORANGE, 'Baja': '#10B981' };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.titulo}>Actividades</Text>
        </View>

        {/* Filtros */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={styles.filtrosContainer}>
          {categorias.map((cat, i) => (
            <TouchableOpacity key={cat}
              style={[styles.filtroBtn, i === 0 && styles.filtroBtnActivo]}>
              <Text style={[styles.filtroTxt, i === 0 && styles.filtroTxtActivo]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Destacado */}
        <View style={styles.destacadoCard}>
          <View style={styles.destacadoOverlay}>
            <View style={styles.destacadoIconContainer}>
              <Ionicons name="walk" size={48} color="rgba(255,255,255,0.8)" />
            </View>
          </View>
          <View style={styles.destacadoBadgesRow}>
            <View style={styles.badgeDestacado}>
              <Text style={styles.badgeDestacadoTxt}>DESTACADO</Text>
            </View>
            <View style={styles.badgeKcal}>
              <Text style={styles.badgeKcalTxt}>-80 kcal</Text>
            </View>
          </View>
          <Text style={styles.destacadoNombre}>Paseo moderado</Text>
          <Text style={styles.destacadoSub}>30 min de actividad cardiovascular</Text>
        </View>

        {/* Grid de actividades */}
        <View style={styles.section}>
          <Text style={styles.sectionTitulo}>Todas las actividades</Text>
          <View style={styles.grid}>
            {actividades.map((act) => (
              <TouchableOpacity key={act.nombre} style={styles.actCard}>
                <View style={[styles.actIconBox, { backgroundColor: act.color + '20' }]}>
                  <Ionicons name={act.icono} size={28} color={act.color} />
                </View>
                <View style={styles.tipoBadge}>
                  <Text style={styles.tipoBadgeTxt}>{act.tipo}</Text>
                </View>
                <Text style={styles.actNombre}>{act.nombre}</Text>
                <View style={styles.actIntensidadRow}>
                  <View style={[styles.dot, { backgroundColor: intensidadColor[act.intensidad] }]} />
                  <Text style={styles.actIntensidad}>{act.intensidad}</Text>
                </View>
                <View style={styles.actStatsRow}>
                  <Text style={styles.actStat}>{act.duracion}</Text>
                  <Text style={[styles.actStat, { color: GREEN, fontWeight: '700' }]}>
                    {act.kcal} kcal
                  </Text>
                </View>
              </TouchableOpacity>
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
  filtrosContainer: { paddingHorizontal: 16, marginBottom: 16 },
  filtroBtn: { paddingHorizontal: 18, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#fff', marginRight: 8, elevation: 1 },
  filtroBtnActivo: { backgroundColor: '#1A1A2E' },
  filtroTxt: { fontSize: 14, color: '#6B7280', fontWeight: '500' },
  filtroTxtActivo: { color: '#fff', fontWeight: '700' },
  destacadoCard: { marginHorizontal: 16, marginBottom: 20, borderRadius: 20,
    backgroundColor: '#2D4A3E', padding: 20, minHeight: 160, justifyContent: 'flex-end' },
  destacadoOverlay: { position: 'absolute', top: 0, right: 0,
    bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center' },
  destacadoIconContainer: { opacity: 0.3 },
  destacadoBadgesRow: { flexDirection: 'row', marginBottom: 8, gap: 8 },
  badgeDestacado: { backgroundColor: ORANGE, borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 3 },
  badgeDestacadoTxt: { color: '#fff', fontSize: 11, fontWeight: '700' },
  badgeKcal: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 3 },
  badgeKcalTxt: { color: '#fff', fontSize: 11, fontWeight: '600' },
  destacadoNombre: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  destacadoSub: { fontSize: 13, color: 'rgba(255,255,255,0.7)' },
  section: { marginHorizontal: 16, marginBottom: 24 },
  sectionTitulo: { fontSize: 17, fontWeight: '700', color: '#1A1A2E', marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  actCard: { backgroundColor: '#fff', borderRadius: 16, padding: 14,
    width: '47%', elevation: 1 },
  actIconBox: { width: 52, height: 52, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  tipoBadge: { position: 'absolute', top: 12, right: 12,
    backgroundColor: '#F3F4F6', borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  tipoBadgeTxt: { fontSize: 10, color: '#6B7280', fontWeight: '600' },
  actNombre: { fontSize: 13, fontWeight: '700', color: '#1A1A2E', marginBottom: 4 },
  actIntensidadRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  dot: { width: 7, height: 7, borderRadius: 4, marginRight: 5 },
  actIntensidad: { fontSize: 12, color: '#6B7280' },
  actStatsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  actStat: { fontSize: 12, color: '#6B7280' },
});