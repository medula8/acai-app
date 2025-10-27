import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCart } from '../hooks/useCart';
import { RootStackParamList } from '../types/navigation';
import Header from '../components/Header';
import Button from '../components/ui/Button';
import colors from '../styles/colors';
import { spacing, borderRadius, fontSize } from '../styles/spacing';

type ProductScreenProps = NativeStackScreenProps<RootStackParamList, 'Product'>;

export const ProductScreen: React.FC<ProductScreenProps> = ({ route, navigation }) => {
  const { addToCart } = useCart();
  const { product } = route.params;
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async () => {
    setLoading(true);
    
    // Simula um pequeno delay para feedback visual
    setTimeout(() => {
      addToCart(product);
      setLoading(false);
      
      Alert.alert(
        'Adicionado! 🎉',
        `${product.name} foi adicionado ao carrinho`,
        [
          { text: 'Ver Carrinho', onPress: () => navigation.navigate('Cart') },
          { text: 'Continuar Comprando', style: 'cancel' },
        ]
      );
    }, 300);
  };

  return (
    <View style={styles.container}>
      <Header title="Detalhes" showBack={true} />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <Image 
          source={{ uri: product.image }} 
          style={styles.image}
          resizeMode="cover"
        />
        
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Text style={styles.name}>{product.name}</Text>
              {product.size && (
                <View style={styles.sizeBadge}>
                  <Text style={styles.sizeText}>{product.size}</Text>
                </View>
              )}
            </View>
            
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{product.category}</Text>
            </View>
          </View>
          
          <Text style={styles.price}>R$ {product.price.toFixed(2)}</Text>
          
          <View style={styles.divider} />
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Descrição</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informações</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Categoria:</Text>
              <Text style={styles.infoValue}>{product.category}</Text>
            </View>
            {product.size && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Tamanho:</Text>
                <Text style={styles.infoValue}>{product.size}</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.footerLabel}>Total</Text>
          <Text style={styles.footerPrice}>R$ {product.price.toFixed(2)}</Text>
        </View>
        <Button 
          title="Adicionar ao Carrinho"
          onPress={handleAddToCart}
          loading={loading}
          size="large"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: colors.border,
  },
  content: {
    padding: spacing.md,
  },
  header: {
    marginBottom: spacing.md,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  name: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.text,
    flex: 1,
    marginRight: spacing.sm,
  },
  sizeBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  sizeText: {
    fontSize: fontSize.sm,
    color: colors.card,
    fontWeight: '600',
  },
  categoryBadge: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
  },
  categoryText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  price: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.lg,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.lg,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  infoLabel: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: '600',
  },
  footer: {
    backgroundColor: colors.card,
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  footerLabel: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  footerPrice: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.primary,
  },
});

export default ProductScreen;