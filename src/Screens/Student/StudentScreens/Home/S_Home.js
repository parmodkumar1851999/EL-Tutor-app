import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import WrapperContainer from '../../../../Components/WrapperContainer';
import imagePath from '../../../../constants/imagePath';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import colors from '../../../../styles/colors';
import {APIRequest, StudentApiUrl} from '../../../../apiConfig/apiurl';
import {hp, wp} from '../../../../constants/Responsive';
import {Modal} from 'react-native-paper';
const S_Home = ({navigation}) => {
  const [search, setSearch] = useState('');
  const [recomendData, setrecomendData] = useState([]);
  const [refersh, setrefersh] = useState(false);
  const [loading, setLoading] = useState(true);
  const getProfileData = () => {
    setLoading(true);
    let config = {
      url: `${StudentApiUrl.getRecommendedTeacher}`,
      method: 'get',
    };
    APIRequest(
      config,
      res => {
        setrecomendData(res?.users);
        setLoading(false);
      },
      err => {
        if (err?.message) {
          ToastModel({type: 'error', text2: err?.message});
        }
      },
    );
  };
  useEffect(() => {
    getProfileData();
  }, []);
  const [modalVisible, setModalVisible] = useState(false);
  const [subjectInModel, setSubjectInModel] = useState([]);
  const toggleModal = item => {
    setSubjectInModel(item);
    setModalVisible(!modalVisible, item);
  };
  const renderItem = (request, index) => {
    const {item} = request;
    return (
      <View
        style={{
          flex: 1,
          margin: moderateScale(5),
          backgroundColor: '#ffffff',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 5,
          marginHorizontal: wp(4),
        }}>
        <View style={styles.cardView}>
          <View style={styles.profileImgView}>
            {item?.image === null ? (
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
                  {item?.fullName?.charAt(0).toUpperCase()}
                </Text>
              </View>
            ) : (
              <Image
                source={{uri: item?.image}}
                resizeMode="cover"
                style={{
                  height: 70,
                  width: 70,
                  borderRadius: 40,
                  backgroundColor: 'white',
                }}
              />
            )}
          </View>
          <Text
            style={[
              styles.nameLabel,
              {width: '100%', textAlign: 'center', alignSelf: 'center'},
            ]}
            numberOfLines={1}>
            {item?.fullName}
          </Text>
          <View style={{...styles.descView, marginTop: 8}}>
            <Text style={[styles.descStyle,{}]} numberOfLines={1}>
              Subject:
            </Text>
            <Text
              onPress={() => toggleModal(item)}
              style={{
                color: 'blue',
                fontSize: hp(1.9),
                flex:1,
                marginLeft: wp(2),
                textAlign:'right',
                fontSize:hp(1.8)
              }}
              numberOfLines={1}>
              View Subject
            </Text>
          </View>
          <View style={[styles.descView, {width: '100%'}]}>
            <Text style={styles.descStyle}>Experience:</Text>
            <Text
              style={[styles.descStyle, {width: '45%', textAlign: 'right'}]}
              numberOfLines={1}>
              {' '}
              {item?.experience} Year
            </Text>
          </View>
          <TouchableOpacity
            style={styles.btnView}
            onPress={() => navigation.navigate('S_TeacherDetails', {item})}>
            <Text style={styles.btnText}>View More</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const pullReferesh = () => {
    setrefersh(true);
    getProfileData();
    setTimeout(() => {
      setrefersh(false);
    }, 2000);
  };

  return (
    <WrapperContainer
      containerStyle={{
        backgroundColor: colors.white,
        marginHorizontal: moderateScale(0),
      }}>
      <View style={styles.headerStyle}>
        <Image
          source={imagePath.logo}
          style={styles.logoIconStyle}
          resizeMode="contain"
        />
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('S_Search')}>
        <View
          style={{
            alignSelf: 'center',
            width: '90%',
            height: 40,
            borderRadius: 10,
            backgroundColor: '#F6F4F4',
            alignItems: 'center',
            flexDirection: 'row',
            paddingHorizontal: 15,
            marginTop: 20,
            borderWidth: moderateScale(1),
            borderColor: colors.grayColor,
          }}>
          <Image
            source={imagePath.search}
            resizeMode="contain"
            style={{color: colors.grayColor, height: 25, width: 25}}
          />

          <TextInput
            value={search}
            placeholder="Find teacher?"
            readOnly={true}
            style={{
              width: '80%',
              padding: 0,
              // color: '#000000',
              fontSize: 16,
              fontWeight: '500',
              marginLeft: 10,
            }}
            placeholderTextColor={colors.grayColor}
            onChangeText={e => setSearch(e)}
          />
        </View>
      </TouchableOpacity>
      <View style={{width: '90%', alignSelf: 'center'}}>
        <Text style={styles.titleStyle}>Recommended for you</Text>
      </View>
      {loading ? (
        <ActivityIndicator size="large" color={colors.greenColor} />
      ) : (
        <ScrollView
          style={styles.cardContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refersh} onRefresh={pullReferesh} />
          }>
          <FlatList
            data={recomendData}
            renderItem={renderItem}
            keyExtractor={item => item?._id}
            numColumns={2}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => (
              <View style={{height: moderateScale(15)}} />
            )}
            columnWrapperStyle={{justifyContent: 'space-around',}}
          />
          <View style={{marginBottom: moderateScale(100)}} />
        </ScrollView>
      )}

      <Modal
        //  Parmod={item}
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={toggleModal}>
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
                  {subjectInModel?.fullName}
                </Text>{' '}
              </Text>

              <View>
                {subjectInModel?.subjects?.map(sub => (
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
                onPress={toggleModal}>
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

export default S_Home;

const styles = StyleSheet.create({
  headerStyle: {
    // width: '100%',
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
  titleStyle: {
    marginVertical: moderateScaleVertical(20),
    fontSize: textScale(18),
    color: '#404040',
    fontWeight: '500',
  },

  cardContainer: {
    width: '100%',
  },
  cardView: {
    width: '100%',
    // alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(5),
    borderWidth: moderateScale(1),
    borderColor: colors.grayColor,
    padding: moderateScale(10),
  },

  profileImgView: {
    height: moderateScale(70),
    width: moderateScale(70),
    borderRadius: moderateScale(70 / 2),
    alignSelf: 'center',
  },
  nameLabel: {
    fontSize: textScale(16),
    fontWeight: 'bold',
    color: colors.black,
    textAlign: 'center',
    marginTop: 10,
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
    width: '98%',
    height: moderateScaleVertical(30),
    backgroundColor: colors.greenColor,
    marginTop: moderateScale(8),
    borderRadius: moderateScale(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    fontSize: textScale(16),
    color: colors.white,
    fontWeight: '500',
  },
});
