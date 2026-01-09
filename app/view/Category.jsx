// import React, {useState, useEffect} from 'react';
// import {
//   View,
//   Text,
//   Image,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
//   Dimensions,
//   SafeAreaView,
// } from 'react-native';
// import {ArrowLeft} from 'lucide-react-native';
// import api from '../utils/api';
// import {useRoute} from '@react-navigation/native';

// const BASE_URL = 'https://basavamart.in/';

// const Category = ({navigation}) => {
//   const route = useRoute();
//   const {brand, brandName} = route.params;
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [categories, setCategories] = useState([]);
//   const [subCategories, setSubCategories] = useState([]);
//   const [filteredSubcategories, setFilteredSubcategories] = useState([]);
//   const [selectedSubcategory, setSelectedSubcategory] = useState(null);

//   console.log(brand, brandName);

//   const handleSelection = subcategory => {
//     setSelectedSubcategory(subcategory);
//   };

  

//   useEffect(() => {
//     if (selectedCategory && selectedSubcategory) {
//       navigation.navigate('FilteredProducts', {
//         brand,
//         category: selectedCategory?._id,
//         subcategory: selectedSubcategory?._id,
//         brandName,
//         categoryName: selectedCategory?.name,
//         subcategoryName: selectedSubcategory?.name,
//       });
//     }
//   }, [selectedSubcategory]);

//   //   useEffect(() => {
//   //   if (selectedCategory && selectedSubcategory) {
//   //     console.log(selectedSubcategory._id)
//   //     navigation.navigate('ProductDetails', {
//   //       // brand,
//   //       // category: selectedCategory?._id,
//   //       // subcategory: selectedSubcategory?._id,
//   //       // brandName,
//   //       // categoryName: selectedCategory?.name,
//   //       // subcategoryName: selectedSubcategory?.name,
//   //       productId: selectedSubcategory?._id
//   //     });
//   //   }
//   // }, [selectedSubcategory]);

// const fetchCategories = async () => {
//   try {
//     const response = await api.get('/product/getcategory');
//     console.log("response categories............................", response);

//     const allCategories = response?.data || [];

//     // Filter categories by matching brand._id
//     const filtered = allCategories.filter(
//       (item) => item.brand?._id === brand // <-- use the brandId you want to filter by
//     );

//     setCategories(filtered);

//     if (filtered.length > 0) {
//       setSelectedCategory(filtered[0]);
//     }
//   } catch (error) {
//     console.log(error);
//   }
// };


//   const fetchSubcategories = async () => {
//     try {
//       const response = await api.get('/product/getsubcategory');
//       console.log("response subcategories............................", response);
//       setSubCategories(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//     fetchSubcategories();
//   }, []);

//   useEffect(() => {
//     if (selectedCategory) {
//       const filtered = subCategories.filter(
//         subcategory => subcategory.category?._id === selectedCategory?._id,
//       );
//       setFilteredSubcategories(filtered);
//     }
//   }, [selectedCategory, subCategories]);

//   const handleCategoryPress = category => {
//     setSelectedCategory(category);
//   };

//   const handleGoBack = () => {
//     navigation.goBack();
//   };

//   const renderCategoryCircle = (item, isSelected, onPress) => (
//     <TouchableOpacity
//       key={item?._id}
//       style={[
//         styles.categoryCircle,
//         isSelected && styles.selectedCategoryCircle,
//       ]}
//       onPress={() => onPress(item)}>
//       <Image
//         source={{
//           uri: item.img
//             ? `${BASE_URL}${item.img}`
//             : require('../assets/placeholder.png'),
//         }}
//         style={styles.circleImage}
//         resizeMode="cover"
//       />
//       <Text style={[styles.categoryName, isSelected && styles.activeText]}>
//         {item.name}
//       </Text>
//     </TouchableOpacity>
//   );

//   const renderSubcategoryCircle = subcategory => (
//     <TouchableOpacity
//       key={subcategory._id}
//       style={styles.subcategoryCard}
//       onPress={() => handleSelection(subcategory)}
//       >
//       <Image
//         source={{
//           uri: subcategory.img
//             ? `${BASE_URL}${subcategory.img}`
//             : require('../assets/placeholder.png'),
//         }}
//         style={styles.subcategoryImage}
//         resizeMode="cover"
//       />
//       <Text style={styles.subcategoryName} numberOfLines={2}>
//         {subcategory.name}
//       </Text>
//     </TouchableOpacity>
//   );

//   const renderProduct = product =>(
//     <TouchableOpacity
//       key={product._id}
//       style={styles.productCard}
//       onPress={() => handleSelection(product)}>
//       <Image
//         source={{
//           uri: product.img
//             ? `${BASE_URL}${product.img}`
//             : require('../assets/placeholder.png'),
//         }}
//         style={styles.productImage}
//         resizeMode="cover"
//       />
//       <Text style={styles.productName} numberOfLines={2}>
//         {product.name}
//       </Text>
//     </TouchableOpacity>
//   )

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
//           <ArrowLeft size={24} color="#fff" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>
//           {selectedCategory ? selectedCategory.name : 'Categories'}
//         </Text>
//       </View>

//       {/* Main */}
//       <View style={styles.mainContent}>

//         <ScrollView
//           style={styles.categoriesSidebar}
//           contentContainerStyle={styles.categoriesContainer}
//           showsVerticalScrollIndicator={false}>
//           {categories.map(category =>
//             renderCategoryCircle(
//               category,
//               selectedCategory && selectedCategory._id === category._id,
//               handleCategoryPress,
//             ),
//           )}
//         </ScrollView>

//         <View style={styles.subcategoriesPanel}>
//           {selectedCategory ? (
//             <ScrollView
//               contentContainerStyle={styles.subcategoriesContainer}
//               showsVerticalScrollIndicator={false}>
//               {filteredSubcategories.map(renderSubcategoryCircle)}
//             </ScrollView>
//           ) : (
//             <View style={styles.noSelectionView}>
//               <Text style={styles.noSelectionText}>
//                 Select a category to view subcategories
//               </Text>
//             </View>
//           )}
//         </View>

//       </View>
//     </SafeAreaView>
//   );
// };

// const {width} = Dimensions.get('window');

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },

//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'flex-start',
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     backgroundColor: '#ED8019',
//     elevation: 3,
//   },
//   backButton: {
//     marginRight: 12,
//     padding: 6,
//     borderRadius: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: 'white',
//   },

//   mainContent: {
//     flex: 1,
//     flexDirection: 'row',
//     gap: 15,
//   },

//   categoriesSidebar: {
//     flex: 1,
//     maxWidth: width * 0.25,
//     backgroundColor: '#ffffff',
//     borderRightWidth: 1,
//     borderRightColor: '#f0f0f0',
//   },
//   categoriesContainer: {
//     paddingVertical: 16,
//     alignItems: 'center',
//   },
//   categoryCircle: {
//     width: 80,
//     height: 100,
//     marginBottom: 12,
//     backgroundColor: '#fff',
//     justifyContent: 'center',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowOffset: {width: 0, height: 2},
//     shadowRadius: 4,
//     elevation: 1,
//   },
//   circleImage: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//   },
//   categoryName: {
//     fontSize: 11,
//     textAlign: 'center',
//     marginTop: 6,
//     color: '#555',
//   },
//   selectedCategoryCircle: {
//     backgroundColor: '#FFF5EC',
//     borderColor: '#ED8019',
//     borderWidth: 0.5,
//     padding: 10,
//     height:100,
//     borderRadius: 12,
//   },
//   activeText: {
//     color: '#ED8019',
//     fontWeight: '600',
//   },


//   subcategoriesPanel: {
//     flex: 3,
//     // backgroundColor: '#fafafa',
//     padding: 12,
//   },
//   subcategoriesContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },
//   subcategoryCard: {
//     width: '30%',
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     paddingVertical: 14,
//     paddingHorizontal: 8,
//     marginBottom: 16,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//     shadowOffset: {width: 0, height: 3},
//     elevation: 3,
//   },
//   subcategoryImage: {
//     width: 55,
//     height: 55,
//     borderRadius: 28,
//     marginBottom: 6,
//   },
//   subcategoryName: {
//     fontSize: 12,
//     fontWeight: '500',
//     color: '#333',
//     textAlign: 'center',
//   },
//   noSelectionText: {
//     fontSize: 14,
//     fontStyle: 'italic',
//     color: '#aaa',
//   },
//   noSelectionView: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   categoriesSidebar: {
//     flex: 1, // 1/4 of the space
//     maxWidth: width * 0.4,
//     backgroundColor: '#ffffff',
//     borderRightWidth: 1,
//     borderRightColor: '#e0e0e0',
//     gap:10
//   },
//   subcategoriesPanel: {
//     flex: 3, // 3/4 of the space
//     // backgroundColor: '#f9f9f9',
//   },
// });

// export default Category;






































import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import {ArrowLeft, ChevronLeft, ChevronRight} from 'lucide-react-native';
import api from '../utils/api';
import {useRoute} from '@react-navigation/native';
import axios from 'axios';

const BASE_URL = 'https://basavamart.in/';

const Category = ({navigation}) => {
  const route = useRoute();
  const {brand, brandName} = route.params;
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [filteredSubcategories, setFilteredSubcategories] = useState([]);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12); // Number of subcategories per page

  console.log(brand, brandName);

const handleSelection = async (subcategory) => {
  console.log("Selected subcategory:", subcategory);
  setSelectedSubcategory(subcategory);
  try {
    const response = await api.get(`/product/subcategory/${subcategory._id}`);
    console.log("response products by subcategory............................", response);

    const products = response.data?.products || [];

    if (products.length > 0) {
      const firstProduct = products[0];
      navigation.navigate('ProductDetails', { productId: firstProduct._id });
    } else {
      console.log("No products found for this subcategory");
      // show an alert or toast if you want
    }
  } catch (error) {
    console.log("Error fetching products:", error);
  }
};



  // useEffect(() => {
  //   if (selectedCategory && selectedSubcategory) {
  //     navigation.navigate('FilteredProducts', {
  //       brand,
  //       category: selectedCategory?._id,
  //       subcategory: selectedSubcategory?._id,
  //       brandName,
  //       categoryName: selectedCategory?.name,
  //       subcategoryName: selectedSubcategory?.name,
  //     });
  //   }
  // }, [selectedSubcategory]);

  const fetchCategories = async () => {
    try {
      const response = await api.get('/product/getcategory');
      console.log("response categories............................", response);

      const allCategories = response?.data || [];

      // Filter categories by matching brand._id
      const filtered = allCategories.filter(
        (item) => item.brand?._id === brand
      );

      setCategories(filtered);

      if (filtered.length > 0) {
        setSelectedCategory(filtered[0]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchSubcategories = async () => {
    try {
      const response = await api.get('/product/getsubcategory');
      console.log("response subcategories............................", response);
      setSubCategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const [product , setProduct] = useState([]);

  const fetchProductByBrandCat = async() =>{
      try {
        const response = await api.get(`/product/subcategory/${selectedSubcategory?._id}`);
      console.log("response product............................", response);
      setProduct(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchCategories();
    fetchSubcategories();
    fetchProductByBrandCat()
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      const filtered = subCategories.filter(
        subcategory => subcategory.category?._id === selectedCategory?._id,
      );
      setFilteredSubcategories(filtered);
      setCurrentPage(1); // Reset to first page when category changes
    }
  }, [selectedCategory, subCategories]);

  // Calculate pagination values
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentSubcategories = filteredSubcategories.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredSubcategories.length / itemsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Generate page numbers for pagination
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  // Limit the number of visible page buttons
  const maxVisiblePages = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  const visiblePageNumbers = pageNumbers.slice(startPage - 1, endPage);

  const handleCategoryPress = category => {
    setSelectedCategory(category);
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  const renderCategoryCircle = (item, isSelected, onPress) => (
    <TouchableOpacity
      key={item?._id}
      style={[
        styles.categoryCircle,
        isSelected && styles.selectedCategoryCircle,
      ]}
      onPress={() => onPress(item)}>
      <Image
        source={{
          uri: item.img
            ? `${BASE_URL}${item.img}`
            : require('../assets/placeholder.png'),
        }}
        style={styles.circleImage}
        resizeMode="cover"
      />
      <Text style={[styles.categoryName, isSelected && styles.activeText]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderSubcategoryCircle = subcategory => (
    <TouchableOpacity
      key={subcategory._id}
      style={styles.subcategoryCard}
      onPress={() => handleSelection(subcategory)}
      >
      <Image
        source={{
          uri: subcategory.img
            ? `${BASE_URL}${subcategory.img}`
            : require('../assets/placeholder.png'),
        }}
        style={styles.subcategoryImage}
        resizeMode="cover"
      />
      <Text style={styles.subcategoryName} numberOfLines={2}>
        {subcategory.name}
      </Text>
    </TouchableOpacity>
  );

  const renderPagination = () => {
    if (totalPages <= 1) return null;
    
    return (
      <View style={styles.paginationContainer}>
        <TouchableOpacity 
          style={[styles.paginationButton, currentPage === 1 && styles.paginationButtonDisabled]}
          onPress={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <ChevronLeft color={currentPage === 1 ? "#ccc" : "#ED8019"} size={20} />
        </TouchableOpacity>
        
        {startPage > 1 && (
          <>
            <TouchableOpacity 
              style={[styles.paginationButton, 1 === currentPage && styles.paginationButtonActive]}
              onPress={() => paginate(1)}
            >
              <Text style={[styles.paginationText, 1 === currentPage && styles.paginationTextActive]}>1</Text>
            </TouchableOpacity>
            {startPage > 2 && <Text style={styles.paginationEllipsis}>...</Text>}
          </>
        )}
        
        {visiblePageNumbers.map(number => (
          <TouchableOpacity 
            key={number}
            style={[styles.paginationButton, number === currentPage && styles.paginationButtonActive]}
            onPress={() => paginate(number)}
          >
            <Text style={[styles.paginationText, number === currentPage && styles.paginationTextActive]}>{number}</Text>
          </TouchableOpacity>
        ))}
        
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <Text style={styles.paginationEllipsis}>...</Text>}
            <TouchableOpacity 
              style={[styles.paginationButton, totalPages === currentPage && styles.paginationButtonActive]}
              onPress={() => paginate(totalPages)}
            >
              <Text style={[styles.paginationText, totalPages === currentPage && styles.paginationTextActive]}>{totalPages}</Text>
            </TouchableOpacity>
          </>
        )}
        
        <TouchableOpacity 
          style={[styles.paginationButton, currentPage === totalPages && styles.paginationButtonDisabled]}
          onPress={() => paginate(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <ChevronRight color={currentPage === totalPages ? "#ccc" : "#ED8019"} size={20} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <ArrowLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {selectedCategory ? selectedCategory.name : 'Categories'}
        </Text>
      </View>

      {/* Main */}
      <View style={styles.mainContent}>
        <ScrollView
          style={styles.categoriesSidebar}
          contentContainerStyle={styles.categoriesContainer}
          showsVerticalScrollIndicator={false}>
          {categories.map(category =>
            renderCategoryCircle(
              category,
              selectedCategory && selectedCategory._id === category._id,
              handleCategoryPress,
            ),
          )}
        </ScrollView>

        <View style={styles.subcategoriesPanel}>
          {selectedCategory ? (
            <>
              <ScrollView
                contentContainerStyle={styles.subcategoriesContainer}
                showsVerticalScrollIndicator={false}>
                {currentSubcategories.map(renderSubcategoryCircle)}
              </ScrollView>
              
              {/* Pagination Controls */}
              {renderPagination()}
            </>
          ) : (
            <View style={styles.noSelectionView}>
              <Text style={styles.noSelectionText}>
                Select a category to view subcategories
              </Text>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#ED8019',
    elevation: 3,
  },
  backButton: {
    marginRight: 12,
    padding: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
    gap: 15,
  },
  categoriesSidebar: {
    flex: 1,
    maxWidth: width * 0.25,
    backgroundColor: '#ffffff',
    borderRightWidth: 1,
    borderRightColor: '#f0f0f0',
  },
  categoriesContainer: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  categoryCircle: {
    width: 80,
    height: 100,
    marginBottom: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 4,
    elevation: 1,
  },
  circleImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  categoryName: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
    color: '#555',
  },
  selectedCategoryCircle: {
    backgroundColor: '#FFF5EC',
    borderColor: '#ED8019',
    borderWidth: 0.5,
    padding: 10,
    height:100,
    borderRadius: 12,
  },
  activeText: {
    color: '#ED8019',
    fontWeight: '600',
  },
  subcategoriesPanel: {
    flex: 3,
    padding: 12,
  },
  subcategoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap:8
  },
  subcategoryCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 8,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: {width: 0, height: 3},
    elevation: 3,
  },
  subcategoryImage: {
    width: 55,
    height: 55,
    borderRadius: 28,
    marginBottom: 6,
  },
  subcategoryName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  noSelectionText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#aaa',
  },
  noSelectionView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoriesSidebar: {
    flex: 1,
    maxWidth: width * 0.4,
    backgroundColor: '#ffffff',
    borderRightWidth: 1,
    borderRightColor: '#e0e0e0',
    gap:10
  },
  subcategoriesPanel: {
    flex: 3,
  },
  // Pagination styles
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginTop: 'auto',
  },
  paginationButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  paginationButtonActive: {
    backgroundColor: '#ED8019',
  },
  paginationButtonDisabled: {
    opacity: 0.5,
  },
  paginationText: {
    fontSize: 14,
    color: '#333',
  },
  paginationTextActive: {
    color: 'white',
    fontWeight: 'bold',
  },
  paginationEllipsis: {
    fontSize: 14,
    color: '#333',
    marginHorizontal: 4,
  },
});

export default Category;