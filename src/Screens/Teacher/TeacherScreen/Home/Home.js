//import liraries
import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  BackHandler,
  Alert,
} from 'react-native';
import WrapperContainer from '../../../../Components/WrapperContainer';
import imagePath from '../../../../constants/imagePath';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import colors from '../../../../styles/colors';
import {FlashList} from '@shopify/flash-list';
import {ToastModel} from '../../../../Components/ToastModel';
import {APIRequest, StudentApiUrl} from '../../../../apiConfig/apiurl';
import moment from 'moment';
import {hp, wp} from '../../../../constants/Responsive';
import {ActivityIndicator, Modal} from 'react-native-paper';
import SliderAutoPlay from '../../../../Components/SliderAutoPlay';
import {useFocusEffect} from '@react-navigation/native';
// create a component
const Home = ({navigation}) => {
  const [requests, setRequests] = useState([]);
  const [address, setAddress] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setRefreshing(true);
    getData();
    setRefreshing(false);
  }, []);

  const getData = () => {
    setLoading(true);
    let config = {
      url: `${StudentApiUrl.getRequests}`,
      method: 'get',
    };
    APIRequest(
      config,
      res => {
        setRequests(res?.user);
        setLoading(false);
      },
      err => {
        if (err?.message) {
          ToastModel({type: 'error', text2: err?.message});
        }
      },
    );
  };

  const fetchAddress = async () => {
    const latitude = 28.5632;
    const longitude = 77.3893;
    const apiKey = 'AIzaSyB_r8riU_zCwCGZLQeqM8I8f-QO3_jAANk';
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`,
    );
    const data = await response.json();

    if (data.status === 'OK') {
      const address = data.results[0].formatted_address;
      setAddress(address);
    } else {
      // console.error('Error fetching address:', data.status);
    }
  };
  fetchAddress();
  // Call the function

  // for Model
  const [modalVisibleSubjectView, setModalVisibleSunjectView] = useState(false);
  const [subjectInModel, setSubjectInModel] = useState([]);
  const toggleModalSubjectView = item => {
    setSubjectInModel(item);
    setModalVisibleSunjectView(!modalVisibleSubjectView);
  };
  const [modalVisibleAddressView, setModalVisibleAddressView] = useState(false);
  const [AddressInModel, setAddressInModel] = useState([]);

  const toggleModalAddressView = item => {
    setAddressInModel(item);
    setModalVisibleAddressView(!modalVisibleAddressView);
  };

  // page reload for updated data calling  focuse Api  Start
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        getData();
        return false;
      },
    );
    navigation.addListener('beforeRemove', e => {
      e.preventDefault();
      getData();
      Alert.alert('Confirm exit', 'Do you want to go back?', [
        {text: 'Cancel', style: 'cancel', onPress: () => {}},
        {
          text: 'Yes',
          style: 'destructive',
          onPress: () => navigation.dispatch(e.data.action),
        },
      ]);
    });
    return () => {
      backHandler.remove();
      navigation.removeListener('beforeRemove');
    };
  }, [navigation]);
  useFocusEffect(
    React.useCallback(() => {
      getData();
      return;
    }, []),
  );
  // page reload for updated data calling  focuse Api  End
  const renderItem = useCallback(
    ({item, index}) => {
      return (
        <View>
          <TouchableOpacity
            style={styles.cardView}
            activeOpacity={1}
          >
            <View style={{alignSelf: 'flex-end'}}>
              <Text style={styles.timeLabel}>
                {moment(item?.createdAt).calendar()}
              </Text>
            </View>

            <View style={styles.horizentalView}>
              <View
                style={{...styles.horizentalView, justifyContent: 'center'}}>
                <View
                  style={{
                    height: 35,
                    width: 35,
                    backgroundColor: colors.grayColor,
                    borderRadius: wp(35),
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  {item?.userDetails?.image != null ? (
                    <Image
                      source={{uri: item?.userDetails?.image}}
                      style={{height: '100%', width: '100%', borderRadius: 40}}
                    />
                  ) : (
                    <Text style={styles.insideLetter}>
                      {item?.userDetails?.fullName?.charAt(0).toUpperCase()}
                    </Text>
                  )}
                </View>
                <Text style={styles.nameLabel}>
                  {item?.userDetails?.fullName}
                </Text>
                {index === 0 ? <Text style={styles.newLabel}>New</Text> : null}
              </View>
            </View>

            <View style={{marginTop: hp(1)}}>
              <View style={[styles.descView]}>
                <View style={{gap: 3}}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}>
                    <Text style={styles.descStyle}>Class- </Text>
                    <View style={{flexDirection: 'row'}}>
                      {item?.userDetails?.classes?.map(sub => (
                        <Text
                          style={[styles.descStyle, {flexDirection: 'row'}]}>
                          {sub?.class}
                          {', '}
                        </Text>
                      ))}
                    </View>
                  </View>
                  <View
                    style={{
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                    }}>
                    <Text style={[styles.descStyle, {}]}>
                      Number Of Student-
                    </Text>
                    <Text style={[styles.descStyle, {textAlign: 'right'}]}>
                      {item?.numberOfStudent}{' '}
                    </Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}>
                    <Text style={styles.descStyle}>Tutoring Time:</Text>
                    <Text style={styles.descStyle}> {item?.tutoringTime}</Text>
                  </View>
                  <View
                    style={{
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                    }}>
                    <Text style={[styles.descStyle]}>Subject :</Text>
                    <Text style={styles.descStyle}>
                      <Text
                        onPress={() => toggleModalSubjectView(item)}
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
                    onPress={() => toggleModalAddressView(item)}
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
              </View>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              style={{
                backgroundColor: colors.greenColor,
                flexDirection: 'row',
                alignItems: 'center',
                alignSelf: 'center',
                paddingHorizontal: wp(4),
                borderRadius: wp(1),
                paddingVertical: hp(0.5),
              }}
              onPress={() =>
                navigation.navigate('RequestDetails', {request: item})
              }>
              <Text style={{fontSize: hp(2.3), color: colors.white}}>
                View Details
              </Text>
              <Image
                source={imagePath.rightArrow}
                style={[
                  styles.rightIcon,
                  {tintColor: colors.white, marginTop: hp(0.4)},
                ]}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
      );
    },
    [requests],
  );

  return (
    <WrapperContainer
      containerStyle={{
        backgroundColor: colors.white,
        marginHorizontal: moderateScale(1),
      }}>
      {loading ? (
        <ActivityIndicator size="small" color={colors.greenColor} />
      ) : (
        <View>
          <View style={styles.headerStyle}>
            <Image
              source={imagePath.logo}
              style={styles.logoIconStyle}
              resizeMode="contain"
            />
          </View>
          <View style={styles.imgContainer}>
            <SliderAutoPlay />
          </View>
          <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}>
            <View style={styles.labelView}>
              <Text style={{...styles.labelStyle}}>New Request</Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate('AllRequest')}>
                <Text style={{...styles.labelStyle, color: colors.greenColor}}>
                  View All
                </Text>
              </TouchableOpacity>
            </View>

            {/* Flat List */}
            {requests?.length > 0 ? (
              <FlashList
                data={requests}
                renderItem={renderItem}
                estimatedItemSize={200}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{paddingBottom: hp(35)}}
                refreshControl={
                  <RefreshControl refreshing={refreshing} onRefresh={getData} />
                }
                ItemSeparatorComponent={() => (
                  <View style={{height: moderateScale(10)}} />
                )}
              />
            ) : (
              <View
                style={[
                  styles.cardView,
                  {justifyContent: 'center', alignItems: 'center'},
                ]}>
                <Text style={{fontSize: 20, color: '#000'}}>
                  No Student Found
                </Text>
              </View>
            )}
            <View style={{marginBottom: 90}} />
          </ScrollView>
        </View>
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
                  {subjectInModel?.userDetails?.fullName ||
                    'Name not available'}
                </Text>{' '}
              </Text>
              <View>
                {subjectInModel?.subjects &&
                subjectInModel.subjects.length > 0 ? (
                  subjectInModel.subjects.map(sub => (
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
const styles = StyleSheet.create({
  headerStyle: {
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: moderateScale(15),
    paddingVertical: moderateScaleVertical(20),
    flexDirection: 'row',
    borderBottomWidth: moderateScale(1),
    borderBottomColor: colors.grayColor,
  },
  logoIconStyle: {
    height: moderateScale(28),
    width: moderateScale(101),
  },
  bellIconStyle: {
    height: moderateScale(28),
    width: moderateScale(28),
  },
  container: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateScale(10),
  },
  imgContainer: {
    marginTop: moderateScale(10),
    width: '90%',
    alignSelf: 'center',
    height: moderateScaleVertical(160),
    borderRadius: moderateScale(10),
  },
  imgStyle: {
    width: '100%',
    height: moderateScaleVertical(165),
    borderRadius: moderateScale(10),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  labelView: {
    width: '98%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: moderateScale(8),
    marginBottom: moderateScale(15),
  },
  labelStyle: {
    fontSize: textScale(18),
    fontWeight: 'bold',
    color: colors.black,
  },
  cardView: {
    width: '100%',
    borderRadius: moderateScale(5),
    backgroundColor: '#FFFFFF',
    borderWidth: 0.5,
    borderColor: colors.grayColor,
    elevation: 2,
    padding: moderateScale(10),
  },
  profileView: {
    width: moderateScale(30),
    height: moderateScale(30),
    borderRadius: moderateScale(15),
    backgroundColor: '#5105F1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  insideLetter: {
    fontSize: textScale(14),
    fontWeight: 'bold',
    color: colors.white,
  },
  horizentalView: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nameLabel: {
    fontSize: textScale(16),
    fontWeight: 'bold',
    color: colors.black,
  },
  newLabel: {
    fontSize: textScale(14),
    fontWeight: 'bold',
    color: '#F2A40D',
  },
  timeLabel: {
    fontSize: textScale(14),
    color: '#696969',
  },
  descView: {},
  descStyle: {
    fontSize: textScale(14),
    color: '#363636',
  },
  rightIcon: {
    tintColor: '#757575',
    width: moderateScale(13),
    height: moderateScaleVertical(13),
  },
});
export default Home;
