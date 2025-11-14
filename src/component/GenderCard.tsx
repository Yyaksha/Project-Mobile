import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { COLORS } from '../constant/theme';

// 1. Definisi Interface Props
interface GenderCardProps {
  type: 'male' | 'female';
  icon: LucideIcon; // Tipe khusus untuk icon dari library lucide
  label: string;
  isActive: boolean;
  onPress: () => void;
  isDarkMode: boolean;
}

// 2. Aplikasikan Interface ke Komponen
const GenderCard: React.FC<GenderCardProps> = ({
  type,
  icon: Icon,
  label,
  isActive,
  onPress,
  isDarkMode,
}) => {
  const theme = isDarkMode ? COLORS.dark : COLORS.light;
  const activeColor = theme.accent;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: isActive ? activeColor : theme.card,
          borderColor: isActive ? activeColor : theme.cardBorder,
        },
      ]}
    >
      {/* Icon dirender sebagai komponen */}
      <Icon
        size={50}
        color={isActive ? '#FFFFFF' : (isDarkMode ? theme.textSecondary : theme.inactiveIcon)}
      />
      <Text style={[
        styles.cardLabel,
        { color: isActive ? '#FFFFFF' : theme.textSecondary, marginTop: 15 }
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    height: 160,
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
});

export default GenderCard;