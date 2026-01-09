import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Plus} from 'lucide-react-native';

const AddressTab = ({
  addresses,
  selectedAddress,
  setSelectedAddress,
  billingAddress,
  setBillingAddress,
  navigation,
}) => {
  return (
    <View style={styles.tabContent}>
      <Text style={styles.tabTitle}>Select Delivery Address</Text>
      {addresses?.map(address => (
        <View key={address?._id} style={styles.addressCard}>
          <TouchableOpacity
            style={styles.radioContainer}
            onPress={() => setSelectedAddress(address)}>
            <View
              style={[
                styles.radioOuter,
                selectedAddress?._id === address._id && styles.radioSelected,
              ]}>
              {selectedAddress?._id === address._id && (
                <View style={styles.radioInner} />
              )}
            </View>
            <View style={styles.addressDetails}>
              <Text
                style={
                  styles.firstName
                }>{`${address?.firstName} ${address?.lastName}`}</Text>
              <Text>{`${address.addressLine1}, ${address.addressLine2}`}</Text>
              <Text>{`${address.city}, ${address.state} ${address.zipCode}`}</Text>
            </View>
          </TouchableOpacity>
        </View>
      ))}

      <Text style={styles.tabTitle}>Select Billing Address</Text>
      {addresses?.map(address => (
        <View key={address?._id} style={styles.addressCard}>
          <TouchableOpacity
            style={styles.radioContainer}
            onPress={() => setBillingAddress(address)}>
            <View
              style={[
                styles.radioOuter,
                billingAddress?._id === address._id && styles.radioSelected,
              ]}>
              {billingAddress?._id === address._id && (
                <View style={styles.radioInner} />
              )}
            </View>
            <View style={styles.addressDetails}>
              <Text
                style={
                  styles.firstName
                }>{`${address?.firstName} ${address?.lastName}`}</Text>
              <Text>{`${address.addressLine1}, ${address.addressLine2}`}</Text>
              <Text>{`${address.city}, ${address.state} ${address.zipCode}`}</Text>
            </View>
          </TouchableOpacity>
        </View>
      ))}

      <TouchableOpacity
        style={styles.addAddressButton}
        onPress={() => navigation.navigate('AddAddress')}>
        <Plus color="white" size={20} />
        <Text style={styles.addAddressText}>Add New Address</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  tabContent: {
    padding: 15,
  },
  tabTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  addressCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioOuter: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ED8019',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: '#ED8019',
  },
  radioInner: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#ED8019',
  },
  addressDetails: {
    flex: 1,
  },
  addAddressButton: {
    flexDirection: 'row',
    backgroundColor: '#ED8019',
    padding: 15,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addAddressText: {
    color: 'white',
    marginLeft: 10,
    width: '100%',
    textAlign: 'center',
  },
});

export default AddressTab;
