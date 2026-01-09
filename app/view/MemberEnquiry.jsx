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
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import AsyncStorage from '@react-native-async-storage/async-storage';
import {removeEnquiryItem as removeItemFromLocalState} from '../redux/slices/enquiryReducer';
import {ArrowLeft} from 'lucide-react-native';
import {
  fetchEnquiryCart,
  removeItemFromEnquiry,
  updateItemEnquiryQuantity,
} from '../redux/slices/enquiryReducer';

const BASE_URL = 'https://basavamart.in/';

const MemberEnquiry = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [refreshing, setRefreshing] = useState(false);
  // const cartItems = useSelector(state => state.cart.items);
  const cartItems = useSelector(state => state.enquiry.items);

  
  

  const removeItem = async id => {
    const token = await AsyncStorage.getItem('Token');
    if (token) {
      dispatch(removeItemFromLocalState(id));
      dispatch(removeItemFromEnquiry({token, itemId: id}));
    }
  };

  const updateQuantity = async (id, newQuantity) => {
    if (newQuantity < 1) return; // Prevent quantity from going below 1
    const token = await AsyncStorage.getItem('Token');
    if (token) {
      dispatch(updateItemEnquiryQuantity({token, itemId: id, newQuantity}));
    }
  };

  const handleGoBack = () => {
    navigation.goBack();
  };


      const calculateTotal = () => {
    return Math.round(
      cartItems.reduce(
        (total, item) => total + item.variant.price * item.variant.qty,
        0,
      ),
    );
  };

  const handlePlaceOrder = () => {
    navigation.navigate('checkout');
  };

  const getToken = async () => {
    return await AsyncStorage.getItem('Token');
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    const token = await getToken();
    if (token) {
      dispatch(fetchEnquiryCart({token}));
    }
    setRefreshing(false);
  }, [dispatch]);

  useEffect(() => {
    const fetchEnquiryItems = async () => {
      const token = await getToken();
      if (token) {
        dispatch(fetchEnquiryCart({token}));
      }
    };
    fetchEnquiryItems();
  }, [dispatch]);

  // Render individual cart item
  const renderCartItem = ({item}) => (
    <View style={styles.cartItemContainer}>
      <Image
        source={{uri: `${BASE_URL}${item.productImg}`}}
        style={styles.itemImage}
      />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.productName}</Text>
        <Text>{item.variant.name}</Text>

        {/* <Text style={styles.itemPrice}>₹{Math.round(item.totalPrice)}</Text> */}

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
          <Text style={styles.cartTitle}>My Enquiry</Text>
        </Text>
      </View>
      <FlatList
        data={cartItems}
        renderItem={renderCartItem}
        keyExtractor={item => item._id}
        ListEmptyComponent={
          <View>
            <Image
              source={require('../assets/enquiry.png')}
              style={styles.emptyCartImage}
            />
            <Text style={styles.emptyCartText}>Your enquiry is empty</Text>
          </View>
        }
        contentContainerStyle={{paddingBottom: 120}}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      {cartItems.length > 0 && (
        <View style={styles.bottomSection}>
          {/* <View style={styles.totalContainer}>
            <Text style={styles.totalText}>Total:</Text>
            <Text style={styles.totalPriceText}>₹{calculateTotal()}</Text>
          </View> */}
          <TouchableOpacity
            style={styles.placeOrderButton}
            onPress={handlePlaceOrder}>
            <Text style={styles.placeOrderButtonText}>Place Enquiry Order</Text>
          </TouchableOpacity>
        </View>
      )}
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
  cartItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
  },
  itemPrice: {
    color: '#888',
    marginVertical: 5,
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
  },
  removeButtonText: {
    color: 'white',
    fontSize: 12,
  },
  bottomSection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalPriceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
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

export default MemberEnquiry;
