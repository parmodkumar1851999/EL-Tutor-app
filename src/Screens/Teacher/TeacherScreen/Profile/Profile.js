//import liraries
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import WrapperContainer from '../../../../Components/WrapperContainer';
import HeaderComp from '../../../../Components/HeaderComp';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import imagePath from '../../../../constants/imagePath';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch} from 'react-redux';
import {setLogin} from '../../../../Redux/LoginSlice/LoginSlice';
import {wp} from '../../../../constants/Responsive';
import {useNavigation} from '@react-navigation/native';
import colors from '../../../../styles/colors';

// create a component
const Profile = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  
  const Logout = () => {
    Alert.alert('Alert Logout', 'Are you sure you want to logout', [
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'OK',
        onPress: () => {
          AsyncStorage.removeItem('teacherToken');
          AsyncStorage.removeItem('isStudent');
          dispatch(setLogin(false));
        },
      },
    ]);
  };

  return (
    <WrapperContainer
      containerStyle={{marginHorizontal: wp(0), paddingHorizontal: wp(1)}}>
      <HeaderComp
        leftText="Profile"
        leftTextStyle={{fontWeight: 'bold', fontSize: textScale(18)}}
      />
      <View style={{marginLeft: moderateScale(15)}}>
        <Text
          style={{
            fontSize: textScale(18),
            fontWeight: 'bold',
            color: '#525252',
            marginTop: moderateScaleVertical(10),
          }}>
          Account
        </Text>
        <View
          style={{
            marginTop: moderateScaleVertical(10),
            marginBottom: moderateScale(10),
          }}>
          <TouchableOpacity
            style={styles.rowView}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('T_EditProfile')}>
            <Image
              source={imagePath.editProfile}
              resizeMode="contain"
              style={[styles.iconStyle, {tintColor: colors.grayColor}]}
            />
            <Text style={styles.textStyle}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.rowView}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('TeachingUpdate')}>
            <Image
              source={imagePath.teacherUpdate}
              resizeMode="contain"
              style={styles.iconStyle}
            />
            <Text style={styles.textStyle}>Teaching Update</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.rowView}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('')}>
            <Image
              source={imagePath.billHistory}
              resizeMode="contain"
              style={styles.iconStyle}
            />
            <Text
              onPress={() => navigation.navigate('PaymentHistory')}
              style={styles.textStyle}>
              Payment History
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.rowView}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('Privacy')}>
            <Image
              source={imagePath.Policey}
              resizeMode="contain"
              style={styles.iconStyle}
            />
            <Text style={styles.textStyle}>Privacy</Text>
          </TouchableOpacity>
        </View>
        <Text
          style={{
            fontSize: textScale(18),
            fontWeight: 'bold',
            color: '#525252',
            marginTop: moderateScaleVertical(10),
          }}>
          Support & About
        </Text>
        <View
          style={{
            marginTop: moderateScaleVertical(10),
            marginBottom: moderateScale(10),
          }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('S_HelpAndSupportScreen')}
            style={styles.rowView}>
            <Image
              source={imagePath.HelpSupport}
              resizeMode="contain"
              style={styles.iconStyle}
            />
            <Text style={styles.textStyle}>Help & Support</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.rowView}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('TermsAndConditions')}>
            <Image
              source={imagePath.TermCondition}
              resizeMode="contain"
              style={styles.iconStyle}
            />
            <Text style={styles.textStyle}>Terms & Conditions</Text>
          </TouchableOpacity>
        </View>
        <Text
          style={{
            fontSize: textScale(18),
            fontWeight: 'bold',
            color: '#525252',
            marginTop: moderateScaleVertical(10),
          }}>
          Action
        </Text>
        <TouchableOpacity
          style={{...styles.rowView, marginTop: moderateScaleVertical(15)}}
          onPress={() => Logout()}>
          <Image
            source={imagePath.Logout}
            resizeMode="contain"
            style={styles.iconStyle}
          />
          <Text style={styles.textStyle}>Log out</Text>
        </TouchableOpacity>
      </View>
    </WrapperContainer>
  );
};

// define your styles
const styles = StyleSheet.create({
  iconStyle: {
    height: moderateScaleVertical(30),
    width: moderateScale(30),
    tintColor: '#4D4D4D',
  },
  textStyle: {
    fontSize: textScale(15),
    color: '#4D4D4D',
  },
  rowView: {
    flexDirection: 'row',
    gap: moderateScale(10),
    marginLeft: moderateScale(10),
    marginTop: moderateScaleVertical(10),
    alignItems: 'center',
  },
});

//make this component available to the app
export default Profile;
