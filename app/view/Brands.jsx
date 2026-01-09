// import {useNavigation} from '@react-navigation/native';
// import React, {useState, useEffect, useCallback} from 'react';
// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   FlatList,
//   Dimensions,
//   TouchableOpacity,
//   SafeAreaView,
//   RefreshControl,
// } from 'react-native';
// import api from '../utils/api';

// const BASE_URL = 'https://basavamart.in/';

// const Brands = () => {
//   const navigation = useNavigation();
//   const [refreshing, setRefreshing] = useState(false);
//   const [brands, setBrands] = useState([]);

//   const fetchBrands = async () => {
//     try {
//       const response = await api.get('/product/getbrand');
//       setBrands(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await fetchBrands();
//     setRefreshing(false);
//   }, []);

//   useEffect(() => {
//     fetchBrands();
//   }, []);

//   const renderBrandItem = ({item}) => (
//     <TouchableOpacity
//       style={styles.brandContainer}
//       onPress={() =>
//         navigation.navigate('Category', {brand: item._id, brandName: item.name})
//       }>
//       <View style={styles.brandImgContainer}>
//         <Image
//           source={{
//             uri: item.img
//               ? `${BASE_URL}${item.img}`
//               : require('../assets/placeholder.png'),
//           }}
//           style={styles.brandImage}
//           resizeMode="contain"
//         />
//       </View>
//       <Text style={styles.brandName}>{item.name}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <Text style={styles.title}>Shop By Brands</Text>
//       <FlatList
//         data={brands}
//         renderItem={renderBrandItem}
//         keyExtractor={item => item._id}
//         numColumns={4}
//         columnWrapperStyle={styles.row}
//         contentContainerStyle={styles.listContainer}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }
//       />
//     </SafeAreaView>
//   );
// };

// const {width} = Dimensions.get('window');
// const imageSize = (width - 6) / 4; // 4 brands in a row with some padding

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   listContainer: {
//     paddingVertical: 20,
//     paddingHorizontal: 10,

//   },
//   row: {
//     justifyContent: 'space-between',
//     marginBottom: 15,
//   },
//   brandContainer: {
//     alignItems: 'center',
//     width: imageSize,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     padding: 15,
//   },
//   brandImgContainer: {
//     width: imageSize - 20,
//     height: imageSize - 20,
//     borderRadius: (imageSize - 20) / 2,
//     marginBottom: 8,
//     justifyContent: 'center',
//     alignItems: 'center',

//   },
//   brandImage: {
//     width: imageSize - 20,
//     height: imageSize - 20,
//     // borderRadius: (imageSize - 20) / 2,
//   },
//   brandName: {
//     fontSize: 12,
//     textAlign: 'center',
//     color: '#333',
//     width:80
//   },
// });

// export default Brands;

// import { useNavigation } from '@react-navigation/native';
// import React, { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   ScrollView,
//   Dimensions,
//   TouchableOpacity,
//   SafeAreaView,
//   RefreshControl,
// } from 'react-native';
// import api from '../utils/api';

// const BASE_URL = 'https://basavamart.in/';
// const screenWidth = Dimensions.get('window').width;

// const Brands = () => {
//   const navigation = useNavigation();
//   const [refreshing, setRefreshing] = useState(false);
//   const [brands, setBrands] = useState([]);
//   const [category, setCategory] = useState([]);

//   const fetchBrands = async () => {
//     try {
//       const response = await api.get('/product/getbrand');
//       setBrands(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//     const fetchCategory = async () => {
//     try {
//       const response = await api.get('/product/getcategory');
//       setCategory(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await fetchBrands();
//     setRefreshing(false);
//   }, []);

//   useEffect(() => {
//     fetchBrands();
//     fetchCategory();
//   }, []);

//   return (
//     <SafeAreaView style={styles.container}>
//       <Text style={styles.title}>Shop By Brands</Text>
//       <ScrollView
//         contentContainerStyle={styles.brandGrid}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }>
//         {brands.map(item => (
//           <TouchableOpacity
//             key={item._id}
//             style={styles.brandItem}
//             onPress={() =>
//               navigation.navigate('Category', {
//                 brand: item._id,
//                 brandName: item.name,
//               })
//             }>
//             <View style={styles.brandCircle}>
//               <Image
//                 source={{
//                   uri: item.img
//                     ? `${BASE_URL}${item.img}`
//                     : require('../assets/placeholder.png'),
//                 }}
//                 style={styles.brandImage}
//               />
//             </View>
//             <Text style={styles.brandName}>{item.name}</Text>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>

//        <Text style={styles.title}>Shop By Category</Text>
//       <ScrollView
//         contentContainerStyle={styles.brandGrid}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }>
//         {category.map(item => (
//           <TouchableOpacity
//             key={item._id}
//             style={styles.brandItem}
//             onPress={() =>
//               navigation.navigate('Category', {
//                 brand: item._id,
//                 brandName: item.name,
//               })
//             }>
//             <View style={styles.brandCircle}>
//               <Image
//                 source={{
//                   uri: item.img
//                     ? `${BASE_URL}${item.img}`
//                     : require('../assets/placeholder.png'),
//                 }}
//                 style={styles.brandImage}
//               />
//             </View>
//             <Text style={styles.brandName}>{item.name}</Text>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     padding: 15,
//   },
//   brandGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'start',
//     gap: 18, // Requires RN 0.73+, or manually use margins
//     paddingHorizontal: 10,
//     paddingBottom: 30,

//   },
//   brandItem: {
//     width: screenWidth / 5.2,
//     alignItems: 'start',
//     marginBottom: 5,
//   },
//   brandCircle: {
//     width: 75,
//     height: 75,
//     borderRadius: 8,
//     backgroundColor: '#fff',
//     justifyContent: 'start',
//     alignItems: 'start',
//     shadowColor: '#c95e18',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 2,
//   },
//   brandImage: {
//     width: 75,
//     height: 75,
//     borderRadius: 30,
//     resizeMode: 'contain',
//   },
//   brandName: {
//     width: 80,
//     marginTop: 8,
//     fontSize: 12,
//     color: '#444',
//     textAlign: 'center',
//   },
// });

// export default Brands;

// import { useNavigation } from '@react-navigation/native';
// import React, { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   FlatList,
//   Dimensions,
//   TouchableOpacity,
//   SafeAreaView,
//   RefreshControl,
//   ScrollView,
// } from 'react-native';
// import api from '../utils/api';

// const BASE_URL = 'https://basavamart.in/';
// const screenWidth = Dimensions.get('window').width;

// const Brands = () => {
//   const navigation = useNavigation();
//   const [refreshing, setRefreshing] = useState(false);
//   const [brands, setBrands] = useState([]);
//   const [category, setCategory] = useState([]);

//   const fetchBrands = async () => {
//     try {
//       const response = await api.get('/product/getbrand');
//       setBrands(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const fetchCategory = async () => {
//     try {
//       const response = await api.get('/product/getcategory');
//       setCategory(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await Promise.all([fetchBrands(), fetchCategory()]);
//     setRefreshing(false);
//   }, []);

//   useEffect(() => {
//     fetchBrands();
//     fetchCategory();
//   }, []);

//   const renderItem = (item, isBrand = true) => (
//     <TouchableOpacity
//       key={item._id}
//       style={styles.item}
//       onPress={() =>
//         navigation.navigate('Category', {
//           brand: item._id,
//           brandName: item.name,
//         })
//       }>
//       <View style={styles.circle}>
//         <Image
//           source={{
//             uri: item.img
//               ? `${BASE_URL}${item.img}`
//               : require('../assets/placeholder.png'),
//           }}
//           style={styles.image}
//         />
//       </View>
//       <Text style={styles.name}>{item.name}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView
//         contentContainerStyle={styles.scrollContainer}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }>
//         <Text style={styles.title}>Shop By Brands</Text>
//         <View style={styles.grid}>
//           {brands.map(item => renderItem(item))}
//         </View>

//         <Text style={styles.title}>Shop By Category</Text>
//         <View style={styles.grid}>
//           {category.map(item => renderItem(item, false))}
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   scrollContainer: {
//     paddingBottom: 30,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     paddingVertical: 10,
//     backgroundColor: '#ED8019',
//     color: '#fff',
//     marginBottom:20
//   },
//   grid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'flex-start',
//     paddingHorizontal: 10,
//     gap:18
//   },
//   item: {
//     width: screenWidth / 5.2,
//     alignItems: 'center',
//     marginBottom: 5,
//   },
//   circle: {
//     width: 75,
//     height: 75,
//     borderRadius: 8,
//     backgroundColor: '#fff',
//     justifyContent: 'center',
//     alignItems: 'center',
//     shadowColor: '#ED8019',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 2,
//   },
//   image: {
//     width: 75,
//     height: 75,
//     borderRadius: 30,
//     resizeMode: 'contain',
//   },
//   name: {
//     width: 80,
//     marginTop: 8,
//     fontSize: 12,
//     color: '#444',
//     textAlign: 'center',
//   },
// });

// export default Brands;

import {useNavigation} from '@react-navigation/native';
import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
  ScrollView,
} from 'react-native';
import api from '../utils/api';

const BASE_URL = 'https://basavamart.in/';
const screenWidth = Dimensions.get('window').width;

const Brands = () => {
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);
  const [brands, setBrands] = useState([]);
  const [category, setCategory] = useState([]);

  const fetchBrands = async () => {
    try {
      const response = await api.get('/product/getbrand');
      console.log(response,"brand..............................")
      setBrands(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCategory = async () => {
    try {
      const response = await api.get('/product/getcategory');
      console.log(response,"cat..............................")
      setCategory(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([fetchBrands(), fetchCategory()]);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    fetchBrands();
    fetchCategory();
  }, []);

  const renderItem = item => (
    <TouchableOpacity
      key={item._id}
      style={styles.item}
      onPress={() =>
        navigation.navigate('Category', {
          brand: item._id,
          brandName: item.name,
        })
      }>
      <View style={styles.circle}>
        <Image
          source={{
            uri: item.img
              ? `${BASE_URL}${item.img}`
              : require('../assets/placeholder.png'),
          }}
          style={styles.image}
        />
      </View>
      <Text style={styles.name}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

    const renderItem2 = item => (
      
    <TouchableOpacity
      key={item._id}
      style={styles.item}
      onPress={() =>
        navigation.navigate('Category', {
          brand: item?.brand?._id,
          brandName: item?.brand?.name,
        })
      }>
      <View style={styles.circle}>
        <Image
          source={{
            uri: item.img
              ? `${BASE_URL}${item.img}`
              : require('../assets/placeholder.png'),
          }}
          style={styles.image}
        />
      </View>
      <Text style={styles.name}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {/* <Text style={styles.title}>Shop By Brands</Text> */}
        <View style={styles.header}>
          {/* <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity> */}
          <Text style={styles.title}>Shop By Brands</Text>
        </View>
        <View style={styles.grid}>{brands.map(renderItem)}</View>
        <Text style={styles.title}>Shop By Categories</Text>
        <View style={styles.grid}>{category.map(renderItem2)}</View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFDFD',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    backgroundColor: '#ED8019',
    color: 'white',
    paddingVertical: 12,
    textAlign: 'center',
    marginBottom: 30,
    letterSpacing: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingHorizontal: 12,
    gap: 18,
    marginBottom: 30,
  },
  item: {
    // Exactly 3 items per row accounting for horizontal padding (24) and 2 gaps (2*18)
    width: (screenWidth - 24 - 36) / 3,
    alignItems: 'center',
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ED8019',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    borderRadius: 35,
  },
  name: {
    marginTop: 6,
    fontSize: 13,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default Brands;
