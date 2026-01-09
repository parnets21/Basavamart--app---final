import {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import api from '../utils/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {addToCart} from '../redux/slices/cartReducer';
import Toast from 'react-native-toast-message';
import RNFetchBlob from 'react-native-blob-util';
import { PermissionsAndroid, Platform } from 'react-native';
import RenderHtml from 'react-native-render-html';

const BASE_URL = 'https://basavamart.in/';

const {width} = Dimensions.get('window');

const ProductDetails = ({navigation, route}) => {
  const dispatch = useDispatch();
  const {productId} = route.params;
  console.log(productId, '..............................');
  const [selectedVariants, setSelectedVariants] = useState([]);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [product, setProduct] = useState([]);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  // Get cart status from Redux store
  const cartStatus = useSelector(state => state.cart.status);
  const cartError = useSelector(state => state.cart.error);

  const handleVariantToggle = variant => {
    const existingVariantIndex = selectedVariants.findIndex(
      v => v.variant._id === variant._id,
    );

    if (existingVariantIndex > -1) {
      // Remove variant if already selected
      const updatedVariants = [...selectedVariants];
      updatedVariants.splice(existingVariantIndex, 1);
      setSelectedVariants(updatedVariants);
    } else {
      // Add new variant with initial quantity
      setSelectedVariants([...selectedVariants, {variant, quantity: 1}]);
    }
  };

  const handleQuantityChange = (variantId, change) => {
    const updatedVariants = selectedVariants.map(item => {
      if (item.variant._id === variantId) {
        const newQuantity = item.quantity + change;
        // Ensure quantity is between 1 and available stock
        return {
          ...item,
          quantity: Math.max(1, Math.min(newQuantity, item.variant.stock)),
        };
      }
      return item;
    });

    setSelectedVariants(updatedVariants);
  };

  const calculateTotalPrice = () => {
    return selectedVariants.reduce((total, item) => {
      return total + item.variant.finalPrice * item.quantity;
    }, 0);
  };

  const handleAddToCart = async () => {
    if (selectedVariants.length === 0) {
      Toast.show({
        type: 'error',
        text1: 'No Variants Selected',
        text2: 'Please select at least one variant to add to cart',
      });
      return;
    }

    setIsAddingToCart(true);

    const cartItems = selectedVariants.map(item => ({
      productId: product._id,
      productName: product.productName,
      productImg: product.images?.[0] || '',
      hsn: item.variant.hsn || product.hsn || 'N/A', // Added required hsn field
      variant: {
        name: item.variant.name || '',
        size: item.variant.size || '',
        price: item.variant.finalPrice,
        qty: item.quantity,
        tax: item.variant.tax || 0,
        taxAmt: item.variant.taxAmt || 0,
        discountAmt: item.variant.discountAmt || 0,
        afterdiscountPrice:
          item.variant.afterdiscountPrice || item.variant.finalPrice,
        landingPrice: item.variant.landingPrice || item.variant.finalPrice,
        finalPrice: item.variant.finalPrice,
        weight: item.variant.weight || 0,
      },
      totalPrice: item.variant.finalPrice * item.quantity,
    }));

    const token = await AsyncStorage.getItem('Token');
    if (token) {
      try {
        const resultAction = await dispatch(addToCart({token, cartItems}));

        if (addToCart.fulfilled.match(resultAction)) {
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Product added to cart successfully',
          });
          setSelectedVariants([]); // Clear selected variants after successful addition
        } else if (addToCart.rejected.match(resultAction)) {
          const errorMessage =
            resultAction.payload?.message ||
            resultAction.payload ||
            'Failed to add product to cart';
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: errorMessage,
          });
          console.error('Add to cart failed:', resultAction.payload);
        }
      } catch (error) {
        console.error('Unexpected error:', error);
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'An unexpected error occurred',
        });
      } finally {
        setIsAddingToCart(false);
      }
    } else {
      Toast.show({
        type: 'error',
        text1: 'Authentication Required',
        text2: 'Please login to add items to cart',
        duration: 6000,
      });
      navigation.navigate('Account');
      setIsAddingToCart(false);
    }
  };

  const requestStoragePermission = async () => {
    if (Platform.OS !== 'android') return true;
    try {
      // On Android 13+, this is not required for DownloadManager; still safe to ask on older versions
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED || granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN;
    } catch {
      return true;
    }
  };

  const handleDownloadCatalog = async () => {
    try {
      const ok = await requestStoragePermission();
      if (!ok) {
        Toast.show({ type: 'error', text1: 'Permission Denied', text2: 'Storage permission is required to save the catalog.' });
        return;
      }
      const url = `https://basavamart.in/api/product/download/${productId}`;

      // Download to app cache first (reliable), then copy to Downloads and register
      const tmp = await RNFetchBlob.config({ fileCache: true, appendExt: 'pdf' })
        .fetch('GET', url, { Accept: 'application/pdf', 'Cache-Control': 'no-store' });
      const cachePath = tmp.path();
      const destPath = `${RNFetchBlob.fs.dirs.DownloadDir}/catalog-${productId}.pdf`;
      try { await RNFetchBlob.fs.cp(cachePath, destPath); } catch {}
      if (RNFetchBlob.android && RNFetchBlob.android.addCompleteDownload) {
        try {
          RNFetchBlob.android.addCompleteDownload({
            title: `Catalog-${productId}.pdf`,
            description: 'BasavaMart Catalog',
            mime: 'application/pdf',
            path: destPath,
            showNotification: true,
            notification: true,
            mediaScannable: true,
          });
        } catch {}
      }
      console.log('Catalog saved to:', destPath);
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Catalog downloaded successfully.',
      });
    } catch (error) {
      
      // Special-case: Android Download Manager Status Code 16 → file is usually downloaded
      if (error?.message && error.message.includes('Status Code = 16')) {
        try {
          const filePath = `${RNFetchBlob.fs.dirs.DownloadDir}/catalog-${productId}.pdf`;
          // Wait briefly for Download Manager to finalize
          await new Promise(r => setTimeout(r, 800));
          const exists = await RNFetchBlob.fs.exists(filePath);
          if (exists) {
            Toast.show({ type: 'success', text1: 'Success', text2: 'Catalog downloaded successfully.' });
            return;
          }
        } catch {}
        // Fall through to normal handling if not found
      }

      // Check if the error is due to no catalog available (404 or similar)
      if (error.message && (
        error.message.includes('404') || 
        error.message.includes('Not Found') ||
        error.message.includes('No catalog') ||
        error.message.includes('catalog not found')
      )) {
        Toast.show({
          type: 'info',
          text1: 'No Catalog Available',
          text2: 'This product does not have a catalog to download.',
        });
      } else {
        // If file exists despite error (DownloadManager quirk), show success
        try {
          const filePath = `${RNFetchBlob.fs.dirs.DownloadDir}/catalog-${productId}.pdf`;
          const exists = await RNFetchBlob.fs.exists(filePath);
          if (exists) {
            Toast.show({
              type: 'success',
              text1: 'Success',
              text2: 'Catalog downloaded successfully.',
            });
          } else {
            // Fallback: direct fetch without DownloadManager
            try {
              const fallbackPath = `${RNFetchBlob.fs.dirs.DownloadDir}/catalog-${productId}.pdf`;
              const resp = await RNFetchBlob.config({ fileCache: true, path: fallbackPath }).fetch(
                'GET',
                url,
                { Accept: 'application/pdf', 'Cache-Control': 'no-store' }
              );
              const ok = await RNFetchBlob.fs.exists(fallbackPath);
              if (ok) {
                Toast.show({ type: 'success', text1: 'Success', text2: 'Catalog downloaded successfully.' });
              } else {
                Toast.show({ type: 'error', text1: 'Error', text2: 'Failed to download catalog.' });
              }
            } catch (fallbackErr) {
              Toast.show({ type: 'error', text1: 'Error', text2: 'Failed to download catalog.' });
            }
          }
        } catch (e) {
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: 'Failed to download catalog.',
          });
          // Final fallback: open in browser (behaves like web download)
          try { await Linking.openURL(url); } catch {}
        }
      }
    }
  };

  const fetchProduct = useCallback(async () => {
    try {
      const response = await api.get(`/product/getproduct/${productId}`);
      console.log(
        response,
        'product response..........................................',
      );
      setProduct(response.data);
    } catch (error) {
      console.log(error);
    }
  }, [productId]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  return (
    <LinearGradient colors={['#f0f4f8', '#ffffff']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle2}>{product.productName}</Text>
      </View>

      {/* Image Gallery */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {!product?.images || product?.images?.length === 0 ? (
          <View style={styles.imageContainer}>
            <Image
              source={require('../assets/placeholder.png')}
              style={styles.mainImage}
            />
            <Text>No images available</Text>
          </View>
        ) : (
          <View style={styles.imageContainer}>
            <Image
              source={{
                uri:
                  typeof product?.images?.[selectedImageIndex] === 'string'
                    ? `${BASE_URL}${product?.images[selectedImageIndex]}`
                    : require('../assets/placeholder.png'),
              }}
              style={styles.mainImage}
            />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.thumbnailContainer}>
              {product?.images?.map((image, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelectedImageIndex(index)}>
                  <Image
                    source={{
                      uri:
                        typeof image === 'string'
                          ? `${BASE_URL}${image}`
                          : require('../assets/placeholder.png'),
                    }}
                    style={[
                      styles.thumbnailImage,
                      selectedImageIndex === index && styles.selectedThumbnail,
                    ]}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
        <View style={styles.sectionContainer}>
          <Text style={styles.headerTitle}>{product.productName}</Text>
        </View>

        {/* Variant Selection */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Select Variants</Text>
          {product?.variants?.map(variant => (
            <View key={variant?._id} style={styles.variantContainer}>
              <TouchableOpacity
                style={[
                  styles.variantCard,
                  selectedVariants.some(v => v.variant?._id === variant?._id) &&
                    styles.selectedVariantCard,
                ]}
                onPress={() => handleVariantToggle(variant)}>
                <View style={styles.variantHeader}>
                  <Text style={styles.variantName}>{variant?.name} /-</Text>
                  <Text style={styles.variantPrice}>
                    {/* ₹{Math.round(variant?.finalPrice)} */}
                    {product?.available === 'Yes' ? (
                      <Text style={styles.productPrice}>
                        ₹
                        { Math.round(
                              variant.finalPrice -
                                variant.taxAmt,
                            )
                         }
                        /-
                      </Text>
                    ) : (
                      ''
                    )}
                  </Text>
                </View>

                {/* Quantity Control for Selected Variants */}
                {selectedVariants.some(
                  v => v.variant?._id === variant?._id,
                ) && (
                  <View style={styles.quantityControl}>
                    <TouchableOpacity
                      onPress={() => handleQuantityChange(variant?._id, -1)}
                      style={styles.quantityButton}>
                      <Icon name="remove" size={20} color="#2c3e50" />
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>
                      {selectedVariants.find(
                        v => v.variant?._id === variant?._id,
                      )?.quantity || 0}
                    </Text>
                    <TouchableOpacity
                      onPress={() => handleQuantityChange(variant?._id, 1)}
                      style={styles.quantityButton}>
                      <Icon name="add" size={20} color="#2c3e50" />
                    </TouchableOpacity>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Total Price */}
        {selectedVariants.length > 0 && (
          <View style={styles.totalPriceContainer}>
            <Text style={styles.totalPriceText}>
              Total: ₹{calculateTotalPrice().toFixed(2)}
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtonContainer}>
          <TouchableOpacity
            style={[
              styles.addToCartButton,
              isAddingToCart && styles.disabledButton,
            ]}
            onPress={handleAddToCart}
            disabled={selectedVariants.length === 0 || isAddingToCart}>
            <LinearGradient
              colors={['#EC5112', '#ED8019']}
              style={styles.buttonGradient}>
              <Icon name="cart" size={25} color="#2c3e50" />
              <Text style={styles.buttonText}>
                {isAddingToCart ? 'Adding...' : 'Add to Cart'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.downloadCatalogButton}
            onPress={handleDownloadCatalog}>
            <LinearGradient
              colors={['#3498db', '#2980b9']}
              style={styles.buttonGradient}>
              <Icon name="download" size={25} color="#2c3e50" />
              <Text style={styles.buttonText}>Download Catalog</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'description' && styles.activeTab,
            ]}
            onPress={() => setActiveTab('description')}>
            <Text style={styles.tabText}>Description</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'specification' && styles.activeTab,
            ]}
            onPress={() => setActiveTab('specification')}>
            <Text style={styles.tabText}>Specification</Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        <View style={styles.tabContentContainer}>
          {activeTab === 'description' ? (
            <View style={styles.specContainer}>
              <RenderHtml
                contentWidth={width}
                source={{html: product?.productDescription}}
              />
            </View>
          ) : (
            <View style={styles.specContainer}>
              <View style={styles.specItem}>
                <Icon name="cube" size={20} color="#3498db" />
                <Text style={styles.specLabel}>
                  Brand: {product?.brand?.name ?? 'N/A'}
                </Text>
              </View>
              <View style={styles.specItem}>
                <Icon name="list" size={20} color="#3498db" />
                <Text style={styles.specLabel}>
                  Category: {product?.category?.name ?? 'N/A'}
                </Text>
              </View>
              <View style={styles.specItem}>
                <Icon name="folder" size={20} color="#3498db" />
                <Text style={styles.specLabel}>
                  Subcategory: {product?.subcategory?.name ?? 'N/A'}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.videoLinkContainer}
                onPress={() => {
                  /* Implement video opening logic */
                }}>
                <Icon name="videocam" size={20} color="#e74c3c" />
                <Text style={styles.videoLink}>View Product Video</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#ED8019',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
    color: '#000',
  },
  headerTitle2: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    width: '90%',
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  mainImage: {
    width: width * 0.9,
    height: 300,
    borderRadius: 15,
    resizeMode: 'contain',
  },
  thumbnailContainer: {
    marginTop: 10,
    flexDirection: 'row',
  },
  thumbnailImage: {
    width: 60,
    height: 60,
    marginHorizontal: 5,
    borderRadius: 10,
    opacity: 0.6,
    resizeMode: 'contain',
  },
  selectedThumbnail: {
    opacity: 1,
    borderWidth: 2,
    borderColor: '#ED8019',
  },
  sectionContainer: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#2c3e50',
  },
  variantContainer: {
    marginBottom: 10,
  },
  variantCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedVariantCard: {
    borderWidth: 2,
    borderColor: '#ED8019',
  },
  variantHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  variantName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2c3e50',
    width: '78%',
  },
  variantPrice: {
    fontSize: 16,
    fontWeight: '600',
    width: '20%',
    color: '#ED8019',
    fontWeight: '600',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  quantityButton: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 25,
  },
  quantityText: {
    marginHorizontal: 20,
    fontSize: 16,
    fontWeight: '500',
  },
  totalPriceContainer: {
    alignItems: 'center',
    padding: 15,
  },
  totalPriceText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2c3e50',
  },
  actionButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
  },
  addToCartButton: {
    flex: 1,
    marginRight: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  disabledButton: {
    opacity: 0.6,
  },
  downloadCatalogButton: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
    marginLeft: -1,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#ffffff',
  },
  tab: {
    padding: 10,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#ED8019',
  },
  tabText: {
    fontSize: 16,
    color: '#2c3e50',
    width: 100,
  },
  tabContentContainer: {
    padding: 15,
    backgroundColor: '#ffffff',
  },
  descriptionText: {
    color: '#7f8c8d',
    lineHeight: 22,
  },
  specContainer: {
    backgroundColor: '#f7f9fc',
    borderRadius: 10,
    padding: 15,
  },
  specItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    width: '100%',
  },
  specLabel: {
    marginLeft: 10,
    color: '#2c3e50',
    width: '100%',
  },
  videoLinkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  videoLink: {
    color: '#e74c3c',
    marginLeft: 5,
    fontWeight: '600',
  },
});

export default ProductDetails;
