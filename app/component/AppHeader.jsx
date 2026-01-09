import React from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Example Icon library

const AppHeader = ({
  logoSrc = require('../assets/logo1.png'),
  onProfileClick,
  onLogoClick,
}) => {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image
        source={logoSrc}
        style={styles.logo}
        resizeMode="contain"
        onPress={onLogoClick}
      />

      {/* Profile Icon */}
      <TouchableOpacity
        onPress={onProfileClick}
        style={styles.profileIconContainer}>
        <Icon name="person" size={39} color="#6B7280" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 6,
    backgroundColor: 'white',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  logo: {
    height: 60,
    width: 120, // Adjust as needed
  },
  profileIconContainer: {
    padding: 6,
    borderRadius: 20,
    marginRight: 21,
  },
});

export default AppHeader;
