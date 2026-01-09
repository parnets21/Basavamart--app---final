// Safe navigation utility to prevent navigation errors
export const safeGoBack = (navigation, fallbackScreen = 'Account') => {
  try {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate(fallbackScreen);
    }
  } catch (error) {
    console.log('Navigation error:', error);
    navigation.navigate(fallbackScreen);
  }
};

export const safeNavigate = (navigation, screenName, params = {}) => {
  try {
    navigation.navigate(screenName, params);
  } catch (error) {
    console.log('Navigation error:', error);
    // Fallback to a safe screen
    navigation.navigate('Account');
  }
};
