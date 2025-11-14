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
import HeaderComp from '../../../../Components/HeaderComp';
import DropDownPicker from 'react-native-dropdown-picker';
import TextInputComp from '../../../../Components/TextInputComp';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import colors from '../../../../styles/colors';
import ButtonComp from '../../../../Components/ButtonComp';
import {APIRequest, StudentApiUrl} from '../../../../apiConfig/apiurl';
import Loader from '../../../../apiConfig/Loader';
import {ToastModel} from '../../../../Components/ToastModel';
import CustomDropDown from '../../../Teacher/Components/DropDown';
import {hp, wp} from '../../../../constants/Responsive';
import DatePicker from 'react-native-date-picker';
import imagePath from '../../../../constants/imagePath';

const Search = ({navigation}) => {
  const [selectedLanguage, setSelectedLanguage] = useState([]);
  const [openlanguages, setOpenlanguages] = useState(false);
  const [languageses, setlanguageses] = useState([
    'Hindi',
    'English',
    'Kannada',
    'Marathi',
    'Tamil',
    'Telugu',
    'Punjabi',
    'Gujarati',
    'Malayalam',
    'Bengali',
    'Bhojpuri',
    'Marwari',
    'Kashmiri',
    'Assamese',
    'Maithili',
    'Urdu',
    'French',
    'German',
  ]);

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

  const [selectedClasses, setSelectedClasses] = useState([]);
  const [openClasses, setOpenClasses] = useState(false);
  const [classes, setClasses] = useState([
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
  ]);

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
  const [openBoards, setOpenBoards] = useState(false);
  const [selectedBoards, setSelectedBoards] = useState([]);
  const [boards, setBoards] = useState([
    {label: 'State', value: 'State'},
    {label: 'CBSE', value: 'CBSE'},
    {label: 'CISE', value: 'CISE'},
  ]);
  const [openMode, setOpenMode] = useState(false);
  const [selectedMode, setSelectedMode] = useState([]);
  const [mode, setmode] = useState([
    {label: 'Online', value: 'Online'},
    {label: 'Offline', value: 'Offline'},
    {label: 'Both', value: 'Both'},
  ]);

  const [openHiring, setOpenHiring] = useState(false);
  const [selectedHiring, setSelectedHiring] = useState([]);
  const [hirings, setHirings] = useState([
    {label: 'True', value: 'true'},
    {label: 'False', value: 'false'},
  ]);

  const [tutoringDay, setTutoringDay] = useState('');
  const [tutoringTime, setTutoringTime] = useState('');
  const [bestTimeCall, setBestTimeCall] = useState('');
  const [hiring, setHiring] = useState('');

  const [languageError, setLanguageError] = useState('');
  const [subjectError, setSubjectError] = useState('');
  const [boardError, setBoardError] = useState('');
  const [classError, setClassError] = useState('');
  const [tutoringDayError, setTutoringDayError] = useState('');
  const [tutoringTimeError, setTutoringTimeError] = useState('');
  const [bestError, setBestError] = useState('');
  const [hiringError, setHiringError] = useState('');

  const handleRegistration = () => {
    setLanguageError('');
    setSubjectError('');
    setBoardError('');
    setClassError('');
    setTutoringDayError('');
    setTutoringTimeError('');
    setBestError('');
    setHiringError('');

    let isValid = true;
    if (selectedLanguage.length === 0) {
      setLanguageError('Please select language.');
      isValid = false;
    }
    if (selectedSubject.length === 0) {
      setSubjectError('Please select subject.');
      isValid = false;
    }

    if (selectedBoards.length === 0) {
      setBoardError('Please select Board.');
      isValid = false;
    }
    if (selectedClasses.length === 0) {
      setClassError('Please select class.');
      isValid = false;
    }

    if (selectedDay.length === 0) {
      setTutoringDayError('Please select tutoring day.');
      isValid = false;
    }

    if (
      // tutoringTime
      formattedTime === ''
    ) {
      setTutoringTimeError('Please select tutoring time.');
      isValid = false;
    }

    if (
      // bestTimeCall
      formattedTime === ''
    ) {
      setBestError('Please enter best time to call.');
      isValid = false;
    }

    if (selectedHiring.length === 0) {
      setHiringError('Please select hiring.');
      isValid = false;
    }

    if (isValid) {
      const registrationResult = {success: true};
      return registrationResult;
    } else {
      return {success: false};
    }
  };

  const handleSearch = () => {
    console.log('enter in hanle next');
    const registrationResult = handleRegistration();
    if (registrationResult.success) {
      let config = {
        url: `${StudentApiUrl.searchTeacher}`,
        method: 'post',
        body: {
          language_known: selectedLanguage,
          subjects: selectedSubject,
          board: selectedBoards,
          classes: selectedClasses,
          tutoringDay: selectedDay,
          tutoringTime: tutoringTime,
          bestTimeToCall: bestTimeCall,
          hiring: selectedHiring,
          mode: selectedMode,
        },
      };
      // {
      //   console.log('cnskcsck',selectedHiring)
      // }
      Loader.isLoading(true);
      APIRequest(
        config,
        res => {
          ToastModel({type: 'success', text2: res?.message});
          Loader.isLoading(false);
          navigation.navigate('S_TeacherProfiles', {data: res?.users});
        },
        err => {
          console.log(err, '---err');
          Loader.isLoading(false);
          if (err?.message) {
            ToastModel({type: 'error', text2: err?.message});
          }
        },
      );
    }
  };

  // @################################
  const [time, setTime] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [formattedTime, setFormattedTime] = useState('');
  const formatTime = date => {
    const options = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    };
    return new Intl.DateTimeFormat('en-US', options).format(date);
  };
  const [timeBestCall, setTimeBestCall] = useState(new Date());
  const [openBestCall, setOpenBestCall] = useState(false);
  const [formattedTimeBestCall, setFormattedTimeBestCall] = useState('');
  const formatTimeBestCall = date => {
    const options = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    };
    return new Intl.DateTimeFormat('en-US', options).format(date);
  };

  return (
    <WrapperContainer
      containerStyle={{marginHorizontal: hp(-3), paddingHorizontal: wp(4)}}>
      <HeaderComp />
      <View style={styles.modalContainer}>
        <View style={{padding: 20}}>
          <Text style={styles.txtStyle}>Enter your requirements</Text>
          <ScrollView
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}>
            <View
              style={{
                marginTop: moderateScaleVertical(10),
                marginBottom: 60,
              }}>
              <View style={{zIndex: 6000}}>
                <Text style={styles.labelStyle}>Language known</Text>
                <View>
                  <CustomDropDown
                    openclass={openlanguages}
                    setOpenclass={setOpenlanguages}
                    classes={languageses}
                    setClasses={setlanguageses}
                    selectedclasess={selectedLanguage}
                    setSelectedclasess={setSelectedLanguage}
                    placeholder={
                      selectedLanguage.length > 0
                        ? `${''}Your Selected Languages  ${
                            selectedLanguage.length
                          }`
                        : 'Choose Languages '
                    }
                  />
                </View>
                {languageError !== '' && (
                  <Text
                    style={{
                      color: 'red',
                      marginTop: moderateScaleVertical(5),
                    }}>
                    {languageError}
                  </Text>
                )}
              </View>

              <View style={{zIndex: 5000}}>
                <Text style={styles.labelStyle}>Choose Subjects</Text>
                <CustomDropDown
                  openclass={openSubject}
                  setOpenclass={setOpenSubject}
                  classes={subjects}
                  setClasses={setSubjects}
                  selectedclasess={selectedSubject}
                  setSelectedclasess={setSelectedSubject}
                  placeholder={
                    selectedSubject.length > 0
                      ? `${''}Your Selected Subjects  ${selectedSubject.length}`
                      : 'Choose Subjects '
                  }
                />

                {subjectError !== '' && (
                  <Text
                    style={{
                      color: 'red',
                      marginTop: moderateScaleVertical(5),
                    }}>
                    {subjectError}
                  </Text>
                )}
              </View>

              <View style={{zIndex: 4000}}>
                <Text style={styles.labelStyle}>Select Board</Text>
                <DropDownPicker
                  open={openBoards}
                  value={selectedBoards}
                  items={boards}
                  setOpen={setOpenBoards}
                  setValue={setSelectedBoards}
                  setItems={setBoards}
                  style={{backgroundColor: '#F6F4F4'}}
                  // theme="LIGHT"
                  placeholder="Choose educational "
                  multiple={false}
                  mode="SIMPLE"
                  badgeDotColors={['#8ac926']}
                  containerStyle={styles.containerStyle}
                />

                {boardError !== '' && (
                  <Text
                    style={{color: 'red', marginTop: moderateScaleVertical(5)}}>
                    {boardError}
                  </Text>
                )}
              </View>

              <View style={{zIndex: 3000}}>
                <Text style={styles.labelStyle}>Select Class</Text>
                <CustomDropDown
                  openclass={openClasses}
                  setOpenclass={setOpenClasses}
                  classes={classes}
                  setClasses={setClasses}
                  selectedclasess={selectedClasses}
                  setSelectedclasess={setSelectedClasses}
                  placeholder={
                    selectedClasses.length > 0
                      ? `${''}Your Selected Class  ${selectedClasses.length}`
                      : 'Choose Class '
                  }
                />

                {classError !== '' && (
                  <Text
                    style={{color: 'red', marginTop: moderateScaleVertical(5)}}>
                    {classError}
                  </Text>
                )}
              </View>
              <View style={{zIndex: 2000}}>
                <Text style={styles.labelStyle}>Tutoring Day</Text>
                <CustomDropDown
                  openclass={openDays}
                  setOpenclass={setOpenDays}
                  classes={days}
                  setClasses={setDays}
                  selectedclasess={selectedDay}
                  setSelectedclasess={setSelectedDay}
                  // placeholder={'Select Days'}
                  placeholder={
                    selectedDay.length > 0
                      ? `${''}Your Selected Days  ${selectedDay.length}`
                      : 'Choose Days '
                  }
                />

                {tutoringDayError !== '' && (
                  <Text
                    style={{color: 'red', marginTop: moderateScaleVertical(5)}}>
                    {tutoringDayError}
                  </Text>
                )}
              </View>

              <Text style={styles.labelStyle}>Tutoring Time</Text>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setOpen(true)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderWidth: moderateScale(1),
                  borderColor: colors.black,
                  borderRadius: moderateScale(8),
                  backgroundColor: '#F6F4F4',
                }}>
                <TextInputComp
                  // value={tutoringTime}
                  value={formattedTime}
                  placeholder={'Choose Time'}
                  onChangeText={value => setTutoringTime(value)}
                  placeholderTextColor={'black'}
                  editable={false}
                  inputStyle={{
                    marginBottom: moderateScale(0),
                    flex: 1,
                    borderColor: 'white',
                  }}
                />
                <Image
                  source={imagePath.downarrowGray}
                  style={{
                    width: hp(3),
                    height: hp(3),
                    marginRight: wp(2),
                    tintColor: '#3f4454',
                  }}
                />
              </TouchableOpacity>
              {/*   */}
              <DatePicker
                modal
                open={open}
                date={time}
                mode="time"
                onConfirm={selectedDate => {
                  setOpen(false);
                  setTime(selectedDate);
                  const formatted = formatTime(selectedDate);
                  setFormattedTime(formatted);
                  console.log('Selected time:', formatted);
                }}
                onCancel={() => setOpen(false)}
              />
              {tutoringTimeError !== '' && (
                <Text
                  style={{color: 'red', marginTop: moderateScaleVertical(5)}}>
                  {tutoringTimeError}
                </Text>
              )}

              <Text style={styles.labelStyle}>Best Time to call</Text>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setOpenBestCall(true)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderWidth: moderateScale(1),
                  borderColor: colors.black,
                  borderRadius: moderateScale(8),
                  backgroundColor: '#F6F4F4',
                }}>
                <TextInputComp
                  value={formattedTimeBestCall}
                  placeholder={'Choose Best time to call'}
                  onChangeText={value => setBestTimeCall(value)}
                  placeholderTextColor={colors.black}
                  editable={false}
                  inputStyle={{
                    marginBottom: moderateScale(0),
                    flex: 1,
                    borderColor: 'white',
                  }}
                />
                <Image
                  source={imagePath.downarrowGray}
                  style={{
                    width: hp(3),
                    height: hp(3),
                    marginRight: wp(2),
                    tintColor: '#3f4454',
                  }}
                />
              </TouchableOpacity>
              <DatePicker
                modal
                open={openBestCall}
                date={timeBestCall}
                mode="time"
                onConfirm={selectedDate => {
                  setOpenBestCall(false);
                  setTimeBestCall(selectedDate);
                  const formatted = formatTimeBestCall(selectedDate);
                  setFormattedTimeBestCall(formatted);
                  console.log('Selected time:', formatted);
                }}
                onCancel={() => setOpenBestCall(false)}
              />

              {bestError !== '' && (
                <Text
                  style={{color: 'red', marginTop: moderateScaleVertical(5)}}>
                  {bestError}
                </Text>
              )}

              <View style={{zIndex: 2000}}>
                <Text style={styles.labelStyle}>Hiring</Text>
                <DropDownPicker
                  open={openHiring}
                  value={selectedHiring}
                  items={hirings}
                  setOpen={setOpenHiring}
                  setValue={setSelectedHiring}
                  setItems={setHirings}
                  style={{backgroundColor: '#F6F4F4'}}
                  // theme="LIGHT"
                  placeholder="Select hiring"
                  multiple={false}
                  mode="SIMPLE"
                  badgeDotColors={['#8ac926']}
                  containerStyle={styles.containerStyle}
                />

                {hiringError !== '' && (
                  <Text
                    style={{color: 'red', marginTop: moderateScaleVertical(5)}}>
                    {hiringError}
                  </Text>
                )}
              </View>
              <View style={{zIndex: 1000}}>
                <Text style={styles.labelStyle}>Mode </Text>
                <DropDownPicker
                  open={openMode}
                  value={selectedMode}
                  items={mode}
                  setOpen={setOpenMode}
                  setValue={setSelectedMode}
                  setItems={setmode}
                  style={{backgroundColor: '#F6F4F4'}}
                  // theme="LIGHT"
                  placeholder="Select Mode"
                  multiple={false}
                  mode="SIMPLE"
                  badgeDotColors={['#8ac926']}
                  containerStyle={styles.containerStyle}
                />

                {/* {hiringError !== '' && (
                  <Text
                    style={{ color: 'red', marginTop: moderateScaleVertical(5) }}>
                    {hiringError}
                  </Text>
                )} */}
              </View>
              <View style={{marginVertical: hp(10), marginTop: hp(18)}}>
                <ButtonComp
                  onPress={() => handleSearch()}
                  btnText="Search"
                  btnStyle={[styles.btnStyle, {}]}
                />
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </WrapperContainer>
  );
};

export default Search;

const styles = StyleSheet.create({
  modalContainer: {
    width: '100%',
    backgroundColor: '#FFF',
    alignSelf: 'center',
    borderTopRightRadius: moderateScale(10),
    borderTopLeftRadius: moderateScale(10),
  },
  txtStyle: {
    fontSize: textScale(18),
    color: colors.black,
    fontWeight: '450',
  },
  imgStyle: {
    alignSelf: 'center',
    height: moderateScaleVertical(38),
    width: 38,
  },
  labelStyle: {
    fontSize: textScale(16),
    marginTop: moderateScale(10),
    marginBottom: moderateScale(4),
    color: colors.black,
  },
  btnStyle: {
    // marginTop: moderateScale(150),
    height: moderateScale(44),
    width: moderateScale(179),
    marginBottom: moderateScale(40),
    marginTop: moderateScale(20),
  },
});
