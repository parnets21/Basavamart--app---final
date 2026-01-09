import React, {useEffect, useState, useCallback} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  Platform,
  Modal,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../utils/api';
import RNFetchBlob from 'react-native-blob-util';
import {jsPDF} from 'jspdf';
import 'jspdf-autotable';
import axios from 'axios';
import Toast from 'react-native-toast-message';
import {Linking, Alert} from 'react-native';
// import WebView from 'react-native-webview';

const BASE_URL = 'https://basavamart.in/';

const {width: screenWidth, height: screenHeight} = Dimensions.get('window');

const OrderDetails = ({navigation, route}) => {
  const orderId = route.params.orderId;
  const [refreshing, setRefreshing] = useState(false);
  const [orderData, setOrderData] = useState([]);
  const [pdfViewerVisible, setPdfViewerVisible] = useState(false);
  const [pdfDataUri, setPdfDataUri] = useState('');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [upiId, setUpiId] = useState('');

  const handleGoBack = () => {
    navigation.goBack();
  };

  const markOrderPaid = async (order, methodLabel) => {
    try {
      const token = await AsyncStorage.getItem('Token');
      await api.put(`/order/updateOrderStatus/${order._id}`,
        { status: 'Processing' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      Toast.show({ type: 'success', text1: 'Order Placed', text2: `Paid via ${methodLabel}`, position: 'bottom' });
      await fetchOrderById();
    } catch (error) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'Could not place order. Try again.', position: 'bottom' });
    }
  };

  const generatePdfDataUri = (order) => {
    try {
      const date = new Date().toLocaleDateString();
      const doc = new jsPDF();

  

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("BASAVA MART", 105, 20, { align: "center" });
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("C-79, 3rd Stage, Thigalarapalya Road", 105, 26, { align: "center" });
    doc.text("Peenya Industrial Area, Bangalore - 560058", 105, 31, { align: "center" });
    doc.text("Phone: +91 98441 92551 | Email: prashanth.utsav@gmail.com", 105, 36, {
      align: "center",
    });

    // Invoice Title
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("TAX INVOICE / BILL", 105, 48, { align: "center" });

    // ---------------- Buyer Section ----------------
    doc.setDrawColor(0);
    doc.setLineWidth(0.2);
    doc.rect(10, 55, 190, 38);

    doc.setFont("helvetica", "bold");
    doc.text("Consignee (Buyer)", 14, 62);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`${order?.userid?.firstname || ''} ${order?.userid?.lastname || ''}`, 14, 68);
    doc.text(`${order?.userid?.phone || ''}`, 14, 74);
    doc.text(`${order?.userid?.email || ''}`, 14, 80);
    doc.text(`GST No: ${order?.userid?.gst || "N/A"}`, 14, 86);

    // ---------------- Ship To & Bill To Section ----------------
    doc.rect(10, 100, 190, 45);
    doc.line(105, 100, 105, 145);

    doc.setFont("helvetica", "bold");
    doc.text("Consignee (Ship To)", 14, 107);
    doc.text("Consignee (Bill To)", 110, 107);

    doc.setFont("helvetica", "normal");
    doc.text(`${order?.address?.firstName || ''} ${order?.address?.lastName || ''}`, 14, 113);
    doc.text(`${order?.address?.addressLine1 || ''}`, 14, 119);
    doc.text(`${order?.address?.addressLine2 || ''}`, 14, 125);
    doc.text(`${order?.address?.city || ''}, ${order?.address?.state || ''}`, 14, 131);
    doc.text(`${order?.address?.zipCode || ''}, ${order?.address?.country || ''}`, 14, 137);

    doc.text(`${order?.userid?.firstname || ''} ${order?.userid?.lastname || ''}`, 110, 113);
    doc.text(`${order?.userid?.phone || ''}`, 110, 119);
    doc.text(`${order?.userid?.email || ''}`, 110, 125);
    doc.text(`GST No: ${order?.userid?.gst || "N/A"}`, 110, 131);

    // ---------------- Invoice Details ----------------
    doc.rect(10, 152, 190, 20);
    doc.line(105, 152, 105, 172);

    doc.setFont("helvetica", "bold");
    doc.text("Invoice No:", 14, 160);
    doc.text("Date:", 14, 166);
    doc.text("Order No:", 110, 160);
    doc.text("Payment Terms:", 110, 166);

    doc.setFont("helvetica", "normal");
    doc.text(`INV-${order?._id.slice(-5)}`, 50, 160);
    doc.text(`${date}`, 50, 166);
    doc.text(`ORD-${order?._id.slice(-5)}`, 150, 160);
    doc.text(`${order?.paymentTerm || 'N/A'}`, 150, 166);

    // ---------------- Product Table ----------------
    const tableColumnHeaders = [
      'Sr.No',
      'Product Name',
      'HSN Code',
      'Quantity',
      'Rate',
      'Amount',
    ];

    const tableData = (order?.items || []).map((product, index) => [
      index + 1,
      product?.productName || 'N/A',
      product?.variant?.hsn || product?.hsn || 'N/A',
      product?.variant?.qty || 1,
      `₹${((product?.totalPrice || 0) / (product?.variant?.qty || 1)).toFixed(2)}`,
      `₹${(product?.totalPrice || 0).toFixed(2)}`,
    ]);

    // Simple text layout instead of problematic table
    let currentY = 180;
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    
    // Headers
    doc.text("Sr", 10, currentY);
    doc.text("Product Name", 20, currentY);
    doc.text("HSN", 80, currentY);
    doc.text("Qty", 100, currentY);
    doc.text("Rate", 120, currentY);
    doc.text("Amount", 160, currentY);
    
    currentY += 8;
    doc.setFont("helvetica", "normal");
    
    // Products
    (order?.items || []).forEach((product, index) => {
      if (currentY > 250) {
        doc.addPage();
        currentY = 20;
      }
      
      doc.text(`${index + 1}`, 10, currentY);
      doc.text(product?.productName?.substring(0, 20) || 'N/A', 20, currentY);
      doc.text(product?.variant?.hsn || 'N/A', 80, currentY);
      doc.text(`${product?.variant?.qty || 1}`, 100, currentY);
      doc.text(`₹${((product?.totalPrice || 0) / (product?.variant?.qty || 1)).toFixed(2)}`, 120, currentY);
      doc.text(`₹${(product?.totalPrice || 0).toFixed(2)}`, 160, currentY);
      
      currentY += 6;
    });
    
    const finalY = currentY + 10;
    doc.rect(120, finalY, 80, 30);

    doc.setFont("helvetica", "bold");
    doc.text("Sub Total:", 125, finalY + 8);
    doc.text("Tax (18%):", 125, finalY + 14);
    doc.text("Total Amount:", 125, finalY + 22);

    doc.setFont("helvetica", "normal");
    doc.text(`₹${order?.price?.toFixed(2) || '0.00'}`, 190, finalY + 8, { align: "right" });
    doc.text(`₹${((order?.price || 0) * 0.18).toFixed(2)}`, 190, finalY + 14, { align: "right" });
    doc.text(`₹${order?.price?.toFixed(2) || '0.00'}`, 190, finalY + 22, { align: "right" });

    // ---------------- Footer ----------------
    const footerY = finalY + 40;
    doc.line(10, footerY, 200, footerY);
    
    doc.setFontSize(8);
    doc.text("Thank you for your business!", 10, footerY + 8);
    doc.text("For any queries, contact us at prashanth.utsav@gmail.com", 10, footerY + 14);
    
    doc.text("Authorized Signature", 150, footerY + 8);
    doc.text("BasavaMart", 150, footerY + 14);

    return doc.output('datauristring');
    } catch (error) {
      console.error('PDF generation error:', error);
      // Return a simple PDF with error message
      const errorDoc = new jsPDF();
      errorDoc.setFontSize(16);
      errorDoc.text('Invoice Generation Error', 105, 50, { align: 'center' });
      errorDoc.setFontSize(12);
      errorDoc.text('Unable to generate invoice PDF', 105, 70, { align: 'center' });
      errorDoc.text('Please try again later', 105, 85, { align: 'center' });
      return errorDoc.output('datauristring');
    }
  };

  const viewInvoice = async (order) => {
    try {
      setIsGeneratingPdf(true);
      const pdfDataUri = generatePdfDataUri(order);
      setPdfDataUri(pdfDataUri);
      setPdfViewerVisible(true);
    } catch (error) {
      console.error('Error generating PDF:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to generate invoice preview. Please try again.',
        position: 'bottom',
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const downloadInvoice = async (order) => {
    try {
      console.log('Starting download process...');
      
      // Show immediate feedback
      Toast.show({
        type: 'info',
        text1: 'Download Starting',
        text2: 'Generating invoice PDF...',
        position: 'bottom',
      });

      // Generate PDF
      const pdfDataUri = generatePdfDataUri(order);
      const pdfBase64 = pdfDataUri.split(',')[1];
      const fileName = `Invoice_${order._id || 'order'}.pdf`;
      
      console.log('PDF generated, starting download...');
      
      // Use the simplest possible download method
      const downloadDir = RNFetchBlob.fs.dirs.DownloadDir;
      const filePath = `${downloadDir}/${fileName}`;
      
      // Write file directly
      await RNFetchBlob.fs.writeFile(filePath, pdfBase64, 'base64');
      
      console.log('File written successfully to:', filePath);
      
      // Show success message
      Toast.show({
        type: 'success',
        text1: 'Download Complete!',
        text2: `Invoice saved as ${fileName}`,
        position: 'bottom',
        visibilityTime: 4000,
      });
      
    } catch (error) {
      console.error('Download failed:', error);
      
      Toast.show({
        type: 'error',
        text1: 'Download Failed',
        text2: 'Please try again or check storage permissions',
        position: 'bottom',
        visibilityTime: 4000,
      });
    }
  };

  const openDownloadsFolder = async (filePath) => {
    try {
      if (Platform.OS === 'android') {
        // Try multiple methods to open Downloads folder
        const methods = [
          'content://com.android.externalstorage.documents/document/primary%3ADownload',
          'content://com.android.documentsui/',
          'file:///storage/emulated/0/Download/',
        ];
        
        for (const uri of methods) {
          try {
            const canOpen = await Linking.canOpenURL(uri);
            if (canOpen) {
              await Linking.openURL(uri);
              return;
            }
          } catch (e) {
            console.log(`Failed to open ${uri}:`, e.message);
          }
        }
        
        // If all methods fail, show file path
        Alert.alert(
          'File Location',
          `Invoice saved to:\n${filePath}\n\nPlease manually navigate to Downloads folder in your file manager.`,
          [{ text: 'OK' }]
        );
      } else {
        // For iOS, try to open Files app
        try {
          await Linking.openURL('shareddocuments://');
        } catch (error) {
          Alert.alert(
            'File Location',
            `Invoice saved to:\n${filePath}\n\nPlease open Files app to view the document.`,
            [{ text: 'OK' }]
          );
        }
      }
    } catch (error) {
      console.error('Error opening downloads folder:', error);
      Alert.alert(
        'File Location',
        `Invoice saved to:\n${filePath}\n\nPlease manually navigate to the file location.`,
        [{ text: 'OK' }]
      );
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchOrderById();
    setRefreshing(false);
  }, [fetchOrderById]);

  const fetchOrderById = useCallback(async () => {
    try {
      const token = await AsyncStorage.getItem('Token');
      const response = await api.get(`/order/getOrderById/${orderId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setOrderData(response.data);
    } catch (error) {
      console.log('Error fetching order:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to fetch order details. Please try again.',
      });
    }
  }, [orderId]);

  useEffect(() => {
    fetchOrderById();
  }, [fetchOrderById]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Details</Text>
        <Text style={styles.orderId}>
          ORD-{orderId.slice(-5).toUpperCase()}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {/* Order Status */}
        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Order Status</Text>
          <Text style={styles.statusValue}>{orderData?.status || 'N/A'}</Text>
          <Text style={styles.orderDate}>
            Ordered on - {orderData?.orderDate?.split('T')[0] || 'N/A'}
          </Text>
        </View>

        {/* Ordered Item */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Ordered Item</Text>
          {orderData?.items?.map(item => (
            <View style={styles.itemCard} key={item?._id}>
              <Image
                source={{
                  uri:
                    typeof item?.productImg === 'string' && item?.productImg
                      ? `${BASE_URL}${item?.productImg}`
                      : Image.resolveAssetSource(
                          require('../assets/placeholder.png'),
                        ).uri,
                }}
                style={styles.itemImage}
              />
              <View style={styles.itemDetails}>
                <Text style={styles.itemName} numberOfLines={2}>{item?.productName || 'N/A'}</Text>
                <Text style={styles.itemVariant} numberOfLines={1}>{item?.variant?.name || 'N/A'}</Text>
                <View style={styles.itemRow}>
                  <Text style={styles.itemQuantity}>Quantity: {item?.variant?.qty || 0}</Text>
                  <Text style={styles.itemPrice}>₹{item?.totalPrice?.toFixed(2) || '0.00'}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Payment Details */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Payment Details</Text>
          <View style={styles.detailCard}>
            <Text style={styles.sectionTitle}>Select Payment Method</Text>
            {/* UPI */}
            <TouchableOpacity
              style={styles.methodCard}
              onPress={async () => { setPaymentMethod('UPI'); await markOrderPaid(orderData, 'UPI'); }}
              activeOpacity={0.8}
            >
              <View style={styles.methodRow}>
                <View style={[styles.radioOuter, paymentMethod==='UPI' ? styles.radioOuterActive : null]}>
                  {paymentMethod==='UPI' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.methodLabel}>UPI Payment</Text>
              </View>
            </TouchableOpacity>
            {/* Card */}
            <TouchableOpacity
              style={styles.methodCard}
              onPress={async () => { setPaymentMethod('CARD'); await markOrderPaid(orderData, 'Card'); }}
              activeOpacity={0.8}
            >
              <View style={styles.methodRow}>
                <View style={[styles.radioOuter, paymentMethod==='CARD' ? styles.radioOuterActive : null]}>
                  {paymentMethod==='CARD' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.methodLabel}>Credit/Debit Card</Text>
              </View>
            </TouchableOpacity>
            {/* COD (disabled visual) */}
            <View style={[styles.methodCard, { opacity: 0.6 }]}>
              <View style={styles.methodRow}>
                <View style={[styles.radioOuter]} />
                <Text style={styles.methodLabel}>Cash on Delivery</Text>
              </View>
            </View>
            {/* UPI input */}
            {paymentMethod === 'UPI' && (
              <View style={{ marginTop: 8 }}>
                <View style={styles.upiInputWrap}>
                  <Text style={styles.upiPlaceholder}>Enter UPI ID *</Text>
                </View>
                <Text style={styles.helperText}>Please enter a valid UPI ID (e.g., username@upi)</Text>
              </View>
            )}
            <View style={styles.detailRow}>
              <Text>Payment Terms</Text>
              <Text>{orderData?.paymentTerm || 'N/A'}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.totalLabel}>Total Price</Text>
              <Text style={styles.totalValue}>
                ₹{orderData?.price?.toFixed(2) || '0.00'}
              </Text>
            </View>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.invoiceButton, styles.viewButton]}
                onPress={() => viewInvoice(orderData)}
                disabled={isGeneratingPdf}>
                {isGeneratingPdf ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <>
                    <Icon name="eye" size={16} color="#fff" style={styles.buttonIcon} />
                    <Text style={styles.invoiceButtonText}>View Invoice</Text>
                  </>
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.invoiceButton, styles.downloadButton]}
                onPress={() => downloadInvoice(orderData)}>
                <Icon name="download" size={16} color="#fff" style={styles.buttonIcon} />
                <Text style={styles.invoiceButtonText}>Download Invoice</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <View style={styles.addressCard}>
            <Text style={styles.addressName}>
              {orderData?.address?.firstName || ''} {orderData?.address?.lastName || ''}
            </Text>
            <Text>{orderData?.address?.addressLine1 || ''}</Text>
            <Text>{orderData?.address?.addressLine2 || ''}</Text>
            <Text>
              {orderData?.address?.city || ''}, {orderData?.address?.state || ''}{' '}
              {orderData?.address?.zipCode || ''}
            </Text>
            <Text>{orderData?.address?.country || ''}</Text>
          </View>
        </View>
      </ScrollView>

      {/* PDF Viewer Modal */}
      <Modal
        visible={pdfViewerVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setPdfViewerVisible(false)}>
        <View style={styles.modalContainer}>
          {/* Modal Header */}
          <View style={styles.modalHeader}>
            <TouchableOpacity
              onPress={() => setPdfViewerVisible(false)}
              style={styles.closeButton}>
              <Icon name="close" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Invoice Preview</Text>
            <TouchableOpacity
              onPress={async () => {
                setPdfViewerVisible(false);
                await downloadInvoice(orderData);
              }}
              style={styles.downloadButtonHeader}>
              <Icon name="download" size={20} color="#ED8019" />
            </TouchableOpacity>
          </View>

          {/* Invoice Preview */}
          <ScrollView style={styles.pdfContainer} showsVerticalScrollIndicator={true}>
            <View style={styles.invoicePreview}>
              {/* Header */}
              <View style={styles.previewHeader}>
                <Text style={styles.companyName}>BASAVA MART</Text>
                <Text style={styles.companyAddress}>C-79, 3rd Stage, Thigalarapalya Road</Text>
                <Text style={styles.companyAddress}>Peenya Industrial Area, Bangalore - 560058</Text>
                <Text style={styles.companyContact}>Phone: +91 98441 92551 | Email: prashanth.utsav@gmail.com</Text>
                <Text style={styles.invoiceTitle}>TAX INVOICE / BILL</Text>
              </View>

              {/* Invoice Details */}
              <View style={styles.previewSection}>
                <Text style={styles.sectionTitle}>Invoice Details</Text>
                <View style={styles.detailRow}>
                  <Text style={styles.label}>Invoice No:</Text>
                  <Text style={styles.value}>INV-{orderData?._id?.slice(-5)}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.label}>Date:</Text>
                  <Text style={styles.value}>{new Date().toLocaleDateString()}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.label}>Order No:</Text>
                  <Text style={styles.value}>ORD-{orderData?._id?.slice(-5)}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.label}>Payment Terms:</Text>
                  <Text style={styles.value}>{orderData?.paymentTerm || 'N/A'}</Text>
                </View>
              </View>

              {/* Customer Details */}
              <View style={styles.previewSection}>
                <Text style={styles.sectionTitle}>Customer Details</Text>
                <Text style={styles.customerName}>
                  {orderData?.userid?.firstname || ''} {orderData?.userid?.lastname || ''}
                </Text>
                <Text style={styles.customerInfo}>{orderData?.userid?.phone || ''}</Text>
                <Text style={styles.customerInfo}>{orderData?.userid?.email || ''}</Text>
                <Text style={styles.customerInfo}>GST No: {orderData?.userid?.gst || 'N/A'}</Text>
              </View>

              {/* Items */}
              <View style={styles.previewSection}>
                <Text style={styles.sectionTitle}>Order Items</Text>
                {orderData?.items?.map((item, index) => (
                  <View key={item?._id} style={styles.itemPreview}>
                    <Text style={styles.itemName}>{index + 1}. {item?.productName || 'N/A'}</Text>
                    <Text style={styles.itemDetails}>
                      Variant: {item?.variant?.name || 'N/A'} | 
                      Qty: {item?.variant?.qty || 0} | 
                      Rate: ₹{(item?.totalPrice / item?.variant?.qty || 0).toFixed(2)}
                    </Text>
                    <Text style={styles.itemAmount}>Amount: ₹{item?.totalPrice?.toFixed(2) || '0.00'}</Text>
                  </View>
                ))}
              </View>

              {/* Total */}
              <View style={styles.previewSection}>
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>Sub Total:</Text>
                  <Text style={styles.totalValue}>₹{orderData?.price?.toFixed(2) || '0.00'}</Text>
                </View>
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>Tax (18%):</Text>
                  <Text style={styles.totalValue}>₹{((orderData?.price || 0) * 0.18).toFixed(2)}</Text>
                </View>
                <View style={[styles.totalRow, styles.finalTotal]}>
                  <Text style={styles.finalTotalLabel}>Total Amount:</Text>
                  <Text style={styles.finalTotalValue}>₹{orderData?.price?.toFixed(2) || '0.00'}</Text>
                </View>
              </View>

              {/* Footer */}
              <View style={styles.previewFooter}>
                <Text style={styles.footerText}>Thank you for your business!</Text>
                <Text style={styles.footerText}>For any queries, contact us at prashanth.utsav@gmail.com</Text>
              </View>
            </View>
          </ScrollView>

          {/* Modal Footer */}
          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setPdfViewerVisible(false)}>
              <Text style={styles.cancelButtonText}>Close</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.downloadButtonFooter}
              onPress={async () => {
                setPdfViewerVisible(false);
                await downloadInvoice(orderData);
              }}>
              <Icon name="download" size={16} color="#fff" style={styles.buttonIcon} />
              <Text style={styles.downloadButtonText}>Download PDF</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
    flex: 1,
  },
  orderId: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  scrollContainer: {
    padding: 15,
  },
  statusContainer: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 5,
  },
  orderDate: {
    fontSize: 12,
    color: '#999',
  },
  sectionContainer: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  itemCard: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },
  itemDetails: {
    flex: 1,
    maxWidth: '75%',
  },
  itemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    flex: 1,
    flexWrap: 'wrap',
  },
  itemVariant: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
    flex: 1,
    flexWrap: 'wrap',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemQuantity: {
    fontSize: 12,
    color: '#666',
    flex: 1,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  detailCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
  },
  methodCard: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
    marginTop: 8,
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioOuterActive: {
    borderColor: '#ED8019',
  },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 999,
    backgroundColor: '#ED8019',
  },
  methodLabel: {
    fontSize: 14,
    color: '#333',
  },
  upiInputWrap: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  upiPlaceholder: {
    color: '#999',
    fontSize: 14,
  },
  helperText: {
    fontSize: 12,
    color: '#888',
    marginTop: 6,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  totalLabel: {
    fontWeight: 'bold',
  },
  totalValue: {
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 10,
  },
  invoiceButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  viewButton: {
    backgroundColor: '#4CAF50',
  },
  downloadButton: {
    backgroundColor: '#ED8019',
  },
  invoiceButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
    marginLeft: 5,
  },
  buttonIcon: {
    marginRight: 5,
  },
  addressCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
  },
  addressName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  // PDF Viewer Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
  },
  closeButton: {
    padding: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  downloadButtonHeader: {
    padding: 5,
  },
  pdfContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  invoicePreview: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  previewHeader: {
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 15,
  },
  companyName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ED8019',
    marginBottom: 5,
  },
  companyAddress: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginBottom: 2,
  },
  companyContact: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
    marginBottom: 10,
  },
  invoiceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  previewSection: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ED8019',
    paddingBottom: 3,
  },
  label: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  value: {
    fontSize: 12,
    color: '#333',
    fontWeight: '600',
  },
  customerName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 3,
  },
  customerInfo: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  itemPreview: {
    backgroundColor: '#f9f9f9',
    padding: 10,
    borderRadius: 5,
    marginBottom: 8,
  },
  itemName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 3,
  },
  itemDetails: {
    fontSize: 11,
    color: '#666',
    marginBottom: 3,
  },
  itemAmount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ED8019',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  finalTotal: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 8,
    marginTop: 8,
  },
  finalTotalLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  finalTotalValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ED8019',
  },
  previewFooter: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
    marginBottom: 3,
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  downloadButtonFooter: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#ED8019',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  downloadButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});

export default OrderDetails;