// import React, {useEffect, useState} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Image,
//   StyleSheet,
//   Dimensions,
// } from 'react-native';
// import ContentLoader, {Rect, Circle} from 'react-content-loader/native';
// import api from '../utils/api';
// import Icon from 'react-native-vector-icons/Ionicons';
// import {useNavigation} from '@react-navigation/native';

// const {width: screenWidth} = Dimensions.get('window');

// const BASE_URL = 'https://basavamart.in/';

// const BrandsSection = () => {
//   const navigation = useNavigation();
//   const [brands, setBrands] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBrands = async () => {
//       try {
//         const response = await api.get('/product/getbrand');
//         setBrands(response.data.slice(0, 18));
//       } catch (error) {
//         console.log(error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBrands();
//   }, []);

//   const renderSkeleton = () => (
//     <ContentLoader viewBox="0 0 60 90">
//       <Circle cx="30" cy="30" r="30" />
//       <Rect x="5" y="70" rx="4" ry="4" width="50" height="15" />
//     </ContentLoader>
//   );

//   return (
//     <View style={styles.sectionContainer}>
//       <View style={styles.sectionHeader}>
//         <Text style={styles.sectionTitle}>Search By Brands</Text>
//         <TouchableOpacity onPress={() => navigation?.navigate('Brands')}>
//           <Icon name="arrow-forward" size={24} color="#333" />
//         </TouchableOpacity>
//       </View>
//       <View style={styles.brandRow}>
//         {loading
//           ? Array(6)
//               .fill({})
//               .map((_, index) => (
//                 <View key={index} style={styles.brandItem}>
//                   {renderSkeleton()}
//                 </View>
//               ))
//           : brands.map(brand => (
//               <TouchableOpacity key={brand._id} style={styles.brandItem}>
//                 <View style={styles.brandCircle}>
//                   <Image
//                     source={{
//                       uri: brand.img
//                         ? `${BASE_URL}${brand.img}`
//                         : require('../assets/placeholder.png'),
//                     }}
//                     style={styles.brandImage}
//                     resizeMode="contain"
//                   />
//                 </View>
//                 <Text style={styles.brandName}>{brand.name}</Text>
//               </TouchableOpacity>
//             ))}
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   sectionContainer: {
//     padding: 16,
//     backgroundColor: '#fff',
//   },
//   sectionHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   brandRow: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },
//   brandItem: {
//     alignItems: 'center',
//     marginHorizontal: 3,
//     width: screenWidth * 0.15,
//   },
//   brandCircle: {
//     width: 60,
//     height: 60,
//     borderRadius: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   brandImage: {
//     width: 60,
//     height: 60,
//     borderRadius: 21,
//     resizeMode: 'contain',
//   },
//   brandName: {
//     marginTop: 10,
//     fontSize: 14,
//     color: '#333',
//   },
//   arrowIconWrapper: {
//     width: 24,
//     height: 24,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default BrandsSection;

















/* import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import ContentLoader, { Rect, Circle } from 'react-content-loader/native';
import api from '../utils/api';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width: screenWidth } = Dimensions.get('window');
const BASE_URL = 'https://basavamart.in/';

const BrandsSection = () => {
  const navigation = useNavigation();
  const [brands, setBrands] = useState([]);
  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await api.get('/product/getbrand');
        setBrands(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

    const limitedbrands = brands.slice(0, 12);
  

    useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await api.get('/product/getcategory');
        setCategory(response.data.slice(0, 18));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, []);

    const limitedcategory = category.slice(0, 12);

  


  const renderSkeleton = () => (
    <ContentLoader viewBox="0 0 70 90">
      <Circle cx="35" cy="35" r="30" />
      <Rect x="10" y="75" rx="4" ry="4" width="50" height="10" />
    </ContentLoader>
  );

  return (
   <View >
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Search By Brands</Text>
          <TouchableOpacity onPress={() => navigation?.navigate('Brands')}>
            <Icon name="arrow-forward" size={22} color="white" />
          </TouchableOpacity>
        </View>
  
        <View style={styles.brandGrid}>
          {
           limitedbrands.map(brand => (
                <TouchableOpacity key={brand._id} style={styles.brandItem}>
                  <View style={styles.brandCircle}>
                    <Image
                      source={{
                        uri: brand.img
                          ? `${BASE_URL}${brand.img}`
                          : require('../assets/placeholder.png'),
                      }}
                      style={styles.brandImage}
                    />
                  </View>
                  <Text style={styles.brandName} numberOfLines={1}>
                    {brand.name}
                  </Text>
                </TouchableOpacity>
              ))}
        </View>
      </View>
  
       <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Search By Category</Text>
          <TouchableOpacity onPress={() => navigation?.navigate('Brands')}>
            <Icon name="arrow-forward" size={22} color="white" />
          </TouchableOpacity>
        </View>
  
        <View style={styles.brandGrid}>
          { limitedcategory.map(brand => (
                <TouchableOpacity key={brand._id} style={styles.brandItem}>
                  <View style={styles.brandCircle}>
                    <Image
                      source={{
                        uri:`${BASE_URL}${brand.img}`
                          
                      }}
                      style={styles.brandImage}
                    />
                  </View>
                  <Text style={styles.brandName} numberOfLines={1}>
                    {brand.name}
                  </Text>
                </TouchableOpacity>
              ))}
        </View>
      </View>
   </View>
  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    // padding: 16,
    backgroundColor: '#f8f8f8',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor:'#ED8019',
    padding:10,
    color:'white'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  brandGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-center',
    gap: 18,
    marginLeft:15
  },
  brandItem: {
    width: screenWidth / 5.2,
    alignItems: 'center',
    marginBottom: 10,
    
  },
  brandCircle: {
    width: 75,
    height: 75,
    borderRadius: 8,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ED8019',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    // shadowRadius: 4,
    elevation: 2,
  },
  brandImage: {
    width: 75,
    height: 75,
    borderRadius: 30,
    resizeMode: 'contain',
  },
  brandName: {
    width: 80,
    marginTop: 8,
    fontSize: 14,
    color: '#444',
    textAlign: 'center',
  },
});

export default BrandsSection;
 */





import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import ContentLoader, { Rect, Circle } from 'react-content-loader/native';
import api from '../utils/api';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width: screenWidth } = Dimensions.get('window');
const BASE_URL = 'https://basavamart.in/';

const BrandsSection = () => {
  const navigation = useNavigation();
  const [brands, setBrands] = useState([]);
  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await api.get('/product/getbrand');
        setBrands(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  const limitedbrands = brands.slice(0, 12);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await api.get('/product/getcategory');
        setCategory(response.data.slice(0, 18));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, []);

  const limitedcategory = category.slice(0, 12);

  // Navigation handlers
  const handleBrandPress = (brand) => {
    // Navigate to Shop with brand filter
     navigation.navigate('Category', {
          brand: brand._id,
          brandName: brand.name,
        })
  };

  const handleCategoryPress = (categoryItem) => {
    // Navigate to Shop with category filter
        navigation.navigate('Category', {
          brand: categoryItem?.brand?._id,
          brandName: categoryItem?.brand?.name,
        })
  };

  const renderSkeleton = () => (
    <ContentLoader viewBox="0 0 70 90">
      <Circle cx="35" cy="35" r="30" />
      <Rect x="10" y="75" rx="4" ry="4" width="50" height="10" />
    </ContentLoader>
  );

  return (
    <View>
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Search By Brands</Text>
          <TouchableOpacity onPress={() => navigation?.navigate('Brands')}>
            <Icon name="arrow-forward" size={22} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.brandGrid}>
          {limitedbrands.map(brand => (
            <TouchableOpacity 
              key={brand._id} 
              style={styles.brandItem}
              onPress={() => handleBrandPress(brand)}
              activeOpacity={0.7}
            >
              <View style={styles.brandCircle}>
                <Image
                  source={{
                    uri: brand.img
                      ? `${BASE_URL}${brand.img}`
                      : require('../assets/placeholder.png'),
                  }}
                  style={styles.brandImage}
                />
              </View>
              <Text style={styles.brandName} numberOfLines={1}>
                {brand.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Search By Category</Text>
          <TouchableOpacity onPress={() => navigation?.navigate('Brands')}>
            <Icon name="arrow-forward" size={22} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.brandGrid}>
          {limitedcategory.map(categoryItem => (
            <TouchableOpacity 
              key={categoryItem._id} 
              style={styles.brandItem}
              onPress={() => handleCategoryPress(categoryItem)}
              activeOpacity={0.7}
            >
              <View style={styles.brandCircle}>
                <Image
                  source={{
                    uri: `${BASE_URL}${categoryItem.img}`
                  }}
                  style={styles.brandImage}
                />
              </View>
              <Text style={styles.brandName} numberOfLines={1}>
                {categoryItem.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    backgroundColor: '#f8f8f8',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#ED8019',
    padding: 10,
    color: 'white'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  brandGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-center',
    gap: 18,
    marginLeft: 15
  },
  brandItem: {
    width: screenWidth / 5.2,
    alignItems: 'center',
    marginBottom: 10,
  },
  brandCircle: {
    width: 75,
    height: 75,
    borderRadius: 8,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ED8019',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  brandImage: {
    width: 75,
    height: 75,
    borderRadius: 30,
    resizeMode: 'contain',
  },
  brandName: {
    width: 80,
    marginTop: 8,
    fontSize: 14,
    color: '#444',
    textAlign: 'center',
  },
});

export default BrandsSection;