import React from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';

const BASE_URL = 'https://basavamart.in/';

const OrderSummaryTab = ({
  addresses,
  selectedAddress,
  billingAddress,
  setBillingAddress,
  products,
  setActiveTab,
  paymentTerms,
  subtotal,
  taxAmount,
  totalAmount,
}) => {
  return (
    <View style={styles.tabContent}>
      <Text style={styles.tabTitle}>Order Summary</Text>

      <View style={styles.addressSummary}>
      <View>
          <Text style={styles.addressSummaryTitle}>Delivery Address</Text>
          {selectedAddress ? (
            <View style={styles.selectedAddressSummary}>
              <Text>
                {addresses.find(a => a._id === selectedAddress._id).firstName}
              </Text>
              <Text>
                {`${
                  addresses.find(a => a._id === selectedAddress._id).addressLine1
                },${
                  addresses.find(a => a._id === selectedAddress._id).addressLine2
                }`}
              </Text>
              <Text>
                {`${addresses.find(a => a._id === selectedAddress._id).city},${
                  addresses.find(a => a._id === selectedAddress._id).state
                }`}
              </Text>
              <Text>
                {`${addresses.find(a => a._id === selectedAddress._id).zipCode}`}
              </Text>
              <TouchableOpacity onPress={() => setActiveTab(0)}>
                <Text style={styles.changeButton}>Change</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Text>No address selected</Text>
          )}
      </View>

       <View>
            <Text style={styles.addressSummaryTitle}>Billing Address</Text>
          {selectedAddress ? (
            <View style={styles.selectedAddressSummary}>
              <Text>
                {addresses.find(a => a._id === selectedAddress._id).firstName}
              </Text>
              <Text>
                {`${
                  addresses.find(a => a._id === selectedAddress._id).addressLine1
                },${
                  addresses.find(a => a._id === selectedAddress._id).addressLine2
                }`}
              </Text>
              <Text>
                {`${addresses.find(a => a._id === selectedAddress._id).city},${
                  addresses.find(a => a._id === selectedAddress._id).state
                }`}
              </Text>
              <Text>
                {`${addresses.find(a => a._id === selectedAddress._id).zipCode}`}
              </Text>
              <TouchableOpacity onPress={() => setActiveTab(0)}>
                <Text style={styles.changeButton}>Change</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Text>No address selected</Text>
          )}
       </View>
      </View>

      {/* Modified Product Section */}
      {products?.map(product => (
        <View key={product?._id} style={styles.productCard}>
          <Image
            source={{uri: `${BASE_URL}${product.productImg}`}}
            style={styles.productImage}
          />
          <View style={styles.productDetails}>
            <Text style={styles.productName}>{product?.productName}</Text>
            <View style={styles.variantDetails}>
              <Text style={styles.variantText}>{product?.variant?.name}</Text>
              {/* <Text style={styles.variantText}>{product?.variant?.hsn}</Text> */}
            </View>
            <View style={styles.priceQtyContainer}>
              <Text style={styles.quantity}>Qty: {product?.variant?.qty}</Text>
              <Text style={styles.totalPrice}>
                ₹{product?.totalPrice.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>
      ))}

      {/* Payment Terms and Order Summary Section */}
      <View style={styles.paymentSummaryContainer}>
        <Text style={styles.paymentSummaryTitle}>Payment Summary</Text>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Payment Terms:</Text>
          <Text style={styles.summaryValue}>{paymentTerms}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal:</Text>
          <Text style={styles.summaryValue}>₹{subtotal?.toFixed(2) || '0.00'}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total Tax:</Text>
          <Text style={styles.summaryValue}>₹{taxAmount?.toFixed(2) || '0.00'}</Text>
        </View>
        
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalValue}>₹{totalAmount?.toFixed(2) || '0.00'}</Text>
        </View>
      </View>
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
  addressSummary: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  addressSummaryTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 18,
    marginTop: 10,
  },
  changeButton: {
    color: '#ED8019',
    fontWeight: 'bold',
    marginTop: 6,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 15,
  },
  productDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  variantDetails: {
    marginBottom: 5,
  },
  variantText: {
    color: '#666',
    fontSize: 14,
  },
  priceQtyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantity: {
    fontSize: 14,
    color: '#666',
  },
  totalPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  paymentSummaryContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#ED8019',
  },
  paymentSummaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 8,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ED8019',
  },
});

export default OrderSummaryTab;
