import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import WrapperContainer from '../../../Components/WrapperContainer';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
  width,
} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import imagePath from '../../../constants/imagePath';
import {FontFamily} from '../../../styles/fontFamily';
import {hp, wp} from '../../../constants/Responsive';
const OnBoarding1 = ({navigation}) => {
  return (
    <WrapperContainer containerStyle={{marginHorizontal: wp(0), backgroundColor: 'white',paddingHorizontal:wp(4)}}>
      <View
        style={{flex: 1, marginHorizontal: wp(-3), backgroundColor: 'white'}}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate('ChooseRole')}>
          <Text style={styles.skip}>Skip</Text>
        </TouchableOpacity>
        <View style={styles.imgContainer}>
          <Image source={imagePath.banner1} style={styles.bannerStyle} />
          <View style={[styles.dotView, {marginTop: hp(-2),marginLeft:wp(-3)}]}>
            <View style={styles.viewStyle}></View>
            <View style={styles.dotStyle}></View>
            <View style={styles.dotStyle}></View>
          </View>
        </View>
        <View style={[styles.descContainer, {marginTop: hp(-2)}]}>
          <Text style={styles.title}>Welcome to the TeachEase!</Text>
          <Text style={styles.description}>
            Your journey to finding eager students and earning extra income
            starts here. Let's get you set up.
          </Text>
        </View>
        </View>
        <TouchableOpacity
          style={[{position:'relative',bottom:hp(4),width:'100%'}]}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('OnBoarding2')}>
          <Image source={imagePath.sideArrow} style={styles.arrowImg} />
        </TouchableOpacity>
     
    </WrapperContainer>
  );
};
export default OnBoarding1;
const styles = StyleSheet.create({
  skip: {
    marginTop: moderateScaleVertical(16),
    position: 'absolute',
    right: moderateScale(10),
    fontSize: textScale(20),
    color: colors.black,
    fontFamily: FontFamily.regular,
  },
  bannerStyle: {
    height: '100%',
    width: '100%',
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  imgContainer: {
    marginTop: moderateScaleVertical(220),
    height: '30%',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: moderateScale(20),
  },
  dotView: {
    flexDirection: 'row',
    width: width,
    justifyContent: 'center',
    alignItems: 'center',
    gap: moderateScale(5),
  },
  viewStyle: {
    height: moderateScale(7),
    width: moderateScale(28),
    borderRadius: moderateScale(5),
    backgroundColor: colors.greenColor,
  },
  dotStyle: {
    height: moderateScale(7),
    width: moderateScale(7),
    borderRadius: moderateScale(3.5),
    backgroundColor: colors.grayColor,
  },
  descContainer: {
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: moderateScale(20),
    position: 'absolute',
    top: moderateScale(480),
  },
  title: {
    fontSize: textScale(20),
    color: colors.black,
    fontWeight: 'bold',
    fontFamily: FontFamily.regular,
  },
  description: {
    marginTop: moderateScaleVertical(10),
    fontSize: textScale(14),
    fontWeight: '400',
    color: '#000',
    width: '70%',
    alignSelf: 'center',
    textAlign: 'center',
    fontFamily: FontFamily.regular,
  },
  arrowBtn: {
    position: 'absolute',
    alignSelf: 'flex-end',
    height: moderateScale(30),
    width: moderateScale(30),
    bottom: hp(5),
    right: wp(3),
  },
  arrowImg: {
    height: hp(7.5),
    width: hp(7.5),
    resizeMode: 'contain',
    alignSelf: 'flex-end',
  },
});
