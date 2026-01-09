import React, {useState, useCallback, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  RefreshControl,
  Pressable,
  BackHandler,
} from 'react-native';
import AddressCard from '../component/AddressCard';
import Icon from 'react-native-vector-icons/Feather';
import Toast from 'react-native-toast-message';
import {ChevronLeft} from 'lucide-react-native';
import api from '../utils/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {safeGoBack} from '../utils/safeNavigation';

const Addresses = ({navigation}) => {
  const [refreshing, setRefreshing] = useState(false);
  const [addresses, setAddresses] = useState([]);

  const handleDeleteAddress = id => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to delete this address?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const token = await AsyncStorage.getItem('Token');
              const response = await api.delete(
                `/address/deleteAddress/${id}`,
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                },
              );
              if (response.status === 200) {
                fetchAddress();
                Toast.show({
                  type: 'success',
                  text1: 'Address Deleted',
                  text2: 'The address has been successfully deleted.',
                });
              }
            } catch (error) {
              console.error(error);
            }
          },
        },
      ],
    );
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchAddress();
    setRefreshing(false);
  }, []);

  const fetchAddress = async () => {
    const user = await AsyncStorage.getItem('UserId');

    try {
      const token = await AsyncStorage.getItem('Token');
      const response = await api.get(`/address/getAddress/${user}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setAddresses(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAddress();
    
    // Add hardware back button handler
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      console.log('Hardware back button pressed');
      navigation.navigate('AccountMain');
      return true; // Prevent default behavior
    });

    return () => backHandler.remove();
  }, [navigation]);

  const handleEditAddress = address => {
    navigation.navigate('AddAddress', {address});
  };

  const renderAddressCard = ({item}) => (
    <AddressCard
      address={item}
      onEdit={() => handleEditAddress(item)}
      onDelete={() => handleDeleteAddress(item._id)}
    />
  );

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
        <Pressable
          style={({pressed}) => [
            styles.backButton,
            pressed && {backgroundColor: 'rgba(0,0,0,0.1)'}
          ]}
          onPress={() => {
            console.log('Back button pressed - using Alert approach');
            
            Alert.alert(
              'Go Back',
              'Are you sure you want to go back to Account?',
              [
                {
                  text: 'Cancel',
                  style: 'cancel',
                },
                {
                  text: 'Yes',
                  onPress: () => {
                    console.log('User confirmed navigation');
                    navigation.navigate('AccountMain');
                  },
                },
              ]
            );
          }}>
          <ChevronLeft color="black" size={24} />
        </Pressable>
        <Text style={styles.headerTitle}>My Addresses</Text>
      </View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddAddress')}>
        <Icon name="plus" size={24} color="white" />
        <Text style={styles.addButtonText}>Add New Address</Text>
      </TouchableOpacity>

      <FlatList
        data={addresses}
        renderItem={renderAddressCard}
        keyExtractor={item => item._id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No addresses found</Text>
            <Text style={styles.emptySubtext}>Add your address</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  safeArea: {
    flex: 1,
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
  padding: 12,
  borderRadius: 8,
  backgroundColor: 'rgba(255,255,255,0.1)',
  minWidth: 44,
  minHeight: 44,
  justifyContent: 'center',
  alignItems: 'center',
},
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#f97316',
    padding: 15,
    margin: 15,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 10,
    fontSize: 16,
  },
  listContent: {
    paddingHorizontal: 15,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
  },
});

export default Addresses;
