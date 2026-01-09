import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Toast from 'react-native-toast-message';
import {ChevronLeft} from 'lucide-react-native';
import api from '../utils/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AddAddress = ({route, navigation}) => {
  const [address, setAddress] = useState({
    firstName: '',
    lastName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    country: '',
    zipCode: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (route.params?.address) {
      setAddress(route.params.address);
    }
  }, [route.params?.address]);

  const validateForm = () => {
    const newErrors = {};

    // Validate required fields
    if (!address.firstName) {
      newErrors.firstName = 'Firstname is required';
    }
    if (!address.lastName) {
      newErrors.lastName = 'Lastname is required';
    }
    if (!address.addressLine1) {
      newErrors.addressLine1 = 'Address Line 1 is required';
    }
    if (!address.city) {
      newErrors.city = 'City is required';
    }
    if (!address.state) {
      newErrors.state = 'State is required';
    }
    if (!address.country) {
      newErrors.country = 'Country is required';
    }

    // ZIP code validation for India
    if (!address.zipCode) {
      newErrors.zipCode = 'ZIP Code is required';
    } else if (!/^\d{6}$/.test(address.zipCode)) {
      newErrors.zipCode = 'Invalid ZIP Code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    try {
      const token = await AsyncStorage.getItem('Token');
      if (validateForm()) {
        if (address._id) {
          // If address._id exists, update the address
          const response = await api.put(
            `/address/updateAddress/${address._id}`,
            address,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );

          if (response.status === 200) {
            Toast.show({
              type: 'success',
              text1: 'Address Updated',
              text2: 'Your address has been successfully updated.',
            });
          }
        } else {
          // If no address._id, add a new address
          const response = await api.post('/address/addAddress', address, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          if (response.status === 201) {
            Toast.show({
              type: 'success',
              text1: 'Address Added',
              text2: 'Your address has been successfully saved.',
            });
          }
        }

        navigation.goBack();
      }
    } catch (error) {
      console.log('Error:', error.response?.data || error.message);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to save the address. Please try again.',
      });
    }
  };

  const updateAddress = (field, value) => {
    setAddress(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      const newErrors = {...errors};
      delete newErrors[field];
      setErrors(newErrors);
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <ChevronLeft color="black" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Address</Text>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>First Name</Text>
          <TextInput
            style={[styles.input, errors.firstName && styles.inputError]}
            placeholder="Enter Firstname"
            value={address.firstName}
            onChangeText={text => updateAddress('firstName', text)}
          />
          {errors.firstName && (
            <Text style={styles.errorText}>{errors.firstName}</Text>
          )}
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Last Name</Text>
          <TextInput
            style={[styles.input, errors.lastName && styles.inputError]}
            placeholder="Enter Lastname"
            value={address.lastName}
            onChangeText={text => updateAddress('lastName', text)}
          />
          {errors.lastName && (
            <Text style={styles.errorText}>{errors.lastName}</Text>
          )}
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Address Line 1</Text>
          <TextInput
            style={[styles.input, errors.addressLine1 && styles.inputError]}
            placeholder="Street Address"
            value={address.addressLine1}
            onChangeText={text => updateAddress('addressLine1', text)}
          />
          {errors.addressLine1 && (
            <Text style={styles.errorText}>{errors.addressLine1}</Text>
          )}
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Address Line 2</Text>
          <TextInput
            style={styles.input}
            placeholder="Apartment, suite, unit, etc. (optional)"
            value={address.addressLine2}
            onChangeText={text => updateAddress('addressLine2', text)}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>City</Text>
          <TextInput
            style={[styles.input, errors.city && styles.inputError]}
            placeholder="City"
            value={address.city}
            onChangeText={text => updateAddress('city', text)}
          />
          {errors.city && <Text style={styles.errorText}>{errors.city}</Text>}
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>State</Text>
          <TextInput
            style={[styles.input, errors.state && styles.inputError]}
            placeholder="State"
            value={address.state}
            onChangeText={text => updateAddress('state', text)}
          />
          {errors.state && <Text style={styles.errorText}>{errors.state}</Text>}
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Country</Text>
          <TextInput
            style={[styles.input, errors.country && styles.inputError]}
            placeholder="Country"
            value={address.country}
            onChangeText={text => updateAddress('country', text)}
          />
          {errors.country && (
            <Text style={styles.errorText}>{errors.country}</Text>
          )}
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>ZIP Code</Text>
          <TextInput
            style={[styles.input, errors.zipCode && styles.inputError]}
            placeholder="ZIP Code"
            keyboardType="numeric"
            value={address.zipCode}
            onChangeText={text => updateAddress('zipCode', text)}
          />
          {errors.zipCode && (
            <Text style={styles.errorText}>{errors.zipCode}</Text>
          )}
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Icon name="save" size={20} color="white" />
          <Text style={styles.saveButtonText}>Save Address</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: 'white',
    elevation: 2,
  },
backButton: {
  marginRight: 12,
  padding: 6,
  borderRadius: 8,
  backgroundColor: 'rgba(255,255,255,0.1)',
},
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  formGroup: {
    marginBottom: 15,
  },
  label: {
    marginBottom: 5,
    fontWeight: 'bold',
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  inputError: {
    borderColor: '#FF4D4D',
  },
  errorText: {
    color: '#FF4D4D',
    marginTop: 5,
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: '#007BFF',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    marginTop: 9,
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 10,
    fontSize: 16,
  },
});

export default AddAddress;
