import React, {useEffect, useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  RefreshControl,
} from 'react-native';
import {TextInput, Button} from 'react-native-paper';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  User,
  MapPin,
  ShoppingBag,
  LogOut,
  Mail,
  Phone,
  Email
} from 'lucide-react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../utils/api';
import {ScrollView} from 'react-native-gesture-handler';
import axios from 'axios';
import {Image} from 'react-native-svg';

const Account = () => {
  const navigation = useNavigation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [userData2 , setUserData2] = useState([]);
  const [role,setRole] = useState("");
  const token = AsyncStorage.getItem('Token');

  // Menu items
  const menuItems = [
    {
      icon: User,
      text: 'My Profile',
      onPress: () => navigation.navigate('MyProfile'),
    },
    {
      icon: MapPin,
      text: 'Addresses',
      onPress: () => navigation.navigate('Addresses'),
    },
    {
      icon: ShoppingBag,
      text: 'Orders',
      onPress: () => navigation.navigate('Orders'),
    },
      {
      icon: ShoppingBag,
      text: 'Enquiry',
      onPress: () => navigation.navigate('Orders'),
    },
    {
      icon: LogOut,
      text: 'Logout',
      onPress: async () => {
        try {
          await AsyncStorage.removeItem('Role');
          await AsyncStorage.removeItem('Token');
          await AsyncStorage.removeItem('User');
          await AsyncStorage.removeItem('UserId');
          setIsLoggedIn(false);
          setUser({});
        } catch (error) {
          console.error('Error during logout:', error);
        }
      },
    },
  ];

  const [userData, setUserData] = useState({});

  // Fetch User
  // const fetchUser = async () => {
  //   try {
  //     const token = await AsyncStorage.getItem('Token');
  //     const user = await AsyncStorage.getItem('User');
  //     console.log('fetching executing...............');
  //     if (token) {
  //       console.log('fetching token...............', token);
  //       const response = await axios.get(
  //         `https://basavamart.in/api/auth/getuserbyid/${user}`,
  //       );
  //       console.log('user response.................', response);
  //       setUser(response.data);
  //       setIsLoggedIn(true);
  //     } else {
  //       setIsLoggedIn(false);
  //     }
  //   } catch (error) {
  //     console.error('Error fetching user:', error);
  //     setIsLoggedIn(false);
  //   }
  // };

  const fetchUser = async () => {
    try {
      const token = await AsyncStorage.getItem('Token');
      const userId = await AsyncStorage.getItem('UserId');
      if (token && userId) {
        const response = await axios.get(
          `https://basavamart.in/api/auth/getuserbyid/${userId}`,
        );
        setUser(response.data);
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      setIsLoggedIn(false);
    }
  };

  // Validate Login Form
  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address.';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Login
  // const handleLogin = async () => {
  //   if (validateForm()) {
  //     try {
  //       const response = await api.post('/auth/login', formData);
  //       console.log('login response.................', response);
  //       if (response.status === 200) {
  //         const token = response.data.token;
  //         await AsyncStorage.setItem('Token', token);
  //         await AsyncStorage.setItem('User', response?.data?.user?.id);
  //         setErrors({});
  //         // fetchUser();
  //         setUserData(response.data.user);
  //         setIsLoggedIn(true);

  //         console.log('fetching executing...............');
  //         if (token) {
  //           console.log('fetching token...............', token);

  //           const response = await axios.get(
  //             `https://basavamart.in/api/auth/getuserbyid/${response?.data?.user?.id}`,
  //           );
  //           console.log('user response.................', response);
  //           setUser(response.data);
  //           setIsLoggedIn(true);
  //         } else {
  //           setIsLoggedIn(false);
  //         }
  //       } else {
  //           setIsLoggedIn(false);
  //       }
  //     } catch (err) {
  //       console.error('Login Error:', err);
  //       setErrors({form: 'Login failed. Please try again.'});
  //     }
  //   }
  // };
  

  const handleLogin = async () => {
    if (validateForm()) {
      try {
        const response = await api.post('/auth/login', formData);
        console.log(response, 'login response.................');
        if (response.status === 200) {
          const token = response.data.token;
          const userId = response.data.user.id;

          const userData = {
            token: response.data.token,
            id: response.data.user.id,
            email: response.data.user.email,
            name: response.data.user.name,
            role: response.data.user.role,
          };

          await AsyncStorage.setItem('User', JSON.stringify(userData));
          await AsyncStorage.setItem('Token', token);
          await AsyncStorage.setItem('UserId', userId)
        const resRole =  await AsyncStorage.setItem('Role', response.data.user.role);
      
         console.log(role, 'role')

         setRole(resRole)
        

          setErrors({});
          setIsLoggedIn(true);

          // ✅ Fetch user from API after setting token
          fetchUser();
        } else {
          setIsLoggedIn(false);
        }
      } catch (err) {
        console.error('Login Error:', err);
        setErrors({form: 'Login failed. Please try again.'});
      }
    }
  };

 

  // Handle Input Changes
  const handleChange = (field, value) => {
    setFormData(prevState => ({...prevState, [field]: value}));
    setErrors(prevErrors => ({...prevErrors, [field]: ''}));
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchUser();
    setRefreshing(false);
  }, []);

  console.log("role............................." , role)

  useFocusEffect(
    useCallback(() => {
      fetchUser();
    }, []),
  );

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaView style={styles.container}>
        {isLoggedIn ? (
          // Account Details
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }>
            <View style={styles.profileHeader}>
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>
                  {user?.firstname?.[0] || 'U'}
                </Text>
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>
                  {user?.firstname || 'User'} {user?.lastname}
                </Text>
                <View style={styles.IconContainer}>
                  <Mail size={18} />
                  <Text style={styles.userContact}>{user?.email || 'N/A'}</Text>
                </View>
                <View style={styles.IconContainer}>
                  <Phone size={18} />
                  <Text style={styles.userContact}>{user?.phone || 'N/A'}</Text>
                </View>
                <Text style={styles.userContact}>
                  GST: {user?.gst || 'N/A'}
                </Text>
                <Text style={styles.userContact}>
                  Company: {user?.companyName || 'N/A'}
                </Text>
              </View>
            </View>

            <View style={styles.menuContainer}>
              {menuItems.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.menuItem}
                  onPress={item.onPress}>
                  <item.icon color="#333" size={24} />
                  <Text style={styles.menuItemText}>{item.text}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        ) : (
          // Login Form
          <View style={styles.loginContainer}>
            <Image
              source={require('../assets/logo1.png')}
              style={styles.logo}
              resizeMode="contain"
            />
            <KeyboardAwareScrollView
              contentContainerStyle={styles.loginContainer}
              keyboardShouldPersistTaps="handled"
              enableOnAndroid={true}>
              <View style={styles.innerContainer}>
                <Text style={styles.title}>Sign in to Basavamart</Text>
                {errors.form ? (
                  <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{errors.form}</Text>
                  </View>
                ) : null}
                <TextInput
                  label="Email Address"
                  value={formData.email}
                  onChangeText={text => handleChange('email', text)}
                  style={styles.input}
                  left={
                    <TextInput.Icon
                      icon={() => <Icon name="email" size={24} color="#666" />}
                    />
                  }
                  keyboardType="email-address"
                  autoCapitalize="none"
                  error={!!errors.email}
                />
                {errors.email && (
                  <Text style={styles.errorMessage}>{errors.email}</Text>
                )}
                <TextInput
                  label="Password"
                  value={formData.password}
                  onChangeText={text => handleChange('password', text)}
                  style={styles.input}
                  secureTextEntry={!showPassword}
                  left={
                    <TextInput.Icon
                      icon={() => <Icon name="lock" size={24} color="#666" />}
                    />
                  }
                  right={
                    <TextInput.Icon
                      icon={() => (
                        <Icon
                          name={showPassword ? 'visibility-off' : 'visibility'}
                          size={24}
                          color="#666"
                          onPress={() => setShowPassword(!showPassword)}
                        />
                      )}
                    />
                  }
                  error={!!errors.password}
                />
                {errors.password && (
                  <Text style={styles.errorMessage}>{errors.password}</Text>
                )}
                <Button
                  mode="contained"
                  onPress={handleLogin}
                  style={styles.button}
                  contentStyle={styles.buttonContent}>
                  Sign In
                </Button>
                <Text
                  style={styles.requestCredential}
                  onPress={() => navigation.navigate('UserEnquiry')}>
                  <Text style={styles.requestText}>New User? </Text>
                  <Text style={styles.requestLink}>Request Credentials</Text>
                </Text>
              </View>
            </KeyboardAwareScrollView>
          </View>
        )}
      </SafeAreaView>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  logo: {
    width: 120,
    height: 60,
    resizeMode: 'contain',
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ED8019',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  avatarText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
    marginLeft: 15,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  userContact: {
    marginLeft: 8,
    fontSize: 16,
    color: '#555',
    marginVertical: 2,
  },
  IconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  menuContainer: {
    marginTop: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    marginHorizontal: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuItemText: {
    marginLeft: 16,
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  loginContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#f8f9fa',
  },
  innerContainer: {
    padding: 24,
    marginHorizontal: 20,
    backgroundColor: 'white',
    borderRadius: 16,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#ED8019',
  },
  input: {
    marginBottom: 12,
    backgroundColor: '#f1f3f4',
    borderRadius: 8,
  },
  button: {
    marginTop: 12,
    backgroundColor: '#ED8019',
    borderRadius: 10,
  },
  buttonContent: {
    height: 50,
  },
  requestCredential: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  requestText: {
    fontSize: 15,
    color: '#666',
  },
  requestLink: {
    fontSize: 15,
    color: '#ED8019',
    fontWeight: '600',
    marginLeft: 4,
  },
  errorContainer: {
    backgroundColor: '#ffe6e6',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  errorText: {
    color: '#cc0000',
    textAlign: 'center',
  },
  errorMessage: {
    color: '#cc0000',
    marginBottom: 8,
    marginLeft: 4,
  },
});

export default Account;
