import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Slider from '@react-native-community/slider';
import { Mars, Venus } from 'lucide-react-native'; 
import { Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constant/theme';
import GenderCard from '../component/GenderCard';
import CounterCard from '../component/CounterCard';
import { RootStackParamList } from '../navigation/AppNavigator';

const LightModeIcon = require('../../src/assets/icons/Vector.png')
const DarkModeIcon = require('../../src/assets/icons/bulan_1.png')

type GenderType = 'male' | 'female';
type InputScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Input'>;

const InputScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<InputScreenNavigationProp>();

  // --- STATE MANAGEMENT ---
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [gender, setGender] = useState<GenderType>('male');
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(60);
  const [age, setAge] = useState(25);

  const theme = isDarkMode ? COLORS.dark : COLORS.light;
  const accentColor = isDarkMode ? theme.accent : theme.accent;

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // --- LOGIKA KALKULASI & NAVIGASI ---
  const calculateBMI = () => {
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    let status = 'NORMAL';
    let message = 'Anda memiliki berat badan yang normal. Kerja bagus!';

    if (bmi < 18.5) {
      status = 'UNDERWEIGHT';
      message = 'Anda kekurangan berat badan. Coba makan lebih banyak!';
    } else if (bmi >= 18.5 && bmi < 25) {
      status = 'NORMAL';
      message = 'Anda memiliki berat badan yang normal. Kerja bagus!';
    } else if (bmi >= 25 && bmi < 30) {
      status = 'OVERWEIGHT';
      message = 'Anda kelebihan berat badan. Coba lebih banyak berolahraga!';
    } else {
      status = 'OBESE';
      message = 'Anda mengalami obesitas. Harap konsultasi ke dokter.';
    }

    // Navigasi ke Halaman Hasil
    navigation.navigate('Result', {
      bmiResult: bmi,
      bmiStatus: status,
      bmiMessage: message,
      isDarkMode: isDarkMode,
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={theme.background} />
      
      <SafeAreaView style={[styles.container, {
        paddingTop: Platform.OS === 'android' ? insets.top + 10 : insets.top,
      }]}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <View style={{ width: 24 }} /> 
          <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>BMI Calculator</Text>
          <TouchableOpacity onPress={toggleTheme} style={{ padding: 5 }}>
            <Image
              source={isDarkMode ? DarkModeIcon : LightModeIcon}
            />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          {/* 1. GENDER SELECTION ROW */}
          <View style={styles.row}>
            <GenderCard
              type="male"
              icon={Mars}
              label="MALE"
              isActive={gender === 'male'}
              onPress={() => setGender('male')}
              isDarkMode={isDarkMode}
            />
            <View style={{ width: 15 }} />
            <GenderCard
              type="female"
              icon={Venus}
              label="FEMALE"
              isActive={gender === 'female'}
              onPress={() => setGender('female')}
              isDarkMode={isDarkMode}
            />
          </View>

          {/* 2. HEIGHT SLIDER CARD */}
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder, marginTop: 25 }]}>
            <Text style={[styles.cardLabel, { color: theme.textSecondary }]}>HEIGHT</Text>
            <View style={styles.heightValueContainer}>
              {/* <Text> BUKAN <TextInput> */}
              <Text style={[styles.valTextBig, { color: theme.textPrimary }]}>{Math.round(height)}</Text>
              <Text style={[styles.valUnit, { color: theme.textSecondary }]}>cm</Text>
            </View>
            
            <View style={{ width: '100%', paddingHorizontal: 10, marginTop: 10 }}>
              <Slider
                style={{ width: '100%', height: 40 }}
                minimumValue={100}
                maximumValue={220}
                minimumTrackTintColor={accentColor}
                maximumTrackTintColor={isDarkMode ? '#8D8E98' : '#E0E0E0'}
                thumbTintColor={accentColor}
                value={height}
                onValueChange={setHeight}
              />
            </View>
          </View>

          {/* 3. WEIGHT & AGE ROW */}
          <View style={[styles.row, { marginTop: 25 }]}>
            <CounterCard 
              label="WEIGHT" 
              value={weight} 
              onDecrement={() => setWeight(weight > 10 ? weight - 1 : 10)}
              onIncrement={() => setWeight(weight + 1)}
              isDarkMode={isDarkMode}
            />
            <View style={{ width: 15 }} />
            <CounterCard 
              label="AGE" 
              value={age} 
              onDecrement={() => setAge(age > 1 ? age - 1 : 1)}
              onIncrement={() => setAge(age + 1)}
              isDarkMode={isDarkMode}
            />
          </View>
        </ScrollView>

        {/* CALCULATE BUTTON */}
        <TouchableOpacity 
          style={[styles.calculateBtn, { 
            backgroundColor: accentColor,
            shadowColor: accentColor,
            marginBottom: Math.max(insets.bottom, 20) // Padding aman di bawah
          }]}
          onPress={calculateBMI} // Panggil fungsi kalkulasi
        >
          <Text style={styles.calculateBtnText}>CALCULATE BMI</Text>
        </TouchableOpacity>

      </SafeAreaView>
    </View>
  );
}

// Stylesheet (sudah termasuk shadow yang benar)
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10, // Sedikit kurangi padding vertikal
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  content: {
    padding: 20,
    paddingBottom: 30,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
  valTextBig: {
    fontSize: 56,
    fontWeight: '800',
    marginVertical: 2,
  },
  valUnit: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    marginLeft: 5,
  },
  heightValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
  },
  calculateBtn: {
    height: 65,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
    
    borderRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
  },
  calculateBtnText: {
    color: '#ffffffff',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
export default InputScreen;