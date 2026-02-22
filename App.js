import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#F3F7F8',
    card: '#FFFFFF',
    text: '#0E1B20',
    primary: '#0A6B70',
    border: '#D6E2E5'
  }
};

export default function App() {
  const [showLaunch, setShowLaunch] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setShowLaunch(false), 1400);
    return () => clearTimeout(id);
  }, []);

  if (showLaunch) {
    return (
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <View style={styles.launchScreen}>
          <Image source={require('./assets/logo.jpeg')} style={styles.launchLogo} />
          <Text style={styles.launchText}>Blue Ribbon Mobile</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navTheme}>
        <StatusBar style="dark" />
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  launchScreen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24
  },
  launchLogo: {
    width: '95%',
    maxWidth: 520,
    height: 220,
    resizeMode: 'contain'
  },
  launchText: {
    marginTop: 18,
    fontSize: 22,
    fontWeight: '700',
    color: '#12363F'
  }
});
