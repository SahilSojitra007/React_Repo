/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {StyleSheet} from 'react-native';
import StackNavigation from './src/navigation/stack/StackNavigation';
import ContextProvider from './src/context/provider';
import {Provider} from 'react-redux';
import {store} from './src/redux/store';
import Toast from './src/components/toast';

function App(): React.JSX.Element {
  return (
 <GestureHandlerRootView style={{flex: 1}}>
      <StatusBar
        animated
        barStyle={'dark-content'}
        backgroundColor={colors.white}
      />
      <SafeAreaProvider>
        <Provider store={store}>
          <NavigationContainer>
            <ContextProvider>
              <QueryClientProvider client={queryClient}>
                <AuthLoading />
                <Toast />
              </QueryClientProvider>
            </ContextProvider>
          </NavigationContainer>
        </Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
