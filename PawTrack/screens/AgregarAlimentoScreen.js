import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet,
  TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GREEN = '#4CAF82';

const ALIMENTOS_BASE = [
  { nombre: 'Royal Canin Mini Adult', marca: 'Royal Canin',
    categoria: 'Croquetas', kcal: 340 },
  { nombre: 'Pedigree Adult', marca: 'Pedigree',
    categoria: 'Croquetas', kcal: 320 },
  { nombre: 'Pollo cocido', marca: 'Casero',
    categoria: 'Comida casera', kcal: 165 },
  { nombre: 'Arroz cocido', marca: 'Casero',
    categoria: 'Comida casera', kcal: 130 },
  { nombre: 'Pedigree Dentastix', marca: 'Pedigree',
    categoria: 'Snacks', kcal: 50 },
  { nombre: 'Carne magra de res', marca: 'Casero',
    categoria: 'Comida casera', kcal: 250 },
  { nombre: 'Purina Pro Plan', marca: 'Purina',
    categoria: 'Croquetas', kcal: 360 },
  { nombre: 'Atún en agua', marca: 'Casero',
    categoria: 'Comida casera', kcal: 110 },
];

const SLOTS = ['Desayuno', 'Almuerzo', 'Cena', 'Snacks'];

export default function AgregarAlimentoScreen({ navigation, route }) {
  const slotInicial = route?.params?.slot || 'Desayuno';
  const [busqueda, setBusqueda] = useState('');
  const [slot, setSlot] = useState(slotInicial);
  const [gramos, setGramos] = useState('100');
  const [alimentoSeleccionado, setAlimentoSeleccionado] = useState(null);
  const [categoriaActiva, setCategoriaActiva] = useState('Todos');

  const categorias = ['Todos', 'Croquetas', 'Comida casera', 'Snacks'];

  const alimentosFiltrados = ALIMENTOS_BASE.filter(a => {
    const coincideBusqueda = a.nombre.toLowerCase()
      .includes(busqueda.toLowerCase());
    const coincideCategoria = categoriaActiva === 'Todos' ||
      a.categoria === categoriaActiva;
    return coincideBusqueda && coincideCategoria;
  });

  const kcalCalculadas = alimentoSeleccionado
    ? Math.round((alimentoSeleccionado.kcal * parseFloat(gramos || 0)) / 100)
    : 0;

  const agregarAlimento = async () => {
    if (!alimentoSeleccionado) {
      Alert.alert('Selecciona un alimento', 'Toca un alimento de la lista primero.');
      return;
    }
    if (!gramos || parseFloat(gramos) <= 0) {
      Alert.alert('Cantidad inválida', 'Ingresa una cantidad válida en gramos.');
      return;
    }

    try {
      const guardados = await AsyncStorage.getItem('comidas_hoy');
      const comidas = guardados ? JSON.parse(guardados) : [];

      const nuevo = {
        id: Date.now().toString(),
        nombre: alimentoSeleccionado.nombre,
        marca: alimentoSeleccionado.marca,
        gramos: parseFloat(gramos),
        kcal: kcalCalculadas,
        slot: slot,
        hora: new Date().toLocaleTimeString('es-EC', {
          hour: '2-digit', minute: '2-digit'
        }),
      };

      comidas.push(nuevo);
      await AsyncStorage.setItem('comidas_hoy', JSON.stringify(comidas));

      Alert.alert(
        '✅ Alimento añadido',
        `${nuevo.nombre} (${nuevo.gramos}g) — ${nuevo.kcal} kcal`,
        [{ text: 'Listo', onPress: () => navigation.goBack() }]
      );
    } catch (e) {
      Alert.alert('Error', 'No se pudo guardar el alimento.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#1A1A2E" />
          </TouchableOpacity>
          <Text style={styles.titulo}>Añadir alimento</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Selector de slot */}
        <View style={styles.seccion}>
          <Text style={styles.label}>¿Para qué comida?</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.slotRow}>
              {SLOTS.map((s) => (
                <TouchableOpacity key={s}
                  style={[styles.slotBtn, slot === s && styles.slotBtnActivo]}
                  onPress={() => setSlot(s)}>
                  <Text style={[styles.slotTxt, slot === s && styles.slotTxtActivo]}>
                    {s}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Buscador */}
        <View style={styles.seccion}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color="#6B7280" />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar alimentos..."
              value={busqueda}
              onChangeText={setBusqueda}
            />
            {busqueda.length > 0 && (
              <TouchableOpacity onPress={() => setBusqueda('')}>
                <Ionicons name="close-circle" size={18} color="#6B7280" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Filtros */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={styles.filtrosContainer}>
          {categorias.map((cat) => (
            <TouchableOpacity key={cat}
              style={[styles.filtroBtn, categoriaActiva === cat && styles.filtroBtnActivo]}
              onPress={() => setCategoriaActiva(cat)}>
              <Text style={[styles.filtroTxt, categoriaActiva === cat && styles.filtroTxtActivo]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Lista de alimentos */}
        <View style={styles.seccion}>
          <Text style={styles.label}>
            {busqueda ? 'Resultados' : 'Alimentos disponibles'}
          </Text>
          {alimentosFiltrados.map((alimento) => (
            <TouchableOpacity key={alimento.nombre}
              style={[styles.alimentoCard,
                alimentoSeleccionado?.nombre === alimento.nombre &&
                styles.alimentoCardActivo]}
              onPress={() => setAlimentoSeleccionado(alimento)}>
              <View style={styles.alimentoIcono}>
                <Text style={{ fontSize: 20 }}>
                  {alimento.categoria === 'Croquetas' ? '🥣' :
                   alimento.categoria === 'Snacks' ? '🦴' : '🍗'}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.alimentoNombre}>{alimento.nombre}</Text>
                <Text style={styles.alimentoMarca}>
                  {alimento.marca} · {alimento.kcal} kcal/100g
                </Text>
              </View>
              {alimentoSeleccionado?.nombre === alimento.nombre
                ? <Ionicons name="checkmark-circle" size={22} color={GREEN} />
                : <Ionicons name="add-circle-outline" size={22} color={GREEN} />
              }
            </TouchableOpacity>
          ))}
        </View>

        {/* Cantidad en gramos */}
        {alimentoSeleccionado && (
          <View style={styles.cantidadCard}>
            <Text style={styles.label}>
              Cantidad para {alimentoSeleccionado.nombre}
            </Text>
            <View style={styles.gramosRow}>
              <TouchableOpacity style={styles.gramosBtn}
                onPress={() => setGramos(g => Math.max(10,
                  parseFloat(g) - 10).toString())}>
                <Ionicons name="remove" size={20} color={GREEN} />
              </TouchableOpacity>
              <View style={styles.gramosInput}>
                <TextInput
                  style={styles.gramosTxt}
                  keyboardType="decimal-pad"
                  value={gramos}
                  onChangeText={setGramos}
                />
                <Text style={styles.gramosLabel}>gramos</Text>
              </View>
              <TouchableOpacity style={styles.gramosBtn}
                onPress={() => setGramos(g => (parseFloat(g) + 10).toString())}>
                <Ionicons name="add" size={20} color={GREEN} />
              </TouchableOpacity>
            </View>
            <View style={styles.kcalPreview}>
              <Text style={styles.kcalPreviewTxt}>Total: </Text>
              <Text style={[styles.kcalPreviewTxt, { color: GREEN, fontSize: 22 }]}>
                {kcalCalculadas} kcal
              </Text>
            </View>
          </View>
        )}

      </ScrollView>

      {/* Botón fijo abajo */}
      {alimentoSeleccionado && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.btnAnadir} onPress={agregarAlimento}>
            <Text style={styles.btnAnadirTxt}>
              Añadir al {slot} — {kcalCalculadas} kcal
            </Text>
          </TouchableOpacity>
        </View>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F7F4' },
  header: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', padding: 20 },
  titulo: { fontSize: 18, fontWeight: 'bold', color: '#1A1A2E' },
  seccion: { marginHorizontal: 16, marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#1A1A2E', marginBottom: 8 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10,
    elevation: 1, gap: 8 },
  searchInput: { flex: 1, fontSize: 15, color: '#1A1A2E' },
  filtrosContainer: { paddingHorizontal: 16, marginBottom: 16 },
  filtroBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#fff', marginRight: 8, elevation: 1 },
  filtroBtnActivo: { backgroundColor: '#1A1A2E' },
  filtroTxt: { fontSize: 13, color: '#6B7280', fontWeight: '500' },
  filtroTxtActivo: { color: '#fff', fontWeight: '700' },
  slotRow: { flexDirection: 'row', gap: 8 },
  slotBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#fff', elevation: 1 },
  slotBtnActivo: { backgroundColor: GREEN },
  slotTxt: { fontSize: 13, fontWeight: '600', color: '#6B7280' },
  slotTxtActivo: { color: '#fff' },
  alimentoCard: { backgroundColor: '#fff', borderRadius: 14, padding: 14,
    flexDirection: 'row', alignItems: 'center', marginBottom: 8,
    elevation: 1, gap: 12 },
  alimentoCardActivo: { borderWidth: 2, borderColor: GREEN },
  alimentoIcono: { width: 44, height: 44, borderRadius: 12,
    backgroundColor: '#F9F7F4', alignItems: 'center', justifyContent: 'center' },
  alimentoNombre: { fontSize: 14, fontWeight: '700', color: '#1A1A2E' },
  alimentoMarca: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  cantidadCard: { backgroundColor: '#fff', margin: 16,
    borderRadius: 16, padding: 20, elevation: 2 },
  gramosRow: { flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 16, marginBottom: 16 },
  gramosBtn: { width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#F0FBF6', alignItems: 'center', justifyContent: 'center' },
  gramosInput: { alignItems: 'center' },
  gramosTxt: { fontSize: 32, fontWeight: 'bold', color: '#1A1A2E',
    textAlign: 'center', minWidth: 80 },
  gramosLabel: { fontSize: 13, color: '#6B7280' },
  kcalPreview: { flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', backgroundColor: '#F0FBF6',
    borderRadius: 12, padding: 12 },
  kcalPreviewTxt: { fontSize: 16, fontWeight: '700', color: '#1A1A2E' },
  footer: { padding: 16, backgroundColor: '#F9F7F4' },
  btnAnadir: { backgroundColor: '#1A1A2E', borderRadius: 16,
    padding: 18, alignItems: 'center' },
  btnAnadirTxt: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});