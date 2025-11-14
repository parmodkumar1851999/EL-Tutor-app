//import liraries
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import WrapperContainer from '../../../../Components/WrapperContainer';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import HeaderComp from '../../../../Components/HeaderComp';
import colors from '../../../../styles/colors';
import {FontFamily} from '../../../../styles/fontFamily';
import {APIRequest, StudentApiUrl} from '../../../../apiConfig/apiurl';
import {ToastModel} from '../../../../Components/ToastModel';
import {hp, wp} from '../../../../constants/Responsive';
import {Modal} from 'react-native-paper';

// create a component
const S_Connected = ({navigation}) => {
  const [refersh, setrefersh] = useState(false);
  const [requests, setrequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    setLoading(true);
    let config = {
      url: `${StudentApiUrl.getConnecctedTeacher}`,
      method: 'get',
    };
    await APIRequest(
      config,
      res => {
        setrequests(res?.data);
        setLoading(false);
      },
      err => {
        if (err?.message) {
          ToastModel({type: 'error', text2: err?.message});
        }
      },
    );
  };

  const pullReferesh = () => {
    setrefersh(true);
    getData();
    setTimeout(() => {
      setrefersh(false);
    }, 2000);
  };
  // for Model
  const [modalVisibleSubjectView, setModalVisibleSunjectView] = useState(false);
  const [subjectInModel, setSubjectInModel] = useState([]);
  const toggleModalSubjectView = req => {
    setSubjectInModel(req);
    setModalVisibleSunjectView(!modalVisibleSubjectView);
  };
  const [modalVisibleLanguageView, setModalVisibleLanguageView] =
    useState(false);
  const [LanguageInModel, setLanguageInModel] = useState([]);
  const toggleModalLanguageView = req => {
    setLanguageInModel(req);
    setModalVisibleLanguageView(!modalVisibleLanguageView);
  };

  const [modalVisibleAddressView, setModalVisibleAddressView] = useState(false);
  const [AddressInModel, setAddressInModel] = useState([]);
  const toggleModalAddressView = req => {
    setAddressInModel(req);
    setModalVisibleAddressView(!modalVisibleAddressView);
  };

  const TeacherListData = reqs => {
    const {req} = reqs;
    const [detail, setdetail] = useState(false);
    return (
      <View style={styles.cardView}>
        <Text style={styles.nameLabel}>{req?.fullName}</Text>
        <View
          style={{
            gap: moderateScale(8),
            marginTop: moderateScaleVertical(10),
          }}>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Qualification : </Text>
            <Text style={styles.descStyle}>{req?.qualification} </Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Experience : </Text>
            <Text style={styles.descStyle}>{req?.experience} years</Text>
          </View>
          <View style={styles.descView}>
            <Text style={styles.descStyle}>Address : </Text>
            <Text
              onPress={() => toggleModalAddressView(req)}
              style={[
                styles.descStyle,
                {
                  textAlign: 'right',
                  width: '60%',
                  color: 'blue',
                  fontWeight: '700',
                },
              ]}>
              View Address
            </Text>
          </View>
          <View style={{alignSelf: 'flex-end'}}>
            <TouchableOpacity
              style={{marginTop: hp(-0.5)}}
              activeOpacity={0.7}
              onPress={() => setdetail(!detail)}>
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
          {detail ? (
            <View>
              <View style={[styles.descView, {marginTop: 5}]}>
                <Text style={styles.descStyle}>Class : </Text>
                <Text style={styles.descStyle}>
                  {req?.classes?.map(cls => `${cls?.class},  `)}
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
                    onPress={() => toggleModalSubjectView(req)}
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
                    onPress={() => toggleModalLanguageView(req)}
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
              <View style={[styles.descView, {marginTop: 5}]}>
                <Text style={styles.descStyle}>Tutoring Day :</Text>
                <Text
                  style={[
                    styles.descStyle,
                    {width: '70%', textAlign: 'right'},
                  ]}>
                  {req?.tutoringDay?.map(day => `${day?.day}, `)}
                </Text>
              </View>
              <View style={[styles.descView, {marginTop: 5}]}>
                <Text style={styles.descStyle}>Tutoring Time : </Text>
                <Text style={styles.descStyle}>{req?.tutoringTime}</Text>
              </View>
              <View style={[styles.descView, {marginTop: 5}]}>
                <Text style={styles.descStyle}>Board of education : </Text>
                <Text style={styles.descStyle}>
                  {req?.board?.map(bor => `${bor?.boards}, `)}
                </Text>
              </View>
              <View style={[styles.descView, {marginTop: 5}]}>
                <Text style={styles.descStyle}>Hiring :</Text>
                <Text style={styles.descStyle}>
                  {!req?.hiring ? 'True' : 'False'}
                </Text>
              </View>
              <Text style={styles.nameLabel}>Best Time to Call</Text>
              <View style={styles.descView}>
                <Text style={styles.descStyle}>Preferred Time :</Text>
                <Text style={styles.descStyle}> {req?.bestTimeToCall}</Text>
              </View>
              <View style={styles.descView}>
                <Text style={styles.descStyle}>Tutoring Time :</Text>
                <Text style={styles.descStyle}> {req?.tutoringTime}</Text>
              </View>
            </View>
          ) : null}
        </View>
      </View>
    );
  };

  return (
    <WrapperContainer containerStyle={{marginHorizontal: moderateScale(0)}}>
      <View style={{flexDirection:'row',alignItems:'center',}}>
      <HeaderComp />
<Text style={{color:colors.black,fontSize:hp(3),fontWeight:'600',marginTop:hp(1),marginLeft:wp(-3)}}>Connected</Text>



      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.greenColor} />
      ) : (
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refersh} onRefresh={pullReferesh} />
          }>
          {requests.length > 0 ? (
            requests.map((req, index) => (
              <>
                <TeacherListData req={req} />
              </>
            ))
          ) : (
            <View style={styles.cardView}>
              <Text style={{color: '#000', fontSize: 16, textAlign: 'center'}}>
                No Connected Teacher Found{' '}
              </Text>
            </View>
          )}
          <View style={{marginBottom: 80}} />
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
                  {subjectInModel?.fullName || 'Name not available'}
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
                  {LanguageInModel?.fullName || 'Name not available'}
                </Text>{' '}
              </Text>
              <View>
                {LanguageInModel?.language_known &&
                LanguageInModel.language_known.length > 0 ? (
                  LanguageInModel.language_known.map(sub => (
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
                  {AddressInModel?.fullName || 'Name not available'}
                </Text>{' '}
              </Text>
              <View style={{backgroundColor: 'lightgray', borderRadius: wp(2)}}>
                <Text
                  style={[
                    styles.descStyle,
                    {textAlign: 'center', marginLeft: wp(-13)},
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
    width: '90%',
    // backgroundColor: 'black',
    height: moderateScaleVertical(100),
    alignSelf: 'center',
    marginTop: moderateScaleVertical(10),
    marginBottom: moderateScaleVertical(10),
  },
  nameLabel: {
    fontSize: textScale(16),
    fontWeight: 'bold',
    color: colors.black,
    fontFamily: FontFamily.regular,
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
    fontFamily: FontFamily.regular,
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
    marginVertical: 10,
  },
  downArrowImg: {
    tintColor: '#757575',
    width: moderateScale(15),
    height: moderateScaleVertical(15),
  },
});
export default S_Connected;
