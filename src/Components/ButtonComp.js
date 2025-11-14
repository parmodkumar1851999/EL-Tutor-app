import React from 'react';
import { Text, StyleSheet, TouchableOpacity ,Image} from 'react-native';
import { moderateScale, textScale } from '../styles/responsiveSize';
import colors from '../styles/colors';

import commonStyles, { hitSlopProp } from '../styles/commonStyles';

const ButtonComp = ({
  onPress = () => { },
  btnText = '',
  btnTextStyle = {},
  btnStyle = {},
  imageSource = null, // New prop for the image source
  imageStyle = {}, // New prop for customizing image style
  
}) => {
  return (
    <TouchableOpacity
      style={{ ...styles.btnStyle, ...btnStyle }}
      hitSlop={hitSlopProp}
      activeOpacity={0.8}
      onPress={onPress}
     >
        {imageSource && (
        <Image 
          source={imageSource} 
          style={{ ...styles.imageStyle, ...imageStyle }} 
          resizeMode='contain'
        />
      )}
      <Text style={{ ...styles.btnTextStyle, ...btnTextStyle }}
      >{btnText}</Text>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  btnStyle: {
    backgroundColor: colors.greenColor,
    height: moderateScale(40),
    width:moderateScale(221),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius:moderateScale(5),
    paddingHorizontal: moderateScale(8),
    alignSelf:"center",
    flexDirection: 'row',
  },
  btnTextStyle: {
    fontSize: textScale(18),
    color: colors.white,
    fontWeight: 'bold',
    letterSpacing: moderateScale(1),
  },
  imageStyle: {
    width: moderateScale(30),    // Default image width
    height: moderateScale(30),   // Default image height
    marginRight: moderateScale(8), // Space between image and text
    tintColor:colors.grayColor
  },
});
export default ButtonComp;
