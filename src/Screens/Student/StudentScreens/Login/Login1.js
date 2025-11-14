import {
  Alert,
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
import {APIRequest, StudentApiUrl} from '../../../../apiConfig/apiurl';
import {ToastModel} from '../../../../Components/ToastModel';
import {setStudentLogin} from '../../../../Redux/studentLoginSlice/studentLoginSlice';
import {useDispatch} from 'react-redux';
import Loader from '../../../../apiConfig/Loader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {hp, wp} from '../../../../constants/Responsive';
import {Modal} from 'react-native-paper';
import { setLogin } from '../../../../Redux/LoginSlice/LoginSlice';
import RNRestart from 'react-native-restart';
import * as Keychain from 'react-native-keychain';


const Login1 = ({navigation}) => {
  const dispatch = useDispatch();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showIcon, setShowIcon] = useState(true);
  const [userIdError, setUserIdError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const isEmailValid = emailAddress => {
    const email =
      /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;
    return email.test(emailAddress);
  };
  const handleRegistration = () => {
    setUserIdError('');
    setPasswordError('');
    let isValid = true;
    if (userId === '') {
      setUserIdError('Please enter userId.');
      isValid = false;
    }
    if (!isEmailValid(userId)) {
      setUserIdError('Please enter a valid Email Address.');
      isValid = false;
    }
    if (password === '') {
      setPasswordError('Please enter password.');
      isValid = false;
    }
    if (isValid) {
      const registrationResult = {success: true};
      return registrationResult;
    } else {
      return {success: false};
    }
  };
  const onLogInPress = async () => {
    const registrationResult = handleRegistration();
    if (registrationResult.success) {
      console.log('success');
      // return ;
      Loader.isLoading(true);
      let config = {
        url: `${StudentApiUrl.login}`,
        method: 'post',
        body: {
          email: userId,
          password: password,
          role: 'Student',
        },
      };
      Loader.isLoading(true);
      // console.log('successsuccess', config);
      APIRequest(
        config,
        res => {
          // console.log(res, '---res');
          AsyncStorage.setItem('studentToken', res?.token).catch(err =>
            console.log(err),
          );
          dispatch(setStudentLogin(true));
          ToastModel({type: 'success', text2: res?.message});
          Loader.isLoading(false);
        },
        err => {
          // console.log(err.message, '---err');
          Loader.isLoading(false);
          if (err?.message) {
            ToastModel({type: 'error', text2: err?.message});
          }
        },
      );
    }
  };

  const [userMobileNo, setUserMobileNo] = useState('');
  const [passwordMobile, setPasswordMobile] = useState('');
  const [showIconMobile, setShowIconMobile] = useState(true);
  const [userIdErrorMobile, setUserIdErrorMobile] = useState('');
  const [passwordErrorMobile, setPasswordErrorMobile] = useState('');

  const handleRegistrationWithMobile = () => {
    setUserIdErrorMobile('');
    setPasswordErrorMobile('');
    let isValid = true;
    if (userMobileNo === '') {
      setUserIdErrorMobile('Please enter 10 Digit Mobile No .');
      isValid = false;
    }
    if (passwordMobile === '') {
      setPasswordErrorMobile('Please enter password.');
      isValid = false;
    }
    if (isValid) {
      const registrationResult = {success: true};
      return registrationResult;
    } else {
      return {success: false};
    }
  };
  const onLogInWithMobileNoPress = async () => {
    const registrationResult = handleRegistrationWithMobile();
    if (registrationResult.success) {
      // console.log('success');
      // return ;
      Loader.isLoading(true);
      pamrod = 'https://api.eltutor.in/api/auth/login/mobile';
      // https://api.eltutor.in/api/auth/
      let config = {
        url: pamrod,
        method: 'post',
        body: {
          mobile: userMobileNo,
          password: passwordMobile,
          role: 'Student',
        },
      };
      Loader.isLoading(true);
      // console.log('successsuccess', config);
      APIRequest(
        config,
        res => {
          console.log(res, '---res');
          AsyncStorage.setItem('studentToken', res?.token).catch(err =>
            console.log(err),
          );
          dispatch(setStudentLogin(true));
          ToastModel({type: 'success', text2: res?.message});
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

  const [modalVisibleAddressView, setModalVisibleAddressView] = useState(false);
  const toggleModalAddressView = item => {
    setModalVisibleAddressView(!modalVisibleAddressView);
  };
  // const showoBackAlert=()=>{
  //   // ToastModel({type: 'error', text2: `You Can't go Back`});
  //    Alert.alert('Alert ', 'You want to go Back ', [
  //         {
  //           text: 'Cancel',
  //           onPress: () => console.log('Cancel Pressed'),
  //           style: 'cancel',
  //         },
  //         {text: 'OK', onPress: () => console.log('OK Pressed')},
  //       ]);
  // }










  
  
  
const clearAppData = async () => {
  try {
    await AsyncStorage.clear();
    console.log('AsyncStorage cleared!');
  } catch (e) {
    console.error('Failed to clear app data.', e);
  }
};

const clearCache = async () => {
  try {
    const files = await RNFS.readDir(RNFS.CachesDirectoryPath);
    for (const file of files) {
      await RNFS.unlink(file.path);
    }
    console.log('Cache cleared!');
  } catch (e) {
    console.error('Error clearing cache:', e);
  }
};

const clearSecureStorage = async () => {
  try {
    await Keychain.resetGenericPassword();
    console.log('Keychain cleared!');
  } catch (e) {
    console.error('Error clearing keychain:', e);
  }
};

const showoBackAlert = () => {

  Alert.alert('Alert', 'You want to go Back?', [
    {
      text: 'Cancel',
      onPress: () => console.log('Cancel Pressed'),
      style: 'cancel',
    },
    {
      text: 'OK',
      onPress: async () => {
        try {
          await clearAppData();
          await clearCache();
          await clearSecureStorage();
          dispatch(setLogin(false));
          dispatch(setStudentLogin(false));
          RNRestart.Restart();
        } catch (err) {
          console.error('Reset failed', err);
        }
      },
    },
  ]);
};
    // const showoBackAlert = () => {
    //   // ToastModel({type: 'error', text2: `You Can't go Back`});
    //   Alert.alert('Alert ', 'You want to go Back ', [
    //     {
    //       text: 'Cancel',
    //       onPress: () => console.log('Cancel Pressed'),
    //       style: 'cancel',
    //     },
    //     {text: 'OK',  onPress: () => {
    //       AsyncStorage.removeItem('studentToken');
    //       AsyncStorage.removeItem('isStudent');
    //       dispatch(setLogin(false));
    //       dispatch(setStudentLogin(false));
    //       RNRestart.Restart();
    //     },},
    //   ]);
    // };
  return (
    <WrapperContainer
      containerStyle={{
        backgroundColor: 'white',
        paddingHorizontal: wp(5),
        marginHorizontal: wp(-3),
      }}>
      <TouchableOpacity
        style={{marginTop: hp(1)}}
        activeOpacity={0.7}
        // onPress={() => navigation.goBack()}
          // ChooseRole     screen Name First please understand then remove
          // onPress={() => navigation('ChooseRole')}
          onPress={() => showoBackAlert()}
        >
        <Image
          source={imagePath.leftArrow}
          resizeMode="contain"
          style={styles.arrowImg}
        />
      </TouchableOpacity>
      <ScrollView style={{}} showsVerticalScrollIndicator={false}>
        <View
          style={{
            marginTop: moderateScaleVertical(120),
            width: '95%',
            alignSelf: 'center',
          }}>
          <Text style={styles.loginTitle}>Login as Student</Text>
          <View
            style={{
              marginVertical: hp(2),
              gap: hp(1),
            }}>
            <Text
              style={{
                fontSize: textScale(16),
                color: 'black',
                paddingLeft: wp(1),
              }}>
              User ID ( Your Gmail ID)
            </Text>
            <TextInputComp
              value={userId}
              placeholder={'Enter your Gmail'}
              onChangeText={value => setUserId(value)}
              placeholderTextColor={colors.grayColor}
            />
            {userIdError !== '' && (
              <Text
                style={{color: 'red', marginTop: moderateScaleVertical(-20)}}>
                {userIdError}
              </Text>
            )}
            <Text
              style={{
                fontSize: textScale(16),
                color: 'black',
                paddingLeft: wp(1),
              }}>
              Password
            </Text>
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
              <Text
                style={{color: 'red', marginTop: moderateScaleVertical(-20)}}>
                {passwordError}
              </Text>
            )}
            <TouchableOpacity
              style={{width: '95%'}}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('S_ForgotPassword')}>
              <Text style={[styles.forgotPassText, {marginTop: hp(-1.5)}]}>
                Forgot Password
              </Text>
            </TouchableOpacity>
            <Text
              onPress={() => toggleModalAddressView()}
              style={[
                styles.forgotPassText,
                {marginTop: hp(-0.5), marginRight: wp(1)},
              ]}>
              Login With Mobile No
            </Text>

            <View style={{marginTop: moderateScaleVertical(20)}}>
              <ButtonComp btnText="Login" onPress={() => onLogInPress()} />
            </View>
          </View>
        </View>
        <View style={[styles.createAccStyle, {marginBottom: hp(5)}]}>
          <Text style={styles.textStyle}> Don’t have an account?</Text>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate('S_Signup1')}>
            <Text
              style={{
                ...styles.textStyle,
                fontWeight: '700',
                textDecorationLine: 'underline',
              }}>
              Create Account
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      {/* Model for Login With  Mobile No    */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisibleAddressView}
        style={{margin: 0}}
        onRequestClose={toggleModalAddressView}>
        <TouchableOpacity
          activeOpacity={1}
          //  onPress={toggleModalAddressView}
          style={[
            styles.modalOverlay,
            {
              backgroundColor: 'rgba(0, 0, 0, 1)',
              // backgroundColor:'white',
              height: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            },
          ]}>
          <View
            style={[
              styles.modalContent,
              {
                backgroundColor: 'white',
                width: '100%',
                alignSelf: 'center',
                padding: wp(4),
                borderRadius: wp(2),
                // maxHeight: hp(50),
                position: 'absolute',
                bottom: hp(0),
                borderTopLeftRadius: wp(8),
                borderTopRightRadius: wp(8),
              },
            ]}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text
                style={[
                  styles.loginTitle,
                  {marginBottom: hp(4), marginTop: hp(1)},
                ]}>
                Login as Student
              </Text>

              <View
                style={{
                  marginVertical: hp(2),
                  gap: hp(1),
                  width: '94%',
                  alignSelf: 'center',
                }}>
                <Text
                  style={{
                    fontSize: textScale(16),
                    color: 'black',
                    paddingLeft: wp(1),
                  }}>
                  User ID ( Your Mobile No)
                </Text>
                <TextInputComp
                  value={userMobileNo}
                  placeholder={'Enter your Mobile No'}
                  onChangeText={value => setUserMobileNo(value)}
                  placeholderTextColor={colors.grayColor}
                  keyboardType={true}
                  maxLength={10}
                />
                {userIdErrorMobile !== '' && (
                  <Text
                    style={{
                      color: 'red',
                      marginTop: moderateScaleVertical(-20),
                    }}>
                    {userIdErrorMobile}
                  </Text>
                )}
                <Text
                  style={{
                    fontSize: textScale(16),
                    color: 'black',
                    paddingLeft: wp(1),
                  }}>
                  Password
                </Text>
                <TextInputComp
                  value={setPasswordMobile}
                  placeholder={'Enter your password'}
                  onChangeText={value => setPasswordMobile(value)}
                  placeholderTextColor={colors.grayColor}
                  isShowIcon={true}
                  secureTextEntry={showIconMobile}
                  onClickShow={() => setShowIconMobile(!showIconMobile)}
                />
                {passwordErrorMobile !== '' && (
                  <Text
                    style={{
                      color: 'red',
                      marginTop: moderateScaleVertical(-20),
                    }}>
                    {passwordErrorMobile}
                  </Text>
                )}
                <TouchableOpacity
                  style={{width: '95%'}}
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('S_ForgotPassword')}>
                  <Text style={[styles.forgotPassText, {marginTop: hp(-1.5)}]}>
                    Forgot Password
                  </Text>
                </TouchableOpacity>
                <Text
                  onPress={() => toggleModalAddressView()}
                  style={[
                    styles.forgotPassText,
                    {marginTop: hp(-0.5), marginRight: wp(1)},
                  ]}>
                  Login With Gmail Id
                </Text>

                <View style={{marginTop: moderateScaleVertical(20)}}>
                  <ButtonComp
                    btnText="Login"
                    onPress={() => onLogInWithMobileNoPress()}
                  />
                </View>
              </View>
              <View style={[styles.createAccStyle, {marginBottom: hp(5)}]}>
                <Text style={styles.textStyle}> Don’t have an account?</Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('S_Signup1')}>
                  <Text
                    style={{
                      ...styles.textStyle,
                      fontWeight: '700',
                      textDecorationLine: 'underline',
                    }}>
                    Create Account
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={[styles.closeButton, {marginTop: hp(2)}]}
                onPress={toggleModalAddressView}>
                <Text
                  style={[
                    styles.buttonText,
                    {textAlign: 'center', fontSize: hp(2.5), color: 'red'},
                  ]}>
                  Close
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </WrapperContainer>
  );
};
export default Login1;
const styles = StyleSheet.create({
  arrowImg: {
    height: moderateScale(32),
    width: moderateScale(32),
  },
  loginTitle: {
    fontSize: textScale(30),
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.black,
  },
  tabView: {
    flexDirection: 'row',
    gap: 20,
    marginTop: moderateScaleVertical(20),
    marginLeft: moderateScale(10),
  },
  labelStyle: {
    fontSize: textScale(18),
    color: colors.black,
  },
  viewStyle: {
    height: moderateScale(5),
    width: moderateScale(63),
    borderRadius: moderateScale(5),
    backgroundColor: colors.greenColor,
  },
  forgotPassText: {
    textAlign: 'right',
    marginTop: moderateScaleVertical(-18),
    marginRight: moderateScale(-15),
    fontSize: textScale(14),
    color: '#3C9AFB',
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  createAccStyle: {
    flexDirection: 'row',
    gap: 5,
    alignSelf: 'center',
  },
  textStyle: {
    fontSize: textScale(16),
    color: colors.black,
  },
});
