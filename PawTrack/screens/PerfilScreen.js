import { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet,
  TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GREEN = '#4CAF82';

const calcularCalorias = (pesoKg, edadAnios, tamano, objetivo) => {
  let mer = 70 * Math.pow(parseFloat(pesoKg), 0.75);
  let factor = 1.6;
  if (tamano === 'Pequeño') factor = 1.4;
  if (tamano === 'Mediano') factor = 1.6;
  if (tamano === 'Grande') factor = 1.8;
  if (parseInt(edadAnios) > 7) factor -= 0.2;
  let calorias = Math.round(mer * factor);
  if (objetivo === 'Bajar peso') calorias = Math.round(calorias * 0.9);
  if (objetivo === 'Subir peso') calorias = Math.round(calorias * 1.1);
  return calorias;
};

export default function PerfilScreen({ navigation }) {
  const [mascota, setMascota] = useState(null);
  const [editandoPeso, setEditandoPeso] = useState(false);
  const [nuevoPeso, setNuevoPeso] = useState('');
  const [objetivoTemp, setObjetivoTemp] = useState('');
  const [nuevaAlergia, setNuevaAlergia] = useState('');
  const [agregandoAlergia, setAgregandoAlergia] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      cargarMascota();
    });
    return unsubscribe;
  }, [navigation]);

  const cargarMascota = async () => {
    try {
      const guardada = await AsyncStorage.getItem('mascota');
      if (guardada) setMascota(JSON.parse(guardada));
    } catch (e) {
      console.log('Error:', e);
    }
  };

  const guardarMascotaActualizada = async (mascotaActualizada) => {
    await AsyncStorage.setItem('mascota', JSON.stringify(mascotaActualizada));
    setMascota(mascotaActualizada);
  };

  const abrirEdicion = () => {
    setNuevoPeso(mascota.peso.toString());
    setObjetivoTemp(mascota.objetivo);
    setEditandoPeso(true);
  };

  const cancelarEdicion = () => {
    setEditandoPeso(false);
    setNuevoPeso('');
    setObjetivoTemp('');
  };

  const guardarNuevoPeso = async () => {
    if (!nuevoPeso || parseFloat(nuevoPeso) <= 0) {
      Alert.alert('Peso inválido', 'Ingresa un peso válido.');
      return;
    }
    const nuevasCalorias = calcularCalorias(
      nuevoPeso, mascota.edad, mascota.tamano, objetivoTemp
    );
    const mascotaActualizada = {
      ...mascota,
      peso: parseFloat(nuevoPeso),
      objetivo: objetivoTemp,
      calorias: nuevasCalorias
    };
    await guardarMascotaActualizada(mascotaActualizada);
    setEditandoPeso(false);
    setNuevoPeso('');
    setObjetivoTemp('');
    Alert.alert(
      '✅ Perfil actualizado',
      `Nuevo peso: ${nuevoPeso} kg\nObjetivo: ${objetivoTemp}\nNueva meta: ${nuevasCalorias} kcal/día`
    );
  };

  const agregarAlergia = async () => {
    if (!nuevaAlergia.trim()) return;
    try {
      const alergias = mascota.alergias || [];
      const mascotaActualizada = {
        ...mascota,
        alergias: [...alergias, nuevaAlergia.trim()]
      };
      await guardarMascotaActualizada(mascotaActualizada);
      setNuevaAlergia('');
      setAgregandoAlergia(false);
    } catch (e) {
      Alert.alert('Error', 'No se pudo guardar la alergia.');
    }
  };

  const eliminarAlergia = async (alergia) => {
    const mascotaActualizada = {
      ...mascota,
      alergias: mascota.alergias.filter(a => a !== alergia)
    };
    await guardarMascotaActualizada(mascotaActualizada);
  };

  const resetearApp = () => {
    Alert.alert(
      'Registrar nueva mascota',
      '¿Quieres borrar el perfil actual y registrar una nueva mascota?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sí, resetear', style: 'destructive',
          onPress: async () => {
            await AsyncStorage.clear();
            navigation.reset({
              index: 0,
              routes: [{ name: 'Registro' }],
            });
          }
        }
      ]
    );
  };

  if (!mascota) return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Cargando...</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header verde */}
        <View style={styles.headerVerde}>
          <Text style={styles.headerTitulo}>Perfil de mascota</Text>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={{ fontSize: 40 }}>
                {mascota.especie === 'Perro' ? '🐶' : '🐱'}
              </Text>
            </View>
          </View>
          <Text style={styles.nombreMascota}>{mascota.nombre}</Text>
          <Text style={styles.subNombre}>
            {mascota.raza} · {mascota.edad} años
          </Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Especie', valor: mascota.especie },
            { label: 'Tamaño', valor: mascota.tamano },
          ].map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={styles.statValor}>{stat.valor}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Peso y objetivo */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitulo}>Peso actual</Text>
            <TouchableOpacity onPress={editandoPeso ? cancelarEdicion : abrirEdicion}>
              <Text style={styles.linkVerde}>
                {editandoPeso ? 'Cancelar' : '✏️ Editar'}
              </Text>
            </TouchableOpacity>
          </View>

          {editandoPeso ? (
            <>
              {/* Input de peso */}
              <View style={styles.editRow}>
                <TextInput
                  style={styles.pesoInput}
                  value={nuevoPeso}
                  onChangeText={setNuevoPeso}
                  keyboardType="decimal-pad"
                  placeholder="Ej. 7.5"
                />
                <Text style={styles.pesoUnidad}>kg</Text>
              </View>

              {/* Selector de objetivo */}
              <Text style={styles.subLabel}>Objetivo:</Text>
              <View style={styles.objetivoRow}>
                {[
                  { valor: 'Bajar peso', emoji: '📉' },
                  { valor: 'Mantener', emoji: '⚖️' },
                  { valor: 'Subir peso', emoji: '📈' },
                ].map((obj) => (
                  <TouchableOpacity key={obj.valor}
                    style={[styles.objetivoBtn,
                      objetivoTemp === obj.valor && styles.objetivoBtnActivo]}
                    onPress={() => setObjetivoTemp(obj.valor)}>
                    <Text style={styles.objetivoEmoji}>{obj.emoji}</Text>
                    <Text style={[styles.objetivoTxt,
                      objetivoTemp === obj.valor && styles.objetivoTxtActivo]}>
                      {obj.valor}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.guardarBtn}
                onPress={guardarNuevoPeso}>
                <Text style={styles.guardarBtnTxt}>
                  Guardar y recalcular calorías
                </Text>
              </TouchableOpacity>
              <Text style={styles.editHint}>
                💡 Se recalculará la meta calórica automáticamente
              </Text>
            </>
          ) : (
            <Text style={styles.pesoGrande}>{mascota.peso} kg</Text>
          )}
        </View>

        {/* Objetivo calórico */}
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Objetivo calórico</Text>
          <Text style={styles.kcalGrande}>{mascota.calorias}</Text>
          <Text style={styles.kcalLabel}>kcal / día</Text>
          <View style={styles.objetivoBadge}>
            <Text style={styles.objetivoBadgeTxt}>
              {mascota.objetivo === 'Bajar peso' ? '📉' :
               mascota.objetivo === 'Subir peso' ? '📈' : '⚖️'} {mascota.objetivo}
            </Text>
          </View>
          <View style={styles.macrosResumen}>
            {[
              { label: 'Proteína 30%', kcal: Math.round(mascota.calorias * 0.30) },
              { label: 'Grasa 20%', kcal: Math.round(mascota.calorias * 0.20) },
              { label: 'Carbs 45%', kcal: Math.round(mascota.calorias * 0.45) },
              { label: 'Fibra 5%', kcal: Math.round(mascota.calorias * 0.05) },
            ].map((m) => (
              <View key={m.label} style={styles.macroItem}>
                <Text style={styles.macroLabel}>{m.label}</Text>
                <Text style={styles.macroKcal}>{m.kcal} kcal</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Alergias */}
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Restricciones / Alergias</Text>
          <View style={styles.alergiasRow}>
            {(mascota.alergias || []).map((alergia) => (
              <TouchableOpacity key={alergia} style={styles.alergiaBadge}
                onPress={() => eliminarAlergia(alergia)}>
                <Text style={styles.alergiaTxt}>{alergia}</Text>
                <Ionicons name="close" size={14} color="#EF4444" />
              </TouchableOpacity>
            ))}
            {agregandoAlergia ? (
              <View style={styles.alergiaInputRow}>
                <TextInput
                  style={styles.alergiaInput}
                  value={nuevaAlergia}
                  onChangeText={setNuevaAlergia}
                  placeholder="Ej. Sin pollo"
                  autoFocus
                />
                <TouchableOpacity onPress={agregarAlergia}>
                  <Ionicons name="checkmark-circle" size={28} color={GREEN} />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.addAlergia}
                onPress={() => setAgregandoAlergia(true)}>
                <Ionicons name="add" size={16} color={GREEN} />
                <Text style={styles.addAlergiaTxt}>Añadir</Text>
              </TouchableOpacity>
            )}
          </View>
          {(mascota.alergias || []).length > 0 && (
            <Text style={styles.alergiaHint}>Toca una alergia para eliminarla</Text>
          )}
        </View>

        {/* Configuración */}
        <View style={[styles.card, { marginBottom: 24 }]}>
          <Text style={styles.cardTitulo}>Configuración</Text>
          {[
            { label: 'Registrar nueva mascota', icono: 'paw', accion: resetearApp },
            { label: 'Borrar diario de hoy', icono: 'trash',
              accion: () => Alert.alert(
                'Borrar diario',
                '¿Borrar todos los alimentos de hoy?',
                [
                  { text: 'Cancelar', style: 'cancel' },
                  { text: 'Borrar', style: 'destructive',
                    onPress: async () => {
                      await AsyncStorage.removeItem('comidas_hoy');
                      Alert.alert('✅ Diario borrado');
                    }
                  }
                ]
              )
            },
          ].map((op, i, arr) => (
            <TouchableOpacity key={op.label}
              style={[styles.opcionRow, i < arr.length - 1 && styles.opcionBorde]}
              onPress={op.accion}>
              <View style={styles.opcionIzq}>
                <Ionicons name={op.icono} size={20} color="#6B7280" />
                <Text style={styles.opcionTxt}>{op.label}</Text>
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
  avatarContainer: { marginBottom: 12 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center', elevation: 4 },
  nombreMascota: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  subNombre: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  statsRow: { flexDirection: 'row', marginHorizontal: 16,
    marginTop: -20, marginBottom: 16, gap: 12 },
  statCard: { flex: 1, backgroundColor: '#fff', borderRadius: 16,
    padding: 16, alignItems: 'center', elevation: 3 },
  statValor: { fontSize: 18, fontWeight: 'bold', color: '#1A1A2E' },
  statLabel: { fontSize: 12, color: '#6B7280', marginTop: 4 },
  card: { backgroundColor: '#fff', marginHorizontal: 16,
    marginBottom: 16, borderRadius: 20, padding: 20, elevation: 1 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 12 },
  cardTitulo: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 12 },
  linkVerde: { fontSize: 13, color: GREEN, fontWeight: '600' },
  pesoGrande: { fontSize: 40, fontWeight: 'bold', color: '#1A1A2E' },
  editRow: { flexDirection: 'row', alignItems: 'center',
    gap: 8, marginBottom: 16 },
  pesoInput: { backgroundColor: '#F9F7F4', borderRadius: 10,
    padding: 12, fontSize: 24, fontWeight: 'bold', width: 100 },
  pesoUnidad: { fontSize: 18, color: '#6B7280', minWidth: 25 },
  subLabel: { fontSize: 13, fontWeight: '600', color: '#6B7280', marginBottom: 10 },
  objetivoRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  objetivoBtn: { flex: 1, backgroundColor: '#F9F7F4', borderRadius: 12,
    padding: 10, alignItems: 'center', borderWidth: 2, borderColor: 'transparent' },
  objetivoBtnActivo: { borderColor: GREEN, backgroundColor: '#F0FBF6' },
  objetivoEmoji: { fontSize: 20, marginBottom: 4 },
  objetivoTxt: { fontSize: 11, fontWeight: '600', color: '#6B7280', textAlign: 'center' },
  objetivoTxtActivo: { color: GREEN },
  guardarBtn: { backgroundColor: GREEN, borderRadius: 12,
    padding: 14, alignItems: 'center', marginBottom: 8 },
  guardarBtnTxt: { color: '#fff', fontWeight: '700', fontSize: 15 },
  editHint: { fontSize: 12, color: '#6B7280', fontStyle: 'italic', textAlign: 'center' },
  kcalGrande: { fontSize: 48, fontWeight: 'bold', color: GREEN, lineHeight: 52 },
  kcalLabel: { fontSize: 14, color: '#6B7280', marginBottom: 8 },
  objetivoBadge: { backgroundColor: '#F0FBF6', borderRadius: 10,
    padding: 10, marginBottom: 16, alignSelf: 'flex-start' },
  objetivoBadgeTxt: { fontSize: 14, fontWeight: '600', color: '#1A1A2E' },
  macrosResumen: { gap: 8 },
  macroItem: { flexDirection: 'row', justifyContent: 'space-between',
    backgroundColor: '#F9F7F4', borderRadius: 10, padding: 10 },
  macroLabel: { fontSize: 13, color: '#6B7280' },
  macroKcal: { fontSize: 13, fontWeight: '700', color: '#1A1A2E' },
  alergiasRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  alergiaBadge: { flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#FEE2E2', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 6 },
  alergiaTxt: { fontSize: 13, color: '#EF4444', fontWeight: '600' },
  alergiaInputRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  alergiaInput: { flex: 1, backgroundColor: '#F9F7F4',
    borderRadius: 10, padding: 8, fontSize: 14 },
  addAlergia: { flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F0FBF6', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 6, gap: 4 },
  addAlergiaTxt: { fontSize: 13, color: GREEN, fontWeight: '600' },
  alergiaHint: { fontSize: 11, color: '#9CA3AF', marginTop: 8 },
  opcionRow: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingVertical: 14 },
  opcionBorde: { borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  opcionIzq: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  opcionTxt: { fontSize: 15, color: '#1A1A2E', fontWeight: '500' },
});