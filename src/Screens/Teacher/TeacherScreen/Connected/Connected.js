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
  RefreshControl,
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
import {FlashList} from '@shopify/flash-list';
import {
  APIRequest,
  APIRequestTeacher,
  StudentApiUrl,
} from '../../../../apiConfig/apiurl';
import {hp, wp} from '../../../../constants/Responsive';
import {ActivityIndicator, Modal} from 'react-native-paper';

// create a component
const Connected = ({navigation, item}) => {
  const [showDetail, setShowDetail] = useState(false);
  const [connectedUsers, setConnectedUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // setRefreshing(true)
    getData();
    // setRefreshing(false)
  }, []);
  const getData = () => {
    setLoading(true);
    let config = {
      url: `${StudentApiUrl.getConnecctedStudent}`,
      method: 'get',
    };
    APIRequestTeacher(
      config,
      res => {
        setRequests(res?.data);
        setLoading(false);
      },
      err => {
        if (err?.message) {
          ToastModel({type: 'error', text2: err?.message});
          setLoading(false);
        }
      },
    );
  };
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
    (connectedUser, index) => {
      const {item} = connectedUser;
      return (
        <View key={index}>
          <StudentList item={item} />
        </View>
      );
    },
    [connectedUsers],
  );

  const StudentList = item => {
    const [details, setdetails] = useState(false);
    return (
      <View style={[styles.cardView]}>
        <Text style={styles.nameLabel}>{item?.item?.fullName}</Text>
        <ScrollView
          style={{
            gap: moderateScale(8),
            marginTop: moderateScaleVertical(10),
          }}>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Class : </Text>
            <Text style={styles.descStyle}>
              {item?.item?.classes?.map(sub => `${sub?.class},`)}{' '}
            </Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              marginTop: hp(1),
            }}>
            <Text style={[styles.descStyle]}>Subject :</Text>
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
            <Text style={[styles.descStyle]}>Subject Language :</Text>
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
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Address : </Text>
            <Text
              onPress={() => toggleModalAddressView(item)}
              style={[
                styles.descStyle,
                {
                  textAlign: 'right',
                  width: '60%',
                  color: 'blue',
                  fontWeight: '700',
                  fontSize: hp(2),
                },
              ]}>
              View Address
            </Text>
          </View>
          <View style={{alignSelf: 'flex-end'}}>
            <TouchableOpacity
              style={{}}
              activeOpacity={0.7}
              onPress={() => setdetails(!details)}>
              <Text
                style={{
                  color: colors.greenColor,
                  fontWeight: '600',
                  fontSize: hp(2),
                }}>
                View More
              </Text>
            </TouchableOpacity>
          </View>
          {details ? (
            <View style={{marginTop: 10}}>
              <View style={styles.descView}>
                <Text style={styles.descStyle}>Board Of Education : </Text>
                {/* <Text style={styles.descStyle}>{item?.item?.board}</Text> */}
                <Text style={styles.descStyle}>
                  {item?.item?.board?.map(bor => `${bor?.boards}, `)}
                </Text>
              </View>
              <View style={[styles.descView, {marginTop: 5}]}>
                <Text style={styles.descStyle}>Tution Mode : </Text>
                <Text style={styles.descStyle}>{item?.item?.mode}</Text>
              </View>
              <View style={[styles.descView, {marginTop: 5}]}>
                <Text style={styles.descStyle}>Contect : </Text>
                <TouchableOpacity
                  onPress={() => handlePhoneNumberClick(item?.item?.mobile)}>
                  <Text style={[styles.descStyle, {color: 'blue'}]}>
                    {item?.item?.mobile}
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[styles.descView, {marginTop: 5}]}>
                <Text style={styles.descStyle}>Gender : </Text>
                <Text style={styles.descStyle}>{item?.item?.gender}</Text>
              </View>
              <View style={[styles.descView, {marginTop: 5}]}>
                <Text style={styles.descStyle}>Father Name : </Text>
                <Text
                  style={[
                    styles.descStyle,
                    {textAlign: 'right', width: wp(40)},
                  ]}
                  numberOfLines={2}>
                  {item?.item?.fatherName}
                </Text>
              </View>
              <View style={[styles.descView, {marginTop: 5}]}>
                <Text style={styles.descStyle}>Mother Name : </Text>
                <Text
                  style={[
                    styles.descStyle,
                    {textAlign: 'right', width: wp(40)},
                  ]}
                  numberOfLines={2}>
                  {item?.item?.motherName}
                </Text>
              </View>
            </View>
          ) : null}
        </ScrollView>
      </View>
    );
  };
  return (
    <WrapperContainer containerStyle={{marginHorizontal: wp(0)}}>
      <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
      <HeaderComp />
<Text style={{color:colors.black,fontSize:hp(3),fontWeight:'600',marginTop:hp(2),}}>Connected</Text>
<View style={{flex:.4}}/>


      </View>
      {loading ? (
        <ActivityIndicator size="small" color={colors.greenColor} />
      ) : (
        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={getData} />
          }
          style={styles.container}
          showsVerticalScrollIndicator={false}>
          {requests.length > 0 ? (
            <FlashList
              data={requests}
              renderItem={renderItem}
              estimatedItemSize={200}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={() => (
                <View style={{height: moderateScale(10)}} />
              )}
            />
          ) : (
            <View style={[styles.cardView]}>
              <Text style={{fontSize: 16, textAlign: 'center', color: '#000'}}>
                No Connected Student Found
              </Text>
            </View>
          )}
          <Text style={{marginTop: hp(15)}} />
        </ScrollView>
      )}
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
                  {subjectInModel?.item?.fullName || 'Name not available'}
                </Text>{' '}
              </Text>
              <View>
                {subjectInModel?.item?.subjects &&
                subjectInModel?.item?.subjects?.length > 0 ? (
                  subjectInModel?.item?.subjects.map(sub => (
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
                  {LanguageInModel?.item?.fullName || 'Name not available'}
                </Text>{' '}
              </Text>
              <View>
                {LanguageInModel?.item?.language_known &&
                LanguageInModel?.item?.language_known.length > 0 ? (
                  LanguageInModel?.item?.language_known.map(sub => (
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
                  {AddressInModel?.item?.fullName || 'Name not available'}
                </Text>{' '}
              </Text>
              <View style={{backgroundColor: 'lightgray', borderRadius: wp(2)}}>
                <Text
                  style={[
                    styles.descStyle,
                    {textAlign: 'center', marginLeft: wp(-13)},
                  ]}>
                  {AddressInModel?.item?.address?.locality &&
                  AddressInModel?.item?.address?.district &&
                  AddressInModel?.item?.address?.state
                    ? `
                  ${AddressInModel?.item?.address?.state}
                  ${AddressInModel?.item?.address?.district},${' '}
                  ${AddressInModel?.item?.address?.locality},${' '}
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
const handlePhoneNumberClick = phoneNumber => {
  const phoneUrl = `tel:${phoneNumber}`;
  Linking.openURL(phoneUrl).catch(err =>
    console.error('Error opening dialer:', err),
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
});

export default Connected;
