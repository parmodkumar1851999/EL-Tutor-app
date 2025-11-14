import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  Linking,
} from 'react-native';
import React, {useState} from 'react';
import WrapperContainer from '../../../../Components/WrapperContainer';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import colors from '../../../../styles/colors';
import imagePath from '../../../../constants/imagePath';
import TextInputComp from '../../../../Components/TextInputComp';
import ButtonComp from '../../../../Components/ButtonComp';
import {useDispatch} from 'react-redux';
import moment from 'moment';
import {setStudentRegister} from '../../../../Redux/studentRegisterSlice/studentRegisterSlice';
import Modal from 'react-native-modal';
import HeaderComp from '../../../../Components/HeaderComp';
import DatePicker from 'react-native-date-picker';
import {hp, wp} from '../../../../constants/Responsive';
const Signup1 = ({navigation}) => {
  const [fullName, setFullName] = useState('');
  const [nameError, setnameError] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [fatherNameError, setFatherNameError] = useState('');
  const [motherName, setMotherName] = useState('');
  const [motherNameError, setMotherNameError] = useState('');
  const [DobError, setDobError] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailerror] = useState('');
  const [mobile, setMobile] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showIcon, setShowIcon] = useState(true);
  const [state, setState] = useState('');
  const [stateError, setStateError] = useState('');
  const [distric, setDistric] = useState('');
  const [districError, setDistricError] = useState('');
  const [locality, setLocality] = useState('');
  const [localityError, setLocalityError] = useState('');
  const [term, setTerm] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date());
  const [formattedDate, setFormattedDate] = useState('');
  const dispatch = useDispatch();
  const isEmailValid = emailAddress => {
    const email =
      /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;
    return email.test(emailAddress);
  };
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const declineHandle = () => {
    setTerm(false);
    setModalVisible(!isModalVisible);
  };
  const acceptHandle = () => {
    setTerm(true);
    setModalVisible(!isModalVisible);
  };
  const handleRegistration = () => {
    setnameError('');
    setFatherNameError('');
    setMotherNameError('');
    setDobError('');
    setMobileError('');
    setEmailerror('');
    setPasswordError('');
    setStateError('');
    setDistricError('');
    setLocalityError('');
    // setTermError('');
    let isValid = true;
    if (fullName === '') {
      setnameError('Please enter full name.');
      isValid = false;
    }
    if (fatherName === '') {
      setFatherNameError('Please enter father name.');
      isValid = false;
    }
    if (motherName === '') {
      setMotherNameError('Please enter mother name.');
      isValid = false;
    }
    if (formattedDate === '') {
      setDobError('Please enter DOB.');
      isValid = false;
    }
    if (!isEmailValid(email)) {
      setEmailerror('Please enter a valid Email Address.');
      isValid = false;
    }
    if (password === '') {
      setPasswordError('Please enter password.');
      isValid = false;
    }
    if (password.length < 6) {
      setPasswordError('Password length should be > 6 .');
      isValid = false;
    }
    if (mobile === '') {
      setMobileError('Please enter mobile number.');
      isValid = false;
    }
    if (mobile.length !== 10) {
      setMobileError('Mobile number should be 10 digit.');
      isValid = false;
    }
    if (state === '') {
      setStateError('Please enter state.');
      isValid = false;
    }
    if (distric === '') {
      setDistricError('Please enter distric.');
      isValid = false;
    }
    if (locality === '') {
      setLocalityError('Please enter locality.');
      isValid = false;
    }
    if (isValid) {
      const registrationResult = {success: true};
      return registrationResult;
    } else {
      return {success: false};
    }
  };
  const handleNext = () => {
    const registrationResult = handleRegistration();
    if (registrationResult.success) {
      console.log('success');
      dispatch(
        setStudentRegister({
          fullName,
          fatherName,
          motherName,
          dob: moment(formattedDate, 'DD-MM-YYYY').format('MM-DD-YYYY'),
          email,
          password,
          mobile,
          state,
          distric,
          locality,
        }),
      );
      navigation.navigate('S_Signup2');
    }
  };
  const handleDateChange = selectedDate => {
    setOpen(false);
    setDate(selectedDate);
    const formattedDate = moment(selectedDate).format('DD-MM-YYYY');
    setFormattedDate(formattedDate);
  };

  return (
    <WrapperContainer>
      <View
        style={{
          paddingHorizontal: wp(3),
          marginHorizontal: wp(-3),
          backgroundColor: 'white',
        }}>
        <View
          style={{
            marginTop: hp(1),
            flexDirection: 'row',
            width: '60%',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}>
            <Image
              source={imagePath.ic_Back}
              resizeMode="contain"
              style={styles.arrowImg}
            />
          </TouchableOpacity>
          <View style={styles.dotView}>
            <View style={styles.viewStyle}></View>
            <View style={styles.dotStyle}></View>
            <View style={styles.dotStyle}></View>
          </View>
        </View>
        <View style={{marginLeft: moderateScale(20)}}>
          <Text style={[styles.title, {color: colors.black}]}>Register</Text>
          <Text style={[styles.subTitle, {}]}>
            Enter your personal details here to get registered!{' '}
          </Text>
        </View>
        <ScrollView
          contentContainerStyle={{paddingBottom: hp(15)}}
          showsVerticalScrollIndicator={false}>
          <View style={styles.formContainer}>
            <View
              style={{
                marginTop: moderateScale(10),
                gap: moderateScale(2),
              }}>
              <Text style={{fontSize: textScale(16), color: colors.black}}>
                Full Name*
              </Text>
              <TextInputComp
                value={fullName}
                placeholder={'Riya Jain'}
                onChangeText={value => setFullName(value)}
                placeholderTextColor={colors.grayColor}
              />
              {nameError !== '' && (
                <Text
                  style={{color: 'red', marginTop: moderateScaleVertical(-8)}}>
                  {nameError}
                </Text>
              )}

              <Text style={{fontSize: textScale(16), color: colors.black}}>
                Father Name*
              </Text>
              <TextInputComp
                value={fatherName}
                placeholder={'Rahul Jain'}
                onChangeText={value => setFatherName(value)}
                placeholderTextColor={colors.grayColor}
              />
              {fatherNameError !== '' && (
                <Text
                  style={{
                    color: 'red',
                    marginTop: moderateScaleVertical(-8),
                    marginBottom: 5,
                  }}>
                  {fatherNameError}
                </Text>
              )}
              <Text style={{fontSize: textScale(16), color: colors.black}}>
                Mother Name*
              </Text>
              <TextInputComp
                value={motherName}
                placeholder={'Enter mother’s name'}
                onChangeText={value => setMotherName(value)}
                placeholderTextColor={colors.grayColor}
              />
              {motherNameError !== '' && (
                <Text
                  style={{
                    color: 'red',
                    marginTop: moderateScaleVertical(-8),
                    marginBottom: 5,
                  }}>
                  {motherNameError}
                </Text>
              )}

              <Text style={{fontSize: textScale(16), color: colors.black}}>
                DOB*
              </Text>
              <TouchableOpacity
                style={{
                  borderWidth: 0.5,
                  width: '100%',
                  borderRadius: 7,
                  alignSelf: 'center',
                  height: 45,
                  paddingHorizontal: 10,
                  justifyContent: 'center',
                  backgroundColor: '#EEEEEE',
                  marginBottom: 8,
                }}
                onPress={() => {
                  setOpen(true), setDobError('');
                }}
                activeOpacity={0.6}>
                <Text style={{color: '#000'}}>
                  {formattedDate === '' ? 'DD-MM-YYYY' : formattedDate}
                </Text>
              </TouchableOpacity>
              <DatePicker
                modal
                mode="date"
                open={open}
                date={date}
                onConfirm={selectedDate => handleDateChange(selectedDate)}
                onCancel={() => setOpen(false)}
              />
              {DobError !== '' && (
                <Text
                  style={{color: 'red', marginTop: moderateScaleVertical(-8)}}>
                  {DobError}
                </Text>
              )}
              <Text style={{fontSize: textScale(16), color: colors.black}}>
                Email*
              </Text>
              <TextInputComp
                value={email}
                placeholder={'example@email.com'}
                onChangeText={value => setEmail(value)}
                placeholderTextColor={colors.grayColor}
              />
              {emailError !== '' && (
                <Text
                  style={{color: 'red', marginTop: moderateScaleVertical(-8)}}>
                  {emailError}
                </Text>
              )}
              <Text style={{fontSize: textScale(16), color: colors.black}}>
                Password*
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
                  style={{color: 'red', marginTop: moderateScaleVertical(-8)}}>
                  {passwordError}
                </Text>
              )}
              <Text style={{fontSize: textScale(16), color: colors.black}}>
                Mobile*
              </Text>
              <TextInputComp
                value={mobile}
                placeholder={'+91 1234567890'}
                onChangeText={value => setMobile(value)}
                placeholderTextColor={colors.grayColor}
                keyboardType="numeric"
                maxLength={10}
              />
              {mobileError !== '' && (
                <Text
                  style={{color: 'red', marginTop: moderateScaleVertical(-8)}}>
                  {mobileError}
                </Text>
              )}

              <View style={{width: '100%', gap: moderateScale(5)}}>
                <Text style={{fontSize: textScale(16), color: colors.black}}>
                  House Address*
                </Text>
                <TextInputComp
                  value={state}
                  placeholder={'Enter House Address'}
                  onChangeText={value => setState(value)}
                  placeholderTextColor={colors.grayColor}
                  inputStyle={styles.inputStyle}
                />
                {stateError !== '' && (
                  <Text
                    style={{
                      color: 'red',
                      marginTop: moderateScaleVertical(-8),
                    }}>
                    {stateError}
                  </Text>
                )}
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  width: '90%',
                  gap: moderateScale(20),
                }}>
                <View style={{width: '52%', gap: moderateScale(5)}}>
                  <Text style={{fontSize: textScale(16), color: colors.black}}>
                    Landmark*
                  </Text>
                  <TextInputComp
                    value={distric}
                    placeholder={'Enter Landmark'}
                    onChangeText={value => setDistric(value)}
                    placeholderTextColor={colors.grayColor}
                    inputStyle={styles.inputStyle}
                  />
                  {districError !== '' && (
                    <Text
                      style={{
                        color: 'red',
                        marginTop: moderateScaleVertical(-8),
                      }}>
                      {districError}
                    </Text>
                  )}
                </View>

                <View style={{width: '52%', gap: moderateScale(5)}}>
                  <Text style={{fontSize: textScale(16), color: colors.black}}>
                    Pincode*
                  </Text>
                  <TextInputComp
                    value={locality}
                    placeholder={'Enter Pincode'}
                    onChangeText={value => setLocality(value)}
                    placeholderTextColor={colors.grayColor}
                    keyboardType={true}
                    maxLength={6}
                  />
                  {localityError !== '' && (
                    <Text
                      style={{
                        color: 'red',
                        marginTop: moderateScaleVertical(-8),
                        marginBottom: 5,
                      }}>
                      {localityError}
                    </Text>
                  )}
                </View>
              </View>
            </View>
            <Text
              style={{
                fontSize: textScale(16),
                color: colors.grayColor,
                marginTop: moderateScale(-10),
              }}>
              Under 10 km
            </Text>

            <View style={{flexDirection: 'row', marginTop: 20}}>
              <TouchableOpacity
                style={[
                  styles.termStyle,
                  {borderWidth: wp(0.4), borderColor: 'black'},
                ]}
                onPress={toggleModal}>
                {/* {term ? ( */}
                <Image
                  source={imagePath.check}
                  style={{height: wp(4), width: wp(4.5)}}
                />
                {/* ) : null} */}
              </TouchableOpacity>
              <Text
                onPress={toggleModal}
                style={{marginLeft: 15, color: '#000', fontWeight: '500'}}>
                Agree on terms & conditon
              </Text>
            </View>
          </View>

          <ButtonComp
            onPress={() => handleNext()}
            btnText="Next"
            btnStyle={styles.btnStyle}
          />
        </ScrollView>

        <Modal style={{margin: 0}} isVisible={isModalVisible}>
          <View style={{flex: 1, width: '100%'}}>
            <View style={styles.modalContainer}>
              <HeaderComp
                leftText={'Terms & Conditions'}
                leftTextStyle={styles.leftTextStyle}
                onPressLeft={() => setModalVisible(!isModalVisible)}
              />

              <ScrollView
                showsVerticalScrollIndicator={false}
                style={{
                  padding: moderateScale(20),
                  marginBottom: moderateScale(20),
                }}>
                <View>
                  <Text style={styles.headingStyle}>Introduction</Text>
                  <Text style={styles.descriptionStyle}>
                    Welcome to the El Tutor app, an online platform designed to
                    connect students with home tutors based on location, subject
                    preferences, and language. By accessing or using the El
                    Tutor app, you agree to comply with and be bound by these
                    Terms and Conditions. If you do not agree to these terms,
                    please do not use the app.
                  </Text>
                </View>

                <View style={{marginTop: moderateScaleVertical(15)}}>
                  <Text style={styles.headingStyle}>Use of the App</Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                    }}>
                    <Text style={styles.descriptionStyle}>1.</Text>
                    <Text style={styles.descriptionStyle}>
                      You agree to use the El Tutor app solely for the purpose
                      of connecting with tutors or students and not for any
                      other unauthorized or illegal activities.
                    </Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                    }}>
                    <Text style={styles.descriptionStyle}>2.</Text>
                    <Text style={styles.descriptionStyle}>
                      You must not use the app in any way that causes, or may
                      cause, damage to the app or impairment of the availability
                      or accessibility of the app.
                    </Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                    }}>
                    <Text style={styles.descriptionStyle}>3.</Text>
                    <Text style={styles.descriptionStyle}>
                      You must not use the app to engage in any fraudulent,
                      unlawful, or harmful activities.
                    </Text>
                  </View>

                  <Text
                    style={{
                      ...styles.headingStyle,
                      marginTop: moderateScale(10),
                    }}>
                    Services
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                    }}>
                    <Text style={styles.descriptionStyle}>1.</Text>
                    <Text
                      style={{...styles.descriptionStyle, color: colors.black}}>
                      Acceptance of Terms
                    </Text>
                  </View>
                  <Text style={{...styles.descriptionStyle, marginTop: 0}}>
                    By creating an account or using the El Tutor app, you
                    acknowledge that you have read, understood, and agree to be
                    bound by these Terms and Conditions and our Privacy Policy.
                  </Text>

                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                    }}>
                    <Text
                      style={{
                        ...styles.descriptionStyle,
                        color: colors.black,
                        fontWeight: '500',
                      }}>
                      2.Elegibility
                    </Text>
                  </View>
                  <Text
                    style={{
                      ...styles.descriptionStyle,
                      marginBottom: moderateScale(5),
                    }}>
                    To use the El Tutor app, you must be at least 13 years old
                    or have the permission of a parent or guardian. By using the
                    app, you represent and warrant that you meet this
                    eligibility requirement.
                  </Text>
                  <Text
                    style={{
                      ...styles.descriptionStyle,
                      color: colors.black,
                      fontWeight: '500',
                    }}>
                    3. Account Registration
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                      marginLeft: moderateScale(20),
                    }}>
                    <Text
                      style={{
                        ...styles.descriptionStyle,
                        fontSize: textScale(30),
                        fontWeight: 'bold',
                        marginTop: moderateScale(-10),
                      }}>
                      .
                    </Text>
                    <Text style={styles.descriptionStyle}>
                      To use the app's features, you must create an account by
                      providing accurate and complete information. You are
                      responsible for maintaining the confidentiality of your
                      account credentials and for all activities that occur
                      under your account.
                    </Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                      marginLeft: moderateScale(20),
                      marginBottom: 15,
                    }}>
                    <Text
                      style={{
                        ...styles.descriptionStyle,
                        fontSize: textScale(30),
                        fontWeight: 'bold',
                        marginTop: moderateScale(-10),
                      }}>
                      .
                    </Text>
                    <Text style={styles.descriptionStyle}>
                      You agree to notify us immediately of any unauthorized use
                      of your account or any other breach of security.
                    </Text>
                  </View>

                  <Text style={styles.headingStyle}>User Responsibilities</Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                    }}>
                    <Text style={styles.descriptionStyle}>1.</Text>
                    <Text style={styles.descriptionStyle}>
                      <Text
                        style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                        {' '}
                        Student:
                      </Text>{' '}
                      Students are responsible for providing accurate
                      information about their tutoring needs, including
                      location, subject preferences, and language.
                    </Text>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                      marginBottom: 15,
                    }}>
                    <Text style={styles.descriptionStyle}>2.</Text>
                    <Text style={styles.descriptionStyle}>
                      <Text
                        style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                        Tutors:
                      </Text>{' '}
                      Tutors are responsible for providing accurate information
                      about their qualifications, availability, and services
                      offered. Tutors must comply with all applicable laws and
                      regulations related to providing tutoring services.
                    </Text>
                  </View>

                  <Text style={styles.headingStyle}>User Conduct</Text>

                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                    }}>
                    <Text style={styles.descriptionStyle}>1.</Text>
                    <Text style={styles.descriptionStyle}>
                      <Text
                        style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                        {' '}
                        Prohibited Activities:
                      </Text>{' '}
                      You agree not to engage in any activity that may disrupt
                      or interfere with the app’s functionality or security.
                    </Text>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                      marginBottom: 15,
                    }}>
                    <Text style={styles.descriptionStyle}>2.</Text>
                    <Text style={styles.descriptionStyle}>
                      <Text
                        style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                        User Content:
                      </Text>{' '}
                      You are responsible for any content you post or share
                      through the app. You agree not to post any content that is
                      illegal, harmful, or violates the rights of others.
                    </Text>
                  </View>

                  <Text style={styles.headingStyle}>
                    Limitation of Liability
                  </Text>

                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                    }}>
                    <Text style={styles.descriptionStyle}>1.</Text>
                    <Text style={styles.descriptionStyle}>
                      The El Tutor app is provided on an "as-is" and
                      "as-available" basis. We do not guarantee that the app
                      will be free from errors, interruptions, or security
                      breaches.
                    </Text>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                    }}>
                    <Text style={styles.descriptionStyle}>2.</Text>
                    <Text style={styles.descriptionStyle}>
                      We do not endorse or guarantee the quality, safety, or
                      legality of any tutoring services provided through the
                      app.
                    </Text>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      gap: moderateScale(6),
                      alignItems: '',
                      // marginBottom: 15,
                    }}>
                    <Text style={styles.descriptionStyle}>3.</Text>
                    <Text style={styles.descriptionStyle}>
                      To the fullest extent permitted by law, El Tutor shall not
                      be liable for any indirect, incidental, special,
                      consequential, or punitive damages arising out of or
                      related to your use of the app.
                    </Text>
                  </View>

                  <Text style={styles.headingStyle}>Termination</Text>
                  <Text style={styles.descriptionStyle}>
                    We reserve the right to suspend or terminate your account
                    and access to the app at our sole discretion, without
                    notice, for conduct that we believe violates these Terms and
                    Conditions or is harmful to other users of the app or to El
                    Tutor.
                  </Text>

                  <View style={{marginTop: moderateScaleVertical(15)}}>
                    <Text style={styles.headingStyle}>Contact Us</Text>
                    <Text
                      style={{
                        ...styles.descriptionStyle,
                      }}>
                      If you have any questions or concerns about our Privacy
                      Policy, please contact us at 
                      <Text
                        onPress={() => {
                          Linking.openURL(
                            `mailto:indrajeetpandey950@gmail.com`,
                          ).catch(err =>
                            console.error('Failed to open email client', err),
                          );
                        }}
                        style={[
                          styles.descriptionStyle,
                          {color: 'blue', textDecorationLine: 'underline'},
                        ]}>
                        indrajeetpandey950@gmail.com
                      </Text>
                      {`\n`}
                      <Text
                        onPress={() => {
                          Linking.openURL(`mailto:appeltutor@gmail.com`).catch(
                            err =>
                              console.error('Failed to open email client', err),
                          );
                        }}
                        style={[
                          styles.descriptionStyle,
                          {color: 'blue', textDecorationLine: 'underline'},
                        ]}>
                        appeltutor@gmail.com
                      </Text>
                    </Text>

                    <View style={styles.btnView}>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => declineHandle()}>
                        <Text style={styles.btnText}>Decline</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => acceptHandle()}>
                        <Text style={styles.btnText}>Accept</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>
    </WrapperContainer>
  );
};

export default Signup1;

const styles = StyleSheet.create({
  arrowImg: {
    height: moderateScale(32),
    width: moderateScale(32),
  },
  dotView: {
    flexDirection: 'row',
    gap: moderateScale(5),
  },
  viewStyle: {
    height: moderateScale(7),
    width: moderateScale(28),
    borderRadius: moderateScale(3),
    backgroundColor: colors.greenColor,
  },
  dotStyle: {
    height: moderateScale(7),
    width: moderateScale(7),
    borderRadius: moderateScale(3.5),
    backgroundColor: colors.black,
  },
  formContainer: {
    width: '90%',
    alignSelf: 'center',
  },
  title: {
    marginTop: moderateScaleVertical(10),
    fontSize: textScale(20),
    color: colors.black,
    fontWeight: 'bold',
  },

  subTitle: {
    marginTop: moderateScaleVertical(4),
    fontSize: textScale(14),
    color: '#323232',
  },
  inputStyle: {
    width: '100%',
  },

  btnStyle: {
    marginTop: moderateScale(20),
    height: moderateScale(44),
    width: moderateScale(179),
    marginBottom: moderateScale(20),
  },
  // *********** Modal CSS ***********
  modalContainer: {
    width: '100%',
    height: '90%',
    backgroundColor: '#FBFBFB',
    alignSelf: 'center',
    borderTopRightRadius: moderateScale(10),
    borderTopLeftRadius: moderateScale(10),
    marginTop: moderateScaleVertical(80),
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    position: 'absolute',
    bottom: hp(-3),
  },
  leftTextStyle: {
    fontWeight: '500',
    fontSize: textScale(18),
    color: colors.black,
  },
  headingStyle: {
    fontWeight: '500',
    fontSize: textScale(18),
    color: colors.black,
  },
  descriptionStyle: {
    marginTop: moderateScaleVertical(10),
    fontSize: textScale(12),
    color: colors.grayColor,
  },
  btnView: {
    flexDirection: 'row',
    width: '40%',
    alignSelf: 'flex-end',
    justifyContent: 'space-between',
    marginVertical: hp(2),
    marginRight: wp(2),
    marginBottom: hp(6),
  },
  btnText: {
    fontWeight: '500',
    fontSize: textScale(18),
    color: colors.greenColor,
  },
});
