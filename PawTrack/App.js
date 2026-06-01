import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, ActivityIndicator } from 'react-native';
import TabNavigator from './navigation/TabNavigator';
import RegistroScreen from './screens/RegistroScreen';
import AgregarAlimentoScreen from './screens/AgregarAlimentoScreen';

const Stack = createStackNavigator();

export default function App() {
  const [cargando, setCargando] = useState(true);
  const [tieneMascota, setTieneMascota] = useState(false);

  useEffect(() => {
    verificarMascota();
  }, []);

  const verificarMascota = async () => {
    try {
      const mascota = await AsyncStorage.getItem('mascota');
      setTieneMascota(mascota !== null);
    } catch (e) {
      setTieneMascota(false);
    } finally {
      setCargando(false);
    }
  };

  if (cargando) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#4CAF82" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={tieneMascota ? 'Inicio' : 'Registro'}
        screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Registro" component={RegistroScreen} />
        <Stack.Screen name="Inicio" component={TabNavigator} />
        <Stack.Screen name="AgregarAlimento" component={AgregarAlimentoScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}