import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import WrapperContainer from '../../Components/WrapperContainer';
import imagePath from '../../constants/imagePath';
import {height, moderateScale, textScale} from '../../styles/responsiveSize';
import colors from '../../styles/colors';
import {useSelector} from 'react-redux';
import HeaderComp from '../../Components/HeaderComp';


const Welcome = ({navigation}) => {
  const isStudent = useSelector(state => state.isStudent?.isStudent);
  // console.log('isStudent++++++++++++', isStudent);

  return (
    <WrapperContainer>
      <HeaderComp/>
      <View style={styles.container}>
        <Image
          source={imagePath.logo}
          style={styles.logoStyle}
          resizeMode="contain"
        />
        {isStudent ? (
          <TouchableOpacity
            style={styles.logInBtn}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('S_Login')}>
            <Text style={styles.logInText}>Login</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.logInBtn}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('T_Login')}>
            <Text style={styles.logInText}>Login</Text>
          </TouchableOpacity>
        )}

        <View style={styles.createAccStyle}>
          <Text style={styles.textStyle}> Don’t have an account?</Text>
          {isStudent ? (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('S_Signup1')}>
              <Text style={{...styles.textStyle, fontWeight: '700'}}>
                Signup
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('T_Signup1')}>
              <Text style={{...styles.textStyle, fontWeight: '700'}}>
                Signup
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </WrapperContainer>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    height: height,
    width: '90%',
    alignSelf: 'center',
    gap: moderateScale(40),
  },
  logoStyle: {
    height: moderateScale(50),
    alignSelf: 'center',
    marginTop: moderateScale(200),
  },
  logInBtn: {
    height: moderateScale(40),
    width: moderateScale(129),
    borderRadius: moderateScale(5),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.greenColor,
  },
  logInText: {
    fontSize: textScale(18),
    color: colors.white,
    fontWeight: 'bold',
    letterSpacing: moderateScale(1),
  },
  createAccStyle: {
    flexDirection: 'row',
    gap: 5,
    alignSelf: 'center',
  },
  textStyle: {
    fontSize: textScale(16),
    color: colors.black,
    // fontWeight:'400'
  },
});
