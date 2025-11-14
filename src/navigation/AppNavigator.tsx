import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// Path ke folder 'screen' (tanpa 's') Anda
import InputScreen from '../screen/InputScreen';
import ResultScreen from '../screen/ResultScreen';

// Definisi tipe parameter untuk navigasi (PENTING untuk TypeScript)
export type RootStackParamList = {
  Input: undefined; // Layar Input tidak menerima parameter
  Result: {
    bmiResult: number;
    bmiStatus: string;
    bmiMessage: string;
    isDarkMode: boolean;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false, // Sembunyikan header default
        }}
        initialRouteName="Input"
      >
        <Stack.Screen name="Input" component={InputScreen} />
        <Stack.Screen name="Result" component={ResultScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;