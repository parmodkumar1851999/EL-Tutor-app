import {StyleSheet, Text, View, TextInput, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../styles/responsiveSize';
import { FontFamily } from '../styles/fontFamily';
import colors from '../styles/colors';
import imagePath from '../constants/imagePath';
import { wp } from '../constants/Responsive';

const TextInputComp = ({
  value = '',
  onChangeText,
  placeholder,
  placeholderTextColor = colors.whiteOpacity70,
  secureTextEntry,
  onPressSecure = () => {},
  inputStyle = {},
  textStyle = {},
  onClickShow,
  isShowIcon,
  maxLength,
  editable,
  keyboardType,
  onPress,
  onFocus,
  ...props
}) => {
  return (
    <View style={{...styles.inputStyle, ...inputStyle}}>
      <TextInput
        style={{
          ...styles.textStyle,
          ...textStyle,
          textAlign: 'left',
        }}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType?'phone-pad':'default'}
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor}
        secureTextEntry={secureTextEntry}
        maxLength={maxLength}
        editable={editable}
        onPress={onPress}
        onFocus={onFocus}
        {...props}
      />
      

      {isShowIcon && (
        <TouchableOpacity
          style={styles.touchstyle}
          onPress={() => onClickShow()}>
          {secureTextEntry ? (
         
            <Image
              style={styles.imageEstyle}
              source={imagePath.closeEye}
              resizeMode="contain"
            />
          ) : (
            <Image
            style={styles.imageEstyle}
            source={imagePath.openEye}
            resizeMode="contain"
          />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

export default TextInputComp;

const styles = StyleSheet.create({
  inputStyle: {
    height: moderateScale(46),
    borderRadius: moderateScale(8),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: moderateScale(10),
    backgroundColor: '#F6F4F4',
    borderWidth: moderateScale(1),
    borderColor: colors.black,
    padding:0,
    marginBottom: moderateScaleVertical(10),
  },
  textStyle: {
    fontSize: textScale(14),
    fontFamily: FontFamily.regular,
    flex: 1,
    color: colors.black,
  },
  imageEstyle: {
    alignContent: 'flex-end',
    width:wp(2.5),
    height:wp(2.5),
    color:colors.black,
    marginRight:wp(-1.5),
    padding:wp(3)
  },
 
  touchstyle: {
    // flex: 1,
    fontSize: 18,
    width: 50,
    paddingRight: 10,
    alignItems: 'flex-end',
  },
});
