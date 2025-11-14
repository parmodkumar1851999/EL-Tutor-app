import React, {useEffect} from 'react';

import {SafeAreaProvider} from 'react-native-safe-area-context';


import {Provider} from 'react-redux';

import Routes from './src/Routes/Routes';
import {store} from './src/Redux/Store';
import Toast from 'react-native-toast-message';
import AppLoader from './src/Components/AppLoader';
import Loader from './src/apiConfig/Loader';

// import { requestUserPermission } from './src/utils/notificationServices';

const App = () => {
  // useEffect(() => {
  //   console.log("I Only run once (When the component gets mounted)")
  //   // createChannel()
  //   requestUserPermission()

  // }, []);

  return (
    <SafeAreaProvider>
      <Provider store={store}>
      <AppLoader ref={(e) => Loader.setLoader(e)} />
        <Routes />
        <Toast />
      </Provider>
    </SafeAreaProvider>
  );
};

export default App;
