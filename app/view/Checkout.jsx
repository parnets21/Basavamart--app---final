/* import React, {useEffect, useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
} from 'react-native';
import {
  MapPin,
  ShoppingCart,
  CreditCard,
  ChevronLeft,
} from 'lucide-react-native';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../utils/api';
import AddressTab from '../component/checkout/AddressTab';
import OrderSummaryTab from '../component/checkout/OrderSummaryTab';
import PaymentTab from '../component/checkout/PaymentTab';
import {useDispatch, useSelector} from 'react-redux';
import {fetchCart} from '../redux/slices/cartReducer';
import Toast from 'react-native-toast-message';

const Checkout = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [address, setSelectedAddress] = useState();
  const [addresses, setAddresses] = useState([
    {
      _id: 1,
      firstName: 'John',
      lastName: 'Doe',
      addressLine1: '3rd Block',
      addressLine2: 'Rajajinagara',
      city: 'Bangalore',
      state: 'Karnataka',
      zip: '123456',
    },
  ]);
  const items = useSelector(state => state.cart.items);
  const [paymentTerm, setPaymentTerm] = useState('0 days');
  const [type, setType] = useState('Cash');
  const [price, setPrice] = useState(0);

  const fetchAddress = async () => {
    try {
      const token = await AsyncStorage.getItem('Token');
      const response = await api.get('/address/getAddress', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setAddresses(response.data);
      setSelectedAddress(response.data[0]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAddress();
  }, []);

  useEffect(() => {
    const fetchCartItems = async () => {
      const token = await AsyncStorage.getItem('Token');
      if (token) {
        dispatch(fetchCart({token}));
      }
    };
    fetchCartItems();
  }, [dispatch]);

  useEffect(() => {
    calculateFinalPrice();
  }, [paymentTerm, calculateFinalPrice]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchAddress();
    setRefreshing(false);
  }, []);

  const handleContinue = async () => {
    if (activeTab < 2) {
      setActiveTab(prev => prev + 1);
    } else {
      try {
        const token = await AsyncStorage.getItem('Token');
        const orderData = {
          items: items,
          address: address,
          type: type,
          paymentTerm: paymentTerm,
          price: price,
        };
        // console.log(orderData);
        if (token) {
          const response = await api.post('/order/addorder', orderData, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          console.log("order response.................",response.status)
          if (response.status === 201) {
            Toast.show({
              type: 'success',
              text1: 'Order Placed Successfully',
              duration: 3000,
            });
            const response1 = await api.delete(`/cart/remove/${response?.data?.orderId}`, {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            });
            if (response1.status === 200) {
              dispatch(fetchCart({token}));
              navigation.goBack();
            }
          } else {
            Toast.show({
              type: 'error',
              text1: 'Failed to place order, Please Check Cart/Address Details',
              duration: 3000,
            });
          }
        }
      } catch (error) {
        Toast.show({
          type: 'error',
          text1: 'Failed to place order, Please try again',
          duration: 3000,
        });
        console.log(error);
      }
    }
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <ChevronLeft color="black" size={24} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Checkout</Text>
    </View>
  );

  const renderTabBar = () => (
    <View style={styles.tabBar}>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tabIcon,
            activeTab === 0 && styles.activeTabIcon,
            activeTab === 1 && styles.tabFinishedIcon,
            activeTab === 2 && styles.tabFinishedIcon,
          ]}
          onPress={() => setActiveTab(0)}>
          <MapPin
            color={
              activeTab === 0
                ? 'white'
                : activeTab === 1
                ? '#ED8019'
                : activeTab === 2
                ? '#ED8019'
                : 'black'
            }
            size={24}
          />
        </TouchableOpacity>
        <Text style={[styles.activeTabText]}>Address</Text>
      </View>
      <View style={styles.progressLineContainer}>
        <View
          style={[
            styles.progressLine,
            activeTab === 0 && styles.progressLineFirstInactive,
            activeTab === 1 && styles.progressLineFirstActive,
            activeTab === 2 && styles.progressLineFirstActive,
          ]}
        />
      </View>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tabIcon,
            activeTab === 1 && styles.activeTabIcon,
            activeTab === 2 && styles.tabFinishedIcon,
          ]}
          onPress={() => setActiveTab(1)}>
          <ShoppingCart
            color={
              activeTab === 1 ? 'white' : activeTab === 2 ? '#ED8019' : 'black'
            }
            size={24}
          />
        </TouchableOpacity>
        <Text
          style={[
            styles.tabIconText,
            activeTab === 1 && styles.activeTabText,
            activeTab === 2 && styles.activeTabText,
          ]}>
          Order
        </Text>
      </View>
      <View style={styles.progressLineContainer}>
        <View
          style={[
            styles.progressLine,
            activeTab === 0 && styles.progressLineSecondInactive,
            activeTab === 1 && styles.progressLineFirstInactive,
            activeTab === 2 && styles.progressLineFirstActive,
          ]}
        />
      </View>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabIcon, activeTab === 2 && styles.activeTabIcon]}
          onPress={() => setActiveTab(2)}>
          <CreditCard color={activeTab === 2 ? 'white' : 'black'} size={24} />
        </TouchableOpacity>
        <Text
          style={[styles.tabIconText, activeTab === 2 && styles.activeTabText]}>
          Payment
        </Text>
      </View>
    </View>
  );

  const calculateTotal = useCallback(() => {
    return items.reduce(
      (total, product) => total + product.variant.price * product.variant.qty,
      0,
    );
  }, [items]);

  const calculateFinalPrice = useCallback(() => {
    const total = calculateTotal();
    let adjustment = 0;

    switch (paymentTerm) {
      case '15 days':
        adjustment = total * 0.02; // 2% extra
        break;
      case '30 days':
        adjustment = total * 0.04; // 4% extra
        break;
      case '45 days':
        adjustment = total * 0.06; // 6% extra
        break;
      case '60 days':
        adjustment = total * 0.08; // 8% extra
        break;
      default:
        adjustment = 0; // No extra for '0days'
        break;
    }

    const final = (total + adjustment).toFixed(2); // Calculate and format the final price
    setPrice(final); // Update state
  }, [paymentTerm, calculateTotal]);

  const renderContent = () => {
    switch (activeTab) {
      case 0:
        return (
          <AddressTab
            addresses={addresses}
            selectedAddress={address}
            setSelectedAddress={setSelectedAddress}
            navigation={navigation}
          />
        );
      case 1:
        return (
          <OrderSummaryTab
            addresses={addresses}
            selectedAddress={address}
            products={items}
            setActiveTab={setActiveTab}
          />
        );
      case 2:
        return (
          <PaymentTab
            paymentMethod={type}
            setPaymentMethod={setType}
            paymentTerm={paymentTerm}
            setPaymentTerm={setPaymentTerm}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderTabBar()}
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {renderContent()}
      </ScrollView>
      <View style={styles.bottomSection}>
        <Text style={styles.totalPrice}>Total: ₹{price}</Text>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}>
          <Text style={styles.continueButtonText}>
            {activeTab < 2 ? 'Continue' : 'Place Order'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f5f5f5',
    elevation: 2,
  },
backButton: {
  marginRight: 12,
  padding: 6,
  borderRadius: 8,
  backgroundColor: 'rgba(255,255,255,0.1)',
},
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  tabContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  tabFinishedIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ED8019',
  },
  activeTabIcon: {
    backgroundColor: '#ED8019',
  },
  tabIconText: {
    marginTop: 5,
    color: '#666',
    fontSize: 12,
  },
  activeTabText: {
    color: '#ED8019',
  },
  progressLineContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: 20,
  },
  progressLine: {
    width: 78,
    height: 2,
    backgroundColor: '#E0E0E0',
    marginVertical: 2,
  },
  progressLineFirstInactive: {
    backgroundColor: '#E0E0E0',
  },
  progressLineFirstActive: {
    backgroundColor: '#ED8019',
  },
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'white',
    elevation: 3,
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  continueButton: {
    backgroundColor: '#ED8019',
    padding: 15,
    borderRadius: 10,
  },
  continueButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default Checkout;
 */




import { useEffect, useState, useCallback } from "react"
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, RefreshControl } from "react-native"
import { MapPin, ShoppingCart, CreditCard, ChevronLeft } from "lucide-react-native"
import { useNavigation, useRoute } from "@react-navigation/native"
import AsyncStorage from "@react-native-async-storage/async-storage"
import api from "../utils/api"
import AddressTab from "../component/checkout/AddressTab"
import OrderSummaryTab from "../component/checkout/OrderSummaryTab"
import PaymentTab from "../component/checkout/PaymentTab"
import { useDispatch, useSelector } from "react-redux"
import { fetchCart } from "../redux/slices/cartReducer"
import Toast from "react-native-toast-message"

const Checkout = () => {
  const navigation = useNavigation()
  const dispatch = useDispatch()
  const [activeTab, setActiveTab] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const [address, setSelectedAddress] = useState()
  const [billadd, setSelectedBillAdd] = useState()

  const [billingAddress, setBillingAddress] = useState()
  const [addresses, setAddresses] = useState([
    {
      _id: 1,
      firstName: "John",
      lastName: "Doe",
      addressLine1: "3rd Block",
      addressLine2: "Rajajinagara",
      city: "Bangalore",
      state: "Karnataka",
      zip: "123456",
    },
  ])
  const items = useSelector((state) => state.cart.items)
  
  // Get route params for payment terms and amounts
  const route = useRoute()
  const { paymentTerms, subtotal, taxAmount, totalAmount } = route.params || {}
  
  const [paymentTerm, setPaymentTerm] = useState(paymentTerms || "0 days")
  const [type, setType] = useState("")
  const [price, setPrice] = useState(totalAmount || 0)

  const fetchAddress = async () => {
    try {
      const tokenData = await AsyncStorage.getItem("Token")
      const token = typeof tokenData === "string" ? tokenData : JSON.stringify(tokenData)

      const response = await api.get("/address/getAddress", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      setAddresses(response.data)
      setSelectedAddress(response.data[0])
      setBillingAddress(response.data[0])
    } catch (error) {
      console.log("Error fetching addresses:", error)
    }
  }

  const calculateTotal = useCallback(() => {
    return items.reduce((total, product) => total + product.variant.price * product.variant.qty, 0)
  }, [items])

  const calculateFinalPrice = useCallback(() => {
    const total = calculateTotal()
    let adjustment = 0

    switch (paymentTerm) {
      case "15 days":
        adjustment = total * 0.02 // 2% extra
        break
      case "30 days":
        adjustment = total * 0.04 // 4% extra
        break
      case "45 days":
        adjustment = total * 0.06 // 6% extra
        break
      case "60 days":
        adjustment = total * 0.08 // 8% extra
        break
      default:
        adjustment = 0 // No extra for '0days'
        break
    }

    const final = (total + adjustment).toFixed(2) // Calculate and format the final price
    setPrice(final) // Update state
  }, [paymentTerm, calculateTotal])

  useEffect(() => {
    fetchAddress()
  }, [])

  useEffect(() => {
    const fetchCartItems = async () => {
      const tokenData = await AsyncStorage.getItem("Token")
      const token = typeof tokenData === "string" ? tokenData : JSON.stringify(tokenData)

      if (token) {
        dispatch(fetchCart({ token }))
      }
    }
    fetchCartItems()
  }, [dispatch])

  useEffect(() => {
    calculateFinalPrice()
  }, [paymentTerm])

  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    await fetchAddress()
    setRefreshing(false)
  }, [])

  const handleContinue = async () => {
    if (activeTab < 2) {
      setActiveTab((prev) => prev + 1)
    } else {
      try {
        const tokenData = await AsyncStorage.getItem("Token")
        const token = typeof tokenData === "string" ? tokenData : JSON.stringify(tokenData)

        if (!address || !billingAddress) {
          Toast.show({
            type: "error",
            text1: "Please select shipping and billing addresses",
            duration: 3000,
          })
          return
        }

        if (!items || items.length === 0) {
          Toast.show({
            type: "error",
            text1: "Your cart is empty",
            duration: 3000,
          })
          return
        }

        const orderData = {
          items: items,
          address: address._id,
          billingAddress: billingAddress._id,
          type: type,
          paymentTerm: paymentTerm,
          price: Number.parseFloat(price),
          totalTax:200,
        }

        console.log("Order data being sent:", orderData)

        if (token) {
          const response = await api.post("/order/addorder", orderData, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })

          console.log("order response.................", response.status)

          if (response.status === 201) {
            Toast.show({
              type: "success",
              text1: "Order Placed Successfully",
              duration: 3000,
            })

            try {
              // Clear cart by removing each item individually using existing remove endpoint
              const cartClearPromises = items.map((item) =>
                api.delete(`/cart/remove/${item._id}`, {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                }),
              )

              await Promise.all(cartClearPromises)
              console.log("Cart cleared successfully")
            } catch (clearError) {
              console.log("Cart clearing failed, but order was placed:", clearError)
              // Don't fail the entire process if cart clearing fails
            }

            // Refresh cart to get updated state
            dispatch(fetchCart({ token }))
            navigation.goBack()
          } else {
            Toast.show({
              type: "error",
              text1: "Failed to place order, Please Check Cart/Address Details",
              duration: 3000,
            })
          }
        }
      } catch (error) {
        console.log("Checkout error:", error)

        let errorMessage = "Failed to place order, Please try again"

        if (error.response) {
          console.log("Error response:", error.response.data)
          errorMessage = error.response.data.message || errorMessage
        } else if (error.request) {
          errorMessage = "Network error, please check your connection"
        }

        Toast.show({
          type: "error",
          text1: errorMessage,
          duration: 3000,
        })
      }
    }
  }

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <ChevronLeft color="black" size={24} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Checkout</Text>
    </View>
  )

  const renderTabBar = () => (
    <View style={styles.tabBar}>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tabIcon,
            activeTab === 0 && styles.activeTabIcon,
            activeTab === 1 && styles.tabFinishedIcon,
            activeTab === 2 && styles.tabFinishedIcon,
          ]}
          onPress={() => setActiveTab(0)}
        >
          <MapPin
            color={activeTab === 0 ? "white" : activeTab === 1 ? "#ED8019" : activeTab === 2 ? "#ED8019" : "black"}
            size={24}
          />
        </TouchableOpacity>
        <Text style={[styles.activeTabText]}>Address</Text>
      </View>
      <View style={styles.progressLineContainer}>
        <View
          style={[
            styles.progressLine,
            activeTab === 0 && styles.progressLineFirstInactive,
            activeTab === 1 && styles.progressLineFirstActive,
            activeTab === 2 && styles.progressLineFirstActive,
          ]}
        />
      </View>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabIcon, activeTab === 1 && styles.activeTabIcon, activeTab === 2 && styles.tabFinishedIcon]}
          onPress={() => setActiveTab(1)}
        >
          <ShoppingCart color={activeTab === 1 ? "white" : activeTab === 2 ? "#ED8019" : "black"} size={24} />
        </TouchableOpacity>
        <Text
          style={[styles.tabIconText, activeTab === 1 && styles.activeTabText, activeTab === 2 && styles.activeTabText]}
        >
          Order
        </Text>
      </View>
      <View style={styles.progressLineContainer}>
        <View
          style={[
            styles.progressLine,
            activeTab === 0 && styles.progressLineSecondInactive,
            activeTab === 1 && styles.progressLineFirstInactive,
            activeTab === 2 && styles.progressLineFirstActive,
          ]}
        />
      </View>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabIcon, activeTab === 2 && styles.activeTabIcon]}
          onPress={() => setActiveTab(2)}
        >
          <CreditCard color={activeTab === 2 ? "white" : "black"} size={24} />
        </TouchableOpacity>
        <Text style={[styles.tabIconText, activeTab === 2 && styles.activeTabText]}>Payment</Text>
      </View>
    </View>
  )

  const renderContent = () => {
    switch (activeTab) {
      case 0:
        return (
          <AddressTab
            addresses={addresses}
            selectedAddress={address}
            setSelectedAddress={setSelectedAddress}
            billingAddress={billingAddress}
            setBillingAddress={setBillingAddress}
            navigation={navigation}
          />
        )
      case 1:
        return (
          <OrderSummaryTab
            addresses={addresses}
            selectedAddress={address}
            billingAddress={billingAddress}
            products={items}
            setActiveTab={setActiveTab}
            paymentTerms={paymentTerm}
            subtotal={subtotal}
            taxAmount={taxAmount}
            totalAmount={totalAmount}
          />
        )
      case 2:
        return (
          <PaymentTab
            paymentMethod={type}
            setPaymentMethod={setType}
            paymentTerm={paymentTerm}
            setPaymentTerm={setPaymentTerm}
          />
        )
      default:
        return null
    }
  }

  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderTabBar()}
      <ScrollView
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {renderContent()}
      </ScrollView>
      <View style={styles.bottomSection}>
        <Text style={styles.totalPrice}>Total: ₹{price}</Text>
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>{activeTab < 2 ? "Continue" : "Place Order"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#f5f5f5",
    elevation: 2,
  },
  backButton: {
    marginRight: 12,
    padding: 6,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  tabBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  tabContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  tabIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  tabFinishedIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#ED8019",
  },
  activeTabIcon: {
    backgroundColor: "#ED8019",
  },
  tabIconText: {
    marginTop: 5,
    color: "#666",
    fontSize: 12,
  },
  activeTabText: {
    color: "#ED8019",
  },
  progressLineContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: 20,
  },
  progressLine: {
    width: 78,
    height: 2,
    backgroundColor: "#E0E0E0",
    marginVertical: 2,
  },
  progressLineFirstInactive: {
    backgroundColor: "#E0E0E0",
  },
  progressLineFirstActive: {
    backgroundColor: "#ED8019",
  },
  bottomSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "white",
    elevation: 3,
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: "bold",
  },
  continueButton: {
    backgroundColor: "#ED8019",
    padding: 15,
    borderRadius: 10,
  },
  continueButtonText: {
    color: "white",
    fontWeight: "bold",
  },
})

export default Checkout
