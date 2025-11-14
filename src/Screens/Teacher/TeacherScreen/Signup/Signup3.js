import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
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
import DropDownPicker from 'react-native-dropdown-picker';
import Modal from 'react-native-modal';
import { useDispatch, useSelector } from 'react-redux';
import { FontFamily } from '../../../../styles/fontFamily';
import Loader from '../../../../apiConfig/Loader';
import { ToastModel } from '../../../../Components/ToastModel';
import { APIRequest, StudentApiUrl } from '../../../../apiConfig/apiurl';
import VerifyAccount from '../../../../Components/VerifyAccount';
import CustomDropDown from '../../Components/DropDown';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { wp } from '../../../../constants/Responsive';
import useLocation from '../../../../hooks/useLocation';

const Signup3 = ({ navigation, route }) => {
  const [rate, setRate] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);

  const [verifyEmail, setVerifyEmail] = useState(false);

  const RegisterData = useSelector(state => state.register?.data);

  const saveUserData = async () => {
    try {
      await AsyncStorage.setItem('userData', JSON.stringify(RegisterData));
      console.log('User data saved');
    } catch (error) {
      console.error('Error saving user data', error);
    }
  };

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const okHandler = () => {
    setModalVisible(!isModalVisible);
  };

  const [modeError, setModeError] = useState('');
  const [selectedSubject, setSelectedSubject] = useState([]);
  const [openSubject, setOpenSubject] = useState(false);
  const [subjects, setSubjects] = useState([
    'Hindi',
    'English',
    'Maths',
    'Science',
    'Social Science',
    'Computer',
    'Sanskrit',
    'Physics',
    'Chemistry',
    'Biology',
    'History',
    'Political Science',
    'Geography',
    'Economics',
    'Accounts',
    'Business Studies',
    'IT/IP',
    'French',
    'German',
  ]);
  const [subjectError, setSubjectError] = useState('');
  const [rateError, setRateError] = useState('');
  const [classError, setClassError] = useState('');
  const [boardError, setBoardError] = useState('');
  const [tutoringDayError, setTutoringDayError] = useState('');
  const [bestError, setBestError] = useState('');
  const [bestTimeCall, setBestTimeCall] = useState('');
  const [tutoringTime, setTutoringTime] = useState('');
  const [tutoringTimeError, setTutoringTimeError] = useState('');
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [openClasses, setOpenClasses] = useState(false);
  const [classes, setClasses] = useState([
    '1st Class',
    '2nd Class',
    '3rd Class',
    '4th Class',
    '5th Class',
    '6th Class',
    '7th Class',
    '8th Class',
    '9th Class',
    '10th Class',
    '11th Class',
    '12th Class',
  ]);
  const [openBoards, setOpenBoards] = useState(false);
  const [selectedBoards, setSelectedBoards] = useState([]);
  const [boards, setBoards] = useState([
    { label: 'CBSE', value: 'CBSE' },
    { label: 'ICSE', value: 'ICSE' },
    { label: 'STATE BOARD', value: 'STATE' },
  ]);
  const [openMode, setOpenMode] = useState(false);
  const [selectedMode, setSelectedMode] = useState([]);
  const [mode, setMode] = useState([
    { label: 'Online', value: 'Online' },
    { label: 'Offline', value: 'Offline' },
    { label: 'Both', value: 'Both' },
  ]);
  const location = useLocation();
  const [selectedDay, setSelectedDay] = useState([]);
  const [openDays, setOpenDays] = useState(false);
  const [days, setDays] = useState([
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ]);
  const dispatch = useDispatch();
  const handleRegistration = () => {
    setSubjectError('');
    setClassError('');
    setModeError('');
    setRateError('');
    setBestError('');
    setBoardError('');
    setTutoringDayError('');
    setTutoringTimeError('');

    let isValid = true;

    if (selectedSubject.length === 0) {
      setSubjectError('Please select at least 1 subject.');
      isValid = false;
    }

    if (selectedClasses.length === 0) {
      setClassError('Please select at least 1 class.');
      isValid = false;
    }

    if (selectedMode.length === 0) {
      setModeError('Please select mode.');
      isValid = false;
    }

    if (rate === '') {
      setRateError('Please enter rating.');
      isValid = false;
    }

    if (tutoringTime === '') {
      setTutoringTimeError('Please enter tutoring time.');
      isValid = false;
    }

    if (bestTimeCall === '') {
      setBestError('Please enter best time to call.');
      isValid = false;
    }

    if (selectedBoards.length === 0) {
      setBoardError('Please select at least 1 board.');
      isValid = false;
    }

    if (selectedDay.length === 0) {
      setTutoringDayError('Please select tutoring day.');
      isValid = false;
    }

    if (isValid) {
      const registrationResult = { success: true };
      return registrationResult;
    } else {
      return { success: false };
    }
  };
  const handleNext = async () => {
    const formattedSubjects = await selectedSubject.map(subject => ({
      name: subject,
    }));

    const formattedClasses = await selectedClasses.map(cl => ({
      class: cl.replace(/[^\d]/g, ''),
    }));
    const formattedDay = await selectedDay.map(day => ({
      day: day,
    }));
    const registrationResult = handleRegistration();
    console.log('board', selectedBoards);
    console.log('subject', formattedSubjects);
    console.log('classes', formattedClasses);
    console.log('day', formattedDay);
    // console.log("time",selectedTime);
    console.log('tutoring day', selectedDay);
    const slectedBoard = [{ boards: selectedBoards }];
    console.log('boards', slectedBoard);
    if (registrationResult.success) {
      let config = {
        url: `${StudentApiUrl.signupTeacher}`,
        method: 'post',
        body: {
          fullName: RegisterData?.fullName,
          dob: RegisterData?.dob,
          email: RegisterData?.email,
          mobile: RegisterData?.mobile,
          state: RegisterData?.state,
          district: RegisterData?.distric,
          locality: RegisterData?.locality,
          qualification: RegisterData?.qualification,
          tutoringTime: tutoringTime,
          bestTimeToCall: bestTimeCall,
          gender: RegisterData?.gender,
          experience: RegisterData?.experience,
          language_known: RegisterData?.languages,
          subjects: formattedSubjects,
          mode: selectedMode,
          rate: rate,
          tutoringDay: formattedDay,
          classes: formattedClasses,
          board: slectedBoard,
          role: 'teacher',
          password: RegisterData?.password,
          latitude: location?.latitude,
          longitude: location?.longitude,
        },
      };
      console.log('configconfig', config);
      Loader.isLoading(true);
      APIRequest(
        config,
        res => {
          ToastModel({ type: 'success', text2: res?.message });
          console.log(res, '---res');
          setVerifyEmail(true);
          saveUserData();
          Loader.isLoading(false);
        },
        err => {
          // console.log(err, '---err');
          Loader.isLoading(false);
          if (err?.message) {
            ToastModel({ type: 'error', text2: err?.message });
          }
        },
      );
    }
  };

  return (
    <WrapperContainer
      containerStyle={{ marginHorizontal: wp(0), paddingHorizontal: wp(2) }}>
      <View
        style={{
          marginTop: moderateScale(40),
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
          <View style={styles.dotStyle}></View>
          <View style={styles.dotStyle}></View>
          <View style={styles.viewStyle}></View>
        </View>
      </View>

      <ScrollView
        style={styles.formContainer}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.subTitle}>Select subject of your expertise </Text>
        <View
          style={{
            marginTop: moderateScale(20),
            gap: moderateScale(2),
          }}>
          <Text
            style={{
              fontSize: textScale(16),
              color: colors.black,
              fontFamily: FontFamily.regular,
            }}>
            Select Subjects
          </Text>
          <View style={{ zIndex: 6000 }}>
            <CustomDropDown
              openclass={openSubject}
              setOpenclass={setOpenSubject}
              classes={subjects}
              setClasses={setSubjects}
              selectedclasess={selectedSubject}
              setSelectedclasess={setSelectedSubject}
              // placeholder={"Choose Subjects"}
              placeholder={
                selectedSubject.length > 0
                  ? `${''} Your Selected Subjects ${selectedSubject.length}`
                  : 'Choose Subjects '
              }
            />
            {subjectError !== '' && (
              <Text style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
                {subjectError}
              </Text>
            )}
          </View>

          <Text
            style={{
              fontSize: textScale(16),
              color: colors.black,
              marginTop: moderateScaleVertical(14),
              fontFamily: FontFamily.regular,
            }}>
            Select Class
          </Text>

          <View style={{ zIndex: 5000 }}>
            <CustomDropDown
              openclass={openClasses}
              setOpenclass={setOpenClasses}
              classes={classes}
              setClasses={setClasses}
              selectedclasess={selectedClasses}
              setSelectedclasess={setSelectedClasses}
              // placeholder={"Select Class you want to teach "}
              placeholder={
                selectedClasses.length > 0
                  ? `${''} Your Selected Class ${selectedClasses.length}`
                  : 'Choose Class you want to teach '
              }
            />
            {classError !== '' && (
              <Text style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
                {classError}
              </Text>
            )}
          </View>

          <View style={{ zIndex: 3000 }}>
            <Text
              style={{
                fontSize: textScale(16),
                color: colors.black,
                marginTop: moderateScaleVertical(14),
                fontFamily: FontFamily.regular,
              }}>
              Mode of tution
            </Text>
            <DropDownPicker
              open={openMode}
              value={selectedMode}
              items={mode}
              setOpen={setOpenMode}
              setValue={setSelectedMode}
              setItems={setMode}
              // theme="LIGHT"
              style={{ backgroundColor: '#F6F4F4' }}
              placeholder="Select mode "
              multiple={false}
              mode="SIMPLE"
              badgeDotColors={['#8ac926']}
              containerStyle={styles.containerStyle}
            />
            {modeError !== '' && (
              <Text style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
                {modeError}
              </Text>
            )}
          </View>

          <Text
            style={{
              fontSize: textScale(16),
              color: colors.black,
              marginTop: moderateScaleVertical(14),
              fontFamily: FontFamily.regular,
            }}>
            {/* Fee Per / Month Rate */}
            Monthly fees
          </Text>
          <TextInputComp
            value={rate}
            placeholder={'Enter your Monthly fees'}
            onChangeText={value => setRate(value)}
            placeholderTextColor={colors.grayColor}
            keyboardType={true}
          />

          {rateError !== '' && (
            <Text style={{ color: 'red', marginTop: moderateScaleVertical(-8) }}>
              {rateError}
            </Text>
          )}

          <Text
            style={{
              fontSize: textScale(16),
              color: colors.black,
              marginTop: moderateScaleVertical(4),
              fontFamily: FontFamily.regular,
            }}>
            Tutoring Time
          </Text>
          <TextInputComp
            value={tutoringTime}
            placeholder={'2pm'}
            onChangeText={value => setTutoringTime(value)}
            placeholderTextColor={colors.grayColor}
            inputStyle={{ marginBottom: moderateScale(0) }}
            maxLength={4}
          />

          {tutoringTimeError !== '' && (
            <Text style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
              {tutoringTimeError}
            </Text>
          )}

          <Text
            style={{
              fontSize: textScale(16),
              color: colors.black,
              marginTop: moderateScaleVertical(4),
              fontFamily: FontFamily.regular,
            }}>
            Best time to call{' '}
          </Text>
          <TextInputComp
            value={bestTimeCall}
            placeholder={'2pm'}
            onChangeText={value => setBestTimeCall(value)}
            placeholderTextColor={colors.grayColor}
            inputStyle={{ marginBottom: moderateScale(0) }}
            maxLength={4}
          />

          {bestError !== '' && (
            <Text style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
              {bestError}
            </Text>
          )}

          <View style={{ zIndex: 5000 }}>
            <Text
              style={{
                fontSize: textScale(16),
                color: colors.black,
                marginTop: moderateScaleVertical(14),
                fontFamily: FontFamily.regular,
              }}>
              Select Board
            </Text>
            <DropDownPicker
              open={openBoards}
              value={selectedBoards}
              items={boards}
              setOpen={setOpenBoards}
              setValue={setSelectedBoards}
              setItems={setBoards}
              // theme="LIGHT"
              style={{ backgroundColor: '#F6F4F4' }}
              placeholder="Select educational board "
              multiple={false}
              mode="SIMPLE"
              badgeDotColors={['#8ac926']}
              containerStyle={styles.containerStyle}
            />
            {boardError !== '' && (
              <Text style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
                {boardError}
              </Text>
            )}
          </View>
          <View style={{ zIndex: 4000 }}>
            <Text
              style={{
                fontSize: textScale(16),
                color: colors.black,
                marginTop: moderateScaleVertical(14),
                fontFamily: FontFamily.regular,
              }}>
              Tutoring Day
            </Text>
            <CustomDropDown
              openclass={openDays}
              setOpenclass={setOpenDays}
              classes={days}
              setClasses={setDays}
              selectedclasess={selectedDay}
              setSelectedclasess={setSelectedDay}
              // placeholder={"Select tutoring day"}
              placeholder={
                selectedDay.length > 0
                  ? `${''} Your Selected Tutoring day  ${selectedDay.length}`
                  : 'Choose tutoring day'
              }
            />
            {tutoringDayError !== '' && (
              <Text style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
                {tutoringDayError}
              </Text>
            )}
          </View>
        </View>

        <ButtonComp
          onPress={() => handleNext()}
          btnText="Next"
          btnStyle={styles.btnStyle}
        />
      </ScrollView>

      <Modal isVisible={isModalVisible}>
        <View style={{ flex: 1 }}>
          <View style={styles.modalContainer}>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Image
                source={imagePath.checkImg}
                style={{ height: moderateScale(100), width: moderateScale(100) }}
              />
              <Text style={styles.succText}>successfully.</Text>
            </View>
            <TouchableOpacity
              style={{ marginTop: moderateScale(20) }}
              activeOpacity={0.7}
              onPress={okHandler}>
              <Text style={{ ...styles.succText, color: 'blue' }}>ok</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <VerifyAccount
        visible={verifyEmail}
        onClose={() => setVerifyEmail(!verifyEmail)}
        email={RegisterData?.email}
        navigation={navigation}
      />
    </WrapperContainer>
  );
};

export default Signup3;

const styles = StyleSheet.create({
  arrowImg: {
    height: moderateScale(32),
    width: moderateScale(32),
  },
  dotView: {
    flexDirection: 'row',
    // justifyContent: 'center',
    // alignItems: 'center',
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
    // backgroundColor:"red",
    marginTop: moderateScaleVertical(20),
  },

  subTitle: {
    marginTop: moderateScaleVertical(10),
    fontSize: textScale(15),
    color: '#323232',
    fontWeight: '700',
    fontFamily: FontFamily.regular,
  },

  inputStyle: {
    width: '100%',
  },

  btnStyle: {
    marginTop: moderateScale(20),
    height: moderateScale(44),
    width: moderateScale(179),
    marginBottom: moderateScale(30),
  },

  // *********** Modal CSS ***********
  modalContainer: {
    width: '95%',
    height: moderateScaleVertical(338),
    backgroundColor: '#FBFBFB',
    alignSelf: 'center',
    borderTopRightRadius: moderateScale(10),
    borderTopLeftRadius: moderateScale(10),
    marginTop: moderateScaleVertical(200),
    justifyContent: 'center',
    alignItems: 'center',
  },
  succText: {
    fontSize: textScale(22),
    color: colors.black,
    fontWeight: 'bold',
  },
  // **************************************
});
