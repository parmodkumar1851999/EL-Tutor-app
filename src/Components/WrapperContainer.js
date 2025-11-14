import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import colors from '../styles/colors';
import { moderateScale, moderateScaleVertical } from '../styles/responsiveSize';
import { wp } from '../constants/Responsive';
// import Loader from './AppLoader';

const WrapperContainer = ({
  children,
  isLoading,
  statusBarColor = colors.white,
  barStyle = "dark-content",
  containerStyle={}
}) => {
  const navigation = useNavigation()
  return (
    // <View style={{ flex: 1, backgroundColor: colors.white }}>
    <>
      <StatusBar backgroundColor={statusBarColor} barStyle={barStyle} />
      <SafeAreaView style={{...styles.containerStyle,...containerStyle}}>
        {children}
      </SafeAreaView>
      </>
      // {/* <Loader isLoading={isLoading} /> */}
    // </View>
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    backgroundColor:colors.themeColor,
     flex: 1,
    marginHorizontal: moderateScale(10)
  },
  // headerStyle: {
  //   alignItems: 'center',
  //   paddingHorizontal: 0,
  //   marginBottom: moderateScaleVertical(24)
  // }
});


export default WrapperContainer;
