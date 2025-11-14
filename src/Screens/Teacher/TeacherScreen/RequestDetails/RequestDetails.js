//import liraries
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import WrapperContainer from '../../../../Components/WrapperContainer';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import HeaderComp from '../../../../Components/HeaderComp';
import colors from '../../../../styles/colors';
import Modal from 'react-native-modal';
import imagePath from '../../../../constants/imagePath';
import {ToastModel} from '../../../../Components/ToastModel';
import {APIRequest, StudentApiUrl} from '../../../../apiConfig/apiurl';

import RazorpayCheckout from 'react-native-razorpay';
import {hp, wp} from '../../../../constants/Responsive';

// create a component
const RequestDetails = ({navigation, route}) => {
  const request = route.params.request;
  // {
  //   console.log('sumit kkkkkk....',request)
  // }
  const [profileDate, setprofileDate] = useState(null);
  const [isModalVisible, setModalVisible] = useState(false);
  const [loading, setloading] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const proceesToPayHandler = () => {
    setloading(true);
    let config = {
      url: `${StudentApiUrl.createPayment}`,
      method: 'post',
      body: {
        queryId: request && request?._id,
      },
    };
    APIRequest(
      config,
      res => {
        setloading(false);
        razerPay(res?.keyId, res?.data);
      },
      err => {
        if (err?.message) {
          setloading(false);
          ToastModel({type: 'error', text2: err?.message});
        }
      },
    );
  };

  const razerPay = (keyId, data) => {
    setModalVisible(!isModalVisible);
    navigation.navigate('Processing', {
      request: data,
      keyId: keyId,
      profile: profileDate,
    });
  };
  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    let config = {
      url: `${StudentApiUrl.getDetails}`,
      method: 'get',
    };
    APIRequest(
      config,
      res => {
        setprofileDate(res?.user);
      },
      err => {
        if (err?.message) {
          ToastModel({type: 'error', text2: err?.message});
        }
      },
    );
  };
  // for Model
  const [modalVisibleSubjectView, setModalVisibleSunjectView] = useState(false);
  const toggleModalSubjectView = req => {
    setModalVisibleSunjectView(!modalVisibleSubjectView);
  };
  const [modalVisibleLanguageView, setModalVisibleLanguageView] =
    useState(false);
  const toggleModalLanguageView = req => {
    setModalVisibleLanguageView(!modalVisibleLanguageView);
  };

  const [modalVisibleAddressView, setModalVisibleAddressView] = useState(false);
  const [AddressInModel, setAddressInModel] = useState([]);
  const toggleModalAddressView = item => {
    setAddressInModel(request);
    setModalVisibleAddressView(!modalVisibleAddressView);
  };
  return (
    <WrapperContainer
      containerStyle={{marginHorizontal: wp(-3), paddingHorizontal: wp(4)}}>
      <HeaderComp />
      <View style={styles.container}>
        <Text style={styles.nameLabel}>{request?.userDetails?.fullName}</Text>
        <View
          style={{gap: moderateScale(8), marginTop: moderateScaleVertical(10)}}>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Father’s Name : </Text>
            <Text style={styles.descStyle}>
              {request?.userDetails?.fatherName}
            </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Mother’s Name : </Text>
            <Text style={styles.descStyle}>
              {request?.userDetails?.motherName}
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={styles.descStyle}>Class- </Text>
            <View style={{flexDirection: 'row'}}>
              {request?.userDetails?.classes?.map(sub => (
                <Text style={[styles.descStyle, {flexDirection: 'row'}]}>
                  {sub?.class}
                  {', '}
                </Text>
              ))}
            </View>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Number Of Students : </Text>
            <Text style={styles.descStyle}>{request?.numberOfStudent}</Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
            }}>
            <Text style={[styles.descStyle]}>Subject :</Text>
            <Text style={styles.descStyle}>
              <Text
                onPress={() => toggleModalSubjectView()}
                style={{
                  color: 'blue',
                  fontSize: hp(2),
                  width: '90%',
                  fontWeight: '600',
                  marginLeft: wp(2),
                }}
                numberOfLines={1}>
                View Subject
              </Text>
            </Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
            }}>
            <Text style={[styles.descStyle]}>Subject Language :</Text>
            <Text style={styles.descStyle}>
              <Text
                onPress={() => toggleModalLanguageView()}
                style={{
                  color: 'blue',
                  fontSize: hp(2),
                  width: '90%',
                  marginLeft: wp(2),
                  fontWeight: '600',
                }}
                numberOfLines={1}>
                View Language
              </Text>
            </Text>
          </View>
          <View
            style={[
              styles.descView,
              {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: hp(2),
              },
            ]}>
            <Text style={styles.descStyle}>Address : </Text>
            <Text
              onPress={() => toggleModalAddressView(request)}
              style={[
                styles.descStyle,
                {
                  textAlign: 'right',
                  width: '60%',
                  color: 'blue',
                  fontWeight: '600',
                  fontSize: hp(1.9),
                },
              ]}>
              View Address
            </Text>
          </View>
          <View
            style={[
              styles.descView,
              {justifyContent: 'space-between', marginTop: hp(-2)},
            ]}>
            <Text style={styles.descStyle}>Tutoring Day :</Text>
            <Text
              style={{width: '60%', flexDirection: 'row', textAlign: 'right'}}>
              {request?.userDetails?.tutoringDay?.map(sub => (
                <Text
                  style={[styles.descStyle, {flexDirection: 'row'}]}
                  numberOfLines={2}>
                  {sub?.day}
                  {', '}
                </Text>
              ))}
            </Text>
          </View>

          <View style={styles.descView}>
            <Text style={styles.descStyle}>Tutoring Time : </Text>
            <Text style={styles.descStyle}>{request?.tutoringTime}</Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Board of education : </Text>
            <Text style={styles.descStyle}>{request?.board}</Text>
          </View>
          {/* <View style={styles.descView}>
            <Text style={styles.descStyle}>Fee :</Text>
            <Text style={styles.descStyle}><Text style={{fontWeight:'700'}}>₹</Text>{' '}{request?.fee}</Text>
          </View> */}
        </View>
        <View style={styles.btnView}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.outlineBtn}
            activeOpacity={0.7}>
            <Text style={styles.btnText}>Not Interested</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contactBtn}
            activeOpacity={0.7}
            onPress={toggleModal}>
            <Text style={{...styles.btnText, color: colors.white}}>
              Contact
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* Model Open for payment  */}
      <Modal isVisible={isModalVisible}>
        <View style={{flex: 1}}>
          <View style={styles.modalContainer}>
            <View style={{width: '95%', justifyContent: 'center'}}>
              <Image
                source={imagePath.paymentImg}
                style={{
                  height: moderateScale(200),
                  width: moderateScale(210),
                  alignSelf: 'center',
                }}
              />
              <Text style={styles.modalText}>
                To get the contact details of the student.
              </Text>
              <Text style={styles.modalText}>
                {' '}
                Make the payment of{' '}
                <Text
                  style={{
                    fontSize: hp(2.3),
                    color: 'black',
                    fontWeight: '700',
                  }}>
                  ₹ 499
                </Text>{' '}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.payBtn}
              activeOpacity={0.7}
              onPress={() => proceesToPayHandler()}>
              {loading ? (
                <ActivityIndicator size="large" color={colors.white} />
              ) : (
                <Text style={{...styles.btnText, color: colors.white}}>
                  Proceed to pay
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setModalVisible(!isModalVisible)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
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
                  {request?.userDetails?.fullName || 'Name not available'}
                </Text>{' '}
              </Text>
              <View>
                {request?.subjects && request?.subjects?.length > 0 ? (
                  request?.subjects.map(sub => (
                    <Text
                      key={sub._id}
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
                  ))
                ) : (
                  <Text>No subjects available</Text>
                )}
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
                Language of{' '}
                <Text style={{color: colors.greenColor}}>
                  {request?.userDetails?.fullName || 'Name not available'}
                </Text>{' '}
              </Text>
              <View>
                {request?.language_known &&
                request.language_known.length > 0 ? (
                  request.language_known.map(sub => (
                    <Text
                      key={sub._id}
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
                  ))
                ) : (
                  <Text>No Language available</Text>
                )}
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
                  {AddressInModel?.userDetails?.fullName ||
                    'Name not available'}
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
                  {AddressInModel?.userDetails?.address?.locality &&
                  AddressInModel?.userDetails?.address?.district &&
                  AddressInModel?.userDetails?.address?.state
                    ? `
                  ${AddressInModel?.userDetails?.address?.state}
                  ${AddressInModel?.userDetails?.address?.district},${' '}
                  ${AddressInModel?.userDetails?.address?.locality},${' '}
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
  // *********** Modal CSS *****************
  modalContainer: {
    width: '95%',
    height: moderateScaleVertical(451),
    backgroundColor: '#FBFBFB',
    alignSelf: 'center',
    borderTopRightRadius: moderateScale(10),
    borderTopLeftRadius: moderateScale(10),
    marginTop: moderateScaleVertical(150),
    // justifyContent: 'center',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  modalText: {
    // marginTop: moderateScaleVertical(10),
    fontSize: textScale(16),
    color: '#525252',
    textAlign: 'center',
  },
  cancelText: {
    fontSize: textScale(20),
    color: 'red',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  payBtn: {
    width: moderateScale(163),
    justifyContent: 'center',
    alignItems: 'center',
    height: moderateScaleVertical(44),
    borderRadius: moderateScale(5),
    backgroundColor: colors.greenColor,
    alignSelf: 'center',
    marginTop: moderateScaleVertical(15),
  },
});
export default RequestDetails;
