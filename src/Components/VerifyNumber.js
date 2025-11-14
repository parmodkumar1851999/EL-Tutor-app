import {useRef, useState} from 'react';
import {
  ScrollView,
  TouchableOpacity,
  Text,
  View,
  Dimensions,
  Image,
  TextInput,
  Keyboard,
  ActivityIndicator,
} from 'react-native';
import Modal from 'react-native-modal';
import {APIRequest, ApiUrl, StudentApiUrl} from '../apiConfig/apiurl';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {useDispatch} from 'react-redux';
import {setLogin} from '../Redux/LoginSlice/LoginSlice';
import {ToastModel} from './ToastModel';
import {setStudentLogin} from '../Redux/studentLoginSlice/studentLoginSlice';
import {hp, wp} from '../constants/Responsive';
import Loader from '../apiConfig/Loader';
// import { useSelector } from "react-redux";
// import { apiMethod, apiRoutes, apimethods } from "../apiConfig/apiurl";

const {height, width} = Dimensions.get('window');

const VarifyNumber = ({visible, onClose, email, navigation}) => {
  const dispatch = useDispatch();
  const [otp, setOtp] = useState(['', '', '', '']);
  const otpInputRefs = useRef([]);
  // const Color = useSelector(state => state.Theme.Color)

  const [loading, setloading] = useState(false);

  const handleOtpChange = (index, value) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== '' && index < otpInputRefs.current.length - 1) {
      otpInputRefs.current[index + 1].focus();
    }

    const filteredArray = newOtp.filter(item => item !== '');
    if (filteredArray.length === 4) {
      const newOtpp = newOtp.join('');
      submitOtp(newOtpp);
      Keyboard.dismiss();
    }
  };

  {
    /* <Text onPress={(()=>  setVerifyEmail(true))}>pamromd </Text> */
  }
  const submitOtp = async id => {
    setloading(true);

    let config = {
      url: `${StudentApiUrl.verifyAccount}`,
      method: 'post',
      body: {
        email: email,
        OTP: id,
      },
    };
    setloading(true);
    // console.log("successsuccess", config);
    APIRequest(
      config,
      res => {
        console.log('responseToken++++++++', res?.token);
        AsyncStorage.setItem('studentToken', res?.token).catch(err =>
          console.log(err),
        );
        dispatch(setStudentLogin(true));
        // AsyncStorage.setItem('studentToken', true).catch(err => console.log(err));
        ToastModel({type: 'success', text2: res?.message});

        navigation.navigate('S_Homes');
        onClose();
        setOtp(['', '', '', '']);
        setloading(false);
      },
      err => {
        // console.log(err.message, '---err');
        setloading(false);
        if (err?.message) {
          ToastModel({type: 'error', text2: err?.message});
        }
      },
    );
  };

  const handleKeyPress = (index, key) => {
    if (key === 'Backspace') {
      const newOtp = [...otp];
      if (otp[index] === '' && index > 0) {
        otpInputRefs.current[index - 1].focus();
        newOtp[index - 1] = '';
        setOtp(newOtp);
      } else {
        newOtp[index] = '';
        setOtp(newOtp);
      }
      // setOTP1(newOtp.join(''));
    }
  };

  const onSendCodePress = async () => {
    if (email) {
      console.log('success');
      // return ;
      Loader.isLoading(true);
      let config = {
        url: `${StudentApiUrl.forgetPassword}`,
        method: 'post',
        body: {
          email: email,
        },
      };
      Loader.isLoading(true);
      console.log('successsuccess', config);
      APIRequest(
        config,
        res => {
          console.log('---res+++++++++', res);
          ToastModel({type: 'success', text2: res?.message});
          //   navigation.navigate("S_ResetPassword",{email:emailId})
          Loader.isLoading(false);
        },
        err => {
          console.log(err.message, '---err');
          Loader.isLoading(false);
          if (err?.message) {
            ToastModel({type: 'error', text2: err?.message});
          }
        },
      );
    }
  };

  return (
    <>
      <Modal
        isVisible={visible}
        animationIn="slideInUp"
        animationInTiming={600}
        animationOut="slideOutDown"
        animationOutTiming={700}
        style={{marginLeft: 0, marginBottom: 0, width: '100%'}}
        backdropOpacity={0.5}
        // onBackButtonPress={() => onClose()}
        // onBackdropPress={() => onClose()}
      >
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            left: 0,
            maxHeight: 500,
            width: width,
            height: height / 2,
            backgroundColor: '#FFF',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            paddingHorizontal: 20,
            paddingVertical: 10,
            elevation: 5,
          }}>
          <TouchableOpacity
            onPress={onClose}
            style={{
              alignSelf: 'center',
              height: 5,
              width: 100,
              borderRadius: 10,
              backgroundColor: '#000',
            }}
            activeOpacity={1}></TouchableOpacity>
          <View style={{flex: 1, alignItems: 'center', marginVertical: 20}}>
            <Text
              style={{
                fontSize: 30,
                textAlign: 'center',
                fontWeight: 'bold',
                color: '#000',
              }}>
              Verify Email
            </Text>
            <Text
              style={{
                fontSize: 12,
                textAlign: 'center',
                color: '#000',
                marginHorizontal: 20,
                marginTop: 5,
              }}>
              Code has been send to {email}.
            </Text>
            <Text
              style={{
                fontSize: 12,
                textAlign: 'center',
                color: '#000',
                marginHorizontal: 20,
              }}>
              Enter the code to verify your account.
            </Text>
            <Text
              style={{
                fontSize: 12,
                textAlign: 'center',
                color: '#000',
                marginHorizontal: 20,
                marginTop: 10,
              }}>
              Enter Code
            </Text>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginTop: 10,
                marginHorizontal: 10,
              }}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  style={{
                    color: '#000',
                    width: 45,
                    backgroundColor: '#D3D3D3',
                    height: 45,
                    borderRadius: 5,
                    borderColor: '#D3D3D3',
                    borderWidth: 1,
                    marginHorizontal: 5,
                    textAlign: 'center',
                    fontSize: 20,
                  }}
                  // onChangeText={(text) => handleOtpChange(index, text)}
                  // value={digit}
                  // maxLength={1}
                  // keyboardType="numeric"
                  // ref={(ref) => otpInputRefs.current[index] = ref}
                  onChangeText={text => handleOtpChange(index, text)}
                  value={digit}
                  maxLength={1}
                  keyboardType="numeric"
                  ref={ref => (otpInputRefs.current[index] = ref)}
                  onKeyPress={({nativeEvent: {key}}) =>
                    handleKeyPress(index, key)
                  }
                />
              ))}
            </View>

            <Text
              style={{
                fontSize: hp(1.8),
                color: 'blue',
                textDecorationLine: 'underline',
                fontWeight: '500',
                textAlign: 'right',
                width: '67%',
                padding: wp(1),
              }}
              onPress={() => onSendCodePress()}>
              Resent Otp
            </Text>
            <TouchableOpacity
              style={{
                alignSelf: 'center',
                marginTop: hp(5.5),
                marginHorizontal: 20,
                borderRadius: 10,
                padding: 7,
                width: '80%',
                borderWidth: 1,
                borderColor: '#000',
                justifyContent: 'center',
              }}
              // onPress={() => submitOtp()}
            >
              {loading ? (
                <ActivityIndicator size="large" color={'#000'} />
              ) : (
                <Text
                  style={{
                    color: '#000',
                    textAlign: 'center',
                    fontSize: 20,
                    fontWeight: '500',
                  }}>
                  Verify Email
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};
export default VarifyNumber;
