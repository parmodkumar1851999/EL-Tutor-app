import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import WrapperContainer from '../../../../Components/WrapperContainer';
import HeaderComp from '../../../../Components/HeaderComp';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import imagePath from '../../../../constants/imagePath';
import TextInputComp from '../../../../Components/TextInputComp';
import colors from '../../../../styles/colors';
import ButtonComp from '../../../../Components/ButtonComp';
import {
  requestCameraPermission,
  requestImagePermission,
} from '../../../../Components/ImagePickerWithCrop';
import ImageCropPicker from 'react-native-image-crop-picker';
import {
  APIRequest,
  APIRequestWithFile,
  StudentApiUrl,
} from '../../../../apiConfig/apiurl';
import {ToastModel} from '../../../../Components/ToastModel';
import moment from 'moment';
import Loader from '../../../../apiConfig/Loader';
import { FontFamily } from '../../../../styles/fontFamily';
import { wp } from '../../../../constants/Responsive';

const Create_Password = ({navigation}) => {
  const [useDetails, setuseDetails] = useState([]);

  const [currentPassword, setcurrentPassword] = useState('');
  const [newPassword, setnewPassword] = useState('');
  const [confirmPassword, setconfirmPassword] = useState('');

  // const [fatherName, setFatherName] = useState('');
  // const [motherName, setMotherName] = useState('');


  console.log('userData+++++++', useDetails);




  

  const updateProfile = () => {
    Loader.isLoading(true);
  

    let config = {
      url: StudentApiUrl.changePassword,
      method: 'post',
      body: {
        "oldPassword":currentPassword,
        "password":newPassword
    },
    };
    APIRequest(
      config,
      res => {
        console.log(res, '-----------res');
        Loader.isLoading(false);
        setconfirmPassword("")
        setcurrentPassword("")
        setnewPassword("")
        ToastModel({type: 'success', text2: res?.message});
      },
      err => {
        console.log(err, '---------errr');
        Loader.isLoading(false);
        ToastModel({type: 'error', text2: err?.message});
      },
    );
  };

  return (
    <WrapperContainer containerStyle={{marginHorizontal:wp(0),paddingHorizontal:wp(1)}}>
      {/* {useDetails?Loader.isLoading(false):Loader.isLoading(true)} */}
      <View style={{}}>
      <HeaderComp
        leftText="Create Password"
        leftTextStyle={{fontWeight: 'bold', fontSize: textScale(18)}}
      />

      </View>


      <View style={[styles.container,]}>
        <View>
          <Text
            style={{
              fontSize: textScale(16),
              color: colors.black,
              fontFamily: FontFamily.regular,
            }}>
            Current Password
          </Text>
          <TextInputComp
            value={currentPassword}
            placeholder={"Enter Current Password"}
            onChangeText={value => setcurrentPassword(value)}
            placeholderTextColor={colors.grayColor}
            inputStyle={styles.inputStyle}
          />
        </View>

        <View>
          <Text
            style={{
              fontSize: textScale(16),
              color: colors.black,
              fontFamily: FontFamily.regular,
            }}>
            New Password
          </Text>
          <TextInputComp
            value={newPassword}
            placeholder={"Enter New Password"}
            onChangeText={value => setnewPassword(value)}
            placeholderTextColor={colors.grayColor}
            inputStyle={styles.inputStyle}
          />
        </View>

        <View>
          <Text
            style={{
              fontSize: textScale(16),
              color: colors.black,
              fontFamily: FontFamily.regular,
            }}>
            Confirm Password
          </Text>
          <TextInputComp
            value={confirmPassword}
            placeholder={"Enter Confirm Password"}
            onChangeText={value => setconfirmPassword(value)}
            placeholderTextColor={colors.grayColor}
            inputStyle={styles.inputStyle}
          />
        </View>

        
       
        <View style={styles.btnView}>
          <ButtonComp
            btnStyle={styles.btnStyle}
            btnText="Save Change"
            onPress={() => updateProfile()}
          />
        </View>
      </View>
    </WrapperContainer>
  );
};

export default Create_Password;

const styles = StyleSheet.create({
  profileView: {
    height: moderateScaleVertical(120),
    width: moderateScale(120),
    borderRadius: moderateScale(60),
    // borderWidth: moderateScale(0.5),
    // borderColor: '#3791E5',
    alignSelf: 'center',
    marginTop: moderateScaleVertical(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImg: {
    height: moderateScaleVertical(118),
    width: moderateScale(118),
    borderRadius: moderateScale(118 / 2),
    // borderWidth:1,
    // borderColor: '#3791E5',
  },
  cameraView: {
    position: 'absolute',
    top: moderateScaleVertical(155),
    left: moderateScale(190),
  },
  inputStyle: {
    height: moderateScaleVertical(45),
    padding:0,
  },
  inputLabelStyle: {
    fontSize: textScale(16),
    color: colors.black,
    fontFamily: FontFamily.regular,
  },
  container: {
    marginTop: moderateScale(50),
    gap: moderateScale(10),
    width: '95%',
    alignSelf: 'center',
  },
  btnView: {
    width: '100%',
    alignSelf: 'center',
    marginTop: moderateScaleVertical(20),
  },
  btnStyle: {
    width: '100%',
    alignSelf: 'center',
  },
});
