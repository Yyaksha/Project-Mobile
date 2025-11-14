import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator'; // Pastikan path ini benar
import { COLORS } from '../constant/theme';
import { fetchRecommendations, RecommendationData } from '../services/recommendationApi'; // Pastikan path ini benar
import { Dumbbell, Utensils } from 'lucide-react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'Result'>;

const ResultScreen: React.FC<Props> = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();

  // STATE UNTUK API
  const [recommendations, setRecommendations] = useState<RecommendationData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Ambil data dari navigasi
  const { bmiResult, bmiStatus, bmiMessage, isDarkMode } = route.params || {
    bmiResult: 0,
    bmiStatus: 'UNKNOWN',
    bmiMessage: 'No data received.',
    isDarkMode: false,
  };

  const theme = isDarkMode ? COLORS.dark : COLORS.light;
  const accentColor = isDarkMode ? COLORS.dark.accent : COLORS.light.accent;

  // FUNGSI API
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const data = await fetchRecommendations(bmiStatus);
        setRecommendations(data);
      } catch (error) {
        console.error("Gagal mengambil rekomendasi:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, [bmiStatus]);

  // Komponen list item sederhana
  const RecommendationItem = ({ text }: { text: string }) => (
    <View style={styles.recItem}>
      <Text style={[styles.bullet, { color: accentColor }]}>•</Text>
      <Text style={[styles.recText, { color: theme.textSecondary }]}>{text}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={theme.background} />
      
      <SafeAreaView style={styles.safeArea}>
        
        {/* HEADER */}
        <View style={[styles.header, { marginTop: Math.max(insets.top, 20) }]}>
          <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Your Result</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* KARTU HASIL (Sesuai Template) */}
          <View style={[styles.resultCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Text style={[
              styles.statusText, 
              { color: (bmiStatus === 'NORMAL') ? '#24D876' : accentColor }
            ]}>
              {bmiStatus}
            </Text>
            
            <Text style={[styles.bmiValueText, { color: theme.textPrimary }]}>
              {bmiResult.toFixed(1)}
            </Text>

            <Text style={[styles.descriptionText, { color: theme.textSecondary }]}>
              {bmiMessage}
            </Text>
          </View>

          {/* BAGIAN REKOMENDASI API */}
          <View style={styles.recommendationContainer}>
            {isLoading ? (
              <ActivityIndicator size="large" color={accentColor} style={{ marginTop: 40 }} />
            ) : recommendations ? (
              <>
                {/* REKOMENDASI MAKANAN */}
                <View style={[styles.recSection, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
                  <View style={styles.recHeader}>
                    <Utensils size={22} color={accentColor} />
                    <Text style={[styles.recTitle, { color: theme.textPrimary }]}>Healthy Diet</Text>
                  </View>
                  {recommendations.foods.map((item, index) => (
                    <RecommendationItem key={`food-${index}`} text={item} />
                  ))}
                  <Text style={[styles.recTips, { color: theme.textSecondary, borderColor: theme.textSecondary, opacity: 0.8 }]}>
                    <Text style={{fontWeight: 'bold', color: theme.textSecondary}}>Tips: </Text>{recommendations.tips}
                  </Text>
                </View>

                {/* REKOMENDASI OLAHRAGA */}
                <View style={[styles.recSection, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
                  <View style={styles.recHeader}>
                    <Dumbbell size={22} color={accentColor} />
                    <Text style={[styles.recTitle, { color: theme.textPrimary }]}>Exercise Plan</Text>
                  </View>
                  {recommendations.exercises.map((item, index) => (
                    <RecommendationItem key={`ex-${index}`} text={item} />
                  ))}
                </View>
              </>
            ) : (
              <Text style={{color: 'red', textAlign: 'center', marginTop: 20}}>
                Gagal memuat rekomendasi.
              </Text>
            )}
          </View>

        </ScrollView>
        
        {/* TOMBOL BAWAH (Sesuai Template) */}
        <View style={[styles.bottomBtnContainer, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <TouchableOpacity
            style={[styles.reCalculateBtn, { 
              backgroundColor: accentColor,
              shadowColor: accentColor,
            }]}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.btnText}>RE-CALCULATE</Text>
          </TouchableOpacity>
        </View>

      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120, // Ruang untuk tombol bawah
  },
  resultCard: {
    flex: 1,
    minHeight: 300,
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  statusText: {
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  bmiValueText: {
    fontSize: 90,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  descriptionText: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 25,
    paddingHorizontal: 10,
  },
  recommendationContainer: {
    marginTop: 30,
  },
  recSection: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  recHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  recTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 10,
  },
  recItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    paddingLeft: 5,
  },
  bullet: {
    fontSize: 20,
    lineHeight: 24,
    marginRight: 10,
  },
  recText: {
    fontSize: 16,
    lineHeight: 24,
    flex: 1,
  },
  recTips: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 15,
    paddingTop: 10,
    borderTopWidth: 1,
    fontStyle: 'italic',
  },
  bottomBtnContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: 'transparent',
  },
  reCalculateBtn: {
    height: 65,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default ResultScreen;