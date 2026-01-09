import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Switch,
  Modal,
} from 'react-native';
import {ChevronLeft, Eye, EyeOff, User} from 'lucide-react-native';
import api from '../utils/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import axios from 'axios';

const MyProfile = ({navigation}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const [profileData, setProfileData] = useState({
    companyName: 'Acme Corporation',
    firstname: 'john',
    lastname: 'Doe',
    email: 'john.doe@example.com',
    phone: '1234567890',
    gst: '07AAPCA1234A1Z5',
    password: 'securepassword',
  });

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  


    const fetchUser = async () => {
      const user = await AsyncStorage.getItem('UserId');

    try {
      
        const response = await axios.get(
          `https://basavamart.in/api/auth/getuserbyid/${user}`,
        );
        setProfileData(response.data);
        
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };


  const handleUserUpdate = async () => {
    const {companyName, firstname, lastname, email, phone, gst, password} =
      profileData;
    // Input Validations
    if (!firstname.trim() || !lastname.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Firstname and Lastname are required.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Invalid email format.',
      });
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Phone number must be 10 digits.',
      });
      return;
    }

    if (
      !/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        password,
      )
    ) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2:
          'Password must be at least 8 characters long, include one uppercase letter, one number, and one special character.',
      });
      return;
    }

    try {
      const token = await AsyncStorage.getItem('Token');
      const response = await api.put(
        '/auth/userupdate',
        {
          companyName,
          firstname,
          lastname,
          email,
          phone,
          gst,
          password,
        },
        {headers: {Authorization: `Bearer ${token}`}},
      );
      console.log("profile response.................",response.data)
      if (response.status === 200) {
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Profile updated successfully.',
        });
      }
      setIsEditing(false); // Exit editing mode
    } catch (error) {
      console.error('Update Error:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to update profile. Please try again later.',
      });
    }
  };

  const handleDeleteAccount = async () => {
    // Validate delete confirmation
    if (deleteConfirmation.trim().toLowerCase() !== 'delete') {
      Toast.show({
        type: 'error',
        text1: 'Confirmation Error',
        text2: 'Please type "DELETE" to confirm account deletion.',
        topOffset: 60,
        zIndex: 9999,
      });
      return;
    }
    try {
      const token = await AsyncStorage.getItem('Token');
      const response = await api.delete('/auth/userdelete', {
        headers: {Authorization: `Bearer ${token}`},
      });

      if (response.status === 200) {
        // Clear stored token
        await AsyncStorage.removeItem('Token');
        Toast.show({
          type: 'success',
          text1: 'Account Deleted',
          text2: 'Your account has been permanently deleted.',
          topOffset: 600,
        });
        navigation.navigate('Account');
      }
    } catch (error) {
      console.error('Delete Account Error:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to delete account. Please try again later.',
      });
    } finally {
      // Close modal and reset confirmation
      setIsDeleteModalVisible(false);
      setDeleteConfirmation('');
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const renderDeleteAccountModal = () => (
    <Modal
      visible={isDeleteModalVisible}
      transparent={true}
      animationType="slide"
      statusBarTranslucent={true}
      onRequestClose={() => setIsDeleteModalVisible(false)}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Delete Account</Text>
          <Text style={styles.modalWarning}>
            This action is permanent and cannot be undone. All your data will be
            permanently deleted.
          </Text>
          <Text style={styles.modalInstruction}>
            To confirm, type "DELETE" in the box below:
          </Text>
          <TextInput
            value={deleteConfirmation}
            onChangeText={setDeleteConfirmation}
            style={styles.deleteConfirmInput}
            placeholder="Type DELETE to confirm"
          />
          <View style={styles.modalButtonContainer}>
            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={() => setIsDeleteModalVisible(false)}>
              <Text style={styles.modalCancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalDeleteButton}
              onPress={handleDeleteAccount}>
              <Text style={styles.modalDeleteButtonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderProfileField = (label, field, keyboardType = 'default') => (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={profileData[field]}
        onChangeText={text => handleInputChange(field, text)}
        style={[
          styles.input,
          !isEditing && styles.disabledInput,
          keyboardType === 'numeric' && styles.numericInput,
        ]}
        editable={isEditing}
        keyboardType={keyboardType}
        secureTextEntry={field === 'password' && !showPassword}
      />
      {field === 'password' && (
        <TouchableOpacity
          style={styles.passwordToggle}
          onPress={() => setShowPassword(!showPassword)}>
          {showPassword ? (
            <EyeOff size={21} color="#666" />
          ) : (
            <Eye size={21} color="#666" />
          )}
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation?.goBack()}>
            <ChevronLeft size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Profile</Text>
          <View style={styles.editToggleContainer}>
            <Text style={styles.editToggleLabel}>Edit</Text>
            <Switch
              value={isEditing}
              onValueChange={setIsEditing}
              trackColor={{false: '#767577', true: '#81b0ff'}}
              thumbColor={isEditing ? '#f5dd4b' : '#f4f3f4'}
            />
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          {renderProfileField('Company Name', 'companyName')}
          {renderProfileField('Firstname', 'firstname')}
          {renderProfileField('Lastname', 'lastname')}
          {renderProfileField('Email', 'email', 'email-address')}
          {renderProfileField('Phone Number', 'phone', 'numeric')}
          {renderProfileField('GST Number', 'gst')}
          {renderProfileField('Password', 'password')}

          {isEditing && (
            <TouchableOpacity
              style={styles.updateButton}
              onPress={handleUserUpdate}>
              <Text style={styles.updateButtonText}>Update Profile</Text>
            </TouchableOpacity>
          )}

          <View style={styles.deleteSection}>
            <Text style={styles.deleteTitle}>Permanently Delete Account</Text>
            <Text style={styles.deleteWarning}>
              Warning: Deleting your account is irreversible. All your data will
              be permanently removed.
            </Text>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => setIsDeleteModalVisible(true)}>
              <Text style={styles.deleteButtonText}>Delete Account</Text>
            </TouchableOpacity>
          </View>
          {renderDeleteAccountModal()}
        </ScrollView>
      </SafeAreaView>
      <Toast position="top" topOffset={50} visibilityTime={3000} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: 'white',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
backButton: {
  marginRight: 12,
  padding: 6,
  borderRadius: 8,
  backgroundColor: 'rgba(255,255,255,0.1)',
},
  editToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editToggleLabel: {
    marginRight: 10,
    color: '#666',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  fieldContainer: {
    marginVertical: 10,
  },
  label: {
    marginBottom: 5,
    color: '#666',
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: 'white',
  },
  disabledInput: {
    backgroundColor: '#f4f4f4',
    color: '#999',
  },
  numericInput: {
    letterSpacing: 2,
  },
  passwordToggle: {
    position: 'absolute',
    right: 15,
    top: 42,
  },
  updateButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  updateButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  deleteSection: {
    marginTop: 30,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
  },
  deleteTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d9534f',
    marginBottom: 10,
  },
  deleteWarning: {
    color: '#666',
    marginBottom: 15,
  },
  deleteButton: {
    backgroundColor: '#d9534f',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d9534f',
    marginBottom: 15,
  },
  modalWarning: {
    color: '#666',
    textAlign: 'center',
    marginBottom: 15,
  },
  modalInstruction: {
    color: '#666',
    marginBottom: 10,
  },
  deleteConfirmInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalCancelButton: {
    flex: 1,
    marginRight: 10,
    backgroundColor: '#f4f4f4',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalCancelButtonText: {
    color: '#666',
    fontWeight: 'bold',
  },
  modalDeleteButton: {
    flex: 1,
    backgroundColor: '#d9534f',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalDeleteButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default MyProfile;
