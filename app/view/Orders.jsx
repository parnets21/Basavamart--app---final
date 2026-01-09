// import React, {useEffect, useState, useCallback} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   SafeAreaView,
//   TouchableOpacity,
//   ScrollView,
//   Image,
//   RefreshControl,
// } from 'react-native';
// import {
//   ChevronLeft,
//   Package,
//   CreditCard,
//   Truck,
//   CheckCircle,
// } from 'lucide-react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import api from '../utils/api';

// const Orders = ({navigation}) => {
//   const [orders, setOrders] = useState([]);
//   const [refreshing, setRefreshing] = useState(false);

//   const getStatusColor = status => {
//     switch (status) {
//       case 'Pending Payment':
//         return '#FFA500'; // Orange
//       case 'Shipped':
//         return '#1E90FF'; // Dodger Blue
//       case 'Delivered':
//         return '#2E8B57'; // Sea Green
//       default:
//         return '#808080'; // Gray
//     }
//   };

//   const getStatusIcon = status => {
//     switch (status) {
//       case 'Pending Payment':
//         return <CreditCard color={getStatusColor(status)} size={24} />;
//       case 'Shipped':
//         return <Truck color={getStatusColor(status)} size={24} />;
//       case 'Delivered':
//         return <CheckCircle color={getStatusColor(status)} size={24} />;
//       default:
//         return <Package color="#808080" size={24} />;
//     }
//   };

//   const fetchOrders = async () => {
//     try {
//       const token = await AsyncStorage.getItem('Token');
//       const response = await api.get('/order/getOrderByUser', {
//         headers: {Authorization: `Bearer ${token}`},
//       });
//       if (response.status === 200) {
//         setOrders(response.data);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await fetchOrders();
//     setRefreshing(false);
//   }, []);

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const renderOrderCard = order => (
//     <View key={order?._id} style={styles.orderCard}>
//       {/* Left Section: Order ID and Date */}
//       <View style={styles.orderLeftSection}>
//         <Text style={styles.orderIdText}>ORD-{order?._id.slice(-5).toUpperCase()}</Text>
//         <Text style={styles.orderDateText}>{order?.orderDate.split('T')[0]}</Text>
//       </View>

//       {/* Middle Section: Status */}
//       <View style={styles.orderMiddleSection}>
//         {getStatusIcon(order?.status)}
//         <Text
//           style={[
//             styles.orderStatusText,
//             {color: getStatusColor(order?.status)},
//           ]}>
//           {order?.status.charAt(0).toUpperCase() + order?.status.slice(1)}
//         </Text>
//       </View>

//       {/* Right Section: Price and Details */}
//       <View style={styles.orderRightSection}>
//         <Text style={styles.orderPriceText}>
//           ₹{order?.price?.toFixed(2)}
//         </Text>
//         <Text style={styles.orderItemsText}>{order?.items?.length} Items</Text>
//         <TouchableOpacity
//           style={styles.detailsButton}
//           onPress={() => navigation.navigate('OrderDetails', {orderId:order._id})}>
//           <Text style={styles.detailsButtonText}>View Details</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => navigation.goBack()}>
//           <ChevronLeft color="black" size={24} />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>My Orders</Text>
//       </View>

//       {/* Orders List */}
//       <ScrollView
//         contentContainerStyle={styles.scrollViewContent}
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }>
//         {orders.map(renderOrderCard)}
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F5F5',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//     backgroundColor: 'white',
//     elevation: 2,
//   },
//   backButton: {
//     marginRight: 15,
//   },
//   headerTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: 'black',
//   },
//   scrollViewContent: {
//     paddingHorizontal: 15,
//     paddingTop: 15,
//   },
//   orderCard: {
//     flexDirection: 'row',
//     backgroundColor: 'white',
//     borderRadius: 10,
//     padding: 15,
//     marginBottom: 15,
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOffset: {width: 0, height: 2},
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//   },
//   orderLeftSection: {
//     flex: 1,
//   },
//   orderIdText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: 'black',
//   },
//   orderDateText: {
//     fontSize: 14,
//     color: 'gray',
//   },
//   orderMiddleSection: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   orderStatusText: {
//     fontSize: 14,
//     marginTop: 5,
//     textTransform: 'capitalize',
//   },
//   orderRightSection: {
//     flex: 1,
//     alignItems: 'flex-end',
//   },
//   orderPriceText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: 'black',
//   },
//   orderItemsText: {
//     fontSize: 14,
//     color: 'gray',
//   },
//   detailsButton: {
//     backgroundColor: '#007bff',
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     borderRadius: 5,
//     marginTop: 10,
//   },
//   detailsButtonText: {
//     color: 'white',
//     fontSize: 12,
//     fontWeight: 'bold',
//   },
// });

// export default Orders;

/* import React, {useEffect, useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
} from 'react-native';
import {
  ChevronLeft,
  Package,
  CreditCard,
  Truck,
  CheckCircle,
} from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../utils/api';

const Orders = ({navigation}) => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState('All'); // Default to show all orders

  const getStatusColor = status => {
    switch (status) {
      case 'Pending Payment':
        return '#FFA500'; // Orange
      case 'Shipped':
        return '#1E90FF'; // Dodger Blue
      case 'Delivered':
        return '#2E8B57'; // Sea Green
      default:
        return '#808080'; // Gray
    }
  };

  const getStatusIcon = status => {
    switch (status) {
      case 'Pending Payment':
        return <CreditCard color={getStatusColor(status)} size={24} />;
      case 'Shipped':
        return <Truck color={getStatusColor(status)} size={24} />;
      case 'Delivered':
        return <CheckCircle color={getStatusColor(status)} size={24} />;
      default:
        return <Package color="#808080" size={24} />;
    }
  };

  const fetchOrders = async () => {
    try {
      const token = await AsyncStorage.getItem('Token');
      const user = await AsyncStorage.getItem('User');
      console.log("user id.............",user)
      const response = await api.get(`/order/getOrderByUser/${user}`);
      console.log('order response......................', response);
      if (response.status === 200) {
        setOrders(response.data);
        setFilteredOrders(response.data); // Initially set all orders
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchOrders();
    setRefreshing(false);
  }, []);

  const filterOrdersByStatus = status => {
    if (status === 'All') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter(order => order.status === status));
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    filterOrdersByStatus(selectedTab); // Filter orders based on selected tab
  }, [selectedTab, orders]);

  const renderOrderCard = order => (
    <View key={order?._id} style={styles.orderCard}>
      <View style={styles.orderLeftSection}>
        <Text style={styles.orderIdText}>
          ORD-{order?._id.slice(-5).toUpperCase()}
        </Text>
        <Text style={styles.orderDateText}>
          {order?.orderDate.split('T')[0]}
        </Text>
      </View>

      <View style={styles.orderMiddleSection}>
        {getStatusIcon(order?.status)}
        <Text
          style={[
            styles.orderStatusText,
            {color: getStatusColor(order?.status)},
          ]}>
          {order?.status.charAt(0).toUpperCase() + order?.status.slice(1)}
        </Text>
      </View>

      <View style={styles.orderRightSection}>
        <Text style={styles.orderPriceText}>₹{order?.price?.toFixed(2)}</Text>
        <Text style={styles.orderItemsText}>{order?.items?.length} Items</Text>
        <TouchableOpacity
          style={styles.detailsButton}
          onPress={() =>
            navigation.navigate('OrderDetails', {orderId: order._id})
          }>
          <Text style={styles.detailsButtonText}>View Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTabSection = () => (
    <View style={styles.tabSection}>
      <TouchableOpacity
        style={[styles.tabButton, selectedTab === 'All' && styles.selectedTab]}
        onPress={() => setSelectedTab('All')}>
        <Text style={styles.tabButtonText}>All</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.tabButton,
          selectedTab === 'Pending Payment' && styles.selectedTab,
        ]}
        onPress={() => setSelectedTab('Pending Payment')}>
        <Text style={styles.tabButtonText}>Pending</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.tabButton,
          selectedTab === 'Shipped' && styles.selectedTab,
        ]}
        onPress={() => setSelectedTab('Shipped')}>
        <Text style={styles.tabButtonText}>Shipped</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.tabButton,
          selectedTab === 'Delivered' && styles.selectedTab,
        ]}
        onPress={() => setSelectedTab('Delivered')}>
        <Text style={styles.tabButtonText}>Delivered</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <ChevronLeft color="black" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders</Text>
      </View>

    
      {renderTabSection()}

      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {filteredOrders.map(renderOrderCard)}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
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
  tabSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: 'white',
    elevation: 2,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  selectedTab: {
    backgroundColor: '#f97316',
  },
  tabButtonText: {
    color: 'black',
    fontWeight: 'bold',
  },
  scrollViewContent: {
    paddingHorizontal: 15,
    paddingTop: 15,
  },
  orderCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  orderLeftSection: {
    flex: 1,
  },
  orderIdText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  orderDateText: {
    fontSize: 14,
    color: 'gray',
  },
  orderMiddleSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderStatusText: {
    fontSize: 14,
    marginTop: 5,
    textTransform: 'capitalize',
  },
  orderRightSection: {
    flex: 1,
    alignItems: 'flex-end',
  },
  orderPriceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  orderItemsText: {
    fontSize: 14,
    color: 'gray',
  },
  detailsButton: {
    backgroundColor: '#f97316',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginTop: 10,
  },
  detailsButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default Orders;
 */






// import { useEffect, useState, useCallback } from "react"
// import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, RefreshControl } from "react-native"
// import { ChevronLeft, Package, CreditCard, Truck, CheckCircle } from "lucide-react-native"
// import AsyncStorage from "@react-native-async-storage/async-storage"
// import api from "../utils/api"

// const Orders = ({ navigation }) => {
//   const [orders, setOrders] = useState([])
//   const [filteredOrders, setFilteredOrders] = useState([])
//   const [refreshing, setRefreshing] = useState(false)
//   const [selectedTab, setSelectedTab] = useState("All") // Default to show all orders

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Pending Payment":
//         return "#FFA500" // Orange
//       case "Shipped":
//         return "#1E90FF" // Dodger Blue
//       case "Delivered":
//         return "#2E8B57" // Sea Green
//       default:
//         return "#808080" // Gray
//     }
//   }

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "Pending Payment":
//         return <CreditCard color={getStatusColor(status)} size={24} />
//       case "Shipped":
//         return <Truck color={getStatusColor(status)} size={24} />
//       case "Delivered":
//         return <CheckCircle color={getStatusColor(status)} size={24} />
//       default:
//         return <Package color="#808080" size={24} />
//     }
//   }

//   const fetchOrders = async () => {
//     try {
//       const token = await AsyncStorage.getItem("Token")
//       const user = await AsyncStorage.getItem("UserId")
//       console.log("user id.............", user)
//       const response = await api.get(`/order/getOrderByUser/${user}`, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       })
//       console.log("order response......................", response)
//       if (response.status === 200) {
//         setOrders(response.data)
//         setFilteredOrders(response.data) // Initially set all orders
//       }
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true)
//     await fetchOrders()
//     setRefreshing(false)
//   }, [])

//   const filterOrdersByStatus = (status) => {
//     if (status === "All") {
//       setFilteredOrders(orders)
//     } else {
//       setFilteredOrders(orders.filter((order) => order.status === status))
//     }
//   }

//   useEffect(() => {
//     fetchOrders()
//   }, [])

//   useEffect(() => {
//     filterOrdersByStatus(selectedTab) // Filter orders based on selected tab
//   }, [selectedTab, orders])

//   const renderOrderCard = (order) => (
//     <View key={order?._id} style={styles.orderCard}>
//       <View style={styles.orderLeftSection}>
//         <Text style={styles.orderIdText}>ORD-{order?._id.slice(-5).toUpperCase()}</Text>
//         <Text style={styles.orderDateText}>{order?.orderDate.split("T")[0]}</Text>
//       </View>

//       <View style={styles.orderMiddleSection}>
//         {getStatusIcon(order?.status)}
//         <Text style={[styles.orderStatusText, { color: getStatusColor(order?.status) }]}>
//           {order?.status.charAt(0).toUpperCase() + order?.status.slice(1)}
//         </Text>
//       </View>

//       <View style={styles.orderRightSection}>
//         <Text style={styles.orderPriceText}>₹{order?.price?.toFixed(2)}</Text>
//         <Text style={styles.orderItemsText}>{order?.items?.length} Items</Text>
//         <TouchableOpacity
//           style={styles.detailsButton}
//           onPress={() => navigation.navigate("OrderDetails", { orderId: order._id })}
//         >
//           <Text style={styles.detailsButtonText}>View Details</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   )

//   const renderTabSection = () => (
//     <View style={styles.tabSection}>
//       <TouchableOpacity
//         style={[styles.tabButton, selectedTab === "All" && styles.selectedTab]}
//         onPress={() => setSelectedTab("All")}
//       >
//         <Text style={styles.tabButtonText}>All</Text>
//       </TouchableOpacity>
//       <TouchableOpacity
//         style={[styles.tabButton, selectedTab === "Pending Payment" && styles.selectedTab]}
//         onPress={() => setSelectedTab("Pending Payment")}
//       >
//         <Text style={styles.tabButtonText}>Pending</Text>
//       </TouchableOpacity>
//       <TouchableOpacity
//         style={[styles.tabButton, selectedTab === "Shipped" && styles.selectedTab]}
//         onPress={() => setSelectedTab("Shipped")}
//       >
//         <Text style={styles.tabButtonText}>Shipped</Text>
//       </TouchableOpacity>
//       <TouchableOpacity
//         style={[styles.tabButton, selectedTab === "Delivered" && styles.selectedTab]}
//         onPress={() => setSelectedTab("Delivered")}
//       >
//         <Text style={styles.tabButtonText}>Delivered</Text>
//       </TouchableOpacity>
//     </View>
//   )

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
//           <ChevronLeft color="black" size={24} />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>My Orders</Text>
//       </View>

//       {/* Tab Section */}
//       {renderTabSection()}

//       <ScrollView
//         contentContainerStyle={styles.scrollViewContent}
//         showsVerticalScrollIndicator={false}
//         refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
//       >
//         {filteredOrders.map(renderOrderCard)}
//       </ScrollView>
//     </SafeAreaView>
//   )
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F5F5F5",
//   },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//     backgroundColor: "white",
//     elevation: 2,
//   },
//   backButton: {
//     marginRight: 12,
//     padding: 6,
//     borderRadius: 8,
//     backgroundColor: "rgba(255,255,255,0.1)",
//   },
//   headerTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "black",
//   },
//   tabSection: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     paddingVertical: 10,
//     backgroundColor: "white",
//     elevation: 2,
//   },
//   tabButton: {
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 5,
//   },
//   selectedTab: {
//     backgroundColor: "#f97316",
//   },
//   tabButtonText: {
//     color: "black",
//     fontWeight: "bold",
//   },
//   scrollViewContent: {
//     paddingHorizontal: 15,
//     paddingTop: 15,
//   },
//   orderCard: {
//     flexDirection: "row",
//     backgroundColor: "white",
//     borderRadius: 10,
//     padding: 15,
//     marginBottom: 15,
//     elevation: 3,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//   },
//   orderLeftSection: {
//     flex: 1,
//   },
//   orderIdText: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "black",
//   },
//   orderDateText: {
//     fontSize: 14,
//     color: "gray",
//   },
//   orderMiddleSection: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   orderStatusText: {
//     fontSize: 14,
//     marginTop: 5,
//     textTransform: "capitalize",
//   },
//   orderRightSection: {
//     flex: 1,
//     alignItems: "flex-end",
//   },
//   orderPriceText: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "black",
//   },
//   orderItemsText: {
//     fontSize: 14,
//     color: "gray",
//   },
//   detailsButton: {
//     backgroundColor: "#f97316",
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     borderRadius: 5,
//     marginTop: 10,
//   },
//   detailsButtonText: {
//     color: "white",
//     fontSize: 12,
//     fontWeight: "bold",
//   },
// })

// export default Orders








































import { useEffect, useState, useCallback } from "react"
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, RefreshControl } from "react-native"
import { ChevronLeft, Package, CreditCard, Truck, CheckCircle, ChevronRight, ChevronLeft as ChevronLeftIcon } from "lucide-react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"
import api from "../utils/api"

const Orders = ({ navigation }) => {
  const [orders, setOrders] = useState([])
  const [filteredOrders, setFilteredOrders] = useState([])
  const [refreshing, setRefreshing] = useState(false)
  const [selectedTab, setSelectedTab] = useState("All") // Default to show all orders
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(5) // Number of orders per page

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending Payment":
        return "#FFA500" // Orange
      case "Shipped":
        return "#1E90FF" // Dodger Blue
      case "Delivered":
        return "#2E8B57" // Sea Green
      default:
        return "#808080" // Gray
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "Pending Payment":
        return <CreditCard color={getStatusColor(status)} size={24} />
      case "Shipped":
        return <Truck color={getStatusColor(status)} size={24} />
      case "Delivered":
        return <CheckCircle color={getStatusColor(status)} size={24} />
      default:
        return <Package color="#808080" size={24} />
    }
  }

  const fetchOrders = async () => {
    try {
      const token = await AsyncStorage.getItem("Token")
      const user = await AsyncStorage.getItem("UserId")
      console.log("user id.............", user)
      const response = await api.get(`/order/getOrderByUser/${user}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      console.log("order response......................", response)
      if (response.status === 200) {
        setOrders(response.data)
        setFilteredOrders(response.data) // Initially set all orders
        setCurrentPage(1) // Reset to first page when orders are fetched
      }
    } catch (error) {
      console.log(error)
    }
  }

  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    await fetchOrders()
    setRefreshing(false)
  }, [])

  const filterOrdersByStatus = (status) => {
    if (status === "All") {
      setFilteredOrders(orders)
    } else {
      setFilteredOrders(orders.filter((order) => order.status === status))
    }
    setCurrentPage(1) // Reset to first page when filter changes
  }

  // Calculate pagination values
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentOrders = filteredOrders.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage)

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber)

  // Generate page numbers for pagination
  const pageNumbers = []
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i)
  }

  // Limit the number of visible page buttons
  const maxVisiblePages = 5
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)
  
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1)
  }

  const visiblePageNumbers = pageNumbers.slice(startPage - 1, endPage)

  useEffect(() => {
    fetchOrders()
  }, [])

  useEffect(() => {
    filterOrdersByStatus(selectedTab) // Filter orders based on selected tab
  }, [selectedTab, orders])

  const renderOrderCard = (order) => (
    <View key={order?._id} style={styles.orderCard}>
      <View style={styles.orderLeftSection}>
        <Text style={styles.orderIdText}>ORD-{order?._id.slice(-5).toUpperCase()}</Text>
        <Text style={styles.orderDateText}>{order?.orderDate.split("T")[0]}</Text>
      </View>

      <View style={styles.orderMiddleSection}>
        {getStatusIcon(order?.status)}
        <Text style={[styles.orderStatusText, { color: getStatusColor(order?.status) }]}>
          {order?.status.charAt(0).toUpperCase() + order?.status.slice(1)}
        </Text>
      </View>

      <View style={styles.orderRightSection}>
        <Text style={styles.orderPriceText}>₹{order?.price?.toFixed(2)}</Text>
        <Text style={styles.orderItemsText}>{order?.items?.length} Items</Text>
        <TouchableOpacity
          style={styles.detailsButton}
          onPress={() => navigation.navigate("OrderDetails", { orderId: order._id })}
        >
          <Text style={styles.detailsButtonText}>View Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  )

  const renderTabSection = () => (
    <View style={styles.tabSection}>
      <TouchableOpacity
        style={[styles.tabButton, selectedTab === "All" && styles.selectedTab]}
        onPress={() => setSelectedTab("All")}
      >
        <Text style={styles.tabButtonText}>All</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tabButton, selectedTab === "Pending Payment" && styles.selectedTab]}
        onPress={() => setSelectedTab("Pending Payment")}
      >
        <Text style={styles.tabButtonText}>Pending</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tabButton, selectedTab === "Shipped" && styles.selectedTab]}
        onPress={() => setSelectedTab("Shipped")}
      >
        <Text style={styles.tabButtonText}>Shipped</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tabButton, selectedTab === "Delivered" && styles.selectedTab]}
        onPress={() => setSelectedTab("Delivered")}
      >
        <Text style={styles.tabButtonText}>Delivered</Text>
      </TouchableOpacity>
    </View>
  )

  const renderPagination = () => {
    if (totalPages <= 1) return null
    
    return (
      <View style={styles.paginationContainer}>
        <TouchableOpacity 
          style={[styles.paginationButton, currentPage === 1 && styles.paginationButtonDisabled]}
          onPress={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <ChevronLeftIcon color={currentPage === 1 ? "#ccc" : "#f97316"} size={20} />
        </TouchableOpacity>
        
        {startPage > 1 && (
          <>
            <TouchableOpacity 
              style={[styles.paginationButton, 1 === currentPage && styles.paginationButtonActive]}
              onPress={() => paginate(1)}
            >
              <Text style={[styles.paginationText, 1 === currentPage && styles.paginationTextActive]}>1</Text>
            </TouchableOpacity>
            {startPage > 2 && <Text style={styles.paginationEllipsis}>...</Text>}
          </>
        )}
        
        {visiblePageNumbers.map(number => (
          <TouchableOpacity 
            key={number}
            style={[styles.paginationButton, number === currentPage && styles.paginationButtonActive]}
            onPress={() => paginate(number)}
          >
            <Text style={[styles.paginationText, number === currentPage && styles.paginationTextActive]}>{number}</Text>
          </TouchableOpacity>
        ))}
        
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <Text style={styles.paginationEllipsis}>...</Text>}
            <TouchableOpacity 
              style={[styles.paginationButton, totalPages === currentPage && styles.paginationButtonActive]}
              onPress={() => paginate(totalPages)}
            >
              <Text style={[styles.paginationText, totalPages === currentPage && styles.paginationTextActive]}>{totalPages}</Text>
            </TouchableOpacity>
          </>
        )}
        
        <TouchableOpacity 
          style={[styles.paginationButton, currentPage === totalPages && styles.paginationButtonDisabled]}
          onPress={() => paginate(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <ChevronRight color={currentPage === totalPages ? "#ccc" : "#f97316"} size={20} />
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft color="black" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders</Text>
      </View>

      {/* Tab Section */}
      {renderTabSection()}

      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {currentOrders.map(renderOrderCard)}
        
        {filteredOrders.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No orders found</Text>
          </View>
        )}
      </ScrollView>
      
      {/* Pagination Section */}
      {renderPagination()}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "white",
    elevation: 2,
  },
  backButton: {
    marginRight: 12,
    padding: 6,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "black",
  },
  tabSection: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    backgroundColor: "white",
    elevation: 2,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  selectedTab: {
    backgroundColor: "#f97316",
  },
  tabButtonText: {
    color: "black",
    fontWeight: "bold",
  },
  scrollViewContent: {
    paddingHorizontal: 15,
    paddingTop: 15,
    flexGrow: 1,
  },
  orderCard: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  orderLeftSection: {
    flex: 1,
  },
  orderIdText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
  },
  orderDateText: {
    fontSize: 14,
    color: "gray",
  },
  orderMiddleSection: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  orderStatusText: {
    fontSize: 14,
    marginTop: 5,
    textTransform: "capitalize",
    width: "100%",
    textAlign: "center",
  },
  orderRightSection: {
    flex: 1,
    alignItems: "flex-end",
  },
  orderPriceText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
  },
  orderItemsText: {
    fontSize: 14,
    color: "gray",
  },
  detailsButton: {
    backgroundColor: "#f97316",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginTop: 10,
  },
  detailsButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 15,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  paginationButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 4,
  },
  paginationButtonActive: {
    backgroundColor: "#f97316",
  },
  paginationButtonDisabled: {
    opacity: 0.5,
  },
  paginationText: {
    fontSize: 14,
    color: "#333",
  },
  paginationTextActive: {
    color: "white",
    fontWeight: "bold",
  },
  paginationEllipsis: {
    fontSize: 14,
    color: "#333",
    marginHorizontal: 4,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  emptyStateText: {
    fontSize: 16,
    color: "gray",
  },
})

export default Orders