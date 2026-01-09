// import React, {useEffect, useState, useCallback} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Image,
//   Modal,
//   Dimensions,
//   RefreshControl,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import api from '../utils/api';
// import {useSelector} from 'react-redux';
// import {selectCartLength} from '../redux/slices/cartReducer';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {useRoute} from '@react-navigation/native';
// import axios from 'axios';
// import { ActivityIndicator } from 'react-native-paper';

// const BASE_URL = 'https://basavamart.in/';

// const {height} = Dimensions.get('window');
// const PRODUCTS_PER_PAGE = 10; // Number of products to load per page

// const Shop = ({navigation}) => {
//   const [searchText, setSearchText] = useState('');
//   const [filterModalVisible, setFilterModalVisible] = useState(false);
//   const [sortModalVisible, setSortModalVisible] = useState(false);
//   const [selectedBrands, setSelectedBrands] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [selectedSubcategory, setSelectedSubcategory] = useState(null);
//   const [sortOrder, setSortOrder] = useState(null);
//   const [brandSearchText, setBrandSearchText] = useState('');
//   const [refreshing, setRefreshing] = useState(false);
//   const [products, setProducts] = useState([]);
//   const [brands, setBrands] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [subcategories, setSubcategories] = useState([]);
//   const [user, setUser] = useState();
//   const [role, setRole] = useState();
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [allProducts, setAllProducts] = useState([]); // Store all products
//   const cartLength = useSelector(selectCartLength);

//   const [authToken, setAuthToken] = useState(null);

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [loadingMore, setLoadingMore] = useState(false);
//   const [hasMore, setHasMore] = useState(true);

//   // useEffect(() => {
//   //   const loadAuthData = async () => {
//   //     const token = await AsyncStorage.getItem('Token');
//   //     const userId = await AsyncStorage.getItem('User');
//   //     console.log("userId,,,,,,,,,,,,,,,,,,,,,,,,,",userId)
//   //     console.log("token console",token)
//   //     setAuthToken(token);
//   //      if (token && userId) {
//   //         const response = await axios.get(
//   //           `https://basavamart.in/api/auth/getuserbyid/${userId}`,
//   //         );
//   //         setUser(response.data);
//   //         const roleRes = response.data.role?.toLowerCase();
//   //         setRole(roleRes);

//   //       }

//   //   };
//   //   loadAuthData();
//   // }, []);

//   console.log('user,,,,,,,,,,,,,,,,,,,,,,,,,,,,,', user);
//   console.log('auth token........................', authToken);

//   // Clear all filters function
//   const clearAllFilters = () => {
//     setSearchText('');
//     setSelectedBrands([]);
//     setSelectedCategory(null);
//     setSelectedSubcategory(null);
//     setSortOrder(null);
//     setCurrentPage(1); // Reset to first page when clearing filters
//   };

//   const filteredProducts = products
//     ?.filter(product => {
//       const searchMatch = product?.productName
//         .toLowerCase()
//         .includes(searchText.toLowerCase());
//       const brandMatch =
//         selectedBrands.length === 0 ||
//         selectedBrands.includes(product?.brand?.name);
//       const categoryMatch =
//         !selectedCategory || product?.category?.name === selectedCategory;
//       const subcategoryMatch =
//         !selectedSubcategory ||
//         product?.subcategory?.name === selectedSubcategory;

//       return (
//         searchMatch &&
//         // searchMatch1 &&
//         brandMatch &&
//         categoryMatch &&
//         subcategoryMatch
//       );
//     })
//     .sort((a, b) => {
//       if (sortOrder === 'highToLow') {
//         return b.variants[0]?.finalPrice - a.variants[0]?.finalPrice;
//       }
//       if (sortOrder === 'lowToHigh') {
//         return a.variants[0]?.finalPrice - b.variants[0]?.finalPrice;
//       }
//       return 0;
//     });

//   // Get products for current page
//   const getPaginatedProducts = () => {
//     const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
//     return filteredProducts.slice(0, startIndex + PRODUCTS_PER_PAGE);
//   };

//   // Load more products when reaching end of list
//   const loadMoreProducts = () => {
//     if (loadingMore || !hasMore) return;

//     const nextPage = currentPage + 1;
//     const startIndex = nextPage * PRODUCTS_PER_PAGE;

//     if (startIndex < filteredProducts.length) {
//       setLoadingMore(true);
//       setTimeout(() => {
//         setCurrentPage(nextPage);
//         setLoadingMore(false);
//         setHasMore(startIndex + PRODUCTS_PER_PAGE < filteredProducts.length);
//       }, 500);
//     } else {
//       setHasMore(false);
//     }
//   };

//   const fetchUser = async () => {
//     try {
//       const token = await AsyncStorage.getItem('Token');
//       const userId = await AsyncStorage.getItem('UserId');
//       const user = await AsyncStorage.getItem('User');

//       if (token) {
//         const response = await axios.get(
//           `https://basavamart.in/api/auth/getuserbyid/${userId}`,
//         );
//         setUser(response.data);
//         // setRole(response.data.role?.toLowerCase());
//         setAuthToken(token);
//         setIsLoggedIn(true);
//       } else {
//         setIsLoggedIn(false);
//       }
//     } catch (error) {
//       console.error('Error fetching user:', error);
//       setIsLoggedIn(false);
//     }
//   };

//   const fetchProducts = async () => {
//     const token = await AsyncStorage.getItem('Token');
//     try {
//       const response = await api.get('/product/getProduct');
//       console.log(
//         response,
//         'product response..................................',
//       );
//       setAllProducts(response.data); // Store all products
//       setHasMore(response.data.length > PRODUCTS_PER_PAGE);
//       setProducts(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const fetchBrands = async () => {
//     try {
//       const response = await api.get('/product/getbrand');
//       setBrands(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   const fetchCategories = async () => {
//     try {
//       const response = await api.get('/product/getcategory');
//       setCategories(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   const fetchSubCategories = async () => {
//     try {
//       const response = await api.get('/product/getsubcategory');
//       setSubcategories(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//     fetchBrands();
//     fetchCategories();
//     fetchSubCategories();
//   }, []);

//   useEffect(() => {
//     fetchUser();
//   }, [authToken]);

//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//     setHasMore(filteredProducts.length > PRODUCTS_PER_PAGE);
//   }, [searchText, selectedBrands, selectedCategory, selectedSubcategory, sortOrder]);

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await fetchProducts();
//     setRefreshing(false);
//   }, []);

//   const handleGoBack = () => {
//     navigation.goBack();
//   };

//   const renderFilterChips = () => {
//     const chips = [];

//     // Clear All Filters Chip
//     if (selectedBrands.length > 0 || selectedCategory || searchText) {
//       chips.push(
//         <TouchableOpacity
//           key="clear-filters"
//           style={styles.clearFilterChip}
//           onPress={clearAllFilters}>
//           <Text style={styles.chipText}>Clear All ✕</Text>
//         </TouchableOpacity>,
//       );
//     }

//     selectedBrands.forEach(brand => {
//       chips.push(
//         <TouchableOpacity
//           key={`brand-${brand}`}
//           style={styles.chipContainer}
//           onPress={() =>
//             setSelectedBrands(selectedBrands.filter(b => b !== brand))
//           }>
//           <Text style={styles.chipText}>{brand} ✕</Text>
//         </TouchableOpacity>,
//       );
//     });

//     if (selectedCategory) {
//       chips.push(
//         <TouchableOpacity
//           key="category"
//           style={styles.chipContainer}
//           onPress={() => setSelectedCategory(null)}>
//           <Text style={styles.chipText}>{selectedCategory} ✕</Text>
//         </TouchableOpacity>,
//       );
//     }

//     return (
//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         style={styles.chipScrollView}>
//         {chips}
//       </ScrollView>
//     );
//   };

//   console.log('role.111111111111111111111111111111111111', role);

//   // Render product cards in a 2-column grid
//   // const renderProductGrid = () => (
//   //   <View style={styles.productGridContainer}>
//   //     {filteredProducts
//   //       .filter(item => {
//   //         const itemAccess = item.access?.toLowerCase();
//   //         const userRole = (authToken ?  user.role : 'user');

//   //         if (userRole === 'user') {
//   //           return itemAccess === 'user';
//   //         } else if (userRole === 'member') {
//   //           return itemAccess === 'user' || itemAccess === 'member';
//   //         } else if (userRole === 'specialmember') {
//   //           return itemAccess === 'specialmember';
//   //         }
//   //         return false;
//   //       })
//   //       .map(product => (
//   //         <TouchableOpacity
//   //           key={product._id}
//   //           style={styles.productCardContainer}
//   //           onPress={() => {
//   //             if (product?.available === 'Yes') {
//   //               navigation.navigate('ProductDetails', {productId: product._id});
//   //             } else {
//   //               navigation.navigate('Enquiry');
//   //             }
//   //           }}>
//   //           <Image
//   //             source={{
//   //               uri: product.images
//   //                 ? `${BASE_URL}${product.images[0]}`
//   //                 : require('../assets/placeholder.png'),
//   //             }}
//   //             style={styles.productImage}
//   //           />
//   //           <View style={styles.productDetails}>
//   //             <Text style={styles.productName} numberOfLines={2}>
//   //               {product?.productName}
//   //             </Text>
//   //             <Text style={styles.productPrice}>
//   //               ₹{product?.variants[0]?.finalPrice.toFixed(2)}
//   //             </Text>
//   //           </View>
//   //         </TouchableOpacity>
//   //       ))}
//   //   </View>
//   // );

//   // Render product cards in a 2-column grid
//   const renderProductGrid = () => {
//     const paginatedProducts = getPaginatedProducts();

//     return (
//       <View>
//         <View style={styles.productGridContainer}>
//           {paginatedProducts
//             .filter(item => {
//               const itemAccess = item.access?.toLowerCase();
//               const userRole = authToken ? user.role : 'user';

//               if (userRole === 'user') {
//                 return itemAccess === 'user';
//               } else if (userRole === 'member') {
//                 return itemAccess === 'user' || itemAccess === 'member';
//               } else if (userRole === 'specialmember') {
//                 return itemAccess === 'specialmember';
//               }
//               return false;
//             })
//             .map(product => (
//               <TouchableOpacity
//                 key={product._id}
//                 style={styles.productCardContainer}
//                 onPress={() => {
//                   if (product?.available === 'Yes') {
//                     navigation.navigate('ProductDetails', {
//                       productId: product._id,
//                     });
//                   } else {
//                     navigation.navigate('Enquiry');
//                   }
//                 }}>
//                 <Image
//                   source={{
//                     uri: product.images
//                       ? `${BASE_URL}${product.images[0]}`
//                       : require('../assets/placeholder.png'),
//                   }}
//                   style={styles.productImage}
//                 />
//                 <View style={styles.productDetails}>
//                   <Text style={styles.productName} numberOfLines={2}>
//                     {product?.productName}
//                   </Text>
//                   <Text style={styles.productPrice}>
//                     ₹{product?.variants[0]?.finalPrice.toFixed(2)}
//                   </Text>
//                 </View>
//               </TouchableOpacity>
//             ))}
//         </View>

//         {/* Load More Indicator */}
//         {loadingMore && (
//           <View style={styles.loadingContainer}>
//             <ActivityIndicator size="large" color="#ED8019" />
//           </View>
//         )}

//         {/* No More Products Message */}
//         {!hasMore && filteredProducts.length > 0 && (
//           <View style={styles.noMoreContainer}>
//             <Text style={styles.noMoreText}>No more products to load</Text>
//           </View>
//         )}

//         {/* No Products Found Message */}
//         {filteredProducts.length === 0 && (
//           <View style={styles.noProductsContainer}>
//             <Text style={styles.noProductsText}>No products found</Text>
//           </View>
//         )}
//       </View>
//     );
//   };

//   // const subcategoriesDict = subcategories.reduce((acc, subcategory) => {
//   //   const {category, name} = subcategory;
//   //   if (!acc[category]) {
//   //     acc[category] = [];
//   //   }
//   //   acc[category].push(name);
//   //   return acc;
//   // }, {});

//   const renderFilterModal = () => (
//     <Modal
//       animationType="slide"
//       transparent={true}
//       visible={filterModalVisible}
//       onRequestClose={() => setFilterModalVisible(false)}>
//       <View style={styles.modalContainer}>
//         <View style={styles.modalContent}>
//           <Text style={styles.modalTitle}>Filters</Text>
//           <ScrollView
//             style={styles.filterScrollView}
//             keyboardShouldPersistTaps="handled"
//             showsVerticalScrollIndicator={false}>
//             {/* Brand Search */}
//             <TextInput
//               style={styles.brandSearchInput}
//               placeholder="Search Brands"
//               value={brandSearchText}
//               onChangeText={setBrandSearchText}
//             />

//             {/* Brand Selection */}
//             <Text style={styles.sectionTitle}>Brands</Text>
//             {brands
//               .filter(brand =>
//                 brand.name
//                   .toLowerCase()
//                   .includes(brandSearchText.toLowerCase()),
//               )
//               .map(brand => (
//                 <TouchableOpacity
//                   key={brand._id}
//                   style={styles.filterOption}
//                   onPress={() => {
//                     setSelectedBrands(prev =>
//                       prev.includes(brand.name)
//                         ? prev.filter(b => b !== brand.name)
//                         : [...prev, brand.name],
//                     );
//                   }}>
//                   <Text style={styles.filterOptionText}>{brand.name}</Text>
//                   {selectedBrands.includes(brand.name) && <Text>✓</Text>}
//                 </TouchableOpacity>
//               ))}

//             {/* Category Selection */}
//             <Text style={styles.sectionTitle}>Categories</Text>
//             {categories.map(category => (
//               <TouchableOpacity
//                 key={category._id}
//                 style={styles.filterOption}
//                 onPress={() => {
//                   setSelectedCategory(category.name);
//                   setSelectedSubcategory(null);
//                 }}>
//                 <Text style={styles.filterOptionText}>{category.name}</Text>
//                 {selectedCategory === category.name && <Text>✓</Text>}
//               </TouchableOpacity>
//             ))}

//             {/* Subcategory Selection */}
//             {selectedCategory && (
//               <>
//                 <Text style={styles.sectionTitle}>Subcategories</Text>
//                 {subcategories
//                   .filter(
//                     subCategory =>
//                       subCategory.category.name === selectedCategory,
//                   )
//                   .map(subcategory => {
//                     return (
//                       <TouchableOpacity
//                         key={subcategory._id}
//                         style={styles.filterOption}
//                         onPress={() =>
//                           setSelectedSubcategory(subcategory.name)
//                         }>
//                         <Text>{subcategory.name}</Text>
//                         {selectedSubcategory === subcategory.name && (
//                           <Text>✓</Text>
//                         )}
//                       </TouchableOpacity>
//                     );
//                   })}
//               </>
//             )}
//             {/* {selectedCategory && subcategoriesDict[selectedCategory] && (
//               <>
//                 <Text style={styles.sectionTitle}>Subcategories</Text>
//                 {subcategoriesDict[selectedCategory].map(subcategory => (
//                   <TouchableOpacity
//                     key={subcategory._id}
//                     style={styles.filterOption}
//                     onPress={() => setSelectedSubcategory(subcategory)}>
//                     <Text>{subcategory.name}</Text>
//                     {selectedSubcategory === subcategory.name && <Text>✓</Text>}
//                   </TouchableOpacity>
//                 ))}
//               </>
//             )} */}
//           </ScrollView>

//           <View style={styles.modalButtonContainer}>
//             <TouchableOpacity
//               style={styles.cancelButton}
//               onPress={() => setFilterModalVisible(false)}>
//               <Text style={styles.cancelButtonText}>Cancel</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={styles.applyButton}
//               onPress={() => setFilterModalVisible(false)}>
//               <Text style={styles.applyButtonText}>Apply</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   );

//   const renderSortModal = () => (
//     <Modal
//       animationType="slide"
//       transparent={true}
//       visible={sortModalVisible}
//       onRequestClose={() => setSortModalVisible(false)}>
//       <View style={styles.modalContainer}>
//         <View style={styles.modalContent}>
//           <Text style={styles.modalTitle}>Sort By Price</Text>
//           <TouchableOpacity
//             style={styles.sortOption}
//             onPress={() => {
//               setSortOrder('highToLow');
//               setSortModalVisible(false);
//             }}>
//             <Text>Price: High to Low</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.sortOption}
//             onPress={() => {
//               setSortOrder('lowToHigh');
//               setSortModalVisible(false);
//             }}>
//             <Text>Price: Low to High</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View style={styles.header}>
//           <TouchableOpacity
//             onPress={() => navigation.goBack()}
//             style={styles.backButton}>
//             <Icon name="arrow-back" size={24} color="#fff" />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Shop</Text>
//         </View>

//         <TouchableOpacity
//           onPress={() => navigation.navigate('Cart')}
//           style={styles.iconContainer}>
//           <Icon name="cart" size={27} color="white" />
//           <View style={styles.cartBadge}>
//             <Text style={styles.cartBadgeText}>{cartLength}</Text>
//           </View>
//         </TouchableOpacity>
//       </View>
//       {/* Search Bar */}
//       <View style={styles.searchContainer}>
//         <Icon name="search" size={20} color="#888" style={styles.searchIcon} />
//         <TextInput
//           style={styles.searchInput}
//           placeholder="Search products..."
//           placeholderTextColor="#888"
//           value={searchText}
//           onChangeText={setSearchText}
//         />
//         {searchText.length > 0 && (
//           <TouchableOpacity onPress={() => setSearchText('')}>
//             <Icon
//               name="close-circle"
//               size={20}
//               color="#888"
//               style={styles.clearSearchIcon}
//             />
//           </TouchableOpacity>
//         )}
//       </View>
//       {/* Icons and Filter Chips */}
//       <View style={styles.actionContainer}>
//         <TouchableOpacity
//           style={styles.actionButton}
//           onPress={() => setFilterModalVisible(true)}>
//           <Icon name="filter" size={18} color="black" />
//           <Text style={styles.actionButtonText}>Filters</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={styles.actionButton}
//           onPress={() => setSortModalVisible(true)}>
//           <Icon name="swap-vertical" size={18} color="black" />
//           <Text style={styles.actionButtonText}>Sort</Text>
//         </TouchableOpacity>
//       </View>
//       {/* Selected Filters */}
//       {(selectedBrands.length > 0 || selectedCategory || searchText) &&
//         renderFilterChips()}
//       {/* Products Grid */}
//       {/* <ScrollView
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }>
//         {renderProductGrid()}
//       </ScrollView> */}
//       <ScrollView
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }
//         onScroll={({nativeEvent}) => {
//           const {layoutMeasurement, contentOffset, contentSize} = nativeEvent;
//           const paddingToBottom = 20;
//           if (
//             layoutMeasurement.height + contentOffset.y >=
//             contentSize.height - paddingToBottom
//           ) {
//             loadMoreProducts();
//           }
//         }}
//         scrollEventThrottle={400}>
//         {renderProductGrid()}
//       </ScrollView>
//       ;{renderFilterModal()}
//       {renderSortModal()}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   backButton: {
//     marginRight: 12,
//     padding: 6,
//     borderRadius: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 6,
//     // backgroundColor: '#f8f8f8',
//     backgroundColor: '#ED8019',

//     alignItems: 'center',
//     paddingHorizontal: 21,
//   },
//   headerTitle: {
//     fontSize: 27,
//     fontWeight: 'bold',
//     backgroundColor: '#ED8019',
//     color: 'white',
//     letterSpacing: 1,
//   },
//   iconContainer: {
//     position: 'relative',
//   },
//   cartBadge: {
//     position: 'absolute',
//     top: -6,
//     right: -6,
//     backgroundColor: 'red',
//     borderRadius: 12,
//     width: 18,
//     height: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   cartBadgeText: {
//     color: 'white',
//     fontSize: 9,
//     fontWeight: 'bold',
//   },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f0f0f0',
//     borderRadius: 10,
//     margin: 6,
//     paddingHorizontal: 15,
//     height: 50,
//   },
//   searchIcon: {
//     marginRight: 10,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 16,
//     color: '#000',
//   },
//   clearSearchIcon: {
//     marginLeft: 10,
//   },
//   actionContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     padding: 10,
//   },
//   actionButton: {
//     alignItems: 'center',
//   },
//   actionButtonText: {
//     marginTop: 5,
//     fontSize: 12,
//     width: 35,
//   },
//   chipScrollView: {
//     paddingHorizontal: 10,
//     marginBottom: 10,
//   },
//   chipContainer: {
//     backgroundColor: '#f0f0f0',
//     borderRadius: 15,
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     marginRight: 5,
//     height: 30,
//     justifyContent: 'center',
//     marginBottom: 20,
//   },
//   clearFilterChip: {
//     backgroundColor: '#ff6b6b',
//     borderRadius: 15,
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     marginRight: 10,
//     height: 30,
//     justifyContent: 'center',
//     marginBottom: 15,
//   },
//   chipText: {
//     fontSize: 12,
//   },
//   productGridContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     paddingHorizontal: 10,
//   },
//   productCardContainer: {
//     width: '48%',
//     margin: '1%',
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     padding: 12,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   productImage: {
//     width: '100%',
//     height: 120,
//     resizeMode: 'contain',
//   },
//   productDetails: {
//     padding: 10,
//   },
//   productName: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     marginBottom: 5,
//   },
//   productPrice: {
//     color: '#ED8019',
//     fontSize: 16,
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//   },
//   modalContent: {
//     backgroundColor: 'white',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     maxHeight: height * 0.8, // 80% of screen height
//     paddingBottom: 20,
//   },
//   filterScrollView: {
//     maxHeight: height * 0.45, // 60% of screen height for scrollable content
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     padding: 20,
//     textAlign: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   brandSearchInput: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 10,
//     padding: 10,
//     margin: 15,
//   },
//   filterOption: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   filterOptionText: {
//     fontSize: 14,
//     width: '100%',
//   },
//   sectionTitle: {
//     fontWeight: 'bold',
//     padding: 15,
//     backgroundColor: '#F17D01',
//     color: 'white',
//   },
//   modalButtonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 15,
//   },
//   cancelButton: {
//     flex: 1,
//     marginRight: 10,
//     padding: 15,
//     backgroundColor: '#f0f0f0',
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   cancelButtonText: {
//     color: 'black',
//     fontWeight: 'bold',
//   },
//   applyButton: {
//     flex: 1,
//     padding: 15,
//     backgroundColor: '#ED8019',
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   applyButtonText: {
//     color: 'white',
//     fontWeight: 'bold',
//   },
//   sortOption: {
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   // Add these new styles:
//   loadingContainer: {
//     padding: 20,
//     alignItems: 'center',
//   },
//   noMoreContainer: {
//     padding: 20,
//     alignItems: 'center',
//   },
//   noMoreText: {
//     color: '#888',
//     fontSize: 16,
//   },
//   noProductsContainer: {
//     padding: 40,
//     alignItems: 'center',
//   },
//   noProductsText: {
//     color: '#888',
//     fontSize: 18,
//   },
// });

// export default Shop;

// 'use client';

// import {useEffect, useState, useCallback} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Image,
//   Modal,
//   Dimensions,
//   RefreshControl,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import api from '../utils/api';
// import {useSelector} from 'react-redux';
// import {selectCartLength} from '../redux/slices/cartReducer';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';
// import MaterialIcon from 'react-native-vector-icons/MaterialIcons';

// const BASE_URL = 'https://basavamart.in/';

// const {height} = Dimensions.get('window');
// const PRODUCTS_PER_PAGE = 10; // Number of products to load per page

// const Shop = ({navigation}) => {
//   const [searchText, setSearchText] = useState('');
//   const [filterModalVisible, setFilterModalVisible] = useState(false);
//   const [sortModalVisible, setSortModalVisible] = useState(false);
//   const [selectedBrands, setSelectedBrands] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [selectedSubcategory, setSelectedSubcategory] = useState(null);
//   const [sortOrder, setSortOrder] = useState(null);
//   const [brandSearchText, setBrandSearchText] = useState('');
//   const [refreshing, setRefreshing] = useState(false);
//   const [products, setProducts] = useState([]);
//   const [brands, setBrands] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [subcategories, setSubcategories] = useState([]);
//   const [user, setUser] = useState();
//   const [role, setRole] = useState();
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [allProducts, setAllProducts] = useState([]); // Store all products
//   const cartLength = useSelector(selectCartLength);

//   const [authToken, setAuthToken] = useState(null);

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);

//   const loadAuthData = async () => {
//     const token = await AsyncStorage.getItem('Token');
//     const userId = await AsyncStorage.getItem('UserId');
//     console.log('userId,,,,,,,,,,,,,,,,,,,,,,,,,', userId);
//     console.log('token console', token);
//     setAuthToken(token);
//     if (token && userId) {
//       const response = await axios.get(
//         `https://basavamart.in/api/auth/getuserbyid/${userId}`,
//       );
//       console.log(response, 'response...................................');
//       setUser(response.data);
//       const roleRes = response.data.role?.toLowerCase();
//       setRole(roleRes);
//     }
//   };

//   console.log('user,,,,,,,,,,,,,,,,,,,,,,,,,,,,,', user);
//   console.log('auth token........................', authToken);

//   // Clear all filters function
//   const clearAllFilters = () => {
//     setSearchText('');
//     setSelectedBrands([]);
//     setSelectedCategory(null);
//     setSelectedSubcategory(null);
//     setSortOrder(null);
//     setCurrentPage(1); // Reset to first page when clearing filters
//   };

//   const filteredProducts = products
//     ?.filter(product => {
//       const searchMatch = product?.productName
//         .toLowerCase()
//         .includes(searchText.toLowerCase());
//       const brandMatch =
//         selectedBrands.length === 0 ||
//         selectedBrands.includes(product?.brand?.name);
//       const categoryMatch =
//         !selectedCategory || product?.category?.name === selectedCategory;
//       const subcategoryMatch =
//         !selectedSubcategory ||
//         product?.subcategory?.name === selectedSubcategory;

//       return searchMatch && brandMatch && categoryMatch && subcategoryMatch;
//     })
//     .sort((a, b) => {
//       if (sortOrder === 'highToLow') {
//         return b.variants[0]?.finalPrice - a.variants[0]?.finalPrice;
//       }
//       if (sortOrder === 'lowToHigh') {
//         return a.variants[0]?.finalPrice - b.variants[0]?.finalPrice;
//       }
//       return 0;
//     });

//   const getTotalPages = () => {
//     const roleFilteredProducts = filteredProducts.filter(item => {
//       const itemAccess = item.access?.toLowerCase();
//       // const userRole =  user?.role?.toLowerCase()
//       const userRole = 'member';

//       if (!itemAccess || itemAccess === '') {
//         return true;
//       }

//       if (userRole === 'user') {
//         return itemAccess === 'user';
//       } else if (userRole === 'member') {
//         return itemAccess === 'user' || itemAccess === 'member';
//       } else if (userRole === 'specialmember') {
//         return itemAccess === 'specialmember';
//       }

//       return itemAccess === 'user';
//     });

//     return Math.ceil(roleFilteredProducts.length / PRODUCTS_PER_PAGE);
//   };

//   const goToPage = pageNumber => {
//     setCurrentPage(pageNumber);
//   };

//   const renderPaginationButtons = () => {
//     const totalPages = getTotalPages();

//     if (totalPages <= 1) return null;

//     const buttons = [];
//     const maxVisiblePages = 5;
//     let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
//     const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

//     // Adjust start page if we're near the end
//     if (endPage - startPage + 1 < maxVisiblePages) {
//       startPage = Math.max(1, endPage - maxVisiblePages + 1);
//     }

//     // Previous button
//     if (currentPage > 1) {
//       buttons.push(
//         <TouchableOpacity
//           key="prev"
//           style={styles.paginationButton}
//           onPress={() => goToPage(currentPage - 1)}>
//           <Text style={styles.paginationButtonText}>‹</Text>
//         </TouchableOpacity>,
//       );
//     }

//     // First page and ellipsis
//     if (startPage > 1) {
//       buttons.push(
//         <TouchableOpacity
//           key={1}
//           style={[
//             styles.paginationButton,
//             currentPage === 1 && styles.activePaginationButton,
//           ]}
//           onPress={() => goToPage(1)}>
//           <Text
//             style={[
//               styles.paginationButtonText,
//               currentPage === 1 && styles.activePaginationText,
//             ]}>
//             1
//           </Text>
//         </TouchableOpacity>,
//       );

//       if (startPage > 2) {
//         buttons.push(
//           <View key="ellipsis1" style={styles.paginationEllipsis}>
//             <Text style={styles.paginationButtonText}>...</Text>
//           </View>,
//         );
//       }
//     }

//     // Page numbers
//     for (let i = startPage; i <= endPage; i++) {
//       buttons.push(
//         <TouchableOpacity
//           key={i}
//           style={[
//             styles.paginationButton,
//             currentPage === i && styles.activePaginationButton,
//           ]}
//           onPress={() => goToPage(i)}>
//           <Text
//             style={[
//               styles.paginationButtonText,
//               currentPage === i && styles.activePaginationText,
//             ]}>
//             {i}
//           </Text>
//         </TouchableOpacity>,
//       );
//     }

//     // Last page and ellipsis
//     if (endPage < totalPages) {
//       if (endPage < totalPages - 1) {
//         buttons.push(
//           <View key="ellipsis2" style={styles.paginationEllipsis}>
//             <Text style={styles.paginationButtonText}>...</Text>
//           </View>,
//         );
//       }

//       buttons.push(
//         <TouchableOpacity
//           key={totalPages}
//           style={[
//             styles.paginationButton,
//             currentPage === totalPages && styles.activePaginationButton,
//           ]}
//           onPress={() => goToPage(totalPages)}>
//           <Text
//             style={[
//               styles.paginationButtonText,
//               currentPage === totalPages && styles.activePaginationText,
//             ]}>
//             {totalPages}
//           </Text>
//         </TouchableOpacity>,
//       );
//     }

//     // Next button
//     if (currentPage < totalPages) {
//       buttons.push(
//         <TouchableOpacity
//           key="next"
//           style={styles.paginationButton}
//           onPress={() => goToPage(currentPage + 1)}>
//           <Text style={styles.paginationButtonText}>›</Text>
//         </TouchableOpacity>,
//       );
//     }

//     return (
//       <View style={styles.paginationContainer}>
//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.paginationScrollView}>
//           {buttons}
//         </ScrollView>
//       </View>
//     );
//   };

//   // Get products for current page
//   const getPaginatedProducts = () => {
//     const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
//     const endIndex = startIndex + PRODUCTS_PER_PAGE;
//     return filteredProducts.slice(startIndex, endIndex);
//   };

//   const fetchUser = async () => {
//     try {
//       const token = await AsyncStorage.getItem('Token');
//       const userId = await AsyncStorage.getItem('UserId');
//       const user = await AsyncStorage.getItem('User');

//       if (token) {
//         const response = await axios.get(
//           `https://basavamart.in/api/auth/getuserbyid/${userId}`,
//         );
//         setUser(response.data);
//         setAuthToken(token);
//         setIsLoggedIn(true);
//       } else {
//         setIsLoggedIn(false);
//       }
//     } catch (error) {
//       console.error('Error fetching user:', error);
//       setIsLoggedIn(false);
//     }
//   };

//   const fetchProducts = async () => {
//     const token = await AsyncStorage.getItem('Token');
//     try {
//       const response = await api.get('/product/getProduct');
//       console.log(
//         response,
//         'product response..................................',
//       );
//       setAllProducts(response.data); // Store all products
//       setHasMore(response.data.length > PRODUCTS_PER_PAGE);
//       setProducts(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const fetchBrands = async () => {
//     try {
//       const response = await api.get('/product/getbrand');
//       setBrands(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   const fetchCategories = async () => {
//     try {
//       const response = await api.get('/product/getcategory');
//       setCategories(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   const fetchSubCategories = async () => {
//     try {
//       const response = await api.get('/product/getsubcategory');
//       setSubcategories(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//     fetchBrands();
//     fetchCategories();
//     fetchSubCategories();
//   }, []);

//   useEffect(() => {
//     loadAuthData();
//   }, [authToken]);

//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//     setHasMore(filteredProducts.length > PRODUCTS_PER_PAGE);
//   }, [
//     searchText,
//     selectedBrands,
//     selectedCategory,
//     selectedSubcategory,
//     sortOrder,
//   ]);

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await fetchProducts();
//     setRefreshing(false);
//   }, []);

//   const handleGoBack = () => {
//     navigation.goBack();
//   };

//   const renderFilterChips = () => {
//     const chips = [];

//     // Clear All Filters Chip
//     if (selectedBrands.length > 0 || selectedCategory || searchText) {
//       chips.push(
//         <TouchableOpacity
//           key="clear-filters"
//           style={styles.clearFilterChip}
//           onPress={clearAllFilters}>
//           <Text style={styles.chipText}>Clear All ✕</Text>
//         </TouchableOpacity>,
//       );
//     }

//     selectedBrands.forEach(brand => {
//       chips.push(
//         <TouchableOpacity
//           key={`brand-${brand}`}
//           style={styles.chipContainer}
//           onPress={() =>
//             setSelectedBrands(selectedBrands.filter(b => b !== brand))
//           }>
//           <Text style={styles.chipText}>{brand} ✕</Text>
//         </TouchableOpacity>,
//       );
//     });

//     if (selectedCategory) {
//       chips.push(
//         <TouchableOpacity
//           key="category"
//           style={styles.chipContainer}
//           onPress={() => setSelectedCategory(null)}>
//           <Text style={styles.chipText}>{selectedCategory} ✕</Text>
//         </TouchableOpacity>,
//       );
//     }

//     return (
//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         style={styles.chipScrollView}>
//         {chips}
//       </ScrollView>
//     );
//   };

//   console.log('role.111111111111111111111111111111111111', role);

//   // Render product cards in a 2-column grid
//   const renderProductGrid = () => {
//     console.log('[v0] Total products:', products.length);
//     console.log(
//       '[v0] Filtered products before role filter:',
//       filteredProducts.length,
//     );
//     console.log(
//       '[v0] Current user role:',
//       authToken ? user?.role?.toLowerCase() : 'user',
//     );
//     console.log('[v0] Auth token exists:', !!authToken);
//     console.log('[v0] User object:', user);

//     // Apply role-based filtering first
//     const roleFilteredProducts = filteredProducts.filter(item => {
//       const itemAccess = item.access?.toLowerCase();
//       const userRole = authToken ? user?.role?.toLowerCase() : 'user';

//       // console.log(
//       //   '[v0] Product:',
//       //   item.productName,
//       //   'Access:',
//       //   itemAccess,
//       //   'User Role:',
//       //   userRole,
//       // );

//       if (!itemAccess || itemAccess === '') {
//         return true; // Show products without access restrictions to all users
//       }

//       if (userRole === 'user') {
//         return itemAccess === 'user';
//       } else if (userRole === 'member') {
//         return itemAccess === 'user' || itemAccess === 'member';
//       } else if (userRole === 'specialmember') {
//         return itemAccess === 'specialmember';
//       }

//       return itemAccess === 'member' || itemAccess === 'user';
//     });

//     // console.log('[v0] Role filtered products:', roleFilteredProducts.length);

//     const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
//     const endIndex = startIndex + PRODUCTS_PER_PAGE;
//     const paginatedProducts = roleFilteredProducts.slice(startIndex, endIndex);

//     // console.log('[v0] Paginated products:', paginatedProducts.length);

//     return (
//       <View>
//         <View style={styles.productGridContainer}>
//           {paginatedProducts.map(product => (
//             <TouchableOpacity
//               key={product._id}
//               style={styles.productCardContainer}
//               onPress={() => {
//                 if (product?.available === 'Yes') {
//                   navigation.navigate('ProductDetails', {
//                     productId: product._id,
//                   });
//                 } else {
//                   navigation.navigate('MemberProductDetails', {
//                     productId: product._id,
//                   });
//                 }
//               }}>
//               <Image
//                 source={{
//                   uri: product.images
//                     ? `${BASE_URL}${product.images[0]}`
//                     : require('../assets/placeholder.png'),
//                 }}
//                 style={styles.productImage}
//               />
//               <View style={styles.productDetails}>
//                 <Text style={styles.productName} numberOfLines={2}>
//                   {product?.productName}
//                 </Text>
//                 {product?.available === 'Yes' ? (
//                   <Text style={styles.productPrice}>
//                     {/* ₹{product?.variants[0]?.finalPrice.toFixed(2)} */}₹
//                     {product?.variants?.[0]
//                       ? Math.round(
//                           product.variants[0].finalPrice -
//                             product.variants[0].taxAmt,
//                         )
//                       : 'N/A'}
//                     /-
//                   </Text>
//                 ) : (
//                   ''
//                 )}
//               </View>
//               <View style={styles.container}>
//                 {/* Show badge only when NOT available */}
//                 {product?.available !== 'Yes' && (
//                   <View style={styles.memberBadge}>
//                     <Text style={styles.memberBadgeText}>Member Only</Text>
//                   </View>
//                 )}

//                 {product?.available === 'Yes' ? (
//                   <TouchableOpacity
//                     style={styles.addToCartButton}
//                     onPress={() => handleAddToCart(product)}>
//                     <Icon name="cart" size={20} color="#FFF" />
//                     <Text style={styles.addToCartText}>Add to Cart</Text>
//                   </TouchableOpacity>
//                 ) : (
//                   <TouchableOpacity
//                     style={styles.addToEnquiryButton}
//                     onPress={() => handleAddToEnquiry(product)}>
//                     <MaterialIcon name="message" size={20} color="#FFF" />
//                     <Text style={styles.addToCartText}>Enquiry</Text>
//                   </TouchableOpacity>
//                 )}
//               </View>
//             </TouchableOpacity>
//           ))}
//         </View>

//         {renderPaginationButtons()}

//         {/* No Products Found Message */}
//         {roleFilteredProducts.length === 0 && (
//           <View style={styles.noProductsContainer}>
//             <Text style={styles.noProductsText}>No products found</Text>
//           </View>
//         )}
//       </View>
//     );
//   };

//   const renderFilterModal = () => (
//     <Modal
//       animationType="slide"
//       transparent={true}
//       visible={filterModalVisible}
//       onRequestClose={() => setFilterModalVisible(false)}>
//       <View style={styles.modalContainer}>
//         <View style={styles.modalContent}>
//           <Text style={styles.modalTitle}>Filters</Text>
//           <ScrollView
//             style={styles.filterScrollView}
//             keyboardShouldPersistTaps="handled"
//             showsVerticalScrollIndicator={false}>
//             {/* Brand Search */}
//             <TextInput
//               style={styles.brandSearchInput}
//               placeholder="Search Brands"
//               value={brandSearchText}
//               onChangeText={setBrandSearchText}
//             />

//             {/* Brand Selection */}
//             <Text style={styles.sectionTitle}>Brands</Text>
//             {brands
//               .filter(brand =>
//                 brand.name
//                   .toLowerCase()
//                   .includes(brandSearchText.toLowerCase()),
//               )
//               .map(brand => (
//                 <TouchableOpacity
//                   key={brand._id}
//                   style={styles.filterOption}
//                   onPress={() => {
//                     setSelectedBrands(prev =>
//                       prev.includes(brand.name)
//                         ? prev.filter(b => b !== brand.name)
//                         : [...prev, brand.name],
//                     );
//                   }}>
//                   <Text style={styles.filterOptionText}>{brand.name}</Text>
//                   {selectedBrands.includes(brand.name) && <Text>✓</Text>}
//                 </TouchableOpacity>
//               ))}

//             {/* Category Selection */}
//             <Text style={styles.sectionTitle}>Categories</Text>
//             {categories.map(category => (
//               <TouchableOpacity
//                 key={category._id}
//                 style={styles.filterOption}
//                 onPress={() => {
//                   setSelectedCategory(category.name);
//                   setSelectedSubcategory(null);
//                 }}>
//                 <Text style={styles.filterOptionText}>{category.name}</Text>
//                 {selectedCategory === category.name && <Text>✓</Text>}
//               </TouchableOpacity>
//             ))}

//             {/* Subcategory Selection */}
//             {selectedCategory && (
//               <>
//                 <Text style={styles.sectionTitle}>Subcategories</Text>
//                 {subcategories
//                   .filter(
//                     subCategory =>
//                       subCategory.category.name === selectedCategory,
//                   )
//                   .map(subcategory => {
//                     return (
//                       <TouchableOpacity
//                         key={subcategory._id}
//                         style={styles.filterOption}
//                         onPress={() =>
//                           setSelectedSubcategory(subcategory.name)
//                         }>
//                         <Text>{subcategory.name}</Text>
//                         {selectedSubcategory === subcategory.name && (
//                           <Text>✓</Text>
//                         )}
//                       </TouchableOpacity>
//                     );
//                   })}
//               </>
//             )}
//           </ScrollView>

//           <View style={styles.modalButtonContainer}>
//             <TouchableOpacity
//               style={styles.cancelButton}
//               onPress={() => setFilterModalVisible(false)}>
//               <Text style={styles.cancelButtonText}>Cancel</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={styles.applyButton}
//               onPress={() => setFilterModalVisible(false)}>
//               <Text style={styles.applyButtonText}>Apply</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   );

//   const renderSortModal = () => (
//     <Modal
//       animationType="slide"
//       transparent={true}
//       visible={sortModalVisible}
//       onRequestClose={() => setSortModalVisible(false)}>
//       <View style={styles.modalContainer}>
//         <View style={styles.modalContent}>
//           <Text style={styles.modalTitle}>Sort By Price</Text>
//           <TouchableOpacity
//             style={styles.sortOption}
//             onPress={() => {
//               setSortOrder('highToLow');
//               setSortModalVisible(false);
//             }}>
//             <Text>Price: High to Low</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.sortOption}
//             onPress={() => {
//               setSortOrder('lowToHigh');
//               setSortModalVisible(false);
//             }}>
//             <Text>Price: Low to High</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   );

//   const handleAddToCart = product => {
//     navigation.navigate('ProductDetails', {productId: product._id});
//   };

//   const handleAddToEnquiry = product => {
//     navigation.navigate('MemberProductDetails', {productId: product._id});
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity
//           onPress={() => navigation.goBack()}
//           style={styles.backButton}>
//           <Icon name="arrow-back" size={24} color="#fff" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Shop</Text>
//         <View style={styles.flexContainer}>
//           <TouchableOpacity
//             onPress={() => navigation.navigate('Cart')}
//             style={styles.iconContainer}>
//             <Icon name="cart" size={27} color="white" />
//             <View style={styles.cartBadge}>
//               <Text style={styles.cartBadgeText}>{cartLength}</Text>
//             </View>
//           </TouchableOpacity>
//           <TouchableOpacity
//             onPress={() => navigation.navigate('MemberEnquiry')}
//             style={styles.iconContainer}>
//             <Icon name="chatbubbles-outline" size={27} color="white" />
//             <View style={styles.cartBadge}>
//               <Text style={styles.cartBadgeText}>{cartLength}</Text>
//             </View>
//           </TouchableOpacity>
//         </View>
//       </View>
//       {/* Search Bar */}
//       <View style={styles.searchContainer}>
//         <Icon name="search" size={20} color="#888" style={styles.searchIcon} />
//         <TextInput
//           style={styles.searchInput}
//           placeholder="Search products..."
//           placeholderTextColor="#888"
//           value={searchText}
//           onChangeText={setSearchText}
//         />
//         {searchText.length > 0 && (
//           <TouchableOpacity onPress={() => setSearchText('')}>
//             <Icon
//               name="close-circle"
//               size={20}
//               color="#888"
//               style={styles.clearSearchIcon}
//             />
//           </TouchableOpacity>
//         )}
//       </View>
//       {/* Icons and Filter Chips */}
//       <View style={styles.actionContainer}>
//         <TouchableOpacity
//           style={styles.actionButton}
//           onPress={() => setFilterModalVisible(true)}>
//           <Icon name="filter" size={18} color="black" />
//           <Text style={styles.actionButtonText}>Filters</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={styles.actionButton}
//           onPress={() => setSortModalVisible(true)}>
//           <Icon name="swap-vertical" size={18} color="black" />
//           <Text style={styles.actionButtonText}>Sort</Text>
//         </TouchableOpacity>
//       </View>
//       {/* Selected Filters */}
//       {(selectedBrands.length > 0 || selectedCategory || searchText) &&
//         renderFilterChips()}
//       {/* Products Grid */}
//       <ScrollView
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }>
//         {renderProductGrid()}
//       </ScrollView>
//       {renderFilterModal()}
//       {renderSortModal()}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     position: 'relative',
//   },
//   backButton: {
//     marginRight: 12,
//     padding: 6,
//     borderRadius: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 6,
//     backgroundColor: '#ED8019',
//     alignItems: 'center',
//     paddingHorizontal: 21,
//   },
//   headerTitle: {
//     fontSize: 27,
//     fontWeight: 'bold',
//     backgroundColor: '#ED8019',
//     color: 'white',
//     letterSpacing: 1,
//   },
//   iconContainer: {
//     position: 'relative',
//   },
//   flexContainer: {
//     display: 'flex',
//     flexDirection: 'row',
//     gap: 20,
//   },
//   cartBadge: {
//     position: 'absolute',
//     top: -6,
//     right: -6,
//     backgroundColor: 'red',
//     borderRadius: 12,
//     width: 18,
//     height: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   cartBadgeText: {
//     color: 'white',
//     fontSize: 9,
//     fontWeight: 'bold',
//   },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f0f0f0',
//     borderRadius: 10,
//     margin: 6,
//     paddingHorizontal: 15,
//     height: 50,
//   },
//   searchIcon: {
//     marginRight: 10,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 16,
//     color: '#000',
//   },
//   clearSearchIcon: {
//     marginLeft: 10,
//   },
//   actionContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     padding: 10,
//   },
//   actionButton: {
//     alignItems: 'center',
//   },
//   actionButtonText: {
//     marginTop: 5,
//     fontSize: 12,
//     width: 35,
//   },
//   chipScrollView: {
//     paddingHorizontal: 10,
//     marginBottom: 10,
//   },
//   chipContainer: {
//     backgroundColor: '#f0f0f0',
//     borderRadius: 15,
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     marginRight: 5,
//     height: 30,
//     justifyContent: 'center',
//     marginBottom: 20,
//   },
//   clearFilterChip: {
//     backgroundColor: '#ff6b6b',
//     borderRadius: 15,
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     marginRight: 10,
//     height: 30,
//     justifyContent: 'center',
//     marginBottom: 15,
//   },
//   chipText: {
//     fontSize: 12,
//   },
//   productGridContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     paddingHorizontal: 10,
//   },
//   productCardContainer: {
//     width: '48%',
//     margin: '1%',
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     padding: 12,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   productImage: {
//     width: '100%',
//     height: 120,
//     resizeMode: 'contain',
//   },
//   productDetails: {
//     padding: 10,
//   },
//   productName: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     marginBottom: 5,
//   },
//   productPrice: {
//     color: '#ED8019',
//     fontSize: 16,
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//   },
//   modalContent: {
//     backgroundColor: 'white',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     maxHeight: height * 0.8, // 80% of screen height
//     paddingBottom: 20,
//   },
//   filterScrollView: {
//     maxHeight: height * 0.45, // 60% of screen height for scrollable content
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     padding: 20,
//     textAlign: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   brandSearchInput: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 10,
//     padding: 10,
//     margin: 15,
//   },
//   filterOption: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   filterOptionText: {
//     fontSize: 14,
//     width: '100%',
//   },
//   sectionTitle: {
//     fontWeight: 'bold',
//     padding: 15,
//     backgroundColor: '#F17D01',
//     color: 'white',
//   },
//   modalButtonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 15,
//   },
//   cancelButton: {
//     flex: 1,
//     marginRight: 10,
//     padding: 15,
//     backgroundColor: '#f0f0f0',
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   cancelButtonText: {
//     color: 'black',
//     fontWeight: 'bold',
//   },
//   applyButton: {
//     flex: 1,
//     padding: 15,
//     backgroundColor: '#ED8019',
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   applyButtonText: {
//     color: 'white',
//     fontWeight: 'bold',
//   },
//   sortOption: {
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   paginationContainer: {
//     paddingVertical: 20,
//     paddingHorizontal: 10,
//   },
//   paginationScrollView: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   paginationButton: {
//     backgroundColor: '#f0f0f0',
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     marginHorizontal: 2,
//     borderRadius: 6,
//     minWidth: 36,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   activePaginationButton: {
//     backgroundColor: '#ED8019',
//   },
//   paginationButtonText: {
//     fontSize: 14,
//     color: '#333',
//     fontWeight: '500',
//   },
//   activePaginationText: {
//     color: 'white',
//     fontWeight: 'bold',
//   },
//   paginationEllipsis: {
//     paddingHorizontal: 8,
//     paddingVertical: 8,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   addToCartButton: {
//     backgroundColor: '#ED8019',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 8,
//     borderRadius: 6,
//   },
//   addToEnquiryButton: {
//     backgroundColor: '#53a8b6',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 8,
//     borderRadius: 6,
//   },
//   addToCartText: {
//     color: '#fff',
//     marginLeft: 8,
//     fontWeight: '500',
//   },
//   memberBadge: {
//     position: 'absolute',
//     top: -185,
//     right: 1,
//     backgroundColor: '#ED8019', // red
//     paddingVertical: 1,
//     paddingHorizontal: 10,
//     borderRadius: 12,
//     zIndex: 1,
//   },
//   memberBadgeText: {
//     color: '#FFF',
//     fontSize: 10,
//     fontWeight: '600',
//   },
// });

// export default Shop;

// "use client"

// import { useEffect, useState, useCallback } from "react"
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Image,
//   Modal,
//   Dimensions,
//   RefreshControl,
// } from "react-native"
// import Icon from "react-native-vector-icons/Ionicons"
// import api from "../utils/api"
// import { useSelector } from "react-redux"
// import { selectCartLength } from "../redux/slices/cartReducer"
// import AsyncStorage from "@react-native-async-storage/async-storage"
// import axios from "axios"
// import MaterialIcon from "react-native-vector-icons/MaterialIcons"

// const BASE_URL = "https://basavamart.in/"

// const { height } = Dimensions.get("window")
// const PRODUCTS_PER_PAGE = 10 // Number of products to load per page

// const Shop = ({ navigation }) => {
//   const [searchText, setSearchText] = useState("")
//   const [filterModalVisible, setFilterModalVisible] = useState(false)
//   const [sortModalVisible, setSortModalVisible] = useState(false)
//   const [selectedBrands, setSelectedBrands] = useState([])
//   const [selectedCategory, setSelectedCategory] = useState(null)
//   const [selectedSubcategory, setSelectedSubcategory] = useState(null)
//   const [sortOrder, setSortOrder] = useState(null)
//   const [brandSearchText, setBrandSearchText] = useState("")
//   const [refreshing, setRefreshing] = useState(false)
//   const [products, setProducts] = useState([])
//   const [brands, setBrands] = useState([])
//   const [categories, setCategories] = useState([])
//   const [subcategories, setSubcategories] = useState([])
//   const [user, setUser] = useState()
//   const [role, setRole] = useState()
//   const [isLoggedIn, setIsLoggedIn] = useState(false)
//   const [allProducts, setAllProducts] = useState([]) // Store all products
//   const cartLength = useSelector(selectCartLength)

//   const [authToken, setAuthToken] = useState(null)

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1)
//   const [hasMore, setHasMore] = useState(true)

//   const loadAuthData = async () => {
//     try {
//       const token = await AsyncStorage.getItem("Token")
//       const userId = await AsyncStorage.getItem("UserId")
//       const storedRole = await AsyncStorage.getItem("Role")

//       console.log("Loading auth data - userId:", userId, "token:", !!token, "storedRole:", storedRole)

//       setAuthToken(token)

//       if (token && userId) {
//         const response = await axios.get(`https://basavamart.in/api/auth/getuserbyid/${userId}`)
//         console.log("User data response:", response.data)
//         setUser(response.data)

//         // Use role from API response, fallback to stored role, then default to 'user'
//         const userRole = response.data.role?.toLowerCase() || storedRole?.toLowerCase() || "user"
//         setRole(userRole)
//         setIsLoggedIn(true)

//         console.log("Set user role to:", userRole)
//       } else {
//         // No token - user is not logged in, default to 'user' role
//         setRole("user")
//         setIsLoggedIn(false)
//         setUser(null)
//         console.log("No auth token - setting role to user")
//       }
//     } catch (error) {
//       console.error("Error loading auth data:", error)
//       setRole("user")
//       setIsLoggedIn(false)
//       setUser(null)
//     }
//   }

//   console.log("user,,,,,,,,,,,,,,,,,,,,,,,,,,,,,", user)
//   console.log("auth token........................", authToken)

//   // Clear all filters function
//   const clearAllFilters = () => {
//     setSearchText("")
//     setSelectedBrands([])
//     setSelectedCategory(null)
//     setSelectedSubcategory(null)
//     setSortOrder(null)
//     setCurrentPage(1) // Reset to first page when clearing filters
//   }

//   const filteredProducts = products
//     ?.filter((product) => {
//       const searchMatch = product?.productName.toLowerCase().includes(searchText.toLowerCase())
//       const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(product?.brand?.name)
//       const categoryMatch = !selectedCategory || product?.category?.name === selectedCategory
//       const subcategoryMatch = !selectedSubcategory || product?.subcategory?.name === selectedSubcategory

//       return searchMatch && brandMatch && categoryMatch && subcategoryMatch
//     })
//     .sort((a, b) => {
//       if (sortOrder === "highToLow") {
//         return b.variants[0]?.finalPrice - a.variants[0]?.finalPrice
//       }
//       if (sortOrder === "lowToHigh") {
//         return a.variants[0]?.finalPrice - b.variants[0]?.finalPrice
//       }
//       return 0
//     })

//   const filterProductsByRole = (productList) => {
//     const currentRole = role || "user"

//     console.log("[v0] Filtering products by role:", currentRole)
//     console.log("[v0] Total products before role filter:", productList.length)

//     const roleFilteredProducts = productList.filter((item) => {
//       const itemAccess = item.access?.toLowerCase()

//       // If no access restriction, show to all users
//       if (!itemAccess || itemAccess === "" || itemAccess === "all") {
//         return true
//       }

//       // Role-based access control
//       switch (currentRole) {
//         case "specialmember":
//           // Special members can see all products
//            return itemAccess === "specialmember"
//         case "member":
//           // Members can see user and member products
//           return itemAccess === "user" || itemAccess === "member"
//         case "user":
//         default:
//           // Regular users can only see user products
//           return itemAccess === "user"
//       }
//     })

//     console.log("[v0] Products after role filter:", roleFilteredProducts.length)
//     return roleFilteredProducts
//   }

//   const getTotalPages = () => {
//     const filtered = products.filter((item) => {
//       const matchesSearch = item.productName.toLowerCase().includes(searchText.toLowerCase())
//       const matchesCategory = selectedCategory ? item.categoryId === selectedCategory : true
//       const matchesSubcategory = selectedSubcategory ? item.subcategoryId === selectedSubcategory : true
//       const matchesBrand = selectedBrands.length ? selectedBrands.includes(item.brandId) : true

//       return matchesSearch && matchesCategory && matchesSubcategory && matchesBrand
//     })

//     const roleFilteredProducts = filterProductsByRole(filtered)
//     return Math.ceil(roleFilteredProducts.length / PRODUCTS_PER_PAGE)
//   }

//   const goToPage = (pageNumber) => {
//     setCurrentPage(pageNumber)
//   }

//   const renderPaginationButtons = () => {
//     const totalPages = getTotalPages()

//     if (totalPages <= 1) return null

//     const buttons = []
//     const maxVisiblePages = 5
//     let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
//     const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

//     // Adjust start page if we're near the end
//     if (endPage - startPage + 1 < maxVisiblePages) {
//       startPage = Math.max(1, endPage - maxVisiblePages + 1)
//     }

//     // Previous button
//     if (currentPage > 1) {
//       buttons.push(
//         <TouchableOpacity key="prev" style={styles.paginationButton} onPress={() => goToPage(currentPage - 1)}>
//           <Text style={styles.paginationButtonText}>‹</Text>
//         </TouchableOpacity>,
//       )
//     }

//     // First page and ellipsis
//     if (startPage > 1) {
//       buttons.push(
//         <TouchableOpacity
//           key={1}
//           style={[styles.paginationButton, currentPage === 1 && styles.activePaginationButton]}
//           onPress={() => goToPage(1)}
//         >
//           <Text style={[styles.paginationButtonText, currentPage === 1 && styles.activePaginationText]}>1</Text>
//         </TouchableOpacity>,
//       )

//       if (startPage > 2) {
//         buttons.push(
//           <View key="ellipsis1" style={styles.paginationEllipsis}>
//             <Text style={styles.paginationButtonText}>...</Text>
//           </View>,
//         )
//       }
//     }

//     // Page numbers
//     for (let i = startPage; i <= endPage; i++) {
//       buttons.push(
//         <TouchableOpacity
//           key={i}
//           style={[styles.paginationButton, currentPage === i && styles.activePaginationButton]}
//           onPress={() => goToPage(i)}
//         >
//           <Text style={[styles.paginationButtonText, currentPage === i && styles.activePaginationText]}>{i}</Text>
//         </TouchableOpacity>,
//       )
//     }

//     // Last page and ellipsis
//     if (endPage < totalPages) {
//       if (endPage < totalPages - 1) {
//         buttons.push(
//           <View key="ellipsis2" style={styles.paginationEllipsis}>
//             <Text style={styles.paginationButtonText}>...</Text>
//           </View>,
//         )
//       }

//       buttons.push(
//         <TouchableOpacity
//           key={totalPages}
//           style={[styles.paginationButton, currentPage === totalPages && styles.activePaginationButton]}
//           onPress={() => goToPage(totalPages)}
//         >
//           <Text style={[styles.paginationButtonText, currentPage === totalPages && styles.activePaginationText]}>
//             {totalPages}
//           </Text>
//         </TouchableOpacity>,
//       )
//     }

//     // Next button
//     if (currentPage < totalPages) {
//       buttons.push(
//         <TouchableOpacity key="next" style={styles.paginationButton} onPress={() => goToPage(currentPage + 1)}>
//           <Text style={styles.paginationButtonText}>›</Text>
//         </TouchableOpacity>,
//       )
//     }

//     return (
//       <View style={styles.paginationContainer}>
//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.paginationScrollView}
//         >
//           {buttons}
//         </ScrollView>
//       </View>
//     )
//   }

//   // Get products for current page
//   const getPaginatedProducts = () => {
//     const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
//     const endIndex = startIndex + PRODUCTS_PER_PAGE
//     return filteredProducts.slice(startIndex, endIndex)
//   }

//   const fetchUser = async () => {
//     try {
//       const token = await AsyncStorage.getItem("Token")
//       const userId = await AsyncStorage.getItem("UserId")

//       if (token && userId) {
//         const response = await axios.get(`https://basavamart.in/api/auth/getuserbyid/${userId}`)
//         setUser(response.data)
//         setAuthToken(token)
//         setIsLoggedIn(true)

//         // Set role from user data
//         const userRole = response.data.role?.toLowerCase() || "user"
//         setRole(userRole)

//         // Update role in AsyncStorage for consistency
//         await AsyncStorage.setItem("Role", userRole)

//         console.log("Updated user role to:", userRole)
//       } else {
//         setIsLoggedIn(false)
//         setRole("user")
//         setUser(null)
//       }
//     } catch (error) {
//       console.error("Error fetching user:", error)
//       setIsLoggedIn(false)
//       setRole("user")
//       setUser(null)
//     }
//   }

//   const fetchProducts = async () => {
//     const token = await AsyncStorage.getItem("Token")
//     try {
//       const response = await api.get("/product/getProduct")
//       console.log(response, "product response..................................")
//       setAllProducts(response.data) // Store all products
//       setHasMore(response.data.length > PRODUCTS_PER_PAGE)
//       setProducts(response.data)
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   const fetchBrands = async () => {
//     try {
//       const response = await api.get("/product/getbrand")
//       setBrands(response.data)
//     } catch (error) {
//       console.log(error)
//     }
//   }
//   const fetchCategories = async () => {
//     try {
//       const response = await api.get("/product/getcategory")
//       setCategories(response.data)
//     } catch (error) {
//       console.log(error)
//     }
//   }
//   const fetchSubCategories = async () => {
//     try {
//       const response = await api.get("/product/getsubcategory")
//       setSubcategories(response.data)
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   useEffect(() => {
//     const initializeShop = async () => {
//       console.log("[v0] Initializing shop component")
//       await loadAuthData() // Load user data and role first
//       await fetchProducts() // Then fetch products
//       await fetchBrands()
//       await fetchCategories()
//     }

//     initializeShop()
//   }, [])

//   useEffect(() => {
//     const unsubscribe = navigation.addListener("focus", async () => {
//       console.log("[v0] Shop screen focused - checking user role")
//       await loadAuthData() // Re-check user role when screen is focused
//     })

//     return unsubscribe
//   }, [navigation])

//   useEffect(() => {
//     if (role) {
//       console.log("[v0] Role changed to:", role, "- re-filtering products")
//       // Force re-render by updating current page
//       setCurrentPage(1)
//     }
//   }, [role])

//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1)
//     setHasMore(filteredProducts.length > PRODUCTS_PER_PAGE)
//   }, [searchText, selectedBrands, selectedCategory, selectedSubcategory, sortOrder])

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true)
//     await fetchProducts()
//     setRefreshing(false)
//   }, [])

//   const handleGoBack = () => {
//     navigation.goBack()
//   }

//   const renderFilterChips = () => {
//     const chips = []

//     // Clear All Filters Chip
//     if (selectedBrands.length > 0 || selectedCategory || searchText) {
//       chips.push(
//         <TouchableOpacity key="clear-filters" style={styles.clearFilterChip} onPress={clearAllFilters}>
//           <Text style={styles.chipText}>Clear All ✕</Text>
//         </TouchableOpacity>,
//       )
//     }

//     selectedBrands.forEach((brand) => {
//       chips.push(
//         <TouchableOpacity
//           key={`brand-${brand}`}
//           style={styles.chipContainer}
//           onPress={() => setSelectedBrands(selectedBrands.filter((b) => b !== brand))}
//         >
//           <Text style={styles.chipText}>{brand} ✕</Text>
//         </TouchableOpacity>,
//       )
//     })

//     if (selectedCategory) {
//       chips.push(
//         <TouchableOpacity key="category" style={styles.chipContainer} onPress={() => setSelectedCategory(null)}>
//           <Text style={styles.chipText}>{selectedCategory} ✕</Text>
//         </TouchableOpacity>,
//       )
//     }

//     return (
//       <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScrollView}>
//         {chips}
//       </ScrollView>
//     )
//   }

//   console.log("role.111111111111111111111111111111111111", role)

//   const renderProductGrid = () => {
//     console.log("[v0] Rendering product grid")
//     console.log("[v0] Current role:", role)
//     console.log("[v0] Is logged in:", isLoggedIn)
//     console.log("[v0] Auth token exists:", !!authToken)

//     // Apply all filters first (search, category, brand, sort)
//     const filtered = products.filter((item) => {
//       const matchesSearch = item.productName.toLowerCase().includes(searchText.toLowerCase())
//       const matchesCategory = selectedCategory ? item.categoryId === selectedCategory : true
//       const matchesSubcategory = selectedSubcategory ? item.subcategoryId === selectedSubcategory : true
//       const matchesBrand = selectedBrands.length ? selectedBrands.includes(item.brandId) : true

//       return matchesSearch && matchesCategory && matchesSubcategory && matchesBrand
//     })

//     // Apply sorting
//     if (sortOrder === "lowToHigh") {
//       filtered.sort((a, b) => a.price - b.price)
//     } else if (sortOrder === "highToLow") {
//       filtered.sort((a, b) => b.price - a.price)
//     }

//     const roleFilteredProducts = filterProductsByRole(filtered)

//     // Apply pagination
//     const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
//     const endIndex = startIndex + PRODUCTS_PER_PAGE
//     const paginatedProducts = roleFilteredProducts.slice(startIndex, endIndex)

//     console.log("[v0] Final products to render:", paginatedProducts.length)

//     return (
//       <View>
//         <View style={styles.productGridContainer}>
//           {paginatedProducts.map((product) => (
//             <TouchableOpacity
//               key={product._id}
//               style={styles.productCardContainer}
//               onPress={() => {
//                 if (product?.available === "Yes") {
//                   navigation.navigate("ProductDetails", {
//                     productId: product._id,
//                   })
//                 } else {
//                   navigation.navigate("MemberProductDetails", {
//                     productId: product._id,
//                   })
//                 }
//               }}
//             >
//               <Image
//                 source={{
//                   uri: product.images ? `${BASE_URL}${product.images[0]}` : require("../assets/placeholder.png"),
//                 }}
//                 style={styles.productImage}
//               />
//               <View style={styles.productDetails}>
//                 <Text style={styles.productName} numberOfLines={2}>
//                   {product?.productName}
//                 </Text>
//                 {product?.available === "Yes" ? (
//                   <Text style={styles.productPrice}>
//                     ₹
//                     {product?.variants?.[0]
//                       ? Math.round(product.variants[0].finalPrice - product.variants[0].taxAmt)
//                       : "N/A"}
//                     /-
//                   </Text>
//                 ) : (
//                   ""
//                 )}
//               </View>
//               <View style={styles.container}>
//                 {/* Show badge only when NOT available */}
//                 {product?.available !== "Yes" && (
//                   <View style={styles.memberBadge}>
//                     <Text style={styles.memberBadgeText}>Member Only</Text>
//                   </View>
//                 )}

//                 {product?.available === "Yes" ? (
//                   <TouchableOpacity style={styles.addToCartButton} onPress={() => handleAddToCart(product)}>
//                     <Icon name="cart" size={20} color="#FFF" />
//                     <Text style={styles.addToCartText}>Add to Cart</Text>
//                   </TouchableOpacity>
//                 ) : (
//                   <TouchableOpacity style={styles.addToEnquiryButton} onPress={() => handleAddToEnquiry(product)}>
//                     <MaterialIcon name="message" size={20} color="#FFF" />
//                     <Text style={styles.addToCartText}>Enquiry</Text>
//                   </TouchableOpacity>
//                 )}
//               </View>
//             </TouchableOpacity>
//           ))}
//         </View>

//         {renderPaginationButtons()}

//         {/* No Products Found Message */}
//         {roleFilteredProducts.length === 0 && (
//           <View style={styles.noProductsContainer}>
//             <Text style={styles.noProductsText}>No products found</Text>
//           </View>
//         )}
//       </View>
//     )
//   }

//   const renderFilterModal = () => (
//     <Modal
//       animationType="slide"
//       transparent={true}
//       visible={filterModalVisible}
//       onRequestClose={() => setFilterModalVisible(false)}
//     >
//       <View style={styles.modalContainer}>
//         <View style={styles.modalContent}>
//           <Text style={styles.modalTitle}>Filters</Text>
//           <ScrollView
//             style={styles.filterScrollView}
//             keyboardShouldPersistTaps="handled"
//             showsVerticalScrollIndicator={false}
//           >
//             {/* Brand Search */}
//             <TextInput
//               style={styles.brandSearchInput}
//               placeholder="Search Brands"
//               value={brandSearchText}
//               onChangeText={setBrandSearchText}
//             />

//             {/* Brand Selection */}
//             <Text style={styles.sectionTitle}>Brands</Text>
//             {brands
//               .filter((brand) => brand.name.toLowerCase().includes(brandSearchText.toLowerCase()))
//               .map((brand) => (
//                 <TouchableOpacity
//                   key={brand._id}
//                   style={styles.filterOption}
//                   onPress={() => {
//                     setSelectedBrands((prev) =>
//                       prev.includes(brand.name) ? prev.filter((b) => b !== brand.name) : [...prev, brand.name],
//                     )
//                   }}
//                 >
//                   <Text style={styles.filterOptionText}>{brand.name}</Text>
//                   {selectedBrands.includes(brand.name) && <Text>✓</Text>}
//                 </TouchableOpacity>
//               ))}

//             {/* Category Selection */}
//             <Text style={styles.sectionTitle}>Categories</Text>
//             {categories.map((category) => (
//               <TouchableOpacity
//                 key={category._id}
//                 style={styles.filterOption}
//                 onPress={() => {
//                   setSelectedCategory(category.name)
//                   setSelectedSubcategory(null)
//                 }}
//               >
//                 <Text style={styles.filterOptionText}>{category.name}</Text>
//                 {selectedCategory === category.name && <Text>✓</Text>}
//               </TouchableOpacity>
//             ))}

//             {/* Subcategory Selection */}
//             {selectedCategory && (
//               <>
//                 <Text style={styles.sectionTitle}>Subcategories</Text>
//                 {subcategories
//                   .filter((subCategory) => subCategory.category.name === selectedCategory)
//                   .map((subcategory) => {
//                     return (
//                       <TouchableOpacity
//                         key={subcategory._id}
//                         style={styles.filterOption}
//                         onPress={() => setSelectedSubcategory(subcategory.name)}
//                       >
//                         <Text>{subcategory.name}</Text>
//                         {selectedSubcategory === subcategory.name && <Text>✓</Text>}
//                       </TouchableOpacity>
//                     )
//                   })}
//               </>
//             )}
//           </ScrollView>

//           <View style={styles.modalButtonContainer}>
//             <TouchableOpacity style={styles.cancelButton} onPress={() => setFilterModalVisible(false)}>
//               <Text style={styles.cancelButtonText}>Cancel</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.applyButton} onPress={() => setFilterModalVisible(false)}>
//               <Text style={styles.applyButtonText}>Apply</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   )

//   const renderSortModal = () => (
//     <Modal
//       animationType="slide"
//       transparent={true}
//       visible={sortModalVisible}
//       onRequestClose={() => setSortModalVisible(false)}
//     >
//       <View style={styles.modalContainer}>
//         <View style={styles.modalContent}>
//           <Text style={styles.modalTitle}>Sort By Price</Text>
//           <TouchableOpacity
//             style={styles.sortOption}
//             onPress={() => {
//               setSortOrder("highToLow")
//               setSortModalVisible(false)
//             }}
//           >
//             <Text>Price: High to Low</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.sortOption}
//             onPress={() => {
//               setSortOrder("lowToHigh")
//               setSortModalVisible(false)
//             }}
//           >
//             <Text>Price: Low to High</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   )

//   const handleAddToCart = (product) => {
//     navigation.navigate("ProductDetails", { productId: product._id })
//   }

//   const handleAddToEnquiry = (product) => {
//     navigation.navigate("MemberProductDetails", { productId: product._id })
//   }

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
//           <Icon name="arrow-back" size={24} color="#fff" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Shop</Text>
//         <View style={styles.flexContainer}>
//           <TouchableOpacity onPress={() => navigation.navigate("Cart")} style={styles.iconContainer}>
//             <Icon name="cart" size={27} color="white" />
//             <View style={styles.cartBadge}>
//               <Text style={styles.cartBadgeText}>{cartLength}</Text>
//             </View>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => navigation.navigate("MemberEnquiry")} style={styles.iconContainer}>
//             <Icon name="chatbubbles-outline" size={27} color="white" />
//             <View style={styles.cartBadge}>
//               <Text style={styles.cartBadgeText}>{cartLength}</Text>
//             </View>
//           </TouchableOpacity>
//         </View>
//       </View>
//       {/* Search Bar */}
//       <View style={styles.searchContainer}>
//         <Icon name="search" size={20} color="#888" style={styles.searchIcon} />
//         <TextInput
//           style={styles.searchInput}
//           placeholder="Search products..."
//           placeholderTextColor="#888"
//           value={searchText}
//           onChangeText={setSearchText}
//         />
//         {searchText.length > 0 && (
//           <TouchableOpacity onPress={() => setSearchText("")}>
//             <Icon name="close-circle" size={20} color="#888" style={styles.clearSearchIcon} />
//           </TouchableOpacity>
//         )}
//       </View>
//       {/* Icons and Filter Chips */}
//       <View style={styles.actionContainer}>
//         <TouchableOpacity style={styles.actionButton} onPress={() => setFilterModalVisible(true)}>
//           <Icon name="filter" size={18} color="black" />
//           <Text style={styles.actionButtonText}>Filters</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.actionButton} onPress={() => setSortModalVisible(true)}>
//           <Icon name="swap-vertical" size={18} color="black" />
//           <Text style={styles.actionButtonText}>Sort</Text>
//         </TouchableOpacity>
//       </View>
//       {/* Selected Filters */}
//       {(selectedBrands.length > 0 || selectedCategory || searchText) && renderFilterChips()}
//       {/* Products Grid */}
//       <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
//         {renderProductGrid()}
//       </ScrollView>
//       {renderFilterModal()}
//       {renderSortModal()}
//     </View>
//   )
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//     position: "relative",
//   },
//   backButton: {
//     marginRight: 12,
//     padding: 6,
//     borderRadius: 8,
//     backgroundColor: "rgba(255,255,255,0.1)",
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     padding: 6,
//     backgroundColor: "#ED8019",
//     alignItems: "center",
//     paddingHorizontal: 21,
//   },
//   headerTitle: {
//     fontSize: 27,
//     fontWeight: "bold",
//     backgroundColor: "#ED8019",
//     color: "white",
//     letterSpacing: 1,
//   },
//   iconContainer: {
//     position: "relative",
//   },
//   flexContainer: {
//     display: "flex",
//     flexDirection: "row",
//     gap: 20,
//   },
//   cartBadge: {
//     position: "absolute",
//     top: -6,
//     right: -6,
//     backgroundColor: "red",
//     borderRadius: 12,
//     width: 18,
//     height: 18,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   cartBadgeText: {
//     color: "white",
//     fontSize: 9,
//     fontWeight: "bold",
//   },
//   searchContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#f0f0f0",
//     borderRadius: 10,
//     margin: 6,
//     paddingHorizontal: 15,
//     height: 50,
//   },
//   searchIcon: {
//     marginRight: 10,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 16,
//     color: "#000",
//   },
//   clearSearchIcon: {
//     marginLeft: 10,
//   },
//   actionContainer: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     padding: 10,
//   },
//   actionButton: {
//     alignItems: "center",
//   },
//   actionButtonText: {
//     marginTop: 5,
//     fontSize: 12,
//     width: 35,
//   },
//   chipScrollView: {
//     paddingHorizontal: 10,
//     marginBottom: 10,
//   },
//   chipContainer: {
//     backgroundColor: "#f0f0f0",
//     borderRadius: 15,
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     marginRight: 5,
//     height: 30,
//     justifyContent: "center",
//     marginBottom: 20,
//   },
//   clearFilterChip: {
//     backgroundColor: "#ff6b6b",
//     borderRadius: 15,
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     marginRight: 10,
//     height: 30,
//     justifyContent: "center",
//     marginBottom: 15,
//   },
//   chipText: {
//     fontSize: 12,
//   },
//   productGridContainer: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//     paddingHorizontal: 10,
//   },
//   productCardContainer: {
//     width: "48%",
//     margin: "1%",
//     backgroundColor: "#fff",
//     borderRadius: 8,
//     padding: 12,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   productImage: {
//     width: "100%",
//     height: 120,
//     resizeMode: "contain",
//   },
//   productDetails: {
//     padding: 10,
//   },
//   productName: {
//     fontSize: 14,
//     fontWeight: "bold",
//     marginBottom: 5,
//   },
//   productPrice: {
//     color: "#ED8019",
//     fontSize: 16,
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: "flex-end",
//     backgroundColor: "rgba(0,0,0,0.5)",
//   },
//   modalContent: {
//     backgroundColor: "white",
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     maxHeight: height * 0.8, // 80% of screen height
//     paddingBottom: 20,
//   },
//   filterScrollView: {
//     maxHeight: height * 0.45, // 60% of screen height for scrollable content
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     padding: 20,
//     textAlign: "center",
//     borderBottomWidth: 1,
//     borderBottomColor: "#ddd",
//   },
//   brandSearchInput: {
//     borderWidth: 1,
//     borderColor: "#ddd",
//     borderRadius: 10,
//     padding: 10,
//     margin: 15,
//   },
//   filterOption: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: "#ddd",
//   },
//   filterOptionText: {
//     fontSize: 14,
//     width: "100%",
//   },
//   sectionTitle: {
//     fontWeight: "bold",
//     padding: 15,
//     backgroundColor: "#F17D01",
//     color: "white",
//   },
//   modalButtonContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     padding: 15,
//   },
//   cancelButton: {
//     flex: 1,
//     marginRight: 10,
//     padding: 15,
//     backgroundColor: "#f0f0f0",
//     borderRadius: 10,
//     alignItems: "center",
//   },
//   cancelButtonText: {
//     color: "black",
//     fontWeight: "bold",
//   },
//   applyButton: {
//     flex: 1,
//     padding: 15,
//     backgroundColor: "#ED8019",
//     borderRadius: 10,
//     alignItems: "center",
//   },
//   applyButtonText: {
//     color: "white",
//     fontWeight: "bold",
//   },
//   sortOption: {
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: "#ddd",
//   },
//   paginationContainer: {
//     paddingVertical: 20,
//     paddingHorizontal: 10,
//   },
//   paginationScrollView: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   paginationButton: {
//     backgroundColor: "#f0f0f0",
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     marginHorizontal: 2,
//     borderRadius: 6,
//     minWidth: 36,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   activePaginationButton: {
//     backgroundColor: "#ED8019",
//   },
//   paginationButtonText: {
//     fontSize: 14,
//     color: "#333",
//     fontWeight: "500",
//   },
//   activePaginationText: {
//     color: "white",
//     fontWeight: "bold",
//   },
//   paginationEllipsis: {
//     paddingHorizontal: 8,
//     paddingVertical: 8,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   addToCartButton: {
//     backgroundColor: "#ED8019",
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 8,
//     borderRadius: 6,
//   },
//   addToEnquiryButton: {
//     backgroundColor: "#53a8b6",
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 8,
//     borderRadius: 6,
//   },
//   addToCartText: {
//     color: "#fff",
//     marginLeft: 8,
//     fontWeight: "500",
//   },
//   memberBadge: {
//     position: "absolute",
//     top: -185,
//     right: 1,
//     backgroundColor: "#ED8019", // red
//     paddingVertical: 1,
//     paddingHorizontal: 10,
//     borderRadius: 12,
//     zIndex: 1,
//   },
//   memberBadgeText: {
//     color: "#FFF",
//     fontSize: 10,
//     fontWeight: "600",
//   },
//   debugText: {
//     fontSize: 10,
//     color: "#666",
//     fontStyle: "italic",
//     marginTop: 2,
//   },
// })

// export default Shop

'use client';

import {useEffect, useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Modal,
  Dimensions,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import api from '../utils/api';
import {useSelector} from 'react-redux';
import {selectCartLength} from '../redux/slices/cartReducer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import { ActivityIndicator } from 'react-native-paper';
import EnquiryModal from '../component/EnquiryModal';

const BASE_URL = 'https://basavamart.in/';

const {height} = Dimensions.get('window');
const PRODUCTS_PER_PAGE = 10; // Number of products to load per page

const Shop = ({navigation}) => {
  const [searchText, setSearchText] = useState('');
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [sortModalVisible, setSortModalVisible] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);
  const [brandSearchText, setBrandSearchText] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [user, setUser] = useState();
  const [role, setRole] = useState();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [allProducts, setAllProducts] = useState([]); // Store all products
  const cartLength = useSelector(selectCartLength);
  const [enquiryModalVisible, setEnquiryModalVisible] = useState(false);
  const [selectedProductForEnquiry, setSelectedProductForEnquiry] = useState(null);



  const [authToken, setAuthToken] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadAuthData = async () => {
    try {
      const token = await AsyncStorage.getItem('Token');
      const userId = await AsyncStorage.getItem('UserId');
      const storedRole = await AsyncStorage.getItem('Role');

      console.log(
        'Loading auth data - userId:',
        userId,
        'token:',
        !!token,
        'storedRole:',
        storedRole,
      );

      setAuthToken(token);

      if (token && userId) {
        const response = await axios.get(
          `https://basavamart.in/api/auth/getuserbyid/${userId}`,
        );
        console.log('User data response:', response.data);
        setUser(response.data);

        // Use role from API response, fallback to stored role, then default to 'user'
        const userRole =
          response.data.role?.toLowerCase() ||
          storedRole?.toLowerCase() ||
          'user';
        setRole(userRole);
        setIsLoggedIn(true);

        console.log('Set user role to:', userRole);
      } else {
        // No token - user is not logged in, default to 'user' role
        setRole('user');
        setIsLoggedIn(false);
        setUser(null);
        console.log('No auth token - setting role to user');
      }
    } catch (error) {
      console.error('Error loading auth data:', error);
      setRole('user');
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  console.log('user,,,,,,,,,,,,,,,,,,,,,,,,,,,,,', user);
  console.log('auth token........................', authToken);

  // Clear all filters function
  const clearAllFilters = () => {
    setSearchText('');
    setSelectedBrands([]);
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setSortOrder(null);
    setBrandSearchText('');
    setCurrentPage(1); // Reset to first page when clearing filters
  };

  const getFilteredAndSortedProducts = () => {
    // console.log("[v0] Applying filters and sorting")

    // Start with all products
    let filtered = products.filter(product => {
      // Search filter
      const searchMatch = product?.productName
        ?.toLowerCase()
        .includes(searchText.toLowerCase());

      // Brand filter - check both brand name and brand ID
      const brandMatch =
        selectedBrands.length === 0 ||
        selectedBrands.includes(product?.brand?.name) ||
        selectedBrands.includes(product?.brandId);

      // Category filter - check both category name and category ID
      const categoryMatch =
        !selectedCategory ||
        product?.category?.name === selectedCategory ||
        product?.categoryId === selectedCategory;

      // Subcategory filter - check both subcategory name and subcategory ID
      const subcategoryMatch =
        !selectedSubcategory ||
        product?.subcategory?.name === selectedSubcategory ||
        product?.subcategoryId === selectedSubcategory;

      return searchMatch && brandMatch && categoryMatch && subcategoryMatch;
    });

    // Apply role-based filtering
    filtered = filterProductsByRole(filtered);

    // Apply sorting
    if (sortOrder === 'highToLow') {
      filtered.sort((a, b) => {
        const priceA = a.variants?.[0]?.finalPrice || a.price || 0;
        const priceB = b.variants?.[0]?.finalPrice || b.price || 0;
        return priceB - priceA;
      });
    } else if (sortOrder === 'lowToHigh') {
      filtered.sort((a, b) => {
        const priceA = a.variants?.[0]?.finalPrice || a.price || 0;
        const priceB = b.variants?.[0]?.finalPrice || b.price || 0;
        return priceA - priceB;
      });
    }

    // console.log("[v0] Final filtered products:", filtered.length)
    return filtered;
  };

  const filterProductsByRole = productList => {
    const currentRole = role || 'user';

    // console.log("[v0] Filtering products by role:", currentRole)
    // console.log("[v0] Total products before role filter:", productList.length)

    const roleFilteredProducts = productList.filter(item => {
      const itemAccess = item.access?.toLowerCase();

      // If no access restriction, show to all users
      if (!itemAccess || itemAccess === '' || itemAccess === 'all') {
        return true;
      }

      // Role-based access control
      switch (currentRole) {
        case 'specialmember':
          // Special members can see all products
          return true;
        case 'member':
          // Members can see user and member products
          return itemAccess === 'user' || itemAccess === 'member';
        case 'user':
        default:
          // Regular users can only see user products
          return itemAccess === 'user';
      }
    });

    // console.log("[v0] Products after role filter:", roleFilteredProducts.length)
    return roleFilteredProducts;
  };

  const getTotalPages = () => {
    const filteredProducts = getFilteredAndSortedProducts();
    return Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  };

  const goToPage = pageNumber => {
    setCurrentPage(pageNumber);
  };

  const renderPaginationButtons = () => {
    const totalPages = getTotalPages();

    if (totalPages <= 1) return null;

    const buttons = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    // Adjust start page if we're near the end
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Previous button
    if (currentPage > 1) {
      buttons.push(
        <TouchableOpacity
          key="prev"
          style={styles.paginationButton}
          onPress={() => goToPage(currentPage - 1)}>
          <Text style={styles.paginationButtonText}>‹</Text>
        </TouchableOpacity>,
      );
    }

    // First page and ellipsis
    if (startPage > 1) {
      buttons.push(
        <TouchableOpacity
          key={1}
          style={[
            styles.paginationButton,
            currentPage === 1 && styles.activePaginationButton,
          ]}
          onPress={() => goToPage(1)}>
          <Text
            style={[
              styles.paginationButtonText,
              currentPage === 1 && styles.activePaginationText,
            ]}>
            1
          </Text>
        </TouchableOpacity>,
      );

      if (startPage > 2) {
        buttons.push(
          <View key="ellipsis1" style={styles.paginationEllipsis}>
            <Text style={styles.paginationButtonText}>...</Text>
          </View>,
        );
      }
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <TouchableOpacity
          key={i}
          style={[
            styles.paginationButton,
            currentPage === i && styles.activePaginationButton,
          ]}
          onPress={() => goToPage(i)}>
          <Text
            style={[
              styles.paginationButtonText,
              currentPage === i && styles.activePaginationText,
            ]}>
            {i}
          </Text>
        </TouchableOpacity>,
      );
    }

    // Last page and ellipsis
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        buttons.push(
          <View key="ellipsis2" style={styles.paginationEllipsis}>
            <Text style={styles.paginationButtonText}>...</Text>
          </View>,
        );
      }

      buttons.push(
        <TouchableOpacity
          key={totalPages}
          style={[
            styles.paginationButton,
            currentPage === totalPages && styles.activePaginationButton,
          ]}
          onPress={() => goToPage(totalPages)}>
          <Text
            style={[
              styles.paginationButtonText,
              currentPage === totalPages && styles.activePaginationText,
            ]}>
            {totalPages}
          </Text>
        </TouchableOpacity>,
      );
    }

    // Next button
    if (currentPage < totalPages) {
      buttons.push(
        <TouchableOpacity
          key="next"
          style={styles.paginationButton}
          onPress={() => goToPage(currentPage + 1)}>
          <Text style={styles.paginationButtonText}>›</Text>
        </TouchableOpacity>,
      );
    }

    return (
      <View style={styles.paginationContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.paginationScrollView}>
          {buttons}
        </ScrollView>
      </View>
    );
  };

  // Get products for current page
  const getPaginatedProducts = () => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;
    return getFilteredAndSortedProducts().slice(startIndex, endIndex);
  };

  const fetchUser = async () => {
    try {
      const token = await AsyncStorage.getItem('Token');
      const userId = await AsyncStorage.getItem('UserId');

      if (token && userId) {
        const response = await axios.get(
          `https://basavamart.in/api/auth/getuserbyid/${userId}`,
        );
        setUser(response.data);
        setAuthToken(token);
        setIsLoggedIn(true);

        // Set role from user data
        const userRole = response.data.role?.toLowerCase() || 'user';
        setRole(userRole);

        // Update role in AsyncStorage for consistency
        await AsyncStorage.setItem('Role', userRole);

        console.log('Updated user role to:', userRole);
      } else {
        setIsLoggedIn(false);
        setRole('user');
        setUser(null);
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      setIsLoggedIn(false);
      setRole('user');
      setUser(null);
    }
  };

  const fetchProducts = async () => {
    const token = await AsyncStorage.getItem('Token');
    try {
      const response = await api.get('/product/getProduct');
      console.log(
        response,
        'product response..................................',
      );
      setAllProducts(response.data); // Store all products
      setHasMore(response.data.length > PRODUCTS_PER_PAGE);
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchBrands = async () => {
    try {
      const response = await api.get('/product/getbrand');
      setBrands(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  const fetchCategories = async () => {
    try {
      const response = await api.get('/product/getcategory');
      setCategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  const fetchSubCategories = async () => {
    try {
      const response = await api.get('/product/getsubcategory');
      setSubcategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const initializeShop = async () => {
      // console.log("[v0] Initializing shop component")
      await loadAuthData(); // Load user data and role first
      await fetchProducts(); // Then fetch products
      await fetchBrands();
      await fetchCategories();
    };

    initializeShop();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      // console.log("[v0] Shop screen focused - checking user role")
      await loadAuthData(); // Re-check user role when screen is focused
    });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    if (role) {
      // console.log("[v0] Role changed to:", role, "- re-filtering products")
      // Force re-render by updating current page
      setCurrentPage(1);
    }
  }, [role]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
    setHasMore(getFilteredAndSortedProducts().length > PRODUCTS_PER_PAGE);
  }, [
    searchText,
    selectedBrands,
    selectedCategory,
    selectedSubcategory,
    sortOrder,
  ]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  }, []);

  const handleGoBack = () => {
    navigation.goBack();
  };

  const renderFilterChips = () => {
    const chips = [];

    // Clear All Filters Chip
    if (
      selectedBrands.length > 0 ||
      selectedCategory ||
      selectedSubcategory ||
      searchText ||
      sortOrder
    ) {
      chips.push(
        <TouchableOpacity
          key="clear-filters"
          style={styles.clearFilterChip}
          onPress={clearAllFilters}>
          <Text style={styles.chipText}>Clear All ✕</Text>
        </TouchableOpacity>,
      );
    }

    // Brand chips
    selectedBrands.forEach(brand => {
      chips.push(
        <TouchableOpacity
          key={`brand-${brand}`}
          style={styles.chipContainer}
          onPress={() =>
            setSelectedBrands(selectedBrands.filter(b => b !== brand))
          }>
          <Text style={styles.chipText}>{brand} ✕</Text>
        </TouchableOpacity>,
      );
    });

    // Category chip
    if (selectedCategory) {
      chips.push(
        <TouchableOpacity
          key="category"
          style={styles.chipContainer}
          onPress={() => setSelectedCategory(null)}>
          <Text style={styles.chipText}>{selectedCategory} ✕</Text>
        </TouchableOpacity>,
      );
    }

    // Subcategory chip
    if (selectedSubcategory) {
      chips.push(
        <TouchableOpacity
          key="subcategory"
          style={styles.chipContainer}
          onPress={() => setSelectedSubcategory(null)}>
          <Text style={styles.chipText}>{selectedSubcategory} ✕</Text>
        </TouchableOpacity>,
      );
    }

    // Sort chip
    if (sortOrder) {
      const sortText =
        sortOrder === 'highToLow' ? 'Price: High to Low' : 'Price: Low to High';
      chips.push(
        <TouchableOpacity
          key="sort"
          style={styles.chipContainer}
          onPress={() => setSortOrder(null)}>
          <Text style={styles.chipText}>{sortText} ✕</Text>
        </TouchableOpacity>,
      );
    }

    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipScrollView}>
        {chips}
      </ScrollView>
    );
  };

  console.log('role.111111111111111111111111111111111111', role);

  const renderProductGrid = () => {
    // console.log("[v0] Rendering product grid")
    // console.log("[v0] Current role:", role)
    // console.log("[v0] Is logged in:", isLoggedIn)
    // console.log("[v0] Auth token exists:", !!authToken)

    // Get filtered and sorted products
    const filteredProducts = getFilteredAndSortedProducts();

    // Apply pagination
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    // console.log("[v0] Final products to render:", paginatedProducts.length)

    return (
      <View>
        <View style={styles.productGridContainer}>
          {paginatedProducts.map(product => (
            <TouchableOpacity
              key={product._id}
              style={styles.productCardContainer}
              onPress={() => {
                if (product?.available === 'Yes') {
                  navigation.navigate('ProductDetails', {
                    productId: product._id,
                  });
                } else {
                  navigation.navigate('MemberProductDetails', {
                    productId: product._id,
                  });
                }
              }}>
              <Image
                source={{
                  uri: product.images
                    ? `${BASE_URL}${product.images[0]}`
                    : require('../assets/placeholder.png'),
                }}
                style={styles.productImage}
              />
              <View style={styles.productDetails}>
                <Text style={styles.productName} numberOfLines={2}>
                  {product?.productName}
                </Text>
                {product?.available === 'Yes' ? (
                  <Text style={styles.productPrice}>
                    ₹
                    {product?.variants?.[0]
                      ? Math.round(
                          product.variants[0].finalPrice -
                            product.variants[0].taxAmt,
                        )
                      : 'N/A'}
                    /-
                  </Text>
                ) : (
                  ''
                )}
              </View>
              <View style={styles.container}>
                {/* Show badge only when NOT available */}
                {product?.available !== 'Yes' && (
                  <View style={styles.memberBadge}>
                    <Text style={styles.memberBadgeText}>Member Only</Text>
                  </View>
                )}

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
                    onPress={() => handleAddToEnquiry(product)}>
                    <MaterialIcon name="message" size={20} color="#FFF" />
                    <Text style={styles.addToCartText}>Enquiry</Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {renderPaginationButtons()}

        {/* No Products Found Message */}
        {getFilteredAndSortedProducts().length === 0 && (
          <View style={styles.noProductsContainer}>
            <Text style={styles.noProductsText}>
              {role === 'user'
                ? 'Become member to see the product'
                : 'No products found'}
            </Text>
          </View>
        )}
      </View>
    );
  };

  const renderFilterModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={filterModalVisible}
      onRequestClose={() => setFilterModalVisible(false)}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Filters</Text>
          <ScrollView
            style={styles.filterScrollView}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            {/* Brand Search */}
            <TextInput
              style={styles.brandSearchInput}
              placeholder="Search Brands"
              value={brandSearchText}
              onChangeText={setBrandSearchText}
            />

            {/* Brand Selection */}
            <Text style={styles.sectionTitle}>Brands</Text>
            {brands
              .filter(brand =>
                brand.name
                  .toLowerCase()
                  .includes(brandSearchText.toLowerCase()),
              )
              .map(brand => (
                <TouchableOpacity
                  key={brand._id}
                  style={styles.filterOption}
                  onPress={() => {
                    setSelectedBrands(prev =>
                      prev.includes(brand.name)
                        ? prev.filter(b => b !== brand.name)
                        : [...prev, brand.name],
                    );
                  }}>
                  <Text style={styles.filterOptionText}>{brand.name}</Text>
                  {selectedBrands.includes(brand.name) && <Text>✓</Text>}
                </TouchableOpacity>
              ))}

            {/* Category Selection */}
            <Text style={styles.sectionTitle}>Categories</Text>
            {categories && categories.length > 0 ? categories.map(category => (
              <TouchableOpacity
                key={category._id}
                style={styles.filterOption}
                onPress={() => {
                  setSelectedCategory(category.name);
                  setSelectedSubcategory(null);
                }}>
                <Text style={styles.filterOptionText}>{category.name}</Text>
                {selectedCategory === category.name && <Text>✓</Text>}
              </TouchableOpacity>
            )) : (
              <Text style={styles.filterOptionText}>No categories available</Text>
            )}

            {/* Subcategory Selection */}
            {selectedCategory && (
              <>
                <Text style={styles.sectionTitle}>Subcategories</Text>
                {subcategories
                  .filter(
                    subCategory =>
                      subCategory.category.name === selectedCategory,
                  )
                  .map(subcategory => {
                    return (
                      <TouchableOpacity
                        key={subcategory._id}
                        style={styles.filterOption}
                        onPress={() =>
                          setSelectedSubcategory(subcategory.name)
                        }>
                        <Text>{subcategory.name}</Text>
                        {selectedSubcategory === subcategory.name && (
                          <Text>✓</Text>
                        )}
                      </TouchableOpacity>
                    );
                  })}
              </>
            )}
          </ScrollView>

          <View style={styles.modalButtonContainer}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setFilterModalVisible(false)}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.applyButton}
              onPress={() => setFilterModalVisible(false)}>
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderSortModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={sortModalVisible}
      onRequestClose={() => setSortModalVisible(false)}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Sort By Price</Text>
          <TouchableOpacity
            style={styles.sortOption}
            onPress={() => {
              setSortOrder('highToLow');
              setSortModalVisible(false);
            }}>
            <Text>Price: High to Low</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.sortOption}
            onPress={() => {
              setSortOrder('lowToHigh');
              setSortModalVisible(false);
            }}>
            <Text>Price: Low to High</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  const handleAddToCart = product => {
    navigation.navigate('ProductDetails', {productId: product._id});
  };

  const handleAddToEnquiry = product => {
    setSelectedProductForEnquiry(product.productName);
    setEnquiryModalVisible(true);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shop</Text>
        <View style={styles.flexContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Cart')}
            style={styles.iconContainer}>
            <Icon name="cart" size={27} color="white" />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartLength}</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('MemberEnquiry')}
            style={styles.iconContainer}>
            <Icon name="chatbubbles-outline" size={27} color="white" />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartLength}</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          placeholderTextColor="#888"
          value={searchText}
          onChangeText={setSearchText}
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Icon
              name="close-circle"
              size={20}
              color="#888"
              style={styles.clearSearchIcon}
            />
          </TouchableOpacity>
        )}
      </View>
      {/* Icons and Filter Chips */}
      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => setFilterModalVisible(true)}>
          <Icon name="filter" size={18} color="black" />
          <Text style={styles.actionButtonText}>Filters</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => setSortModalVisible(true)}>
          <Icon name="swap-vertical" size={18} color="black" />
          <Text style={styles.actionButtonText}>Sort</Text>
        </TouchableOpacity>
      </View>
      {/* Selected Filters */}
      {(selectedBrands.length > 0 ||
        selectedCategory ||
        selectedSubcategory ||
        searchText ||
        sortOrder) &&
        renderFilterChips()}
      {/* Products Grid */}
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {renderProductGrid()}
      </ScrollView>
      {renderFilterModal()}
      {renderSortModal()}
      
      {/* Enquiry Modal */}
      <EnquiryModal
        visible={enquiryModalVisible}
        onClose={() => setEnquiryModalVisible(false)}
        productName={selectedProductForEnquiry}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    position: 'relative',
  },
  backButton: {
    marginRight: 12,
    padding: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 6,
    backgroundColor: '#ED8019',
    alignItems: 'center',
    paddingHorizontal: 21,
  },
  headerTitle: {
    fontSize: 27,
    fontWeight: 'bold',
    backgroundColor: '#ED8019',
    color: 'white',
    letterSpacing: 1,
  },
  iconContainer: {
    position: 'relative',
  },
  flexContainer: {
    display: 'flex',
    flexDirection: 'row',
    gap: 20,
  },
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: 'red',
    borderRadius: 12,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: 'white',
    fontSize: 9,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    margin: 6,
    paddingHorizontal: 15,
    height: 50,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  clearSearchIcon: {
    marginLeft: 10,
  },
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionButtonText: {
    marginTop: 5,
    fontSize: 12,
    width: 35,
  },
  chipScrollView: {
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  chipContainer: {
    backgroundColor: '#f0f0f0',
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 5,
    height: 30,
    justifyContent: 'center',
    marginBottom: 20,
  },
  clearFilterChip: {
    backgroundColor: '#ff6b6b',
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 10,
    height: 30,
    justifyContent: 'center',
    marginBottom: 15,
  },
  chipText: {
    fontSize: 12,
  },
  productGridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  productCardContainer: {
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
    height: 120,
    resizeMode: 'contain',
  },
  productDetails: {
    padding: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  productPrice: {
    color: '#ED8019',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: height * 0.8, // 80% of screen height
    paddingBottom: 20,
  },
  filterScrollView: {
    maxHeight: height * 0.45, // 60% of screen height for scrollable content
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    padding: 20,
    textAlign: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  brandSearchInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
    margin: 15,
  },
  filterOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  filterOptionText: {
    fontSize: 14,
    width: '100%',
  },
  sectionTitle: {
    fontWeight: 'bold',
    padding: 15,
    backgroundColor: '#F17D01',
    color: 'white',
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
  },
  cancelButton: {
    flex: 1,
    marginRight: 10,
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: 'black',
    fontWeight: 'bold',
  },
  applyButton: {
    flex: 1,
    padding: 15,
    backgroundColor: '#ED8019',
    borderRadius: 10,
    alignItems: 'center',
  },
  applyButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  sortOption: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  paginationContainer: {
    paddingVertical: 20,
    paddingHorizontal: 10,
  },
  paginationScrollView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paginationButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 2,
    borderRadius: 6,
    minWidth: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activePaginationButton: {
    backgroundColor: '#ED8019',
  },
  paginationButtonText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  activePaginationText: {
    color: 'white',
    fontWeight: 'bold',
  },
  paginationEllipsis: {
    paddingHorizontal: 8,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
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
  memberBadge: {
    position: 'absolute',
    top: -185,
    right: 1,
    backgroundColor: '#ED8019', // red
    paddingVertical: 1,
    paddingHorizontal: 10,
    borderRadius: 12,
    zIndex: 1,
  },
  memberBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
  },
  debugText: {
    fontSize: 10,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 2,
  },
});

export default Shop;
