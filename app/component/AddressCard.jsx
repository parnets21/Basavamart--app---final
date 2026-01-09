import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const AddressCard = ({address, onEdit, onDelete}) => {
  return (
    <View style={styles.card} key={address._id}>
      <View style={styles.addressContent}>
        <Text style={styles.addressLine}>
          {address.firstName} {address.lastName}
        </Text>
        <Text style={styles.addressLine}>
          {address.addressLine1}
          {address.addressLine2 ? `, ${address.addressLine2}` : ''}
        </Text>
        <Text style={styles.addressDetails}>
          {address.city}, {address.state}, {address.country}
        </Text>
        <Text style={styles.addressDetails}>{address.zipCode}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onEdit} style={styles.actionButton}>
          <Icon name="edit" size={20} color="#007BFF" />
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete} style={styles.actionButton}>
          <Icon name="trash-2" size={20} color="#FF4D4D" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addressContent: {
    flex: 1,
    marginRight: 10,
  },
  addressLine: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  addressDetails: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginLeft: 15,
  },
});

export default AddressCard;
