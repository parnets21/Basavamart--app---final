import {useNavigation} from '@react-navigation/native';
import React, {useEffect, useState, useCallback} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  RefreshControl,
  ScrollView,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  fetchCart,
  removeItemFromCart,
  updateItemQuantity,
} from '../redux/slices/cartReducer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {removeItem as removeItemFromLocalState} from '../redux/slices/cartReducer';
import {ArrowLeft} from 'lucide-react-native';

const BASE_URL = 'https://basavamart.in/';

const Cart = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [refreshing, setRefreshing] = useState(false);
  const cartItems = useSelector(state => state.cart.items);
  const [selectedTerm, setSelectedTerm] = useState('0 days');
  const [subtotal, setSubtotal] = useState(0);
  const [totalAmt, setTotalAmt] = useState(0);
  const [totalSubAmt, setSubTotalAmt] = useState(0);
  const [taxAmt, setTaxAmt] = useState(0);

  console.log(cartItems, 'cartItems........................................');
  console.log('Cart items structure:', cartItems.length > 0 ? Object.keys(cartItems[0]) : 'No items');
  console.log('Variant structure:', cartItems.length > 0 ? Object.keys(cartItems[0].variant || {}) : 'No variant');

  const removeItem = async id => {
    const token = await AsyncStorage.getItem('Token');
    if (token) {
      dispatch(removeItemFromLocalState(id));
      dispatch(removeItemFromCart({token, itemId: id}));
    }
  };

  const updateQuantity = async (id, newQuantity) => {
    if (newQuantity < 1) return; // Prevent quantity from going below 1
    const token = await AsyncStorage.getItem('Token');
    if (token) {
      dispatch(updateItemQuantity({token, itemId: id, newQuantity}));
    }
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  // Calculate total price
  // const calculateTotal = () => {
  //   return cartItems
  //     .reduce((total, item) => total + item.variant.price * item.variant.qty, 0)
  //     .toFixed(2);
  // };

  // Calculate functions similar to web version
  const calculateSubtotal = (items, paymentTerm) => {
    let subtotalAmount = 0;
    items.forEach((item) => {
      subtotalAmount += item?.totalPrice;
    });
    let multiplier = 1;
    switch (paymentTerm) {
      case "15 days":
        multiplier = 1.02;
        break;
      case "30 days":
        multiplier = 1.04;
        break;
      case "45 days":
        multiplier = 1.06;
        break;
      case "60 days":
        multiplier = 1.08;
        break;
      case "90 days":
        multiplier = 1.15;
        break;
      default:
        multiplier = 1;
    }
    console.log('Calculating subtotal:', subtotalAmount, 'with multiplier:', multiplier, 'for term:', paymentTerm);
    setSubtotal(subtotalAmount * multiplier);
  };

  const calculateTotal = (items, paymentTerm) => {
    let totalAmount = 0;
    let totalSubAmt = 0;
    items.forEach((item) => {
      totalAmount += item?.variant?.finalPrice * item?.variant?.qty;
      totalSubAmt += item?.variant?.landingPrice * item?.variant?.qty;
    });
    let multiplier = 1;
    switch (paymentTerm) {
      case "15 days":
        multiplier = 1.02;
        break;
      case "30 days":
        multiplier = 1.04;
        break;
      case "45 days":
        multiplier = 1.06;
        break;
      case "60 days":
        multiplier = 1.08;
        break;
      case "90 days":
        multiplier = 1.15;
        break;
      default:
        multiplier = 1;
    }
    setTotalAmt(totalAmount * multiplier);
    setSubTotalAmt(totalSubAmt * multiplier);
  };

  const calculateTax = (items, paymentTerm) => {
    let totalTax = 0;
    items.forEach((item) => {
      totalTax += item?.variant?.taxAmt * item?.variant?.qty;
    });
    let multiplier = 1;
    switch (paymentTerm) {
      case "15 days":
        multiplier = 1.02;
        break;
      case "30 days":
        multiplier = 1.04;
        break;
      case "45 days":
        multiplier = 1.06;
        break;
      case "60 days":
        multiplier = 1.08;
        break;
      case "90 days":
        multiplier = 1.15;
        break;
      default:
        multiplier = 1;
    }
    setTaxAmt(totalTax * multiplier);
  };

  const totalWithTax = () => {
    return totalSubAmt + taxAmt;
  };

  const handlePaymentTermChange = (term) => {
    console.log('Changing payment term from', selectedTerm, 'to', term);
    setSelectedTerm(term);
    calculateSubtotal(cartItems, term);
    calculateTotal(cartItems, term);
    calculateTax(cartItems, term);
  };

  const handlePlaceOrder = () => {
    navigation.navigate('checkout', {
      paymentTerms: selectedTerm,
      subtotal: totalSubAmt,
      taxAmount: taxAmt,
      totalAmount: totalWithTax(),
    });
  };

  const getToken = async () => {
    return await AsyncStorage.getItem('Token');
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    const token = await getToken();
    if (token) {
      dispatch(fetchCart({token}));
    }
    setRefreshing(false);
  }, [dispatch]);

  useEffect(() => {
    const fetchCartItems = async () => {
      const token = await getToken();
      if (token) {
        dispatch(fetchCart({token}));
      }
    };
    fetchCartItems();
  }, [dispatch]);

  useEffect(() => {
    if (cartItems.length > 0) {
      calculateSubtotal(cartItems, selectedTerm);
      calculateTotal(cartItems, selectedTerm);
      calculateTax(cartItems, selectedTerm);
    }
  }, [cartItems, selectedTerm]);

  // Render individual cart item
  const renderCartItem = ({item}) => (
    <View style={styles.cartItemContainer}>
      <Image
        source={{uri: `${BASE_URL}${item.productImg}`}}
        style={styles.itemImage}
      />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.productName}</Text>
        <Text style={styles.variantText}>{item.variant.name}</Text>
        <Text style={styles.hsnText}>HSN: {item.hsn}</Text>
        <Text style={styles.weightText}>Weight: {item.variant.weight} gm</Text>
        
        {/* Price details like web version */}
        <View style={styles.priceDetailsContainer}>
          <Text style={styles.priceText}>
            <Text style={styles.priceLabel}>Price:</Text> ₹{item?.variant?.landingPrice?.toFixed(2)}
          </Text>
          <Text style={styles.priceText}>
            <Text style={styles.priceLabel}>Taxed Price:</Text> ₹{item?.variant?.finalPrice?.toFixed(2)}
          </Text>
          <Text style={styles.priceText}>
            <Text style={styles.priceLabel}>Total:</Text> ₹{(item?.variant?.finalPrice * item?.variant?.qty).toFixed(2)}
          </Text>
          <Text style={styles.priceText}>
            <Text style={styles.priceLabel}>Total Wt:</Text> {((item.variant.weight * item?.variant?.qty) / 1000).toFixed(3)} Kg
          </Text>
        </View>

        <View style={styles.quantityContainer}>
          <TouchableOpacity
            onPress={() => updateQuantity(item._id, item.variant.qty - 1)}
            style={styles.quantityButton}>
            <Text style={styles.quantityButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantityText}>{item.variant?.qty}</Text>
          <TouchableOpacity
            onPress={() => updateQuantity(item._id, item.variant.qty + 1)}
            style={styles.quantityButton}>
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity
        onPress={() => removeItem(item?._id)}
        style={styles.removeButton}>
        <Text style={styles.removeButtonText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <ArrowLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          <Text style={styles.cartTitle}>My Cart</Text>
        </Text>
      </View>
      
      <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
        <FlatList
          data={cartItems}
          renderItem={renderCartItem}
          keyExtractor={item => item._id}
          ListEmptyComponent={
            <View>
              <Image
                source={require('../assets/cart.png')}
                style={styles.emptyCartImage}
              />
              <Text style={styles.emptyCartText}>Your cart is empty</Text>
            </View>
          }
          scrollEnabled={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />

        {/* Payment Terms Section */}
        {cartItems.length > 0 && (
          <View style={styles.paymentTermsContainer}>
            <Text style={styles.paymentTermsTitle}>Payment Terms</Text>
            <Text style={styles.selectedTermText}>Selected: {selectedTerm}</Text>
            <View style={styles.radioGroup}>
              {['0 days', '15 days', '30 days', '45 days', '60 days'].map((term) => (
                <TouchableOpacity
                  key={term}
                  style={[
                    styles.radioOption,
                    selectedTerm === term && styles.radioOptionSelected
                  ]}
                  onPress={() => {
                    console.log('Payment term selected:', term);
                    handlePaymentTermChange(term);
                  }}
                >
                  <View style={[
                    styles.radioButton,
                    selectedTerm === term && styles.radioButtonSelected
                  ]}>
                    {selectedTerm === term && <View style={styles.radioButtonInner} />}
                  </View>
                  <Text style={[
                    styles.radioLabel,
                    selectedTerm === term && styles.radioLabelSelected
                  ]}>
                    {term === '0 days' ? '0 days' : `L.C for ${term}`}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Order Summary - Now inside ScrollView */}
        {cartItems.length > 0 && (
          <View style={styles.orderSummaryContainer}>
            <View style={styles.orderSummary}>
              <Text style={styles.orderSummaryTitle}>Order Summary</Text>
              
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal:</Text>
                <Text style={styles.summaryValue}>₹{totalSubAmt.toFixed(2)}</Text>
              </View>
              
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total Tax:</Text>
                <Text style={styles.summaryValue}>₹{taxAmt.toFixed(2)}</Text>
              </View>
              
              <View style={[styles.summaryRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total:</Text>
                <Text style={styles.totalValue}>₹{totalWithTax().toFixed(2)}</Text>
              </View>
            </View>
            
            <TouchableOpacity
              style={styles.placeOrderButton}
              onPress={handlePlaceOrder}>
              <Text style={styles.placeOrderButtonText}>Proceed to Checkout</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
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
  cartTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 15,
    backgroundColor: '#ED8019',
    color: 'white',
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  cartItemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 15,
    resizeMode: 'contain',
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  variantText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  hsnText: {
    fontSize: 12,
    color: '#888',
    marginBottom: 2,
  },
  weightText: {
    fontSize: 12,
    color: '#888',
    marginBottom: 8,
  },
  priceDetailsContainer: {
    marginVertical: 8,
  },
  priceText: {
    fontSize: 12,
    color: '#333',
    marginBottom: 2,
  },
  priceLabel: {
    fontWeight: 'bold',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  quantityButton: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  quantityText: {
    marginHorizontal: 15,
    fontSize: 16,
  },
  removeButton: {
    backgroundColor: '#FF6347',
    padding: 8,
    borderRadius: 5,
    width: 65,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  removeButtonText: {
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
  },
  paymentTermsContainer: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 2,
    borderColor: '#ED8019',
  },
  paymentTermsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  selectedTermText: {
    fontSize: 14,
    color: '#ED8019',
    marginBottom: 15,
    fontWeight: 'bold',
  },
  radioGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
    marginBottom: 8,
    marginRight: 8,
    minWidth: '45%',
  },
  radioOptionSelected: {
    borderColor: '#ED8019',
    backgroundColor: '#fff5f0',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: '#ED8019',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ED8019',
  },
  radioLabel: {
    fontSize: 12,
    color: '#666',
  },
  radioLabelSelected: {
    color: '#ED8019',
    fontWeight: 'bold',
  },
  orderSummaryContainer: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderSummary: {
    marginBottom: 15,
  },
  orderSummaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    color: '#333',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 8,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ED8019',
  },
  placeOrderButton: {
    backgroundColor: '#ED8019',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  placeOrderButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyCartText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 18,
    color: '#888',
  },
  emptyCartImage: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
    marginTop: 20,
    alignSelf: 'center',  
  },
});

export default Cart;
