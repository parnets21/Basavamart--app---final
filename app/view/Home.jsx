import React, {useState, useRef, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  RefreshControl,
  FlatList,
} from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {bannerData} from '../utils/DummyData';
import {useNavigation} from '@react-navigation/native';
import api from '../utils/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BrandsSection from '../component/BrandsSection';
import RecentlyAdded from '../component/home/RecentlyAdded';
import BestSeller from '../component/home/BestSeller';
import ContentLoader, {Rect} from 'react-content-loader/native';
import axios from 'axios';

const BASE_URL = 'https://basavamart.in/';

const {width: screenWidth} = Dimensions.get('window');
// product
const Home = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const carouselRef = useRef(null);
  const [refreshing, setRefreshing] = useState(false);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBrands = async () => {
    try {
      const response = await api.get('/product/getbrand');
      setBrands(response.data.slice(0, 18));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await api.get('/product/getproductbyroles');
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    setLoading(true);
    await fetchBrands();
    await fetchProducts();
    setRefreshing(false);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchBrands();
    fetchProducts();
  }, []);

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      navigation.navigate('Shop', {query: searchQuery});
    }
  };

  const renderSkeleton = () => (
    <ContentLoader viewBox="0 0 150 200" width={150} height={200}>
      <Rect x="10" y="10" rx="8" ry="8" width="130" height="130" />
      <Rect x="10" y="150" rx="4" ry="4" width="120" height="15" />
      <Rect x="10" y="170" rx="4" ry="4" width="90" height="15" />
      <Rect x="10" y="195" rx="8" ry="8" width="60" height="20" />
    </ContentLoader>
  );

  const [banners, setBanners] = useState([]);

  const fetchBanners = async () => {
    try {
      const response = await axios.get(
        'https://basavamart.in/api/banner/getBanners',
      );
      console.log('Banners from API:', response.data);
      if (response.status === 200) {
        // Always set banners, even if empty
        setBanners(response.data || []);
        console.log('Banners set in state:', response.data);
      }
    } catch (error) {
      console.error('Error fetching banners:', error);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);


  const renderBanner = () => (
    <View style={styles.bannerContainer}>
      <Carousel
        ref={carouselRef}
        width={screenWidth}
        height={screenWidth * 0.5}
        autoPlay={true}
        data={banners}
        scrollAnimationDuration={1000}
        renderItem={({item}) => (
          <View style={styles.bannerImageContainer}>
            <Image
                source={{ uri: `https://basavamart.in${item?.image}` }}
              style={styles.bannerImage}
              resizeMode="cover"
              alt={`${item?.title}`}
            />
            <Text>{item?.title}</Text>
          </View>
        )}
      />
    </View>
  );

  const renderSearchBar = () => (
    <View style={styles.searchContainer}>
      <Icon name="search" size={20} color="#888" style={styles.searchIcon} />
      <TextInput
        style={styles.searchInput}
        placeholder="Search products..."
        placeholderTextColor="#888"
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSubmitEditing={handleSearchSubmit} // Trigger on "Enter" press
        returnKeyType="search"
      />
      {searchQuery.length > 0 && (
        <TouchableOpacity onPress={() => setSearchQuery('')}>
          <Icon name="close-circle" size={20} color="#888" />
        </TouchableOpacity>
      )}
    </View>
  );

  // const renderHotDealsSection = () => (
  //   <View style={styles.sectionContainer}>
  //     <View style={styles.sectionHeader}>
  //       <Text style={styles.sectionTitle}>Hot Deals</Text>
  //       <TouchableOpacity onPress={() => navigation.navigate('Shop')}>
  //         <Icon name="arrow-forward" size={24} color="#333" />
  //       </TouchableOpacity>
  //     </View>
  //     <ScrollView
  //       horizontal
  //       showsHorizontalScrollIndicator={false}
  //       style={styles.hotDealsScroll}>
  //       {loading
  //         ? Array(9)
  //             .fill({})
  //             .map((_, index) => (
  //               <View key={index} style={styles.hotDealCard}>
  //                 {renderSkeleton()}
  //               </View>
  //             ))
  //         : products.slice(0, 9).map(product => (
  //             <View key={product._id} style={styles.hotDealCard}>
  //               <View style={styles.discountBadge}>
  //                 <Text style={styles.discountText}>
  //                   {product?.variants[0]?.discount}% OFF
  //                 </Text>
  //               </View>
  //               <Image
  //                 source={{
  //                   uri: product?.images
  //                     ? `${BASE_URL}${product.images[0]}`
  //                     : require('../assets/placeholder.png'),
  //                 }}
  //                 style={styles.hotDealImage}
  //                 resizeMode="cover"
  //               />
  //               <View style={styles.hotDealDetails}>
  //                 <Text style={styles.hotDealName} numberOfLines={3}>
  //                   {product.productName}
  //                 </Text>
  //               </View>
  //               {/* <View style={styles.hotDealsPriceContainer}>
  //                 <Text style={styles.hotDealPrice}>
  //                   ₹{product?.variants[0]?.finalPrice.toFixed(2)}
  //                 </Text>
  //               </View> */}
  //             </View>
  //           ))}
  //     </ScrollView>
  //   </View>
  // );

  return (
    <>
      <View style={styles.headerContainer}>
        <Image
          source={require('../assets/logo1.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        {/* <TouchableOpacity
              onPress={() => {
                navigation.navigate('Login');
              }}
              style={styles.headerIcon}>
              <Icon name="person-outline" size={30} color="#333" />
            </TouchableOpacity> */}
        {renderSearchBar()}
      </View>
      <ScrollView
        style={styles.container}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <LinearGradient colors={['#f0f4f8', '#ffffff']} style={styles.gradient}>
          {renderBanner()}
          <BrandsSection />
          {/* {renderHotDealsSection()} */}
          <BestSeller />
          <RecentlyAdded />
        </LinearGradient>
        {/* <LinearGradient
          colors={['#f6f6f6', '#e0e0e0']}
          style={styles.contactSection}>
          <Text style={styles.contactTitle}>Contact Us</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactText}>Email: support@ecommerce.com</Text>
            <Text style={styles.contactText}>Phone: +1 (555) 123-4567</Text>
            <Text style={styles.contactText}>
              Address: 123 E-commerce Street, Tech City
            </Text>
          </View>
        </LinearGradient> */}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  // Main Container Styles
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#f0f4f8',
  },
  gradient: {
    flex: 1,
    width: '100%',
  },

  // Header Styles
  headerContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: 'transparent',
    position: 'sticky', // Make the header stick to the top
    top: 0, // Align to the top
    left: 0, // Ensure it stays aligned to the left side
    right: 0, // Ensure it stays aligned to the right side
    zIndex: 1000, // Ensure the header stays above other elements
    width: '100%',
  },
  logo: {
    width: 120,
    height: 60,
    resizeMode: 'contain',
  },
  // Search Bar Styles
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    maxWidth: '66%',
    borderRadius: 12,
    marginRight: 15,
    marginVertical: 10,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#333',
  },
  row: {justifyContent: 'space-between'},

  // Banner Carousel Styles
  bannerContainer: {
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
  },
  bannerImageContainer: {
    width: screenWidth,
    height: screenWidth * 0.5,
    padding: 2,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  sectionContainer: {
    marginBottom: 20,
    borderRadius: 15,
    paddingVertical: 6,
    paddingHorizontal: 9,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  // Hot Deals Styles
  hotDealsScroll: {
    paddingHorizontal: 5,
  },
  hotDealCard: {
    width: screenWidth * 0.4,
    margin: 10,
    borderRadius: 15,
    padding: 6,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  discountBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    zIndex: 10,
  },
  discountText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  hotDealImage: {
    width: '100%',
    height: screenWidth * 0.3,
  },
  hotDealDetails: {
    flex: 1,
    alignItems: 'center',
  },
  hotDealsPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  hotDealName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  hotDealPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4a4a4a',
  },
  contactSection: {
    padding: 20,
    alignItems: 'center',
  },
  contactTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  contactInfo: {
    alignItems: 'center',
  },
  contactText: {
    marginBottom: 5,
    fontSize: 14,
    color: '#666',
  },
});

export default Home;
