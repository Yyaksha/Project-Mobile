import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { COLORS } from '../constant/theme';

interface CounterCardProps {
  label: string;
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  isDarkMode: boolean;
}

const CounterCard: React.FC<CounterCardProps> = ({
  label,
  value,
  onIncrement,
  onDecrement,
  isDarkMode,
}) => {
  const theme = isDarkMode ? COLORS.dark : COLORS.light;

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
      <Text style={[styles.cardLabel, { color: theme.textSecondary }]}>{label}</Text>
      <Text style={[styles.valTextBig, { color: theme.textPrimary }]}>{value}</Text>
      <View style={styles.counterBtnContainer}>
        <TouchableOpacity
          style={[styles.roundBtn, { backgroundColor: isDarkMode ? '#4C4F5E' : '#E8EAF3' }]}
          onPress={onDecrement}
        >
          <Minus size={24} color={theme.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.roundBtn, { backgroundColor: isDarkMode ? '#4C4F5E' : '#E8EAF3' }]}
          onPress={onIncrement}
        >
          <Plus size={24} color={theme.textPrimary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    height: 190,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    // Shadow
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
  counterBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
    marginTop: 15,
  },
  roundBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CounterCard;