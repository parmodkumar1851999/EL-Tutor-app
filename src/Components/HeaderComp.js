import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {moderateScale, moderateScaleVertical, textScale} from '../styles/responsiveSize';
import imagePath from '../constants/imagePath';
import colors from '../styles/colors';
import {useNavigation} from '@react-navigation/native';

const HeaderComp = ({
  onPressLeft,
  leftText = '',
  isLeftImage = true,
  style = {},
  rightTextStyle = {},
  leftTextStyle = {},
  rightText = '',
  onPressRight = () => {},
  rightImage = null,
}) => {
  const navigation = useNavigation();

  return (
    <View style={{...styles.container, ...style}}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        {isLeftImage ? (
          <TouchableOpacity
            style={{marginRight: moderateScale(16)}}
            onPress={!!onPressLeft ? onPressLeft : () => navigation.goBack()}>
            <Image
              source={imagePath.ic_Back}
              resizeMode="contain"
              style={[
                styles.iconStyle,
                {
                  tintColor: colors.black,
                },
              ]}
            />
          </TouchableOpacity>
        ) : null}
        {!!leftText ? (
          <Text style={{...styles.textStyle, ...leftTextStyle}}>
            {leftText}
          </Text>
        ) : null}
      </View>
      {!!rightText ? (
        <TouchableOpacity onPress={onPressRight}>
          <Text style={{...styles.textStyle, ...rightTextStyle}}>
            {rightText}
          </Text>
        </TouchableOpacity>
      ) : null}
      {/* {!!rightImage ? (
        <TouchableOpacity onPress={onPressRight}>
          <Image
            source={rightImage}
            resizeMode="contain"
            style={[
              styles.chatIconStyle,
              {
                tintColor:colors.black,
              },
            ]}
          />
        </TouchableOpacity>
      ) : null} */}
    </View>
  );
};

export default HeaderComp;

const styles = StyleSheet.create({
  container: {
    marginTop:moderateScaleVertical(10),
    height: moderateScale(42),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(16),
    justifyContent: 'space-between',
  },
  iconStyle: {
    height: moderateScale(32),
    width: moderateScale(32),
    tintColor: colors.white,
  },
  chatIconStyle: {
    height: moderateScale(28),
    width: moderateScale(28),
    tintColor: colors.white,
  },
  textStyle: {
    fontSize: textScale(16),
    color:colors.black
  },
});
