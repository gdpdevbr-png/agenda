import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

import { initDatabase } from './src/database/db';
import { colors } from './src/theme/colors';
import { requestNotificationPermission } from './src/utils/notifications';

import DrawerContent from './src/components/DrawerContent';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import AniversarioScreen from './src/screens/AniversarioScreen';
import ContatoScreen from './src/screens/ContatoScreen';
import ReuniaoScreen from './src/screens/ReuniaoScreen';
import ConsultaScreen from './src/screens/ConsultaScreen';
import EventoScreen from './src/screens/EventoScreen';
import BoletoScreen from './src/screens/BoletoScreen';
import SenhaScreen from './src/screens/SenhaScreen';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

/**
 * Navigation Drawer da área logada: a HomeScreen ("HomeMain") é a rota
 * inicial, e todas as telas de categoria (incluindo a nova tela de Senhas)
 * ficam acessíveis tanto pelos cards da Home quanto pelo menu lateral.
 */
function HomeDrawer() {
  return (
    <Drawer.Navigator
      initialRouteName="HomeMain"
      screenOptions={{ headerShown: false }}
      drawerContent={(props) => <DrawerContent {...props} />}
    >
      <Drawer.Screen name="HomeMain" component={HomeScreen} />
      <Drawer.Screen name="Aniversario" component={AniversarioScreen} />
      <Drawer.Screen name="Contato" component={ContatoScreen} />
      <Drawer.Screen name="Reuniao" component={ReuniaoScreen} />
      <Drawer.Screen name="Consulta" component={ConsultaScreen} />
      <Drawer.Screen name="Evento" component={EventoScreen} />
      <Drawer.Screen name="Boleto" component={BoletoScreen} />
      <Drawer.Screen name="Senha" component={SenhaScreen} />
    </Drawer.Navigator>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    initDatabase()
      .then(() => setReady(true))
      .catch((err) => {
        console.error('Erro ao iniciar banco de dados:', err);
        setError(err);
      });

    // Solicita permissão de notificações assim que o app inicia, para que
    // os avisos de compromissos do dia possam ser exibidos mais tarde.
    requestNotificationPermission().catch((err) => {
      console.warn('Não foi possível solicitar permissão de notificação:', err);
    });
  }, []);

  if (error) {
    return (
      <SafeAreaProvider>
        <View style={styles.centered}>
          <Text style={styles.errorText}>
            Não foi possível iniciar o banco de dados.{'\n'}
            {String(error.message || error)}
          </Text>
        </View>
      </SafeAreaProvider>
    );
  }

  if (!ready) {
    return (
      <SafeAreaProvider>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.navy} />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <StatusBar style="light" translucent backgroundColor="transparent" />
          <Stack.Navigator
            initialRouteName="Login"
            screenOptions={{
              headerStyle: { backgroundColor: colors.navy },
              headerTintColor: colors.textOnDark,
              headerTitleStyle: { fontWeight: '700' },
            }}
          >
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Cadastro"
              component={CadastroScreen}
              options={{ title: 'Criar conta', headerShown: false }}
            />
            <Stack.Screen
              name="Home"
              component={HomeDrawer}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F1E8',
    paddingHorizontal: 24,
  },
  errorText: {
    textAlign: 'center',
    color: '#D32B2B',
    fontSize: 15,
  },
});
