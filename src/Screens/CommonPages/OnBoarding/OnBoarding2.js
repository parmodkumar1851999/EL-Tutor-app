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
const OnBoarding2 = ({navigation}) => {
  return (
    <WrapperContainer>
      <View
        style={{flex: 1, marginHorizontal: wp(-3), backgroundColor: 'white'}}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate('ChooseRole')}>
          <Text style={styles.skip}>Skip</Text>
        </TouchableOpacity>
        <View style={[styles.imgContainer, {position: 'relative'}]}>
          <Image
            source={imagePath.banner2}
            style={[styles.bannerStyle, {marginBottom: hp(2)}]}
          />
          <View style={[styles.dotView, {marginVertical: hp(10)}]}>
            <View style={styles.dotStyle}></View>
            <View style={styles.viewStyle}></View>
            <View style={styles.dotStyle}></View>
          </View>
        </View>
        <View style={[styles.descContainer, {marginTop: hp(-5)}]}>
          <Text style={styles.title}>Customize Your Learning Preferences</Text>
          <Text style={[styles.description]}>
            Select the subjects you want to learn and your preferred languages.
            This will help us find the best teachers for you.
          </Text>
        </View>
        <View style={[styles.btnView,{alignItems:'center', marginTop:hp(-4),}]}>
          <TouchableOpacity
            style={[
              styles.textBtn,
              {marginLeft: wp(3), position: 'relative',},
            ]}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}>
            <Text style={styles.btnText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.arrowBtn,

              {marginRight: wp(3), position: 'relative',},
            ]}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('OnBoarding3')}>
            <Image source={imagePath.sideArrow} style={styles.arrowImg} />
          </TouchableOpacity>
        </View>
      </View>
    </WrapperContainer>
  );
};

export default OnBoarding2;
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
    marginTop: moderateScale(20),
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
    alignSelf: 'center',
    textAlign: 'center',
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

  btnView: {
    width: '100%',
    flexDirection: 'row',
    position: 'absolute',
    justifyContent: 'space-between',
    top: moderateScale(690),
  },
  arrowImg: {
    height: hp(7.5),
    width: hp(7.5),
    resizeMode: 'contain',
    alignSelf: 'flex-end',
  },
  textBtn: {
    borderWidth: moderateScale(2),
    borderColor: colors.greenColor,
    height: moderateScale(40),
    width: moderateScale(90),
    borderRadius: moderateScale(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    fontWeight: '400',
    color: colors.greenColor,
    alignSelf: 'center',
    textAlign: 'center',
    fontFamily: FontFamily.regular,
  },
});
