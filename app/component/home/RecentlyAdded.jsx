import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../../utils/api';
import ContentLoader, {Rect} from 'react-content-loader/native';
import {useNavigation} from '@react-navigation/native';

const BASE_URL = 'https://basavamart.in/';

const RecentlyAdded = () => {
  const navigation = useNavigation();

  const handleCart = async product => {
    if (product.available === 'Yes') {
      navigation.navigate('ProductDetails', {productId: product._id});
    } else {
      navigation.navigate('Enquiry');
    }
  };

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

  const limitedProducts = products.slice(0, 6);

  const renderSkeleton = () => (
    <ContentLoader viewBox="0 0 150 180">
      <Rect x="10" y="10" rx="8" ry="8" width="80" height="80" />
      <Rect x="10" y="100" rx="4" ry="4" width="120" height="15" />
      <Rect x="10" y="125" rx="4" ry="4" width="90" height="15" />
      <Rect x="10" y="150" rx="8" ry="8" width="30" height="30" />
    </ContentLoader>
  );
  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>New Arrivals</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Shop')}>
          <Icon name="arrow-forward" size={24} color="white" />
        </TouchableOpacity>
      </View>
      {loading ? (
        <FlatList
          data={Array(6).fill({})}
          renderItem={({item, index}) => (
            <View key={index} style={styles.recentProduct}>
              {renderSkeleton()}
            </View>
          )}
          keyExtractor={(item, index) => index.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
        />
      ) : (
        <FlatList
          data={limitedProducts}
          renderItem={({item}) => (
            <View style={styles.recentProduct}>
              <Image
                source={{
                  uri: item.images
                    ? `${BASE_URL}${item.images[0]}`
                    : require('../../assets/placeholder.png'),
                }}
                style={styles.recentProductImage}
                resizeMode="contain"
              />
              <View style={styles.recentProductDetails}>
                <Text style={styles.recentProductName} numberOfLines={3}>
                  {item.productName}
                </Text>
              </View>
              <View style={styles.bestSellerPriceCart}>
                <Text style={styles.recentProductPrice}>
                  ₹{item.variants[0]?.finalPrice.toFixed(2)}
                </Text>
                <TouchableOpacity
                  style={styles.addToCartButton}
                  onPress={() => handleCart(item)}>
                  <Icon name="cart-outline" size={18} color="#ffffff" />
                </TouchableOpacity>
              </View>
            </View>
          )}
          keyExtractor={item => item._id}
          numColumns={2}
          columnWrapperStyle={styles.row}
        />
      )}
    </View>
  );
};

export default RecentlyAdded;

const styles = StyleSheet.create({
  sectionContainer: {
    marginBottom: 20,
    borderRadius: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginBottom: 10,
    backgroundColor:'#ED8019',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
  },
  recentProduct: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    margin: 5,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  recentProductImage: {width: 90, height: 120, borderRadius: 10},
  recentProductDetails: {flex: 1, alignItems: 'center'},
  recentProductName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  recentProductPrice: {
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
  bestSellerPriceCart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 9,
  },
});
