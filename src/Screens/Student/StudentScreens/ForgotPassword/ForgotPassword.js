import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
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
import {ToastModel} from '../../../../Components/ToastModel';
import Loader from '../../../../apiConfig/Loader';
import {APIRequest, StudentApiUrl} from '../../../../apiConfig/apiurl';
import {wp} from '../../../../constants/Responsive';

const ForgotPassword = ({navigation}) => {
  const [emailId, setEmailId] = useState('');
  const [emailIdError, setEmailIdError] = useState('');

  const isEmailValid = emailAddress => {
    const email =
      /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;
    return email.test(emailAddress);
  };

  const handleRegistration = () => {
    setEmailIdError('');
    let isValid = true;

    if (emailId === '') {
      setEmailIdError('Please enter userId.');
      isValid = false;
    }
    if (!isEmailValid(emailId)) {
      setEmailIdError('Please enter a valid Email Address.');
      isValid = false;
    }

    if (isValid) {
      const registrationResult = {success: true};
      return registrationResult;
    } else {
      return {success: false};
    }
  };

  const onSendCodePress = async () => {
    const registrationResult = handleRegistration();
    if (registrationResult.success) {
      console.log('success');
      // return ;
      Loader.isLoading(true);
      let config = {
        url: `${StudentApiUrl.forgetPassword}`,
        method: 'post',
        body: {
          email: emailId,
        },
      };
      Loader.isLoading(true);
      APIRequest(
        config,
        res => {
          ToastModel({type: 'success', text2: res?.message});
          navigation.navigate('S_ResetPassword', {email: emailId});
          Loader.isLoading(false);
        },
        err => {
          Loader.isLoading(false);
          if (err?.message) {
            ToastModel({type: 'error', text2: err?.message});
          }
        },
      );
    }
  };

  return (
    <WrapperContainer
      containerStyle={{marginHorizontal: wp(0), paddingHorizontal: wp(2)}}>
      <TouchableOpacity
        style={{marginTop: moderateScale(40)}}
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
          <Text style={styles.loginTitle}>Forgot Password</Text>
          <View
            style={{
              width: '87%',
              alignSelf: 'center',
              marginTop: 10,
            }}>
            <Text style={styles.subTitle}>
              No worries! Enter your email address below and we will send you a
              code to reset password.
            </Text>
          </View>

          <View
            style={{
              marginVertical: moderateScaleVertical(25),
              gap: moderateScale(10),
            }}>
            <Text style={{fontSize: textScale(16)}}>E-mail</Text>
            <TextInputComp
              value={emailId}
              placeholder={'Enter your email'}
              onChangeText={value => setEmailId(value)}
              placeholderTextColor={colors.grayColor}
              inputStyle={{marginBottom: 1}}
            />
            {emailIdError !== '' && (
              <Text
                style={{color: 'red', marginTop: moderateScaleVertical(-8)}}>
                {emailIdError}
              </Text>
            )}
            <View style={{marginTop: moderateScaleVertical(250)}}>
              <ButtonComp
                btnText="Send Code"
                onPress={() => onSendCodePress()}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </WrapperContainer>
  );
};

export default ForgotPassword;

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
