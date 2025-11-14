import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import WrapperContainer from '../../../../Components/WrapperContainer';
import HeaderComp from '../../../../Components/HeaderComp';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import imagePath from '../../../../constants/imagePath';
import colors from '../../../../styles/colors';
import ButtonComp from '../../../../Components/ButtonComp';
import {FlashList} from '@shopify/flash-list';
import {hp, wp} from '../../../../constants/Responsive';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ActivityIndicator, Modal} from 'react-native-paper';

const TeacherProfiles = ({navigation, route}) => {
  const data = route?.params?.data;
  // for Model
  const [modalVisibleSubjectView, setModalVisibleSunjectView] = useState(false);
  const [subjectInModel, setSubjectInModel] = useState([]);
  const toggleModalSubjectView = item => {
    setSubjectInModel(item);
    setModalVisibleSunjectView(!modalVisibleSubjectView);
  };
  const renderItem = ({item, index}) => {
    return (
      <View style={styles.cardView} key={index}>
        <View style={styles.horizontalView}>
          <View style={styles.profileView}>
            {item?.image === null ? (
              <View
                style={{
                 height:hp(18.5), width:'100%' , borderRadius:wp(2),
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: '#8765',
                 
                }}>
                <Text 
                style={{fontSize:hp(4), fontWeight: '500'}}>
                  {item?.fullName?.charAt(0).toUpperCase()}
                </Text>
              </View>
            ) : (
              <Image
                source={{uri: item?.image}}
                resizeMode="cover"
                style={{height:hp(18.5), width:'100%' , borderRadius:wp(2)}}
              />
            )}
          </View>

          {/* descView */}

          <View style={styles.descView}>
            <Text style={styles.nameText}>{item?.fullName}</Text>
            <View style={styles.horizontalDescView}>
              <Text style={styles.descStyle}>Subject :</Text>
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
            <View style={styles.horizontalDescView}>
              <Text style={styles.descStyle}>Experience:</Text>
              <Text style={styles.descStyle}>{item?.experience}</Text>
            </View>
          </View>
        </View>
        <View style={{width: '40%', alignSelf: 'flex-end'}}>
          <ButtonComp
            onPress={() =>
              navigation.navigate('S_TeacherDetails', {item: item})
            }
            btnText="View More"
            btnStyle={styles.btnStyle}
            btnTextStyle={{fontSize: hp(2)}}
          />
        </View>
      </View>
    );
  };

  // [1,2,3],
  // );

  return (
    <WrapperContainer containerStyle={{marginHorizontal: moderateScale(0)}}>
      <HeaderComp />
      {/* {loading && <ActivityIndicator size="large" color="blue" />} */}
      <View style={styles.container}>
        <FlatList
          data={data}
          renderItem={renderItem}
          estimatedItemSize={200}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => (
            <View style={{height: moderateScale(10)}} />
          )}
          contentContainerStyle={{
            paddingBottom: hp(20),
          }}
        />
      </View>
      {/* Model for Language View   */}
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
                Language of{' '}
                <Text style={{color: colors.greenColor}}>
                  {subjectInModel?.fullName || 'Name not available'}
                </Text>{' '}
              </Text>
              <View>
                {subjectInModel?.subjects &&
                subjectInModel.subjects?.length > 0 ? (
                  subjectInModel.subjects?.map(sub => (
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

export default TeacherProfiles;

const styles = StyleSheet.create({
  container: {
    width: '95%',
    alignSelf: 'center',
  },

  profileView: {
    height: moderateScaleVertical(96),
    width: moderateScale(96),
    marginTop: 5,
  },
  cardView: {
    width: '95%',
    // height: moderateScaleVertical(188),
    //  backgroundColor:colors.black,
    alignSelf: 'center',
    borderRadius: moderateScale(5),
    padding: moderateScale(10),
    borderWidth: moderateScale(1),
    borderColor: colors.grayColor,
  },
  imgStayle: {
    height: moderateScaleVertical(96),
    width: moderateScale(96),
  },
  horizontalView: {
    flexDirection: 'row',
    // justifyContent:'space-between',
    alignItems: 'center',
    width: '95%',
    // backgroundColor:"red",
    alignSelf: 'center',
    gap: 10,
  },
  horizontalDescView: {
    flexDirection: 'row',
    width: '78%',
    justifyContent: 'space-between',
    //  backgroundColor:"red"
  },
  descView: {
    gap: 5,
  },
  nameText: {
    fontSize: textScale(16),
    fontWeight: 'bold',
    color: colors.black,
  },
  descStyle: {
    fontSize: textScale(14),
    color: '#363636',
  },
  btnStyle: {
    height: hp(4),
    width: '95%',
    alignSelf: 'center',
    marginTop: moderateScaleVertical(20),
  },
});
