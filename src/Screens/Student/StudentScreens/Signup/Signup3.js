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
import ButtonComp from '../../../../Components/ButtonComp';
import DropDownPicker from 'react-native-dropdown-picker';
import Modal from 'react-native-modal';

import { useDispatch, useSelector } from 'react-redux';
import { APIRequest, StudentApiUrl } from '../../../../apiConfig/apiurl';

import { ToastModel } from '../../../../Components/ToastModel';
import VarifyNumber from '../../../../Components/VerifyNumber';
import Loader from '../../../../apiConfig/Loader';
import CustomDropDown from '../../../Teacher/Components/DropDown';
import useLocation from '../../../../hooks/useLocation';
import { FontFamily } from '../../../../styles/fontFamily';
import { hp, wp } from '../../../../constants/Responsive';
const Signup3 = ({ navigation, route }) => {
  const [rate, setRate] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);
  const [verifyEmail, setVerifyEmail] = useState(false);
  const RegisterData = useSelector(state => state.studenetRegister?.data);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const okHandler = () => {
    setModalVisible(!isModalVisible);
  };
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
    // { label: 'UP', value: 'UP' },
    { label: 'CBSE', value: 'CBSE' },
    { label: 'ICSE', value: 'ICSE' },
    { label: 'STATE BOARD', value: 'STATE' },
  ]);
  // };
  const [modeError, setModeError] = useState('');

  const [openMode, setOpenMode] = useState(false);
  const [selectedMode, setSelectedMode] = useState([]);
  const [mode, setMode] = useState([
    { label: 'Online', value: 'Online' },
    { label: 'Offline', value: 'Offline' },
    { label: 'Both', value: 'Both' },
  ]);
  const dispatch = useDispatch();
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

  const [tutoringDayError, setTutoringDayError] = useState('');

  console.log('locationlocationlocation@@', location);

  const handleRegistration = () => {
    setSubjectError('');
    // setRateError('');
    setClassError('');
    setBoardError('');

    let isValid = true;
    if (selectedSubject.length === 0) {
      setSubjectError('Please select at least 1 subject.');
      isValid = false;
    }
    if (selectedClasses.length === 0) {
      setClassError('Please select at least 1 class.');
      isValid = false;
    }
    if (selectedBoards.length === 0) {
      setBoardError('Please select at least 1 board.');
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

    const formattedLanguages = await RegisterData.languages.map(language => ({
      name: language,
    }));
    const formattedClasses = await selectedClasses.map(cl => ({
      class: cl.replace(/[^\d]/g, ''), 
    }));
    const formattedDay = await selectedDay.map(day => ({
      day: day,
    }));
    const slectedBoard = [{ boards: selectedBoards }];
    const registrationResult = handleRegistration();
    if (registrationResult.success) {
      let config = {
        url: `${StudentApiUrl.signup}`,
        method: 'post',
        body: {
          fullName: RegisterData?.fullName,
          fatherName: RegisterData?.fatherName,
          motherName: RegisterData?.motherName,
          dob: RegisterData?.dob,
          email: RegisterData?.email,
          mobile: RegisterData?.mobile,
          gender: RegisterData?.gender,
          language_known: formattedLanguages,
          subjects: formattedSubjects,
          state: RegisterData?.state,
          district: RegisterData?.distric,
          locality: RegisterData?.locality,
          mode: selectedMode,
          classes: formattedClasses,
          board: slectedBoard,
          role: 'student',
          password: RegisterData?.password,
          latitude: location?.latitude,
          longitude: location?.longitude,
          tutoringDay: formattedDay,
        },
      };
      // console.log('Config:', config?.body);
      // console.log('Formatted Classes:', config?.body?.classes);
      Loader.isLoading(true);
      APIRequest(
        config,
        res => {
          // console.log(res, '---res');
          ToastModel({ type: 'success', text2: res?.message });
          setVerifyEmail(true);
          Loader.isLoading(false);
        },
        err => {
          console.log(err, '---err');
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
      containerStyle={{ marginHorizontal: wp(0), paddingHorizontal: wp(1) }}>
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
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <Text style={styles.subTitle}>
            Select subjects you want to study{' '}
          </Text>
          <View
            style={{
              marginTop: moderateScale(20),
              gap: moderateScale(2),
            }}>
            <Text style={{ fontSize: textScale(16), color: colors.black }}>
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
                placeholder={
                  selectedSubject.length > 0
                    ? `${''}Your Selected Subjects No ${selectedSubject.length}`
                    : 'Choose Subjects'
                }
              />
              {subjectError !== '' && (
                <Text
                  style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
                  {subjectError}
                </Text>
              )}
            </View>
            <Text
              style={{
                fontSize: textScale(16),
                color: colors.black,
                marginTop: moderateScaleVertical(14),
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
                placeholder={
                  selectedClasses.length > 0
                    ? `${''}Your Selected Class No ${selectedClasses.length}`
                    : 'Choose class you want to study'
                }
              />
              {classError !== '' && (
                <Text
                  style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
                  {classError}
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
                placeholder={
                  selectedDay.length > 0
                    ? `${''}Your Selected Tutoring days no ${selectedDay.length
                    }`
                    : 'Choose tutoring day'
                }
              />
              {tutoringDayError !== '' && (
                <Text
                  style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
                  {tutoringDayError}
                </Text>
              )}
            </View>
            <View style={{ zIndex: 4000 }}>
              <Text
                style={{
                  fontSize: textScale(16),
                  color: colors.black,
                  marginTop: moderateScaleVertical(14),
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
                style={{ backgroundColor: '#F6F4F4' }}
                placeholder="Choose educational "
                multiple={false} 
                mode="SIMPLE"
                badgeDotColors={['#8ac926']}
                containerStyle={styles.containerStyle}
              />
              {boardError !== '' && (
                <Text
                  style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
                  {boardError}
                </Text>
              )}
            </View>

            <View
              style={{
                zIndex: openMode == true ? 4000 : undefined,
                height: openMode == true ? hp(15) : undefined,
              }}>
              <Text
                style={{
                  fontSize: textScale(16),
                  color: colors.black,
                  marginTop: moderateScaleVertical(14),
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
                style={{ backgroundColor: '#F6F4F4' }}
                placeholder="choose educational Mode "
                multiple={false}
                mode="SIMPLE"
                badgeDotColors={['#8ac926']}
                containerStyle={[styles.containerStyle, {}]}
              />

              {modeError !== '' && (
                <Text
                  style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
                  {modeError}
                </Text>
              )}
            </View>
          </View>
        </View>
        <Text style={{ marginTop: hp(-8) }} />
        <View style={{ marginVertical: hp(6) }}>
          <ButtonComp
            onPress={() => handleNext()}
            btnText="Next"
            btnStyle={styles.btnStyle}
          />
        </View>

        <Modal isVisible={isModalVisible}>
          <View style={{ flex: 1 }}>
            <View style={styles.modalContainer}>
              <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Image
                  source={imagePath.checkImg}
                  style={{
                    height: moderateScale(100),
                    width: moderateScale(100),
                  }}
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

        <VarifyNumber
          visible={verifyEmail}
          onClose={() => setVerifyEmail(!verifyEmail)}
          email={RegisterData?.email}
          navigation={navigation}
        />
      </ScrollView>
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
    marginTop: moderateScaleVertical(20),
  },
  subTitle: {
    marginTop: moderateScaleVertical(10),
    fontSize: textScale(15),
    color: '#323232',
    fontWeight: '700',
  },

  inputStyle: {
    width: '100%',
  },

  btnStyle: {
    marginTop: moderateScale(150),
    height: moderateScale(44),
    width: moderateScale(179),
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
