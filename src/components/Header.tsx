import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCart } from '../hooks/useCart';
import { RootStackParamList } from '../types/navigation';
import colors from '../styles/colors';
import { spacing, fontSize } from '../styles/spacing';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  showCart?: boolean;
}

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const Header: React.FC<HeaderProps> = ({ 
  title, 
  showBack = false,
  showCart = true,
}) => {
  const navigation = useNavigation<NavigationProp>();
  const { totalItems } = useCart();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {showBack ? (
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.iconButton}
          >
            <Text style={styles.icon}>←</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.iconButton} />
        )}
        
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        
        {showCart ? (
          <TouchableOpacity 
            onPress={() => navigation.navigate('Cart')}
            style={styles.iconButton}
          >
            <Text style={styles.icon}>🛒</Text>
            {totalItems > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{totalItems}</Text>
              </View>
            )}
          </TouchableOpacity>
        ) : (
          <View style={styles.iconButton} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : spacing.xl,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: fontSize.xl,
    color: colors.card,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  icon: {
    fontSize: fontSize.xl,
    color: colors.card,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.secondary,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  badgeText: {
    color: colors.card,
    fontSize: fontSize.xs,
    fontWeight: 'bold',
  },
});

export default Header;