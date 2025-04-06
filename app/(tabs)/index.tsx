import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, useWindowDimensions, ImageBackground } from 'react-native';
import { useEffect, useState } from 'react';
import { Moon, Sun, Search } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/hooks/useLanguage';
import type { Category, Product } from '@/lib/api/types';

const MOCK_CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Home Appliances',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=500',
    created_at: '',
    updated_at: '',
  },
  {
    id: 2,
    name: 'PC & Laptop',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    created_at: '',
    updated_at: '',
  },
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'VR Headset Pro X',
    description: 'Next-gen virtual reality experience with 4K resolution per eye',
    price: 599000,
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500',
    category_id: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 2,
    name: 'Wireless Gaming Mouse',
    description: 'Ultra-responsive gaming mouse with 20K DPI',
    price: 299000,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    category_id: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 3,
    name: 'Premium Mechanical Keyboard',
    description: 'RGB mechanical keyboard with custom switches',
    price: 449000,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500',
    category_id: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 4,
    name: '4K Gaming Monitor',
    description: '27" 4K HDR display with 144Hz refresh rate',
    price: 1299000,
    image: 'https://images.unsplash.com/photo-1527219525722-f9767a7f2884?w=500',
    category_id: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 5,
    name: 'Wireless Earbuds Pro',
    description: 'Active noise cancelling with 24h battery life',
    price: 349000,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500',
    category_id: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 6,
    name: 'Smart Home Hub',
    description: 'Control your entire smart home ecosystem',
    price: 199000,
    image: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=500',
    category_id: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 7,
    name: 'Gaming Chair Deluxe',
    description: 'Ergonomic design with premium materials',
    price: 799000,
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500',
    category_id: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 8,
    name: 'Ultra HD Webcam',
    description: '4K webcam with AI-powered features',
    price: 249000,
    image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=500',
    category_id: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 9,
    name: 'Smart Coffee Maker',
    description: 'WiFi-enabled with mobile app control',
    price: 399000,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
    category_id: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 10,
    name: 'Robot Vacuum Pro',
    description: 'AI navigation with mopping function',
    price: 899000,
    image: 'https://images.unsplash.com/photo-1599269571932-0a63020e6c92?w=500',
    category_id: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 11,
    name: 'Gaming Headset Elite',
    description: '7.1 surround sound with RGB lighting',
    price: 449000,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
    category_id: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 12,
    name: 'Streaming Microphone',
    description: 'Professional quality USB condenser mic',
    price: 299000,
    image: 'https://images.unsplash.com/photo-1583424701207-0ab372b06c27?w=500',
    category_id: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 13,
    name: 'Smart Air Purifier',
    description: 'HEPA filter with air quality monitoring',
    price: 549000,
    image: 'https://images.unsplash.com/photo-1585043172613-c3d6a37f1b8a?w=500',
    category_id: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 14,
    name: 'Portable SSD 2TB',
    description: 'Ultra-fast external SSD with USB-C',
    price: 399000,
    image: 'https://images.unsplash.com/photo-1617471346061-5d329ab9c574?w=500',
    category_id: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 15,
    name: 'Smart LED Strip',
    description: 'RGB lighting with music sync',
    price: 149000,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500',
    category_id: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 16,
    name: 'Wireless Charging Pad',
    description: '15W fast charging for all devices',
    price: 99000,
    image: 'https://images.unsplash.com/photo-1587037542794-6ca5f4eb5f8c?w=500',
    category_id: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 17,
    name: 'Gaming Router Pro',
    description: 'WiFi 6 with gaming prioritization',
    price: 799000,
    image: 'https://images.unsplash.com/photo-1648412814217-53d0e3e867c9?w=500',
    category_id: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 18,
    name: 'Smart Doorbell',
    description: 'HD camera with night vision',
    price: 249000,
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=500',
    category_id: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 19,
    name: 'Streaming Deck',
    description: 'Customizable LCD keys for content creators',
    price: 349000,
    image: 'https://images.unsplash.com/photo-1595327656903-2f54e37ce09b?w=500',
    category_id: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 20,
    name: 'Smart Scale',
    description: 'Body composition analysis with app sync',
    price: 179000,
    image: 'https://images.unsplash.com/photo-1576515652031-fc429bbc4d31?w=500',
    category_id: 1,
    created_at: '',
    updated_at: '',
  },
];

const BANNERS = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=1200',
    title: 'New Generation Tech',
    subtitle: 'Up to 40% Off',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200',
    title: 'Gaming Accessories',
    subtitle: 'Starting from 99,000 сум',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1200',
    title: 'Premium Audio',
    subtitle: 'Best Deals',
  },
];

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const { theme, toggleTheme, isDark } = useTheme();
  const { t, language, changeLanguage } = useLanguage();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [currentBanner, setCurrentBanner] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
    const bannerInterval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % BANNERS.length);
    }, 5000);

    return () => clearInterval(bannerInterval);
  }, []);

  async function fetchData() {
    try {
      setCategories(MOCK_CATEGORIES);
      setProducts(MOCK_PRODUCTS);
    } catch (err) {
      setError('Error loading data');
    } finally {
      setLoading(false);
    }
  }

  const styles = createStyles(isDark, width);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://your-logo-url.com/logo.png' }}
          style={styles.logo}
        />
        <View style={styles.headerControls}>
          <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
            {isDark ? <Sun size={24} color="#fff" /> : <Moon size={24} color="#000" />}
          </TouchableOpacity>
          <View style={styles.languageSelector}>
            {(['en', 'ru', 'uz'] as const).map((lang) => (
              <TouchableOpacity
                key={lang}
                onPress={() => changeLanguage(lang)}
                style={[
                  styles.langButton,
                  language === lang && styles.langButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.langButtonText,
                    language === lang && styles.langButtonTextActive,
                  ]}
                >
                  {lang.toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.bannerContainer}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            const offset = e.nativeEvent.contentOffset.x;
            setCurrentBanner(Math.round(offset / width));
          }}
        >
          {BANNERS.map((banner, index) => (
            <ImageBackground
              key={banner.id}
              source={{ uri: banner.image }}
              style={[styles.banner, { width }]}
              imageStyle={{ opacity: 0.8 }}
            >
              <View style={styles.bannerContent}>
                <Text style={styles.bannerTitle}>{banner.title}</Text>
                <Text style={styles.bannerSubtitle}>{banner.subtitle}</Text>
                <TouchableOpacity style={styles.bannerButton}>
                  <Text style={styles.bannerButtonText}>Shop Now</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          ))}
        </ScrollView>
        <View style={styles.bannerIndicators}>
          {BANNERS.map((_, index) => (
            <View
              key={index}
              style={[
                styles.bannerIndicator,
                currentBanner === index && styles.bannerIndicatorActive,
              ]}
            />
          ))}
        </View>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Search size={20} color={isDark ? '#fff' : '#000'} />
          <Text style={styles.searchPlaceholder}>{t('common.search')}</Text>
        </View>
      </View>

      <View style={styles.categoriesSection}>
        <Text style={styles.sectionTitle}>{t('home.categories')}</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesList}
        >
          {categories.map((category) => (
            <TouchableOpacity key={category.id} style={styles.categoryCard}>
              <Image
                source={{ uri: category.image }}
                style={styles.categoryImage}
              />
              <Text style={styles.categoryName}>
                {t(`categories.${category.name.toLowerCase().replace(' & ', '')}`)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.productsSection}>
        <Text style={styles.sectionTitle}>{t('home.recommended')}</Text>
        <View style={styles.productsGrid}>
          {products.map((product) => (
            <TouchableOpacity key={product.id} style={styles.productCard}>
              <Image
                source={{ uri: product.image }}
                style={styles.productImage}
              />
              <View style={styles.productDetails}>
                <Text style={styles.productName} numberOfLines={2}>
                  {product.name}
                </Text>
                <Text style={styles.productDescription} numberOfLines={2}>
                  {product.description}
                </Text>
                <Text style={styles.productPrice}>
                  {product.price.toLocaleString()} сум
                </Text>
                <TouchableOpacity style={styles.addToCartButton}>
                  <Text style={styles.addToCartButtonText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const createStyles = (isDark: boolean, width: number) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#1a1a1a' : '#fff',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      backgroundColor: isDark ? '#2a2a2a' : '#fff',
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : '#f1f1f1',
    },
    logo: {
      width: 120,
      height: 40,
      resizeMode: 'contain',
    },
    headerControls: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconButton: {
      padding: 8,
      marginRight: 16,
    },
    languageSelector: {
      flexDirection: 'row',
      backgroundColor: isDark ? '#333' : '#f1f1f1',
      borderRadius: 8,
      padding: 4,
    },
    langButton: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 6,
    },
    langButtonActive: {
      backgroundColor: isDark ? '#fff' : '#000',
    },
    langButtonText: {
      color: isDark ? '#fff' : '#000',
      fontSize: 14,
      fontWeight: '500',
    },
    langButtonTextActive: {
      color: isDark ? '#000' : '#fff',
    },
    bannerContainer: {
      height: 300,
      position: 'relative',
    },
    banner: {
      height: 300,
      justifyContent: 'center',
      backgroundColor: isDark ? '#2a2a2a' : '#f8f8f8',
    },
    bannerContent: {
      padding: 24,
      backgroundColor: 'rgba(0,0,0,0.4)',
      height: '100%',
      justifyContent: 'center',
    },
    bannerTitle: {
      fontSize: 36,
      fontWeight: 'bold',
      color: '#fff',
      marginBottom: 8,
      textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
    },
    bannerSubtitle: {
      fontSize: 24,
      color: '#fff',
      marginBottom: 24,
      textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
    },
    bannerButton: {
      backgroundColor: '#FF4D4D',
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 8,
      alignSelf: 'flex-start',
    },
    bannerButtonText: {
      color: '#fff',
      fontSize: 18,
      fontWeight: 'bold',
    },
    bannerIndicators: {
      position: 'absolute',
      bottom: 16,
      left: 0,
      right: 0,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    bannerIndicator: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: 'rgba(255,255,255,0.5)',
      marginHorizontal: 4,
    },
    bannerIndicatorActive: {
      backgroundColor: '#fff',
      width: 12,
      height: 12,
      borderRadius: 6,
    },
    searchSection: {
      padding: 16,
    },
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#333' : '#f1f1f1',
      borderRadius: 8,
      padding: 12,
    },
    searchPlaceholder: {
      marginLeft: 12,
      color: isDark ? '#999' : '#666',
      fontSize: 16,
    },
    categoriesSection: {
      padding: 16,
    },
    sectionTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 16,
      color: isDark ? '#fff' : '#000',
    },
    categoriesList: {
      flexDirection: 'row',
    },
    categoryCard: {
      marginRight: 16,
      alignItems: 'center',
      width: 120,
    },
    categoryImage: {
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor: isDark ? '#333' : '#f1f1f1',
    },
    categoryName: {
      marginTop: 8,
      fontSize: 14,
      textAlign: 'center',
      color: isDark ? '#fff' : '#000',
    },
    productsSection: {
      padding: 16,
    },
    productsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    productCard: {
      width: (width - 48) / 2,
      marginBottom: 24,
      backgroundColor: isDark ? '#2a2a2a' : '#fff',
      borderRadius: 12,
      overflow: 'hidden',
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    productImage: {
      width: '100%',
      height: 180,
      backgroundColor: isDark ? '#333' : '#f1f1f1',
    },
    productDetails: {
      padding: 12,
    },
    productName: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#fff' : '#000',
      marginBottom: 4,
      height: 44,
    },
    productDescription: {
      fontSize: 14,
      color: isDark ? '#999' : '#666',
      marginBottom: 8,
      height: 40,
    },
    productPrice: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#FF4D4D',
      marginBottom: 12,
    },
    addToCartButton: {
      backgroundColor: isDark ? '#FF4D4D' : '#FF4D4D',
      paddingVertical: 8,
      borderRadius: 6,
      alignItems: 'center',
    },
    addToCartButtonText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '600',
    },
  });