import 'react-native-gesture-handler';
import 'react-native-reanimated';
import React from 'react';
import {SafeAreaView, StyleSheet, Platform} from 'react-native';
import BottomTabs from './app/navigation/BottomTabs';
import {Provider} from 'react-redux';
import store from './app/redux/store';

const App = () => {
  return (
    <Provider store={store}>
      <SafeAreaView style={styles.container}>
        <BottomTabs />
      </SafeAreaView>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
