//import liraries
import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Linking,
} from 'react-native';
import WrapperContainer from '../../../../Components/WrapperContainer';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import HeaderComp from '../../../../Components/HeaderComp';
import colors from '../../../../styles/colors';
import {FlashList} from '@shopify/flash-list';
import moment from 'moment';
import {hp, wp} from '../../../../constants/Responsive';
import {ActivityIndicator, Modal} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

// create a component
const PaymentHistory = ({navigation}) => {
  const [showDetail, setShowDetail] = useState(false);
  const [connectedUsers, setConnectedUsers] = useState([]);
  const [paymentData, setPaymentData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const _paymentHistory = async () => {
    try {
      setLoading(true);
      const teacherToken = await AsyncStorage.getItem('teacherToken');
      if (!teacherToken) {
        console.log('No teacher token found');
        return;
      }
      setLoading(true);
      const response = await axios.get(
        'https://api.eltutor.in/api/transaction/get',
        {
          headers: {
            Authorization: `Bearer ${teacherToken}`,
          },
        },
      );
      setPaymentData(response.data?.data);
    } catch (err) {
      console.log('Error:', err);
      setError(err.response ? err.response.data : err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    _paymentHistory();
  }, []);
  // for Model
  const [modalVisibleSubjectView, setModalVisibleSunjectView] = useState(false);
  const [subjectInModel, setSubjectInModel] = useState([]);

  const toggleModalSubjectView = item => {
    setSubjectInModel(item);
    setModalVisibleSunjectView(!modalVisibleSubjectView);
  };
  const [modalVisibleLanguageView, setModalVisibleLanguageView] =
    useState(false);
  const [LanguageInModel, setLanguageInModel] = useState([]);
  const toggleModalLanguageView = item => {
    setLanguageInModel(item);
    setModalVisibleLanguageView(!modalVisibleLanguageView);
  };
  const [modalVisibleAddressView, setModalVisibleAddressView] = useState(false);
  const [AddressInModel, setAddressInModel] = useState([]);
  const toggleModalAddressView = item => {
    setAddressInModel(item);
    setModalVisibleAddressView(!modalVisibleAddressView);
  };
  const renderItem = useCallback(
    ({item, index}) => {
      return (
        <View activeOpacity={0.7}>
          <View style={styles.cardView}>
            <View style={styles.horizentalView}>
              <View style={{...styles.horizentalView}}>
                <View style={[styles.profileView, {}]}>
                  {item?.relatedDetailsStudent?.image ? (
                    <Image
                      source={{uri: item?.relatedDetailsStudent?.image}}
                      style={{
                        width: '100%',
                        height: '100%',
                        resizeMode: 'cover',
                        borderRadius: wp(100),
                      }}
                    />
                  ) : (
                    <Text style={[styles.insideLetter, {color: 'white'}]}>
                      {'D'}
                    </Text>
                  )}
                </View>

                <View>
                  <Text
                    style={[
                      styles.nameLabel,
                      {width: wp(30), fontSize: hp(2), marginLeft: wp(-2)},
                    ]}
                    numberOfLines={1}>
                    {/* {item?.userDetails?.fullName} */}
                    {item?.relatedDetailsStudent?.fullName};
                  </Text>
                </View>
                {index === 0 ? <Text style={styles.newLabel}>New</Text> : null}
              </View>

              <View>
                <Text style={styles.timeLabel}>
                  {moment(item?.createdAt).calendar()}
                </Text>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: hp(0.5),
              }}>
              <Text
                style={{
                  fontSize: hp(1.9),
                  color: colors.black,
                  fontWeight: '700',
                }}>
                Invoice No :{' '}
              </Text>
              <Text
                style={{
                  fontSize: hp(1.9),
                  color: '#757575',
                  fontWeight: '700',
                }}>
                {item?.invoiceNo}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: hp(0.5),
              }}>
              <Text
                style={{
                  fontSize: hp(1.9),
                  color: colors.black,
                  fontWeight: '700',
                }}>
                OrderId No :{' '}
              </Text>
              <Text
                style={{
                  fontSize: hp(1.9),
                  color: '#757575',
                  fontWeight: '700',
                }}>
                {item?.orderId}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: hp(0.5),
              }}>
              <Text
                style={{
                  fontSize: hp(1.9),
                  color: colors.black,
                  fontWeight: '700',
                }}>
                PaymentId No :{' '}
              </Text>
              <Text
                style={{
                  fontSize: hp(1.9),
                  color: '#757575',
                  fontWeight: '700',
                }}>
                {item?.paymentId}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <Text
                style={{
                  color: colors.greenColor,
                  fontSize: hp(2.3),
                  fontWeight: '700',
                  marginTop: hp(0.5),
                }}>
                Student Details
              </Text>
            </View>
            <View style={styles.descView}>
              <View style={{gap: 3}}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}>
                  <Text
                    style={[
                      styles.descStyle,
                      {color: colors.black, fontWeight: '700'},
                    ]}>
                    {' '}
                    Name:
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.descStyle,
                      {width: wp(60), textAlign: 'right'},
                    ]}>
                    {item?.relatedDetailsStudent?.fullName}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}>
                  <Text
                    style={[
                      styles.descStyle,
                      {color: colors.black, fontWeight: '700'},
                    ]}>
                    {' '}
                    Father Name:
                  </Text>
                  <Text
                    style={[
                      styles.descStyle,
                      {width: wp(50), textAlign: 'right'},
                    ]}
                    numberOfLines={1}>
                    {item?.relatedDetailsStudent?.fatherName}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}>
                  <Text
                    style={[
                      styles.descStyle,
                      {color: colors.black, fontWeight: '700'},
                    ]}>
                    {' '}
                    mother Name:
                  </Text>
                  <Text
                    style={[
                      styles.descStyle,
                      {width: wp(50), textAlign: 'right'},
                    ]}
                    numberOfLines={1}>
                    {item?.relatedDetailsStudent?.motherName}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}>
                  <Text
                    style={[
                      styles.descStyle,
                      {color: colors.black, fontWeight: '700'},
                    ]}>
                    {' '}
                    Contact:
                  </Text>
                  <Text
                    onPress={() =>
                      Linking.openURL(
                        `tel:+91${item?.relatedDetailsStudent?.mobile}`,
                      ).catch(err =>
                        console.error('Error opening dialer:', err),
                      )
                    }
                    style={[
                      styles.descStyle,
                      {color: 'blue', fontWeight: '700'},
                    ]}>
                    {item?.relatedDetailsStudent?.mobile}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}>
                  <Text
                    style={[
                      styles.descStyle,
                      {color: colors.black, fontWeight: '700'},
                    ]}>
                    {' '}
                    Gmail:
                  </Text>
                  <Text
                    onPress={() => {
                      Linking.openURL(
                        `mailto:${item?.relatedDetailsStudent?.email}`,
                      ).catch(err =>
                        console.error('Failed to open email client', err),
                      );
                    }}
                    style={[
                      styles.descStyle,
                      {
                        width: '80%',
                        textAlign: 'right',
                        color: 'blue',
                        fontWeight: '700',
                      },
                    ]}
                    numberOfLines={2}>
                    {item?.relatedDetailsStudent?.email}
                  </Text>
                </View>

                <View
                  style={{
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                  }}>
                  <Text
                    style={[
                      styles.descStyle,
                      {color: colors.black, fontWeight: '700'},
                    ]}>
                    Subject :
                  </Text>
                  <Text style={styles.descStyle}>
                    <Text
                      onPress={() => toggleModalSubjectView(item)}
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
                  <Text
                    style={[
                      styles.descStyle,
                      {fontWeight: '700', color: colors.black},
                    ]}>
                    Language :
                  </Text>
                  <Text style={styles.descStyle}>
                    <Text
                      onPress={() => toggleModalLanguageView(item)}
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
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                    marginTop: hp(-0.5),
                  }}>
                  <Text
                    style={[
                      styles.descStyle,
                      {color: colors.black, fontWeight: '700'},
                    ]}>
                    Classes :{' '}
                  </Text>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    {item?.relatedDetailsStudent?.classes?.map(sub => (
                      <Text style={[styles.descStyle]} numberOfLines={1}>
                        {sub?.class},{' '}
                      </Text>
                    ))}
                  </View>
                </View>
                {/* <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',width:'100%',}}>
   <Text style={[styles.descStyle,{color:colors.black,fontWeight:'700'}]}>Student Tutoring Time:</Text>
   <View style={{flexDirection:'row',alignItems:'center'}}>
   </View>
   </View> */}
                <View style={styles.descView}>
                  <Text style={[styles.descStyle, {fontWeight: '700'}]}>
                    Student Address :{' '}
                  </Text>
                  <Text
                    onPress={() => toggleModalAddressView(item)}
                    style={[
                      styles.descStyle,
                      {
                        textAlign: 'right',
                        width: '60%',
                        color: 'blue',
                        fontSize: hp(2),
                        fontWeight: '600',
                      },
                    ]}>
                    View Address
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      );
    },
    [connectedUsers],
  );

  return (
    <WrapperContainer
      containerStyle={{marginHorizontal: wp(0), paddingHorizontal: wp(1)}}>
      <HeaderComp
        leftText="Payment History"
        leftTextStyle={{fontWeight: 'bold', fontSize: textScale(18)}}
      />
      {loading && <ActivityIndicator size="small" color={colors.greenColor} />}

      <ScrollView
        contentContainerStyle={{paddingBottom: hp(10)}}
        style={styles.container}
        showsVerticalScrollIndicator={false}>
        <FlashList
          data={paymentData}
          renderItem={renderItem}
          estimatedItemSize={200}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(1)}}
          ItemSeparatorComponent={() => (
            <View style={{height: moderateScale(10)}} />
          )}
          ListEmptyComponent={() => (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                flex: 1,
              }}>
              <Text
                style={{
                  fontSize: hp(2.5),
                  color: colors.grayColor,
                }}>
                No Payment Found !🔍
              </Text>
            </View>
          )}
          // ListEmptyComponent={listEmtComp}
        />
      </ScrollView>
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
                  {subjectInModel?.relatedDetailsStudent?.fullName ||
                    'Name not available'}
                </Text>{' '}
              </Text>
              <View>
                {subjectInModel?.relatedDetailsStudent?.subjects &&
                subjectInModel?.relatedDetailsStudent?.subjects?.length > 0 ? (
                  subjectInModel?.relatedDetailsStudent?.subjects.map(sub => (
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
                  {LanguageInModel?.relatedDetailsStudent?.fullName ||
                    'Name not available'}
                </Text>{' '}
              </Text>
              <View>
                {LanguageInModel?.relatedDetailsStudent?.language_known &&
                LanguageInModel?.relatedDetailsStudent?.language_known?.length >
                  0 ? (
                  LanguageInModel?.relatedDetailsStudent?.language_known.map(
                    sub => (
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
                    ),
                  )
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
                  {AddressInModel?.relatedDetailsStudent?.fullName ||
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
                  {AddressInModel?.relatedDetailsStudent?.address?.locality &&
                  AddressInModel?.relatedDetailsStudent?.address?.district &&
                  AddressInModel?.relatedDetailsStudent?.address?.state
                    ? `
                  ${AddressInModel?.relatedDetailsStudent?.address?.state}
                  ${
                    AddressInModel?.relatedDetailsStudent?.address?.district
                  },${' '}
                  ${
                    AddressInModel?.relatedDetailsStudent?.address?.locality
                  },${' '}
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
  profileView: {
    width: moderateScale(30),
    height: moderateScale(30),
    borderRadius: moderateScale(15),
    backgroundColor: '#5105F1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnView: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScaleVertical(25),
  },
  timeLabel: {
    fontSize: textScale(14),
    color: '#696969',
  },
  cardView: {
    borderWidth: 1,
    borderColor: colors.greenColor,
    borderRadius: moderateScale(10),
    padding: moderateScale(15),
  },
  downArrowImg: {
    tintColor: '#757575',
    width: moderateScale(15),
    height: moderateScaleVertical(15),
  },
  newLabel: {
    fontSize: textScale(14),
    fontWeight: 'bold',
    color: '#F2A40D',
  },
  rightIcon: {
    tintColor: '#757575',
    width: moderateScale(15),
    height: moderateScaleVertical(15),
  },
  horizentalView: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
export default PaymentHistory;
