import { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, 
  TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GREEN = '#4CAF82';

export default function NutricionScreen({ navigation }) {
  const [comidas, setComidas] = useState([]);
  const [mascota, setMascota] = useState(null);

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
      else setComidas([]);
    } catch (e) {
      console.log('Error:', e);
    }
  };

  const eliminarAlimento = (id) => {
    Alert.alert(
      'Eliminar alimento',
      '¿Estás seguro de que quieres eliminar este alimento?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar', style: 'destructive',
          onPress: async () => {
            const nuevasComidas = comidas.filter(c => c.id !== id);
            setComidas(nuevasComidas);
            await AsyncStorage.setItem('comidas_hoy',
              JSON.stringify(nuevasComidas));
          }
        }
      ]
    );
  };

  const slots = ['Desayuno', 'Almuerzo', 'Cena', 'Snacks'];
  const recomendados = { Desayuno: 0.33, Almuerzo: 0.33, Cena: 0.22, Snacks: 0.12 };

  const totalKcal = comidas.reduce((sum, c) => sum + c.kcal, 0);
  const metaKcal = mascota?.calorias || 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.titulo}>Diario</Text>
          <Text style={styles.kcalTotal}>
            {totalKcal} / {metaKcal} kcal
          </Text>
        </View>

        {/* Barra de progreso general */}
        <View style={styles.barraContainer}>
          <View style={styles.barra}>
            <View style={[styles.barraFill, {
              width: metaKcal > 0
                ? `${Math.min((totalKcal / metaKcal) * 100, 100)}%`
                : '0%',
              backgroundColor: totalKcal > metaKcal ? '#EF4444' : GREEN
            }]} />
          </View>
          <Text style={styles.barraTxt}>
            {metaKcal - totalKcal > 0
              ? `${metaKcal - totalKcal} kcal restantes`
              : `${totalKcal - metaKcal} kcal sobre la meta`}
          </Text>
        </View>

        {/* Fecha */}
        <View style={styles.fechaRow}>
          <Ionicons name="chevron-back" size={22} color="#6B7280" />
          <Text style={styles.fechaTexto}>
            {new Date().toLocaleDateString('es-EC', {
              weekday: 'long', day: 'numeric', month: 'long'
            })}
          </Text>
          <Ionicons name="chevron-forward" size={22} color="#6B7280" />
        </View>

        {/* Slots de comidas */}
        {slots.map((slot) => {
          const alimentosSlot = comidas.filter(c => c.slot === slot);
          const kcalSlot = alimentosSlot.reduce((sum, c) => sum + c.kcal, 0);
          const recomendado = Math.round(metaKcal * recomendados[slot]);

          return (
            <View key={slot} style={styles.slotCard}>
              {/* Cabecera del slot */}
              <View style={styles.slotHeader}>
                <View>
                  <Text style={styles.slotNombre}>{slot}</Text>
                  <Text style={styles.slotRecomendado}>
                    Recomendado: {recomendado} kcal
                  </Text>
                </View>
                <Text style={[styles.slotKcal,
                  { color: kcalSlot > 0 ? GREEN : '#6B7280' }]}>
                  {kcalSlot} kcal
                </Text>
              </View>

              {/* Alimentos del slot */}
              {alimentosSlot.length > 0 ? (
                alimentosSlot.map((alimento) => (
                  <View key={alimento.id} style={styles.alimentoRow}>
                    <View style={styles.alimentoIcono}>
                      <Text style={{ fontSize: 18 }}>
                        {alimento.nombre.includes('Canin') ||
                         alimento.nombre.includes('Pedigree') ||
                         alimento.nombre.includes('Pro Plan') ? '🥣' :
                         alimento.nombre.includes('Dentastix') ? '🦴' : '🍗'}
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.alimentoNombre}>{alimento.nombre}</Text>
                      <Text style={styles.alimentoDetalle}>
                        {alimento.gramos}g · {alimento.hora}
                      </Text>
                    </View>
                    <Text style={styles.alimentoKcal}>{alimento.kcal} kcal</Text>
                    <TouchableOpacity
                      style={styles.eliminarBtn}
                      onPress={() => eliminarAlimento(alimento.id)}>
                      <Ionicons name="trash-outline" size={18} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                ))
              ) : (
                <Text style={styles.vacio}>Sin alimentos registrados</Text>
              )}

              {/* Botón añadir */}
              <TouchableOpacity style={styles.addBtn}
                onPress={() => navigation.navigate('AgregarAlimento',
                  { slot })}>
                <Ionicons name="add" size={18} color={GREEN} />
                <Text style={styles.addBtnTxt}>Añadir alimento</Text>
              </TouchableOpacity>
            </View>
          );
        })}

        {/* Resumen de macros */}
        {totalKcal > 0 && (
          <View style={styles.resumenCard}>
            <Text style={styles.resumenTitulo}>Resumen del día</Text>
            <View style={styles.resumenRow}>
              {[
                { label: 'Proteína', valor: Math.round(totalKcal * 0.30 / 4), color: '#EF4444', unidad: 'g' },
                { label: 'Grasa', valor: Math.round(totalKcal * 0.20 / 9), color: '#F97316', unidad: 'g' },
                { label: 'Carbs', valor: Math.round(totalKcal * 0.45 / 4), color: '#EAB308', unidad: 'g' },
                { label: 'Fibra', valor: Math.round(totalKcal * 0.05 / 2), color: GREEN, unidad: 'g' },
              ].map((item) => (
                <View key={item.label} style={styles.resumenItem}>
                  <Text style={[styles.resumenValor, { color: item.color }]}>
                    {item.valor}{item.unidad}
                  </Text>
                  <Text style={styles.resumenLabel}>{item.label}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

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
  barraContainer: { marginHorizontal: 20, marginBottom: 12 },
  barra: { height: 8, backgroundColor: '#E5E7EB', borderRadius: 4, marginBottom: 4 },
  barraFill: { height: 8, borderRadius: 4 },
  barraTxt: { fontSize: 12, color: '#6B7280' },
  fechaRow: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12,
    backgroundColor: '#fff', marginBottom: 12 },
  fechaTexto: { fontSize: 15, fontWeight: '600', color: '#1A1A2E',
    textTransform: 'capitalize' },
  slotCard: { backgroundColor: '#fff', marginHorizontal: 16,
    marginBottom: 12, borderRadius: 16, padding: 16, elevation: 1 },
  slotHeader: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 12 },
  slotNombre: { fontSize: 16, fontWeight: '700', color: '#1A1A2E' },
  slotRecomendado: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  slotKcal: { fontSize: 15, fontWeight: '700' },
  alimentoRow: { flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F9F7F4', borderRadius: 10, padding: 10,
    marginBottom: 8, gap: 10 },
  alimentoIcono: { width: 36, height: 36, borderRadius: 10,
    backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  alimentoNombre: { fontSize: 13, fontWeight: '600', color: '#1A1A2E' },
  alimentoDetalle: { fontSize: 11, color: '#6B7280', marginTop: 2 },
  alimentoKcal: { fontSize: 13, fontWeight: '700', color: '#1A1A2E' },
  eliminarBtn: { padding: 4 },
  vacio: { fontSize: 13, color: '#9CA3AF', textAlign: 'center',
    paddingVertical: 8 },
  addBtn: { flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', paddingVertical: 10, marginTop: 4 },
  addBtnTxt: { color: GREEN, fontWeight: '600', fontSize: 14, marginLeft: 4 },
  resumenCard: { backgroundColor: '#fff', marginHorizontal: 16,
    marginBottom: 24, borderRadius: 16, padding: 16, elevation: 1 },
  resumenTitulo: { fontSize: 16, fontWeight: '700',
    color: '#1A1A2E', marginBottom: 16 },
  resumenRow: { flexDirection: 'row', justifyContent: 'space-around' },
  resumenItem: { alignItems: 'center' },
  resumenValor: { fontSize: 20, fontWeight: 'bold' },
  resumenLabel: { fontSize: 12, color: '#6B7280', marginTop: 4 },
});