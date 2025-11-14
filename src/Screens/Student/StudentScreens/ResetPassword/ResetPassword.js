import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import WrapperContainer from '../../../../Components/WrapperContainer';
import imagePath from '../../../../constants/imagePath';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import colors from '../../../../styles/colors';
import TextInputComp from '../../../../Components/TextInputComp';
import ButtonComp from '../../../../Components/ButtonComp';
import { APIRequest, StudentApiUrl } from '../../../../apiConfig/apiurl';
import Loader from '../../../../apiConfig/Loader';
import { ToastModel } from '../../../../Components/ToastModel';

const ResetPassword = ({ navigation, route }) => {
  const email = route?.params?.email;

  // console.log("email+++++++++++",email);


  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [showIcon, setShowIcon] = useState(true);
  const [cpassword, setCPassword] = useState('');
  const [cpasswordError, setCPasswordError] = useState('');
  const [showIcon1, setShowIcon1] = useState(true);

  const isPasswordValid = password => {
    return password.length >= 6;
  };

  const handleRegistration = () => {
    setOtpError('');
    setPasswordError('');
    setCPasswordError('');

    let isValid = true;

    if (otp === '') {
      setOtpError('Please enter valid Otp.');
      isValid = false;
    }
    if (password === '') {
      setPasswordError('Please enter new password.');
      isValid = false;
    }

    if (!isPasswordValid(password)) {
      setPasswordError('Password must be at least 6 characters long.');
      isValid = false;
    }

    if (cpassword === '') {
      setCPasswordError('Please enter confirm password.');
      isValid = false;
    }

    if (password !== cpassword) {
      setCPasswordError('Password and confirm password do not match.');
      isValid = false;
    }

    if (isValid) {
      const registrationResult = { success: true };
      return registrationResult;
    } else {
      return { success: false };
    }
  };

  const onSubmit = async () => {
    const registrationResult = handleRegistration();
    if (registrationResult.success) {
      console.log('success');

      // return;
      Loader.isLoading(true);
      let config = {
        url: `${StudentApiUrl.resetPassword}`,
        method: 'post',
        body: {
          email: email,
          OTP: otp,
          password: cpassword,
        },
      };
      Loader.isLoading(true);
      console.log('config+++++++++', config);
      APIRequest(
        config,
        res => {
          console.log("response++++++++++++", res);
          ToastModel({ type: 'success', text2: res?.message });
          navigation.navigate('S_Login');
          Loader.isLoading(false);
        },
        err => {
          console.log(err.message, '---err');
          Loader.isLoading(false);
          if (err?.message) {
            ToastModel({ type: 'error', text2: err?.message });
          }
        },
      );
    }
  };

  return (
    <WrapperContainer>
      <TouchableOpacity
        style={{ marginTop: moderateScale(40) }}
        activeOpacity={0.7}
        onPress={() => navigation.goBack()}>
        <Image
          source={imagePath.leftArrow}
          resizeMode="contain"
          style={styles.arrowImg}
        />
      </TouchableOpacity>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            marginTop: moderateScaleVertical(80),
            width: '95%',
            alignSelf: 'center',
          }}>
          <Text style={styles.loginTitle}>Reset Password</Text>
          <View
            style={{
              width: '87%',
              alignSelf: 'center',
              marginTop: 10,
            }}>
            <Text style={styles.subTitle}>
              Please enter and confirm your new password. You will need to login
              after you reset
            </Text>
          </View>

          <View
            style={{
              marginVertical: moderateScaleVertical(25),
              gap: moderateScale(5),
            }}>
            <Text style={{ fontSize: textScale(16), color: colors.black }}>
              OTP
            </Text>
            <TextInputComp
              value={otp}
              placeholder={'Enter OTP'}
              onChangeText={value => setOtp(value)}
              placeholderTextColor={colors.grayColor}
            />
            {otpError !== '' && (
              <Text style={{ color: 'red', marginTop: moderateScaleVertical(-10) }}>
                {otpError}
              </Text>
            )}
            <Text style={{ fontSize: textScale(16) }}>Password</Text>
            <TextInputComp
              value={password}
              placeholder={'Enter your password'}
              onChangeText={value => setPassword(value)}
              placeholderTextColor={colors.grayColor}
              isShowIcon={true}
              secureTextEntry={showIcon}
              onClickShow={() => setShowIcon(!showIcon)}
            />
            {passwordError !== '' && (
              <Text style={{ color: 'red', marginTop: moderateScaleVertical(-10) }}>
                {passwordError}
              </Text>
            )}

            <Text style={{ fontSize: textScale(16) }}>Confirm Password</Text>
            <TextInputComp
              value={cpassword}
              placeholder={'Enter your password'}
              onChangeText={value => setCPassword(value)}
              placeholderTextColor={colors.grayColor}
              isShowIcon={true}
              secureTextEntry={showIcon1}
              onClickShow={() => setShowIcon1(!showIcon1)}
            />
            {cpasswordError !== '' && (
              <Text style={{ color: 'red', marginTop: moderateScaleVertical(-10) }}>
                {cpasswordError}
              </Text>
            )}
            <View style={{ marginTop: moderateScaleVertical(100) }}>
              <ButtonComp btnText="Submit" onPress={() => onSubmit()} />
            </View>
          </View>
        </View>
      </ScrollView>
    </WrapperContainer>
  );
};

export default ResetPassword;

const styles = StyleSheet.create({
  arrowImg: {
    height: moderateScale(32),
    width: moderateScale(32),
  },
  loginTitle: {
    fontSize: textScale(36),
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.black,
  },

  subTitle: {
    fontSize: textScale(14),
    fontWeight: '400',
    textAlign: 'center',
    color: '#353434',
  },
});
