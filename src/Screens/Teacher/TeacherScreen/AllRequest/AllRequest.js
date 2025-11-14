//import liraries
import React, {Component, useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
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
import HeaderComp from '../../../../Components/HeaderComp';
import {APIRequest, StudentApiUrl} from '../../../../apiConfig/apiurl';
import {ToastModel} from '../../../../Components/ToastModel';
import moment from 'moment';
import {hp, wp} from '../../../../constants/Responsive';
import {ActivityIndicator, Modal} from 'react-native-paper';

// create a component
const AllRequest = ({navigation}) => {
  const [requests, setRequests] = useState([]);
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

  // for Model
  const [modalVisibleSubjectView, setModalVisibleSunjectView] = useState(false);
  const [subjectInModel, setSubjectInModel] = useState([]);
  const toggleModalSubjectView = item => {
    setSubjectInModel(item);
    setModalVisibleSunjectView(!modalVisibleSubjectView);
  };
  const renderItem = useCallback(
    ({item, index}) => {
      return (
        <View activeOpacity={0.7}>
          <View style={styles.cardView}>
            <View style={styles.horizentalView}>
              <View
                style={{...styles.horizentalView, justifyContent: 'center'}}>
                <View style={styles.profileView}>
                  <Image
                    source={{uri: item?.userDetails?.image}}
                    style={{
                      width: '100%',
                      height: '100%',
                      resizeMode: 'cover',
                      borderRadius: wp(100),
                    }}
                  />
                </View>
                <Text style={styles.nameLabel}>
                  {item?.userDetails?.fullName}
                </Text>
                {index === 0 ? <Text style={styles.newLabel}>New</Text> : null}
              </View>
              <View>
                <Text style={styles.timeLabel}>
                  {moment(item?.createdAt).calendar()}
                </Text>
              </View>
            </View>
            <View style={styles.descView}>
              <View style={{gap: 3}}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  <Text style={[styles.descStyle]}>Class- </Text>
                  <View style={{flexDirection: 'row'}}>
                    {item?.userDetails?.classes?.map(sub => (
                      <Text style={[styles.descStyle, {flexDirection: 'row'}]}>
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
                  <Text style={[styles.descStyle]}>Subject :</Text>
                  <Text style={styles.descStyle}>
                    <Text
                      onPress={() => toggleModalSubjectView(item)}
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
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <Text style={[styles.descStyle]}>Tutoring Time:</Text>
                  <Text style={styles.descStyle}> {item?.tutoringTime} </Text>
                </View>
              </View>
            </View>
          </View>
          
          <TouchableOpacity
            style={{
              backgroundColor: colors.greenColor,
              alignSelf: 'center',
              padding: wp(1),
              borderRadius: wp(1),
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: hp(-6),
            }}
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate('RequestDetails', {request: item})
            }>
            <Text
              style={{
                color: colors.white,
                fontSize: hp(2.2),
                fontWeight: '600',
              }}>
              View Details
            </Text>
            <Image
              source={imagePath.rightArrow}
              style={[styles.rightIcon, {tintColor: colors.white}]}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={{marginTop:hp(1)}}></Text>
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
      <HeaderComp
        leftText="All Request"
        leftTextStyle={{fontWeight: 'bold', fontSize: textScale(18)}}
      />

      {loading ? (
        <ActivityIndicator size="small" color={colors.greenColor} />
      ) : (
        <ScrollView
          contentContainerStyle={{paddingBottom: hp(10)}}
          style={styles.container}
          showsVerticalScrollIndicator={false}>
          {/* Flat List */}
          <FlashList
            data={requests}
            renderItem={renderItem}
            estimatedItemSize={200}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => (
              <View style={{height: moderateScale(10)}} />
            )}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={getData} />
            }
            ListEmptyComponent={
              <View style={[styles.emptyContainer, {alignSelf: 'center'}]}>
                <Text
                  style={[
                    styles.emptyText,
                    {fontSize: hp(2.5), color: colors.black, fontWeight: '600'},
                  ]}>
                  No data available 🔍{' '}
                </Text>
              </View>
            }
          />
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
    </WrapperContainer>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateScale(10),
  },

  cardView: {
    width: '100%',
    height: moderateScaleVertical(147),
    height: hp(21.3),
    borderRadius: moderateScale(5),
    // backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.grayColor,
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
  descView: {
    // backgroundColor:'black',
    width: '87.5%',
    alignSelf: 'flex-end',
    height: moderateScale(30),
  },
  descStyle: {
    fontSize: textScale(14),
    color: '#363636',
  },
  rightIcon: {
    tintColor: '#757575',
    width: moderateScale(13),
    height: moderateScaleVertical(13),
    marginTop: hp(0.2),
  },
});
export default AllRequest;
