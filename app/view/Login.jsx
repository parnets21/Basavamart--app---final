import React, {useState} from 'react';
import {View, Text, StyleSheet, Platform} from 'react-native';
import {TextInput, Button} from 'react-native-paper';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import api from '../utils/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import logo from './../assets/logo1.png';
import {Image} from 'react-native-svg';

const Login = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Validate the form inputs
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
    // else if (formData.password.length < 8) {
    //   newErrors.password = 'Password must be at least 6 characters long.';
    // }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Return true if no errors
  };

  // Handle input changes
  const handleChange = (field, value) => {
    setFormData(prevState => ({...prevState, [field]: value}));
    setErrors(prevErrors => ({...prevErrors, [field]: ''})); // Clear the error for this field
  };

  // Handle login submission
  const handleLogin = async () => {
    if (validateForm()) {
      try {
        const response = await api.post('/auth/login', formData);
        if (response.status === 200) {
          const token = response.data.token; // Extract token from the response
          await AsyncStorage.setItem('Token', token); // Store the token
          // await AsyncStorage.setItem('User')
          setErrors({});
          navigation.navigate('Home');
        }
      } catch (err) {
        console.error('Login Error:', err);
        setErrors({form: 'Login failed. Please try again.'});
      }
    }
  };


  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={50}
      enableOnAndroid={true}>
        
      <View style={styles.innerContainer}>
        <Image
          source={require('../assets/logo1.png')}
          style={styles.brandImage}
          resizeMode="contain"
        />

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
      </View>
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#f0f2f5',
    paddingVertical: 20,
  },
   logo: {
    width: 120,
    height: 60,
    resizeMode: 'contain',
  },
  innerContainer: {
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 10,
    margin: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    marginBottom: 10,
    backgroundColor: 'transparent',
  },
  button: {
    marginTop: 10,
    borderRadius: 5,
    backgroundColor: '#ED8019',
  },
  buttonContent: {
    height: 50,
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  errorText: {
    color: '#d32f2f',
    textAlign: 'center',
  },
  errorMessage: {
    color: '#d32f2f',
    fontSize: 12,
    marginBottom: 10,
  },
});

export default Login;
