import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  RefreshControl,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {useRoute, useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../utils/api';

const BASE_URL = 'https://basavamart.in/';

const FilteredProducts = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {
    brand,
    category,
    subcategory,
    brandName,
    categoryName,
    subcategoryName,
  } = route.params;
  const [refreshing, setRefreshing] = useState(false);
  const [products, setProducts] = useState([]);

  const handleAddToCart = product => {
    navigation.navigate('ProductDetails', {productId: product._id});
  };

  const fetchProductsByBrands = useCallback(async () => {
    const token = await AsyncStorage.getItem('Token');
    try {
      const response = await api.get(
        `/product/getproductbybrand`,
      );
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  }, [brand, category, subcategory]);

  useEffect(() => {
    fetchProductsByBrands();
  }, [fetchProductsByBrands]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchProductsByBrands();
    setRefreshing(false);
  }, [fetchProductsByBrands]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>{brandName}</Text>
          <Text style={styles.headerSubtitle}>
            {categoryName} {subcategoryName ? `• ${subcategoryName}` : ''}
          </Text>
        </View>
      </View>
      {products.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Icon name="basket-outline" size={80} color="#fff" />
          <Text style={styles.emptyTitle}>Become member to see the product</Text>
          <TouchableOpacity
            style={styles.refreshButton}
            onPress={fetchProductsByBrands}>
            <Icon name="refresh" size={20} color="#FFF" />
            <Text style={styles.refreshButtonText}>Refresh</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {/* Products Grid */}
          <ScrollView
            style={styles.productsContainer}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }>
            <View style={styles.productsGrid}>
              {products?.map(product => (
                <View key={product._id} style={styles.productCard}>
                  <Image
                    source={{
                      uri: product?.images
                        ? `${BASE_URL}${product.images[0]}`
                        : require('../assets/placeholder.png'),
                    }}
                    style={styles.productImage}
                  />
                  <Text style={styles.productName}>{product?.productName}</Text>
                  <Text style={styles.productPrice}>
                    ₹{product?.variants[0]?.finalPrice.toFixed(2)}
                  </Text>
                  <View style={styles.container}>
                    {product?.available === 'Yes' ? (
                      <TouchableOpacity
                        style={styles.addToCartButton}
                        onPress={() => handleAddToCart(product)}>
                        <Icon name="cart" size={20} color="#FFF" />
                        <Text style={styles.addToCartText}>Add to Cart</Text>
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity
                        style={styles.addToEnquiryButton}
                        onPress={() => navigation.navigate('Enquiry')}>
                        <MaterialIcon name="message" size={20} color="#FFF" />
                        <Text style={styles.addToCartText}>Enquiry</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 10,
    backgroundColor: '#ED8019',
    elevation: 3,
  },
  backButton: {
    marginRight: 12,
    padding: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  headerTextContainer: {
    marginLeft: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'white',
    marginTop: 4,
  },
  productsContainer: {
    flex: 1,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
  },
  productCard: {
    width: '48%',
    margin: '1%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  productImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginBottom: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  addToCartButton: {
    backgroundColor: '#ED8019',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 6,
  },
  addToEnquiryButton: {
    backgroundColor: '#53a8b6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 6,
  },
  addToCartText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '500',
  },
  // New styles for empty state
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 24,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
  refreshButton: {
    backgroundColor: '#ED8019',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  refreshButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default FilteredProducts;
