import { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GREEN = '#4CAF82';

export default function HomeScreen({ navigation }) {
  const [mascota, setMascota] = useState(null);
  const [comidas, setComidas] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      cargarDatos();
    });
    return unsubscribe;
  }, [navigation]);

  const cargarDatos = async () => {
    try {
      const mascotaGuardada = await AsyncStorage.getItem('mascota');
      if (mascotaGuardada) setMascota(JSON.parse(mascotaGuardada));

      const comidasGuardadas = await AsyncStorage.getItem('comidas_hoy');
      if (comidasGuardadas) setComidas(JSON.parse(comidasGuardadas));
    } catch (e) {
      console.log('Error cargando datos:', e);
    }
  };

  const caloriasConsumidas = comidas.reduce((sum, c) => sum + c.kcal, 0);
  const caloriasRestantes = mascota ? mascota.calorias - caloriasConsumidas : 0;
  const porcentaje = mascota ? (caloriasConsumidas / mascota.calorias) * 100 : 0;

  const slotsComidas = [
    { nombre: 'Desayuno', recomendado: Math.round((mascota?.calorias || 0) * 0.33) },
    { nombre: 'Almuerzo', recomendado: Math.round((mascota?.calorias || 0) * 0.33) },
    { nombre: 'Cena', recomendado: Math.round((mascota?.calorias || 0) * 0.22) },
    { nombre: 'Snacks', recomendado: Math.round((mascota?.calorias || 0) * 0.12) },
  ];

  const macros = [
    {
      label: 'Proteína', actual: Math.round(caloriasConsumidas * 0.30 / 4),
      total: Math.round((mascota?.calorias || 0) * 0.30 / 4), color: '#EF4444'
    },
    {
      label: 'Grasa', actual: Math.round(caloriasConsumidas * 0.20 / 9),
      total: Math.round((mascota?.calorias || 0) * 0.20 / 9), color: '#F97316'
    },
    {
      label: 'Carbs', actual: Math.round(caloriasConsumidas * 0.45 / 4),
      total: Math.round((mascota?.calorias || 0) * 0.45 / 4), color: '#EAB308'
    },
  ];

  if (!mascota) return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Cargando...</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.saludo}>¡Hola! 🐾</Text>
            <Text style={styles.subSaludo}>Resumen de {mascota.nombre}</Text>
          </View>
          <Ionicons name="notifications-outline" size={24} color="#1A1A2E" />
        </View>

        {/* Anillo de calorías */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Calorías de hoy</Text>
          <View style={styles.ringContainer}>
            <View style={[styles.ring, {
              borderColor: caloriasRestantes > 0 ? GREEN : '#EF4444'
            }]}>
              <Text style={styles.ringNumber}>{caloriasRestantes}</Text>
              <Text style={styles.ringLabel}>RESTANTES</Text>
            </View>
          </View>
          <View style={styles.kcalResumen}>
            <Text style={styles.kcalTxt}>Meta: {mascota.calorias} kcal</Text>
            <Text style={styles.kcalTxt}>Consumidas: {caloriasConsumidas} kcal</Text>
          </View>

          {/* Macros */}
          <View style={styles.macrosRow}>
            {macros.map((macro) => (
              <View key={macro.label} style={styles.macroItem}>
                <Text style={styles.macroLabel}>{macro.label}</Text>
                <View style={styles.macroBar}>
                  <View style={[styles.macroFill, {
                    width: macro.total > 0
                      ? `${Math.min((macro.actual / macro.total) * 100, 100)}%`
                      : '0%',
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
          {slotsComidas.map((slot) => {
            const alimentosSlot = comidas.filter(c => c.slot === slot.nombre);
            const kcalSlot = alimentosSlot.reduce((sum, c) => sum + c.kcal, 0);
            return (
              <View key={slot.nombre} style={styles.mealCard}>
                <View style={styles.mealLeft}>
                  {kcalSlot > 0
                    ? <Ionicons name="checkmark-circle" size={22} color={GREEN} />
                    : <View style={styles.emptyCircle} />
                  }
                  <View style={{ marginLeft: 12 }}>
                    <Text style={styles.mealName}>{slot.nombre}</Text>
                    <Text style={styles.mealSub}>{kcalSlot} kcal consumidas</Text>
                  </View>
                </View>
                <TouchableOpacity onPress={() => navigation.navigate('AgregarAlimento',
                  { slot: slot.nombre })}>
                  <Ionicons name="add" size={24} color={GREEN} />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        {/* Info mascota */}
        <View style={[styles.card, { marginBottom: 24 }]}>
          <Text style={styles.cardTitle}>Perfil de {mascota.nombre}</Text>
          <View style={styles.infoGrid}>
            {[
              { label: 'Especie', valor: mascota.especie },
              { label: 'Raza', valor: mascota.raza },
              { label: 'Peso', valor: `${mascota.peso} kg` },
              { label: 'Edad', valor: `${mascota.edad} años` },
              { label: 'Objetivo', valor: mascota.objetivo },
              { label: 'Meta diaria', valor: `${mascota.calorias} kcal` },
            ].map((item) => (
              <View key={item.label} style={styles.infoItem}>
                <Text style={styles.infoLabel}>{item.label}</Text>
                <Text style={styles.infoValor}>{item.valor}</Text>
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
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8
  },
  saludo: { fontSize: 22, fontWeight: 'bold', color: '#1A1A2E' },
  subSaludo: { fontSize: 14, color: '#6B7280', marginTop: 2 },
  card: {
    backgroundColor: '#fff', margin: 16, borderRadius: 20,
    padding: 20, elevation: 2
  },
  cardTitle: {
    fontSize: 16, fontWeight: '600', textAlign: 'center',
    color: '#1A1A2E', marginBottom: 16
  },
  ringContainer: { alignItems: 'center', marginBottom: 12 },
  ring: {
    width: 140, height: 140, borderRadius: 70, borderWidth: 14,
    alignItems: 'center', justifyContent: 'center'
  },
  ringNumber: { fontSize: 34, fontWeight: 'bold', color: '#1A1A2E' },
  ringLabel: { fontSize: 11, color: '#6B7280', letterSpacing: 1 },
  kcalResumen: {
    flexDirection: 'row', justifyContent: 'space-between',
    marginBottom: 16, paddingHorizontal: 8
  },
  kcalTxt: { fontSize: 12, color: '#6B7280' },
  macrosRow: { flexDirection: 'row', justifyContent: 'space-between' },
  macroItem: { flex: 1, alignItems: 'center', marginHorizontal: 4 },
  macroLabel: { fontSize: 11, color: '#6B7280', marginBottom: 4 },
  macroBar: {
    width: '100%', height: 5, backgroundColor: '#F3F4F6',
    borderRadius: 3, marginBottom: 4
  },
  macroFill: { height: 5, borderRadius: 3 },
  macroText: { fontSize: 11, color: '#1A1A2E', fontWeight: '500' },
  section: { marginHorizontal: 16, marginBottom: 16 },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 12
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A2E' },
  linkText: { fontSize: 13, color: GREEN, fontWeight: '600' },
  mealCard: {
    backgroundColor: '#fff', borderRadius: 14, padding: 16,
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 8, elevation: 1
  },
  mealLeft: { flexDirection: 'row', alignItems: 'center' },
  emptyCircle: {
    width: 22, height: 22, borderRadius: 11,
    borderWidth: 2, borderColor: '#D1D5DB'
  },
  mealName: { fontSize: 15, fontWeight: '600', color: '#1A1A2E' },
  mealSub: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  infoItem: {
    width: '47%', backgroundColor: '#F9F7F4',
    borderRadius: 12, padding: 12
  },
  infoLabel: { fontSize: 11, color: '#6B7280', marginBottom: 4 },
  infoValor: { fontSize: 15, fontWeight: '700', color: '#1A1A2E' },
});