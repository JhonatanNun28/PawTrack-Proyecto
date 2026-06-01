import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#4CAF82';

export default function HomeScreen() {
  const comidas = [
    { nombre: 'Desayuno', kcal: 210, recomendado: 150, completado: true },
    { nombre: 'Almuerzo', kcal: 0, recomendado: 150, completado: false },
    { nombre: 'Cena', kcal: 0, recomendado: 100, completado: false },
  ];

  const macros = [
    { label: 'Proteína', actual: 12, total: 30, color: '#EF4444' },
    { label: 'Grasa', actual: 8, total: 12, color: '#F97316' },
    { label: 'Carbs', actual: 10, total: 50, color: '#EAB308' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.saludo}>¡Hola, Maria! 🐾</Text>
            <Text style={styles.subSaludo}>Resumen de Luna</Text>
          </View>
          <Ionicons name="notifications-outline" size={24} color="#1A1A2E" />
        </View>

        {/* Anillo de calorías */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Calorías de hoy</Text>
          <View style={styles.ringContainer}>
            <View style={styles.ring}>
              <Text style={styles.ringNumber}>240</Text>
              <Text style={styles.ringLabel}>RESTANTES</Text>
            </View>
          </View>
          <View style={styles.macrosRow}>
            {macros.map((macro) => (
              <View key={macro.label} style={styles.macroItem}>
                <Text style={styles.macroLabel}>{macro.label}</Text>
                <View style={styles.macroBar}>
                  <View style={[styles.macroFill, {
                    width: `${(macro.actual / macro.total) * 100}%`,
                    backgroundColor: macro.color
                  }]} />
                </View>
                <Text style={styles.macroText}>{macro.actual}g / {macro.total}g</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Comidas */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Comidas de hoy</Text>
            <Text style={styles.linkText}>Ver diario &gt;</Text>
          </View>
          {comidas.map((comida) => (
            <View key={comida.nombre} style={styles.mealCard}>
              <View style={styles.mealLeft}>
                {comida.completado
                  ? <Ionicons name="checkmark-circle" size={22} color={GREEN} />
                  : <View style={styles.emptyCircle} />
                }
                <View style={{ marginLeft: 12 }}>
                  <Text style={styles.mealName}>{comida.nombre}</Text>
                  <Text style={styles.mealSub}>{comida.kcal} kcal consumidas</Text>
                </View>
              </View>
              <Ionicons name="add" size={24} color={GREEN} />
            </View>
          ))}
        </View>

        {/* Última actividad */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Última actividad</Text>
          <View style={styles.activityCard}>
            <View style={styles.activityIcon}>
              <Ionicons name="walk" size={20} color={GREEN} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.mealName}>Paseo matutino</Text>
              <Text style={styles.mealSub}>Hoy, 08:30 AM</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[styles.mealName, { color: GREEN }]}>-80 kcal</Text>
              <Text style={styles.mealSub}>30 min</Text>
            </View>
          </View>
        </View>

        {/* Hidratación */}
        <View style={[styles.section, { marginBottom: 24 }]}>
          <View style={styles.activityCard}>
            <View style={[styles.activityIcon, { backgroundColor: '#EFF6FF' }]}>
              <Ionicons name="water" size={20} color="#3B82F6" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.mealName}>Hidratación</Text>
              <View style={styles.hydrationBar}>
                <View style={styles.hydrationFill} />
              </View>
            </View>
            <Text style={[styles.mealName, { color: '#3B82F6' }]}>300/500 ml</Text>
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
  saludo: { fontSize: 22, fontWeight: 'bold', color: '#1A1A2E' },
  subSaludo: { fontSize: 14, color: '#6B7280', marginTop: 2 },
  card: { backgroundColor: '#fff', margin: 16, borderRadius: 20,
    padding: 20, elevation: 2 },
  cardTitle: { fontSize: 16, fontWeight: '600', textAlign: 'center',
    color: '#1A1A2E', marginBottom: 16 },
  ringContainer: { alignItems: 'center', marginBottom: 20 },
  ring: { width: 140, height: 140, borderRadius: 70, borderWidth: 14,
    borderColor: GREEN, alignItems: 'center', justifyContent: 'center',
    borderLeftColor: '#E5E7EB', borderBottomColor: '#E5E7EB' },
  ringNumber: { fontSize: 34, fontWeight: 'bold', color: '#1A1A2E' },
  ringLabel: { fontSize: 11, color: '#6B7280', letterSpacing: 1 },
  macrosRow: { flexDirection: 'row', justifyContent: 'space-between' },
  macroItem: { flex: 1, alignItems: 'center', marginHorizontal: 4 },
  macroLabel: { fontSize: 11, color: '#6B7280', marginBottom: 4 },
  macroBar: { width: '100%', height: 5, backgroundColor: '#F3F4F6',
    borderRadius: 3, marginBottom: 4 },
  macroFill: { height: 5, borderRadius: 3 },
  macroText: { fontSize: 11, color: '#1A1A2E', fontWeight: '500' },
  section: { marginHorizontal: 16, marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A2E' },
  linkText: { fontSize: 13, color: GREEN, fontWeight: '600' },
  mealCard: { backgroundColor: '#fff', borderRadius: 14, padding: 16,
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 8, elevation: 1 },
  mealLeft: { flexDirection: 'row', alignItems: 'center' },
  emptyCircle: { width: 22, height: 22, borderRadius: 11,
    borderWidth: 2, borderColor: '#D1D5DB' },
  mealName: { fontSize: 15, fontWeight: '600', color: '#1A1A2E' },
  mealSub: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  activityCard: { backgroundColor: '#fff', borderRadius: 14, padding: 16,
    flexDirection: 'row', alignItems: 'center', elevation: 1 },
  activityIcon: { width: 42, height: 42, borderRadius: 21,
    backgroundColor: '#F0FBF6', alignItems: 'center', justifyContent: 'center' },
  hydrationBar: { height: 6, backgroundColor: '#DBEAFE', borderRadius: 3,
    marginTop: 6, width: '100%' },
  hydrationFill: { height: 6, width: '60%', backgroundColor: '#3B82F6', borderRadius: 3 },
});