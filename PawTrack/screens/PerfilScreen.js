import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#4CAF82';

export default function PerfilScreen() {
  const stats = [
    { label: 'Peso', valor: '7.0 kg', icono: 'scale' },
    { label: 'Altura', valor: '50 cm', icono: 'resize' },
  ];

  const alergias = ['Sin pollo', 'Sin trigo'];

  const opciones = [
    { label: 'Recordatorios de comida', icono: 'notifications' },
    { label: 'Unidades de medida', icono: 'options' },
    { label: 'Notas del veterinario', icono: 'medical' },
    { label: 'Exportar datos', icono: 'download' },
    { label: 'Cerrar sesión', icono: 'log-out', color: '#EF4444' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header verde */}
        <View style={styles.headerVerde}>
          <Text style={styles.headerTitulo}>Perfil de mascota</Text>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="paw" size={48} color={GREEN} />
            </View>
            <TouchableOpacity style={styles.editarAvatar}>
              <Ionicons name="camera" size={14} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.nombreMascota}>Luna</Text>
          <Text style={styles.subNombre}>Mestizo • 5 años</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {stats.map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={styles.statValor}>{stat.valor}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Objetivo calórico */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitulo}>Objetivo calórico</Text>
            <TouchableOpacity>
              <Text style={styles.linkVerde}>Recalcular</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.kcalGrande}>450</Text>
          <Text style={styles.kcalLabel}>kcal</Text>
          <Text style={styles.kcalDesc}>
            Basado en tu objetivo de bajar de peso moderadamente.
          </Text>
        </View>

        {/* Restricciones */}
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Restricciones / Alergias</Text>
          <View style={styles.alergiasRow}>
            {alergias.map((a) => (
              <View key={a} style={styles.alergiaBadge}>
                <Text style={styles.alergiaTxt}>{a}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.addAlergia}>
              <Ionicons name="add" size={16} color={GREEN} />
              <Text style={styles.addAlergiaTxt}>Añadir</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Notas del vet */}
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Notas del Veterinario</Text>
          <View style={styles.notasBox}>
            <Text style={styles.notasTxt}>
              Reducir croquetas al 80% de la porción recomendada. Aumentar
              actividad física a 30 min diarios.
            </Text>
          </View>
        </View>

        {/* Opciones */}
        <View style={[styles.card, { marginBottom: 24 }]}>
          <Text style={styles.cardTitulo}>Configuración</Text>
          {opciones.map((op, i) => (
            <TouchableOpacity key={op.label}
              style={[styles.opcionRow,
                i < opciones.length - 1 && styles.opcionBorde]}>
              <View style={styles.opcionIzq}>
                <Ionicons name={op.icono} size={20}
                  color={op.color || '#6B7280'} />
                <Text style={[styles.opcionTxt, op.color && { color: op.color }]}>
                  {op.label}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#D1D5DB" />
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F7F4' },
  headerVerde: { backgroundColor: GREEN, paddingTop: 20,
    paddingBottom: 30, alignItems: 'center' },
  headerTitulo: { fontSize: 18, fontWeight: '700', color: '#fff', marginBottom: 16 },
  avatarContainer: { position: 'relative', marginBottom: 12 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center', elevation: 4 },
  editarAvatar: { position: 'absolute', bottom: 0, right: 0, width: 28,
    height: 28, borderRadius: 14, backgroundColor: '#FF8C42',
    alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  nombreMascota: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  subNombre: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  statsRow: { flexDirection: 'row', marginHorizontal: 16,
    marginTop: -20, marginBottom: 16, gap: 12 },
  statCard: { flex: 1, backgroundColor: '#fff', borderRadius: 16,
    padding: 16, alignItems: 'center', elevation: 3 },
  statValor: { fontSize: 20, fontWeight: 'bold', color: '#1A1A2E' },
  statLabel: { fontSize: 12, color: '#6B7280', marginTop: 4 },
  card: { backgroundColor: '#fff', marginHorizontal: 16,
    marginBottom: 16, borderRadius: 20, padding: 20, elevation: 1 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 8 },
  cardTitulo: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 12 },
  linkVerde: { fontSize: 13, color: GREEN, fontWeight: '600' },
  kcalGrande: { fontSize: 48, fontWeight: 'bold', color: GREEN, lineHeight: 52 },
  kcalLabel: { fontSize: 14, color: '#6B7280' },
  kcalDesc: { fontSize: 13, color: '#6B7280', marginTop: 8, lineHeight: 18 },
  alergiasRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  alergiaBadge: { backgroundColor: '#FEE2E2', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 6 },
  alergiaTxt: { fontSize: 13, color: '#EF4444', fontWeight: '600' },
  addAlergia: { flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F0FBF6', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 6, gap: 4 },
  addAlergiaTxt: { fontSize: 13, color: GREEN, fontWeight: '600' },
  notasBox: { backgroundColor: '#F9F7F4', borderRadius: 12, padding: 14 },
  notasTxt: { fontSize: 13, color: '#6B7280', lineHeight: 20 },
  opcionRow: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingVertical: 14 },
  opcionBorde: { borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  opcionIzq: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  opcionTxt: { fontSize: 15, color: '#1A1A2E', fontWeight: '500' },
});