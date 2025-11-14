//import liraries
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
  ScrollView,
  BackHandler,
  Alert,
} from 'react-native';
import WrapperContainer from '../../../../Components/WrapperContainer';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import HeaderComp from '../../../../Components/HeaderComp';
import colors from '../../../../styles/colors';
import imagePath from '../../../../constants/imagePath';
import {hp, wp} from '../../../../constants/Responsive';
import {Modal} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';

// create a component
const PaymentSuccess = ({route}) => {
  const data = route?.params?.data;
  // console.log("datadatadatadata Parmod subject ",data);
  const calltoNumber = number => {
    // console.log('adwads', number);
    Linking.openURL(`tel:+91${number}`).catch(err =>
      console.error('Error opening dialer:', err),
    );
  };
  const [modalVisibleLanguageView, setModalVisibleLanguageView] =
    useState(false);
  const [modalVisibleSubjectView, setModalVisibleSunjectView] = useState(false);
  const [modalVisibleDayView, setModalVisibleDayView] = useState(false);
  const toggleModalLanguageView = item => {
    setModalVisibleLanguageView(!modalVisibleLanguageView);
  };
  const toggleModalSubjectView = item => {
    setModalVisibleSunjectView(!modalVisibleSubjectView);
  };
  const toggleModalDayView = item => {
    setModalVisibleDayView(!modalVisibleDayView);
  };

  const navigation = useNavigation();
  // BackHandler Alert
  useEffect(() => {
    const backAction = () => {
      Alert.alert('Are you sure?', 'Do you want to go back?', [
        {
          text: 'Cancel',
          onPress: () => null,
          style: 'cancel',
        },
        {text: 'go Back', onPress: () => navigation.navigate('T_Home')},
      ]);
      return true;
    };
    BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', backAction);
    };
  }, [navigation]);
  return (
    <WrapperContainer
      containerStyle={{marginHorizontal: wp(0), paddingHorizontal: 3}}>
      <HeaderComp onPressLeft={() => navigation.goBack()} />
      <Text
        style={{
          color: colors.greenColor,
          fontSize: hp(2.5),
          fontWeight: '700',
          textAlign: 'center',
          marginBottom: hp(2),
        }}>
        Student Details
      </Text>
      <View style={styles.container}>
        <Text style={styles.nameLabel}>{data?.fullName}</Text>
        <View
          style={{gap: moderateScale(8), marginTop: moderateScaleVertical(10)}}>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Gender : </Text>
            <Text style={styles.descStyle}>{data?.gender} </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Father’s Name : </Text>
            <Text style={styles.descStyle}>{data?.fatherName} </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Mother’s Name : </Text>
            <Text style={styles.descStyle}>{data?.motherName}</Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Email Address : </Text>
            <Text onPress={()=>{
              Linking.openURL(`mailto:${data?.email}`).catch((err) => console.error('Failed to open email client', err));
            }}
              style={[
                styles.descStyle,
                {flex: 1, color: 'blue', textAlign: 'right'},
              ]}
              numberOfLines={2}>  
              {data?.email}
            </Text>
          </View>
          <View style={[styles.descView, {}]}>
            <Text style={styles.descStyle}>Class : </Text>
            <View style={{flexDirection: 'row'}}>
              {data?.classes?.map(sub => (
                <Text
                  style={[
                    styles.descStyle,
                    {
                      // flex:1,
                      fontSize: textScale(14),
                      color: colors.black,
                    },
                  ]}
                >
                  {sub?.class},
                </Text>
              ))}
            </View>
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
                }}
                numberOfLines={1}>
                View Subject
              </Text>
            </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Tutoring Day :</Text>
            <Text style={styles.descStyle}>
              <Text
                onPress={() => toggleModalDayView()}
                style={{
                  color: 'blue',
                  fontSize: hp(1.9),
                  width: '90%',

                  marginLeft: wp(2),
                  textAlign: 'right',
                }}
                numberOfLines={1}>
                View Day
              </Text>
            </Text>
          </View>

          {/* not getting this from Api  */}
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Languages : </Text>
            <Text style={styles.descStyle}>
              <Text
                onPress={() => toggleModalLanguageView()}
                style={{
                  color: 'blue',
                  fontSize: hp(1.9),
                  width: '90%',
                  marginLeft: wp(2),
                }}
                numberOfLines={1}>
                View Language
              </Text>
            </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Board of education : </Text>
            <Text style={styles.descStyle}>{data?.board[0]?.boards}</Text>
          </View>
        </View>

        <View style={styles.btnView}>
          <TouchableOpacity
            style={styles.contactBtn}
            activeOpacity={0.7}
            onPress={() => calltoNumber(data?.mobile)}>
            <View>
              <Image
                source={imagePath.phone}
                resizeMode="contain"
                style={styles.imageStyle}
              />
            </View>
            <Text
              style={{
                ...styles.btnText,
                color: colors.white,
                fontWeight: '500',
              }}>
              +91 {data?.mobile}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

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
                style={{
                  width: '100%',
                  textAlign: 'center',
                  alignSelf: 'center',
                  fontSize: hp(2.5),
                  fontWeight: '700',
                  color: colors.greenColor,
                  marginBottom: hp(3),
                }}>
                Student Subjects
              </Text>
              <View>
                {data?.subjects.map((sub, ind) => (
                  <Text
                    key={`subj${ind}`}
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
                    ]}>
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
                style={{
                  width: '100%',
                  textAlign: 'center',
                  alignSelf: 'center',
                  fontSize: hp(2.5),
                  fontWeight: '700',
                  color: colors.greenColor,
                  marginBottom: hp(3),
                }}>
                Student Languages
              </Text>
              <View>
                {data?.language_known?.map(sub => (
                  <Text
                    numberOfLines={2}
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
                    ]}>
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

      {/* Model for Day View   */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisibleDayView}
        style={{margin: 0}}
        onRequestClose={toggleModalDayView}>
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
                style={{
                  width: '100%',
                  textAlign: 'center',
                  alignSelf: 'center',
                  fontSize: hp(2.5),
                  fontWeight: '700',
                  color: colors.greenColor,
                  marginBottom: hp(3),
                }}>
                Student Tutorin Day
              </Text>
              <View>
                {data?.tutoringDay?.map(sub => (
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
                    ]}>
                    {sub?.day}
                  </Text>
                ))}
              </View>
              <TouchableOpacity
                style={[styles.closeButton, {marginTop: hp(2)}]}
                onPress={toggleModalDayView}>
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
    width: '90%',
    // backgroundColor: 'black',
    height: moderateScaleVertical(100),
    alignSelf: 'center',
    marginTop: moderateScaleVertical(10),
  },
  nameLabel: {
    fontSize: textScale(16),
    fontWeight: 'bold',
    color: colors.black,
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
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScaleVertical(25),
  },
  contactBtn: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    height: moderateScaleVertical(44),
    borderRadius: moderateScale(5),
    backgroundColor: colors.greenColor,
    flexDirection: 'row',
  },
  btnText: {
    fontSize: textScale(20),
    fontWeight: 'bold',
    color: colors.greenColor,
  },
  imageStyle: {
    width: moderateScale(20),
    height: moderateScale(20),
    marginRight: moderateScale(8),
  },
});
export default PaymentSuccess;
