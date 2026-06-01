import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, 
  TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GREEN = '#4CAF82';

export default function RegistroScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [especie, setEspecie] = useState('Perro');
  const [raza, setRaza] = useState('');
  const [tamano, setTamano] = useState('Pequeño');
  const [peso, setPeso] = useState('');
  const [edad, setEdad] = useState('');
  const [altura, setAltura] = useState('');
  const [objetivo, setObjetivo] = useState('Mantener');

  const calcularCalorias = (pesoKg, edadAnios, tamanoMascota, objetivoMascota) => {
    // Fórmula MER base para perros
    let mer = 70 * Math.pow(parseFloat(pesoKg), 0.75);
    
    // Factor de actividad según tamaño
    let factor = 1.6;
    if (tamanoMascota === 'Pequeño') factor = 1.4;
    if (tamanoMascota === 'Mediano') factor = 1.6;
    if (tamanoMascota === 'Grande') factor = 1.8;

    // Ajuste por edad
    if (parseInt(edadAnios) > 7) factor -= 0.2;

    let calorias = Math.round(mer * factor);

    // Ajuste por objetivo
    if (objetivoMascota === 'Bajar peso') calorias = Math.round(calorias * 0.9);
    if (objetivoMascota === 'Subir peso') calorias = Math.round(calorias * 1.1);

    return calorias;
  };

  const guardarMascota = async () => {
    if (!nombre || !peso || !edad || !raza) {
      Alert.alert('Campos incompletos', 
        'Por favor completa nombre, raza, peso y edad.');
      return;
    }

    const calorias = calcularCalorias(peso, edad, tamano, objetivo);

    const mascota = {
      nombre, especie, raza, tamano,
      peso: parseFloat(peso),
      edad: parseInt(edad),
      altura: parseFloat(altura) || 0,
      objetivo, calorias,
    };

    try {
      await AsyncStorage.setItem('mascota', JSON.stringify(mascota));
      Alert.alert(
        '¡Perfil guardado!',
        `${nombre} necesita ${calorias} kcal por día.`,
        [{ text: 'Continuar', onPress: () => navigation.navigate('Inicio') }]
      );
    } catch (e) {
      Alert.alert('Error', 'No se pudo guardar el perfil.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <Text style={styles.titulo}>Registra a tu mascota</Text>
        <Text style={styles.subtitulo}>Conozcamos a tu mejor amigo</Text>

        {/* Avatar placeholder */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarIcon}>🐾</Text>
          </View>
        </View>

        {/* Nombre */}
        <View style={styles.campo}>
          <Text style={styles.label}>Nombre</Text>
          <TextInput style={styles.input} placeholder="Ej. Luna"
            value={nombre} onChangeText={setNombre} />
        </View>

        {/* Especie */}
        <View style={styles.campo}>
          <Text style={styles.label}>Especie</Text>
          <View style={styles.toggleRow}>
            {['Perro', 'Gato'].map((e) => (
              <TouchableOpacity key={e}
                style={[styles.toggleBtn, especie === e && styles.toggleBtnActivo]}
                onPress={() => setEspecie(e)}>
                <Text style={[styles.toggleTxt, especie === e && styles.toggleTxtActivo]}>
                  {e === 'Perro' ? '🐶 ' : '🐱 '}{e}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Raza */}
        <View style={styles.campo}>
          <Text style={styles.label}>Raza</Text>
          <TextInput style={styles.input} placeholder="Ej. Mestizo / Mixto"
            value={raza} onChangeText={setRaza} />
        </View>

        {/* Tamaño */}
        <View style={styles.campo}>
          <Text style={styles.label}>Tamaño</Text>
          <View style={styles.toggleRow}>
            {['Pequeño', 'Mediano', 'Grande'].map((t) => (
              <TouchableOpacity key={t}
                style={[styles.toggleBtn, tamano === t && styles.toggleBtnActivo]}
                onPress={() => setTamano(t)}>
                <Text style={[styles.toggleTxt, tamano === t && styles.toggleTxtActivo]}>
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Peso y Edad */}
        <View style={styles.filaDoble}>
          <View style={[styles.campo, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.label}>Peso (kg)</Text>
            <TextInput style={styles.input} placeholder="7.0"
              keyboardType="decimal-pad" value={peso} onChangeText={setPeso} />
          </View>
          <View style={[styles.campo, { flex: 1 }]}>
            <Text style={styles.label}>Edad (años)</Text>
            <TextInput style={styles.input} placeholder="5"
              keyboardType="number-pad" value={edad} onChangeText={setEdad} />
          </View>
        </View>

        {/* Altura */}
        <View style={styles.campo}>
          <Text style={styles.label}>Altura (cm)</Text>
          <TextInput style={styles.input} placeholder="50"
            keyboardType="decimal-pad" value={altura} onChangeText={setAltura} />
        </View>

        {/* Objetivo */}
        <View style={styles.campo}>
          <Text style={styles.label}>Objetivo de peso</Text>
          {['Bajar peso', 'Mantener', 'Subir peso'].map((obj) => (
            <TouchableOpacity key={obj}
              style={[styles.objetivoCard, objetivo === obj && styles.objetivoCardActivo]}
              onPress={() => setObjetivo(obj)}>
              <Text style={[styles.objetivoTxt, objetivo === obj && styles.objetivoTxtActivo]}>
                {obj === 'Bajar peso' ? '📉 ' : obj === 'Mantener' ? '⚖️ ' : '📈 '}{obj}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Botón guardar */}
        <TouchableOpacity style={styles.btnGuardar} onPress={guardarMascota}>
          <Text style={styles.btnGuardarTxt}>Calcular y guardar perfil</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F7F4' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#1A1A2E',
    textAlign: 'center', marginTop: 20 },
  subtitulo: { fontSize: 14, color: '#6B7280', textAlign: 'center', marginBottom: 16 },
  avatarContainer: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#E5E7EB',
    alignItems: 'center', justifyContent: 'center' },
  avatarIcon: { fontSize: 40 },
  campo: { marginHorizontal: 20, marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#1A1A2E', marginBottom: 8 },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 14,
    fontSize: 15, color: '#1A1A2E', elevation: 1 },
  toggleRow: { flexDirection: 'row', gap: 8 },
  toggleBtn: { flex: 1, padding: 12, borderRadius: 12, backgroundColor: '#fff',
    alignItems: 'center', elevation: 1 },
  toggleBtnActivo: { backgroundColor: GREEN },
  toggleTxt: { fontSize: 14, fontWeight: '600', color: '#6B7280' },
  toggleTxtActivo: { color: '#fff' },
  filaDoble: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 16 },
  objetivoCard: { backgroundColor: '#fff', borderRadius: 12, padding: 14,
    marginBottom: 8, elevation: 1 },
  objetivoCardActivo: { backgroundColor: GREEN },
  objetivoTxt: { fontSize: 15, fontWeight: '600', color: '#6B7280' },
  objetivoTxtActivo: { color: '#fff' },
  btnGuardar: { backgroundColor: '#1A1A2E', margin: 20, borderRadius: 16,
    padding: 18, alignItems: 'center', marginBottom: 40 },
  btnGuardarTxt: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});