import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';

const PaymentTab = ({
  paymentMethod,
  setPaymentMethod,
  paymentTerm,
  setPaymentTerm,
}) => {
  const paymentTerms = [
    {id: '0 days', label: '0 days'},
    {id: '15 days', label: 'L.C for 15 days'},
    {id: '30 days', label: 'L.C for 30 days'},
    {id: '45 days', label: 'L.C for 45 days'},
    {id: '60 days', label: 'L.C for 60 days'},
  ];
  const [upiId, setUpiId] = useState('');

  return (
    <View style={styles.tabContent}>
      <Text style={styles.tabTitle}>Payment Terms</Text>
      <View style={styles.termsContainer}>
        {paymentTerms.map(term => (
          <TouchableOpacity
            key={term.id}
            style={styles.termOption}
            onPress={() => setPaymentTerm(term.id)}>
            <View style={styles.radioOuter}>
              {paymentTerm === term.id && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.termText}>{term.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.tabTitle, styles.paymentMethodTitle]}>Payment Method</Text>
      {/* UPI */}
      <TouchableOpacity
        style={[styles.paymentOption, paymentMethod === 'UPI' && styles.selectedPaymentOption]}
        onPress={() => setPaymentMethod('UPI')}
        activeOpacity={0.8}
      >
        <View style={styles.termOption}>
          <View style={styles.radioOuter}>
            {paymentMethod === 'UPI' && <View style={styles.radioInner} />}
          </View>
          <Text style={styles.termText}>UPI Payment</Text>
        </View>
      </TouchableOpacity>
      {paymentMethod === 'UPI' && (
        <View style={styles.cardDetailsContainer}>
          <TextInput
            style={styles.cardInput}
            placeholder="Enter UPI ID"
            value={upiId}
            onChangeText={setUpiId}
          />
          <Text style={{ color: '#666' }}>Please enter a valid UPI ID (e.g., username@upi)</Text>
        </View>
      )}

      {/* Card */}
      <TouchableOpacity
        style={[styles.paymentOption, paymentMethod === 'Card' && styles.selectedPaymentOption]}
        onPress={() => setPaymentMethod('Card')}
        activeOpacity={0.8}
      >
        <View style={styles.termOption}>
          <View style={styles.radioOuter}>
            {paymentMethod === 'Card' && <View style={styles.radioInner} />}
          </View>
          <Text style={styles.termText}>Credit/Debit Card</Text>
        </View>
      </TouchableOpacity>

      {/* COD (disabled appearance) */}
 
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
    marginBottom: 15,
  },
  paymentMethodTitle: {
    marginTop: 20,
  },
  termsContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    elevation: 2,
  },
  termOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 5,
  },
  radioOuter: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ED8019',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#ED8019',
  },
  termText: {
    fontSize: 16,
  },
  paymentOption: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  selectedPaymentOption: {
    backgroundColor: '#e6f2ff',
    borderColor: '#007bff',
    borderWidth: 1,
  },
  cardDetailsContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  cardInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  cardInputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
});

export default PaymentTab;
