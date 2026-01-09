import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import React, {useEffect, useState} from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import ContentLoader, {Rect, Circle} from 'react-content-loader/native';
import {useNavigation} from '@react-navigation/native';
import api from '../../utils/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const BASE_URL = 'https://basavamart.in/';

const BestSeller = () => {
  const navigation = useNavigation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchProducts = async () => {
    const token = await AsyncStorage.getItem('Token');
    try {
      const response = await api.get('/product/getUserProduct');
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCart = async product => {
    if (product?.available === 'Yes') {
      navigation.navigate('ProductDetails', {productId: product._id});
    } else {
      navigation.navigate('Enquiry');
    }
  };

  const chunkArray = (array, size) => {
    const chunked = [];
    for (let i = 0; i < array.length; i += size) {
      chunked.push(array.slice(i, i + size));
    }
    return chunked;
  };

  const renderSkeleton = () => (
    <ContentLoader
      viewBox="0 0 140 180"
      width={140}
      height={180}
      backgroundColor="#f3f3f3"
      foregroundColor="#ecebeb">
      <Rect x="0" y="0" rx="8" ry="8" width="80" height="80" />
      <Rect x="0" y="100" rx="4" ry="4" width="120" height="15" />
      <Rect x="0" y="125" rx="4" ry="4" width="90" height="15" />
      <Rect x="0" y="150" rx="8" ry="8" width="30" height="30" />
    </ContentLoader>
  );

  const limitedProducts = products.slice(0, 6);
  const rows = chunkArray(limitedProducts, 2); // Group products into rows of 2

  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Best Sellers</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Shop')}>
          <Icon name="arrow-forward" size={24} color="white" />
        </TouchableOpacity>
      </View>
      {loading
        ? rows.map((_, rowIndex) => (
            <View key={rowIndex} style={styles.bestSellerRow}>
              {Array(2)
                .fill({})
                .map((_, index) => (
                  <View key={index} style={styles.productContainer}>
                    {renderSkeleton()}
                  </View>
                ))}
            </View>
          ))
        : rows.map((productData, rowIndex) => (
            <View key={rowIndex} style={styles.bestSellerRow}>
              {productData.map(product => (
                <View key={product?._id} style={styles.productContainer}>
                  <Image
                    source={{
                      uri: product.images
                        ? `${BASE_URL}${product.images[0]}`
                        : require('../../assets/placeholder.png'),
                    }}
                    style={styles.bestSellerImage}
                    resizeMode="cover"
                  />
                  <View style={styles.recentProductDetails}>
                    <Text style={styles.bestSellerName}>
                      {product?.productName}
                    </Text>
                  </View>
                  <View style={styles.bestSellerPriceCart}>
                    <Text style={styles.bestSellerPrice}>
                      ₹{product?.variants[0]?.finalPrice.toFixed(2)}
                    </Text>
                    {/* <TouchableOpacity
                      style={styles.addToCartButton}
                      onPress={() => {
                        () => handleCart(product);
                      }}>
                      <Icon name="cart-outline" size={18} color="#ffffff" />
                    </TouchableOpacity> */}
                    <TouchableOpacity
                      style={styles.addToCartButton}
                      onPress={() => handleCart(product)}>
                      <Icon name="cart-outline" size={18} color="#ffffff" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          ))}
    </View>
  );
};

export default BestSeller;

const styles = StyleSheet.create({
  sectionContainer: {
    marginBottom: 20,
    borderRadius: 15,
    // paddingVertical: 6,
    // paddingHorizontal: 9,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginBottom: 10,
    backgroundColor:'#ED8019',
    marginTop:15
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
  },
  bestSellerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  productContainer: {
    width: '48%', // force exactly 2 per row
    alignItems: 'center',
    margin: 5, // Add some spacing between products
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  recentProductDetails: {flex: 1, alignItems: 'center'},
  bestSellerImage: {
    width: 90,
    height: 99,
    borderRadius: 10,
    marginBottom: 10,
    resizeMode: 'contain',
  },
  bestSellerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    flexWrap: 'wrap',
  },
  bestSellerPriceCart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 9,
  },
  bestSellerPrice: {
    fontSize: 15,
    fontWeight: '500',
    color: '#4a4a4a',
    marginRight: 18,
  },
  addToCartButton: {
    backgroundColor: '#ED8019',
    width: 30,
    height: 30,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
