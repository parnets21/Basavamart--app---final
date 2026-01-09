import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Home from '../view/Home';
import Cart from '../view/Cart';
import Account from '../view/Account';
import Shop from '../view/Shop';
import Category from '../view/Category';
// import Details from '../view/Details';
import MyProfile from '../view/MyProfile';
import Addresses from '../view/Addresses';
import OrderDetails from '../view/OrderDetails';
import ProductDetails from '../view/ProductDetails';
import Orders from '../view/Orders';
import Login from '../view/Login';
import AddAddress from '../view/AddAddress';
import Brands from '../view/Brands';
// import AppHeader from '../component/AppHeader';
// import {useNavigation} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import Checkout from '../view/Checkout';
import FilteredProducts from '../view/FilteredProducts';
import Enquiry from '../view/Enquiry';
import UserEnquiry from '../view/UserEnquiry';
import MemberEnquiry from '../view/MemberEnquiry';
import MemberProductDetails from '../view/MemberProductDetails';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TabBarIcon = ({name, focused}) => (
  <Icon name={name} size={24} color={focused ? '#ED8019' : 'gray'} />
);

const routeIcons = {
  Home: 'home',
  Shop: 'storefront',
  Cart: 'shopping-cart',
  MemberEnquiry:'email',
  Account: 'account-circle',
  Brands: 'shopping-bag',
};

// Home stack for nested navigation
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeMain"
        component={Home}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Login"
        component={Login}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Enquiry"
        component={Enquiry}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetails}
        options={{headerShown: false}}
      />
       <Stack.Screen
        name="MemberProductDetails"
        component={MemberProductDetails}
        options={{headerShown: false}}
      />
        <Stack.Screen name="Category" component={Category} />
    </Stack.Navigator>
  );
}
function ShopStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ShopMain"
        component={Shop}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetails}
        options={{headerShown: false}}
      />
       <Stack.Screen
        name="MemberProductDetails"
        component={MemberProductDetails}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Enquiry"
        component={Enquiry}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}
function AddressStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="AddressMain"
        component={Addresses}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="AddAddress"
        component={AddAddress}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}
function OrdersStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="OrdersMain"
        component={Orders}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="OrderDetails"
        component={OrderDetails}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}
function AccountStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="AccountMain"
        component={Account}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MyProfile"
        component={MyProfile}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Addresses"
        component={AddressStack}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Orders"
        component={OrdersStack}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="UserEnquiry"
        component={UserEnquiry}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}

function BrandStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Brandmain"
        component={Brands}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Category"
        component={Category}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FilteredProducts"
        component={FilteredProducts}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Enquiry"
        component={Enquiry}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetails}
        options={{headerShown: false}}
      />
       <Stack.Screen
        name="MemberProductDetails"
        component={MemberProductDetails}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}

function CartStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="CartMain"
        component={Cart}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="checkout"
        component={Checkout}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="AddAddress"
        component={AddAddress}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetails}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}

function EnquiryStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="EnquiryMain"
        component={MemberEnquiry}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="checkout"
        component={Checkout}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="AddAddress"
        component={AddAddress}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MemberProductDetails"
        component={MemberProductDetails}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}

function BottomNav() {
  return (
    <>
      <Tab.Navigator
        screenOptions={({route}) => ({
          tabBarIcon: ({focused}) => (
            <TabBarIcon name={routeIcons[route.name]} focused={focused} />
          ),
          tabBarShowLabel: true,
          tabBarActiveTintColor: '#ED8019',
          tabBarInactiveTintColor: 'gray',
          tabBarStyle: {
            height: 60,
            paddingBottom: 10,
            paddingTop: 3,
            backgroundColor: '#ffffff',
            elevation: 5,
          },
          headerShown: false, // Hides default headers
        })}>
        <Tab.Screen name="Home" component={HomeStack} />
        <Tab.Screen name="Brands" component={BrandStack} />
        <Tab.Screen name="Shop" component={ShopStack} />
        <Tab.Screen name="Cart" component={CartStack} />
        <Tab.Screen name="MemberEnquiry" component={EnquiryStack} />
        <Tab.Screen name="Account" component={AccountStack} />
      </Tab.Navigator>
    </>
  );
}

const BottomTabs = () => {
  return (
    <NavigationContainer>
      <BottomNav />
      <Toast ref={ref => Toast.setRef(ref)} />
    </NavigationContainer>
  );
};

export default BottomTabs;
