//import liraries
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  FlatList,
} from 'react-native';
import WrapperContainer from '../../../../Components/WrapperContainer';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
  width,
} from '../../../../styles/responsiveSize';
import HeaderComp from '../../../../Components/HeaderComp';
import colors from '../../../../styles/colors';
import Modal from 'react-native-modal';
import imagePath from '../../../../constants/imagePath';
import TextInputComp from '../../../../Components/TextInputComp';
import DropDownPicker from 'react-native-dropdown-picker';
import ButtonComp from '../../../../Components/ButtonComp';
import {APIRequest, StudentApiUrl} from '../../../../apiConfig/apiurl';
import {ToastModel} from '../../../../Components/ToastModel';
import Loader from '../../../../apiConfig/Loader';
import {hp, wp} from '../../../../constants/Responsive';
// import teacherNavigationStrings from '../../Constants/teacherNavigationStrings';

// create a component
const TeacherDetails = ({navigation, route}) => {
  const teacherDetail = route?.params?.item;
  const [isModalVisible, setModalVisible] = useState(false);
  const [numStudent, setNumStudent] = useState('');
  const [boardError, setBoardError] = useState('');
  const [classError, setClassError] = useState('');
  const [subjectError, setSubjectError] = useState('');
  const [numStudentError, setNumStudentError] = useState('');
  useEffect(() => {
    if (teacherDetail?.subjects && teacherDetail?.subjects.length > 0) {
      const formattedSubjects = teacherDetail?.subjects.map(
        (subject, index) => ({
          label: subject.name || `Subject ${index + 1}`,
          value: subject.name || `subject-${index}`,
        }),
      );
      setSubjects(formattedSubjects);
    }
  }, [teacherDetail?.subjects]);
  useEffect(() => {
    if (teacherDetail?.classes && teacherDetail?.classes.length > 0) {
      const formattedClasses = teacherDetail?.classes.map((cl, index) => ({
        label: cl.class || `Class ${index + 1}`,
        value: cl.class || `class-${index}`,
      }));
      setClasses(formattedClasses);
    }
  }, [teacherDetail?.classes]);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const proceesToPayHandler = () => {
    navigation.navigate(teacherNavigationStrings.PROCESSING);
    setModalVisible(!isModalVisible);
  };
  const [openSubject, setOpenSubject] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [openClasses, setOpenClasses] = useState(false);
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [classes, setClasses] = useState([]);
  const handleRegistration = () => {
    setNumStudentError('');
    setSubjectError('');
    setClassError('');
    let isValid = true;
    if (numStudent === '') {
      setNumStudentError('Please enter number of student.');
      isValid = false;
    }
    if (selectedSubject.length === 0) {
      setSubjectError('Please select subject.');
      isValid = false;
    }
    if (selectedClasses.length === 0) {
      setClassError('Please select class.');
      isValid = false;
    }
    if (isValid) {
      const registrationResult = {success: true};
      return registrationResult;
    } else {
      return {success: false};
    }
  };

  const handleSubmit = async () => {
    const registrationResult = handleRegistration();
    if (registrationResult.success) {
      console.log('success');
      const formattedSubjects = selectedSubject.map(subject => ({
        name: subject,
      }));

      const formattedClasses = {
        name: selectedClasses,
      };
      let config = {
        url: `${StudentApiUrl.intrestedTeacher}`,
        method: 'post',
        body: {
          language_known: teacherDetail?.language_known,
          subjects: formattedSubjects,
          classes: formattedClasses,
          board: teacherDetail?.board[0]?.boards,
          tutoringDay: teacherDetail.tutoringDay[0].day,
          tutoringTime: teacherDetail?.tutoringTime,
          fee: teacherDetail?.rate,
          teacherId: teacherDetail?._id,
          numberOfStudent: numStudent,
        },
      };
      Loader.isLoading(true);
      APIRequest(
        config,
        res => {
          ToastModel({type: 'success', text2: res?.message});
          Loader.isLoading(false);
          navigation.navigate('S_Homes');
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

  const [modalVisibleLanguageView, setModalVisibleLanguageView] =
    useState(false);
  const [modalVisibleSubjectView, setModalVisibleSunjectView] = useState(false);
  const [modalVisibleTotalView, setModalVisibleTotleView] = useState(false);

  const toggleModalLanguageView = item => {
    setModalVisibleLanguageView(!modalVisibleLanguageView);
  };
  const toggleModalSubjectView = item => {
    setModalVisibleSunjectView(!modalVisibleSubjectView);
  };
  const toggleModalTotleView = item => {
    setModalVisibleTotleView(!modalVisibleTotalView);
  };
  const [modalVisibleAddressView, setModalVisibleAddressView] = useState(false);
  const [AddressInModel, setAddressInModel] = useState([]);

  const toggleModalAddressView = teacherDetail => {
    setAddressInModel(teacherDetail);
    setModalVisibleAddressView(!modalVisibleAddressView);
  };
  return (
    <WrapperContainer containerStyle={{marginHorizontal: 0}}>
      <HeaderComp />
      <ScrollView
        contentContainerStyle={{paddingBottom: hp(5)}}
        showsVerticalScrollIndicator={false}
        style={styles.container}
        key={teacherDetail?._id}>
        <View>
          <View
            style={[
              styles.profileView,
              {width: '100%', justifyContent: 'center', alignItems: 'center'},
            ]}>
            {teacherDetail?.image === null ? (
              <View
                style={{
                  height: 70,
                  width: 70,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: '#8765',
                  borderRadius: 40,
                }}>
                <Text style={{fontSize: 25, fontWeight: '500'}}>
                  {teacherDetail?.fullName?.charAt(0).toUpperCase()}
                </Text>
              </View>
            ) : (
              <Image
                source={{uri: teacherDetail?.image}}
                resizeMode="cover"
                style={{
                  height: 70,
                  width: 70,
                  borderRadius: 40,
                  alignItems: 'center',
                }}
              />
            )}
          </View>
          <Text style={[styles.nameLabel, {marginTop: hp(-1)}]}>
            {teacherDetail?.fullName}
          </Text>
          <Text
            style={[
              styles.nameLabel,
              {
                marginTop: hp(-2.5),
                width: '100%',
                fontSize: hp(1.8),
                marginBottom: hp(4),
                color: colors.grayColor,
              },
            ]}
            numberOfLines={1}>
            {teacherDetail?.email}
          </Text>
        </View>
        <View style={styles.subjectView}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {teacherDetail?.subjects.map((ele, inde) => (
              <View
                style={[
                  styles.subjectOutline,
                  {marginHorizontal: wp(1), backgroundColor: colors.greenColor},
                ]}
                key={inde}>
                <Text style={styles.descStyle}>{ele?.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
        <View
          style={{gap: moderateScale(8), marginTop: moderateScaleVertical(30)}}>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Classes : </Text>
            <Text style={styles.descStyle}>
              {teacherDetail?.classes?.map(cls => `${cls?.class}, `)}
            </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Qualification : </Text>
            <Text style={styles.descStyle}>{teacherDetail?.qualification}</Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Experience : </Text>
            <Text style={styles.descStyle}>
              {teacherDetail?.experience} years
            </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Tutoring Fee : </Text>
            <Text style={styles.descStyle}>
              <Text style={{color: colors.black, fontWeight: '600'}}>₹ </Text>
              {teacherDetail?.rate}{' '}
            </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Subject : </Text>
            <Text style={styles.descStyle}>
              <Text
                onPress={() => toggleModalSubjectView()}
                style={{
                  color: 'blue',
                  fontSize: hp(1.9),
                  width: '90%',
                  marginLeft: wp(2),
                  fontWeight: '600',
                }}
                numberOfLines={1}>
                View Subject
              </Text>
            </Text>
          </View>

          <View style={styles.descView}>
            <Text style={styles.descStyle}>Language : </Text>
            <Text style={styles.descStyle}>
              <Text
                onPress={() => toggleModalLanguageView()}
                style={{
                  color: 'blue',
                  fontSize: hp(1.9),
                  width: '90%',
                  marginLeft: wp(2),
                  fontWeight: '600',
                }}
                numberOfLines={1}>
                View Language
              </Text>
            </Text>
          </View>

          <View style={styles.descView}>
            <Text style={styles.descStyle}>Address : </Text>
            <Text
              onPress={() => toggleModalAddressView(teacherDetail)}
              style={[
                styles.descStyle,
                {
                  textAlign: 'right',
                  width: '60%',
                  color: 'blue',
                  fontWeight: '600',
                },
              ]}>
              View Address
            </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Tutoring Day :</Text>
            <Text
              style={[styles.descStyle, {width: '70%', textAlign: 'right'}]}>
              {teacherDetail?.tutoringDay?.map(day => `${day?.day}, `)}
            </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Mode :</Text>
            <Text style={styles.descStyle}>{teacherDetail?.mode}</Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Hiring :</Text>
            <Text style={styles.descStyle}>
              {!teacherDetail?.hiring ? 'True' : 'False'}
            </Text>
          </View>
          <Text style={{fontSize: 16, color: '#000', fontWeight: '600'}}>
            Best Time To Call
          </Text>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Timing For Call :</Text>
            <Text style={styles.descStyle}>
              {teacherDetail?.bestTimeToCall}
            </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Tutoring Time :</Text>
            <Text style={styles.descStyle}>{teacherDetail?.tutoringTime}</Text>
          </View>
        </View>
        <View style={styles.btnView}>
          <TouchableOpacity
            style={styles.contactBtn}
            activeOpacity={0.7}
            onPress={toggleModal}>
            <Text style={{...styles.btnText, color: colors.white}}>
              Interested
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.7}>
            <Text style={styles.btnText} onPress={() => navigation.goBack()}>
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Model  for intrasted Btn View*/}
      <Modal style={{margin: 0}} isVisible={isModalVisible}>
        <TouchableOpacity
          activeOpacity={1}
          // onPress={() => setModalVisible(!isModalVisible)}
          style={{flex: 1}}>
          <View style={styles.modalContainer}>
            <View style={{padding: 20}}>
              <Text style={styles.txtStyle}>Enter your requirements</Text>
              <View>
                <View
                  style={{
                    marginTop: moderateScaleVertical(10),
                    marginBottom: 60,
                  }}>
                  <Text style={styles.labelStyle}>Number of students</Text>
                  <TextInputComp
                    value={numStudent}
                    placeholder={'Number of students'}
                    onChangeText={value => setNumStudent(value)}
                    placeholderTextColor={colors.grayColor}
                    inputStyle={{marginBottom: moderateScale(0)}}
                    keyboardType={true}
                  />
                  {numStudentError !== '' && (
                    <Text
                      style={{
                        color: 'red',
                        marginTop: moderateScaleVertical(2),
                      }}>
                      {numStudentError}
                    </Text>
                  )}
                  <View style={{zIndex: 5000}}>
                    <Text style={styles.labelStyle}>Choose Subjects</Text>
                    <DropDownPicker
                      open={openSubject}
                      value={selectedSubject}
                      items={subjects}
                      setOpen={setOpenSubject}
                      setValue={setSelectedSubject}
                      setItems={setSubjects}
                      style={{backgroundColor: '#F6F4F4'}}
                      placeholder="Choose subject"
                      multiple={true}
                      mode="BADGE"
                      badgeDotColors={['#8ac926']}
                      containerStyle={{
                        
                        height: openSubject == true ? '100%' : null,
                      }}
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
                  <View style={{zIndex: 3000}}>
                    <Text style={styles.labelStyle}>Select Class</Text>
                    {/* <ScrollView> */}

                    <DropDownPicker
                      open={openClasses}
                      value={selectedClasses}
                      items={classes}
                      setOpen={setOpenClasses}
                      setValue={setSelectedClasses}
                      setItems={setClasses}
                      style={{backgroundColor: '#F6F4F4'}}
                      placeholder="Select class you want to study"
                      multiple={false}
                      mode="SIMPLE"
                      badgeDotColors={['#8ac926']}
                      containerStyle={{
                        height: openClasses == true ? '100%' : null,
                      }}
                    />

                    {classError !== '' && (
                      <Text
                        style={{
                          color: 'red',
                          marginTop: moderateScaleVertical(5),
                        }}>
                        {classError}
                      </Text>
                    )}
                  </View>
                  {selectedClasses !== '' &&
                  selectedSubject !== '' &&
                  numStudent !== '' ? (
                    <View>
                      <Text
                        style={{
                          ...styles.txtStyle,
                          marginTop: moderateScaleVertical(15),
                          fontWeight: '600',
                        }}>
                        Fee Details
                      </Text>
                      <Text
                        style={{
                          fontWeight: '800',
                          fontSize: hp(2.2),
                          color: 'blue',
                        }}
                        onPress={toggleModalTotleView}>
                        View to Submit
                      </Text>
                    </View>
                  ) : null}
                </View>
              </View>
            </View>
            <View style={{flex: 0.85, justifyContent: 'flex-end'}}>
              <TouchableOpacity
                style={{
                  alignSelf: 'center',
                  borderWidth: wp(1),
                  borderColor: 'red',
                  padding: wp(2),
                  borderRadius: wp(100),
                }}
                activeOpacity={0.7}
                onPress={() => setModalVisible(!isModalVisible)}>
                <Text
                  style={{
                    textAlign: 'center',
                    fontSize: hp(2),
                    color: 'red',
                    fontWeight: '700',
                  }}>
                  ❌
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Model for Subject View   */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisibleTotalView}
        style={{margin: 0}}
        onRequestClose={toggleModalTotleView}>
        <View
          style={[
            styles.modalOverlay,
            {
              backgroundColor: 'rgba(0, 0, 0, .5)',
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
                width: '80%',
                alignSelf: 'center',
                padding: wp(4),
                borderRadius: wp(2),
                maxHeight: hp(50),
              },
            ]}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text
                style={[
                  styles.nameLabel,
                  {
                    width: '100%',
                    textAlign: 'center',
                    alignSelf: 'center',
                    fontSize: hp(2.3),
                    marginBottom: hp(3),
                  },
                ]}
                numberOfLines={1}>
                <Text style={{color: colors.greenColor}}>Want to study </Text>{' '}
              </Text>

              {selectedSubject.map((ele, inde) => (
                <View
                  style={[
                    styles.descStyle,
                    {
                      width: '100%',
                      borderBottomWidth: 1,
                      padding: wp(2),
                      paddingHorizontal: wp(0),
                      flexDirection: 'row',
                      alignSelf: 'center',
                      justifyContent: 'space-between',
                    },
                  ]}
                  numberOfLines={1}
                  key={inde}>
                  <Text
                    style={{
                      fontSize: hp(2.2),
                      color: colors.black,
                      fontWeight: '600',
                    }}>
                    {ele} :{' '}
                  </Text>
                  <Text
                    style={{
                      fontSize: hp(2.2),
                      color: colors.black,
                      fontWeight: '600',
                    }}>
                    ₹ {teacherDetail?.rate}
                  </Text>
                </View>
              ))}
              <View
                style={[
                  styles.descView,
                  {
                    marginTop: hp(2),
                    backgroundColor: 'lightgray',
                    padding: wp(2),
                    borderRadius: wp(1),
                  },
                ]}>
                <Text
                  style={{
                    fontSize: hp(2.2),
                    color: colors.black,
                    fontWeight: '600',
                  }}>
                  Total Amount :{' '}
                </Text>
                <Text
                  style={{
                    fontSize: hp(2.2),
                    color: colors.black,
                    fontWeight: '600',
                  }}>
                  ₹ {selectedSubject.length * teacherDetail?.rate * numStudent}
                </Text>
              </View>
              {classError !== '' && (
                <Text
                  style={{
                    color: 'red',
                    marginTop: moderateScaleVertical(5),
                  }}>
                  {classError}
                </Text>
              )}
              {subjectError !== '' && (
                <Text
                  style={{
                    color: 'red',
                    marginTop: moderateScaleVertical(5),
                  }}>
                  {subjectError}
                </Text>
              )}
              <ButtonComp
                onPress={() => handleSubmit()}
                btnText="Submit"
                btnStyle={styles.btnStyle}
              />

              <TouchableOpacity
                style={[styles.closeButton, {marginTop: hp(2)}]}
                onPress={toggleModalTotleView}>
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
        </View>
      </Modal>
      {/* Model for Subject View   */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisibleSubjectView}
        style={{margin: 0}}
        onRequestClose={toggleModalSubjectView}>
        <View
          style={[
            styles.modalOverlay,
            {
              backgroundColor: 'rgba(0, 0, 0, .5)',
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
                width: '80%',
                alignSelf: 'center',
                padding: wp(4),
                borderRadius: wp(2),
                maxHeight: hp(50),
              },
            ]}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text
                style={[
                  styles.nameLabel,
                  {
                    width: '100%',
                    textAlign: 'center',
                    alignSelf: 'center',
                    fontSize: hp(2.3),
                    marginBottom: hp(3),
                  },
                ]}
                numberOfLines={1}>
                Subject of{' '}
                <Text style={{color: colors.greenColor}}>
                  {teacherDetail?.fullName}
                </Text>{' '}
              </Text>

              <View>
                {teacherDetail?.subjects?.map(sub => (
                  <Text
                    style={[
                      styles.descStyle,
                      {
                        width: '100%',
                        fontSize: hp(2.2),
                        color: colors.black,
                        fontWeight: '600',
                        borderBottomWidth: 1,
                        padding: wp(2),
                      },
                    ]}
                    numberOfLines={1}>
                    {sub?.name}
                  </Text>
                ))}
              </View>
              <TouchableOpacity
                style={[styles.closeButton, {marginTop: hp(2)}]}
                onPress={toggleModalSubjectView}>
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
        </View>
      </Modal>
      {/* Model for Language View   */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisibleLanguageView}
        style={{margin: 0}}
        onRequestClose={toggleModalLanguageView}>
        <View
          style={[
            styles.modalOverlay,
            {
              backgroundColor: 'rgba(0, 0, 0, .5)',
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
                width: '80%',
                alignSelf: 'center',
                padding: wp(4),
                borderRadius: wp(2),
                maxHeight: hp(50),
              },
            ]}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text
                style={[
                  styles.nameLabel,
                  {
                    width: '100%',
                    textAlign: 'center',
                    alignSelf: 'center',
                    fontSize: hp(2.3),
                    marginBottom: hp(3),
                  },
                ]}
                numberOfLines={1}>
                <Text style={{color: colors.greenColor}}>
                  {teacherDetail?.fullName}
                </Text>{' '}
                knows the languages.
              </Text>

              <View>
                {teacherDetail?.language_known?.map(sub => (
                  <Text
                    style={[
                      styles.descStyle,
                      {
                        width: '100%',
                        fontSize: hp(2.2),
                        color: colors.black,
                        fontWeight: '600',
                        borderBottomWidth: 1,
                        padding: wp(2),
                      },
                    ]}
                    numberOfLines={1}>
                    {sub?.name}
                  </Text>
                ))}
              </View>
              <TouchableOpacity
                style={[styles.closeButton, {marginTop: hp(2)}]}
                onPress={toggleModalLanguageView}>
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
        </View>
      </Modal>
      {/* Model for Address View   */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisibleAddressView}
        style={{margin: 0}}
        onRequestClose={toggleModalAddressView}>
        <View
          style={[
            styles.modalOverlay,
            {
              backgroundColor: 'rgba(0, 0, 0, .5)',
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
                width: '80%',
                alignSelf: 'center',
                padding: wp(4),
                borderRadius: wp(2),
                maxHeight: hp(50),
              },
            ]}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text
                style={[
                  styles.nameLabel,
                  {
                    width: '100%',
                    textAlign: 'center',
                    alignSelf: 'center',
                    fontSize: hp(2.3),
                    marginBottom: hp(3),
                  },
                ]}
                numberOfLines={1}>
                Address of{' '}
                <Text style={{color: colors.greenColor}}>
                  {AddressInModel?.fullName || 'Name not available'}
                </Text>{' '}
              </Text>
              <View
                style={{
                  backgroundColor: 'lightgray',
                  borderRadius: wp(2),
                  paddingVertical: hp(1),
                }}>
                <Text
                  style={[
                    styles.descStyle,
                    {
                      textAlign: 'center',
                      fontSize: hp(2.1),
                      marginLeft: wp(-13),
                    },
                  ]}>
                  {AddressInModel?.address?.locality &&
                  AddressInModel?.address?.district &&
                  AddressInModel?.address?.state
                    ? `
            ${AddressInModel?.address?.state}
            ${AddressInModel?.address?.district},${' '}
            ${AddressInModel?.address?.locality},${' '}
                   `
                    : `${'          '}No Location Found`}
                </Text>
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
        </View>
      </Modal>
    </WrapperContainer>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    width: '80%',
    height: moderateScaleVertical(100),
    alignSelf: 'center',
    marginTop: moderateScaleVertical(30),
  },
  nameLabel: {
    fontSize: textScale(16),
    fontWeight: 'bold',
    color: colors.black,
    textAlign: 'center',
    marginVertical: moderateScaleVertical(15),
  },
  descView: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  descStyle: {
    fontSize: textScale(14),
    color: '#363636',
  },
  btnView: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: moderateScaleVertical(25),
  },
  outlineBtn: {
    width: '48%',
    justifyContent: 'center',
    alignItems: 'center',
    height: moderateScaleVertical(44),
    borderRadius: moderateScale(5),
    borderWidth: moderateScale(1),
    borderColor: colors.greenColor,
  },
  contactBtn: {
    width: '48%',
    justifyContent: 'center',
    alignItems: 'center',
    height: moderateScaleVertical(44),
    borderRadius: moderateScale(5),
    backgroundColor: colors.greenColor,
  },
  btnText: {
    fontSize: textScale(20),
    fontWeight: 'bold',
    color: colors.greenColor,
  },

  subjectView: {
    flexDirection: 'row',
    alignSelf: 'center',
    gap: moderateScale(10),
  },

  subjectOutline: {
    padding: moderateScale(5),
    borderWidth: 1,
    borderColor: colors.black,
    borderRadius: wp(1),
  },

  profileView: {
    height: moderateScaleVertical(96),
    width: moderateScale(96),
    alignSelf: 'center',
  },

  imgStayle: {
    height: moderateScaleVertical(96),
    width: moderateScale(96),
  },
  modalContainer: {
    width: '100%',
    // height: moderateScaleVertical(604),
    height: '100%',
    backgroundColor: '#FBFBFB',
    alignSelf: 'center',
    borderTopRightRadius: moderateScale(10),
    borderTopLeftRadius: moderateScale(10),
    position: 'absolute',
    bottom: -18,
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
    marginTop: moderateScale(30),
    height: moderateScale(44),
    width: moderateScale(179),
  },
});
export default TeacherDetails;
