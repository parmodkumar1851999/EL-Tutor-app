import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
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
import ImageCropPicker from 'react-native-image-crop-picker';
import {
  APIRequest,
  APIRequestWithFile,
  StudentApiUrl,
} from '../../../../apiConfig/apiurl';
import { ToastModel } from '../../../../Components/ToastModel';
import moment from 'moment';
import Loader from '../../../../apiConfig/Loader';
import { FontFamily } from '../../../../styles/fontFamily';
import DatePicker from 'react-native-date-picker';
import useLocation from '../../../../hooks/useLocation';
import { hp, wp } from '../../../../constants/Responsive';
const EditProfile = ({ navigation }) => {
  const [useDetails, setuseDetails] = useState([]);
  const [fullName, setFullName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [DOB, setDOB] = useState('');
  const [email, setEmail] = useState();
  const [mobile, setMobile] = useState('');
  const [image, setimage] = useState('');

  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date());
  const [formattedDate, setFormattedDate] = useState('');

  const location = useLocation();
  useEffect(() => {
    getProfileData();
  }, []);
  const _mobileAlert = () => {
    ToastModel({
      type: 'error',
      text2: `You can't change own Mobile No, Mobile no is Unique.`,
    });
  };
  const _emailAlert = () => {
    ToastModel({
      type: 'error',
      text2: `You can't change own Gmail ID, Gmail ID is Unique.`,
    });
  };
  const handleImagePicker = async () => {
    const image = await ImageCropPicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
    });
    setimage(image);
    console.log('asdasd', image);
  };

  const getProfileData = () => {
    let config = {
      url: `${StudentApiUrl.getDetails}`,
      method: 'get',
    };
    APIRequest(
      config,
      res => {
        setuseDetails(res?.user);
        // console.log('====================================')
        console.log('ESSADasd', res?.user?.mobile);
        setFullName(res?.user?.fullName);
        setFatherName(res?.user?.fatherName);
        setMotherName(res?.user?.motherName);
        setFormattedDate(moment(res?.user?.dob).format('DD-MM-YYYY'));
        setEmail(res?.user?.email);
        setMobile('' + res?.user?.mobile);
      },
      err => {
        if (err?.message) {
          ToastModel({ type: 'error', text2: err?.message });
        }
      },
    );
  };

  const updateProfile = () => {
    Loader.isLoading(true);
    const fd = new FormData();
    if (fullName) {
      fd.append('fullName', fullName);
    }
    if (fatherName) {
      fd.append('fatherName', fatherName);
    }
    if (motherName) {
      fd.append('motherName', motherName);
    }
    if (formattedDate) {
      // fd.append('dob', moment(formattedDate, 'DD-MM-YYYY').format('MM-DD-YYYY'));
      fd.append('dob', formattedDate);
    }

    if (email) {
      fd.append('email', email);
    }

    if (mobile) {
      fd.append('mobile', mobile);
      // fd.append('countryCode', '+91');
    }
    if (image?.path) {
      fd.append('image', {
        uri: image?.path,
        name: image?.modificationDate,
        type: image?.mime,
      });
    }
    fd.append('longitude', location?.longitude);
    fd.append('latitude', location?.latitude);
    let config = {
      url: StudentApiUrl.updateProfile,
      method: 'post',
      body: fd,
    };
    APIRequestWithFile(
      config,
      res => {
        Loader.isLoading(false);
        getProfileData();
        setimage('');
        ToastModel({ type: 'success', text2: 'Profile Updated Successfully !' });
      },
      err => {
        console.log(err, '---------errr');
        Loader.isLoading(false);
        ToastModel({ type: 'error', text2: err?.message });
      },
    );
  };

  const handleDateChange = selectedDate => {
    setOpen(false);
    setDate(selectedDate);
    const formattedDate = moment(selectedDate).format('DD-MM-YYYY');
    setFormattedDate(formattedDate);
  };

  // console.log('parmod .......',useDetails)
  return (
    <WrapperContainer
      containerStyle={{ marginHorizontal: wp(-3), paddingHorizontal: wp(4) }}>
      {/* {useDetails?Loader.isLoading(false):Loader.isLoading(true)} */}
      <HeaderComp
        leftText="Edit Profile"
        leftTextStyle={{ fontWeight: 'bold', fontSize: textScale(18) }}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={[styles.profileView]}
          onPress={() => handleImagePicker()}>
          {image && image?.path ? (
            <Image source={{ uri: image?.path }} style={styles.profileImg} />
          ) : (
            <>
              {useDetails?.image ? (
                <Image
                  source={{ uri: useDetails?.image }}
                  style={styles.profileImg}
                />
              ) : (
                <Image
                  source={imagePath.profilePic}
                  resizeMode="contain"
                  style={styles.profileImg}
                />
              )}
            </>
          )}
        </TouchableOpacity>
        <View style={styles.container}>
          <View>
            <Text
              style={{
                fontSize: textScale(16),
                color: colors.black,
                fontFamily: FontFamily.regular,
              }}>
              Name
            </Text>
            <TextInputComp
              value={fullName}
              // placeholder={useDetails?.fullName}
              onChangeText={value => setFullName(value)}
              placeholderTextColor={colors.grayColor}
              // style={{pa}}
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
              Father’s Name
            </Text>
            <TextInputComp
              value={fatherName}
              // placeholder={useDetails?.fatherName}
              onChangeText={value => setFatherName(value)}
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
              Mother’s Name
            </Text>
            <TextInputComp
              value={motherName}
              // placeholder={useDetails?.motherName}
              onChangeText={value => setMotherName(value)}
              placeholderTextColor={colors.grayColor}
              inputStyle={styles.inputStyle}
            />
          </View>

          <View>
            <Text style={styles.inputLabelStyle}>D.O.B</Text>
            <TouchableOpacity
              style={{
                borderWidth: 0.5,
                width: '100%',
                borderRadius: 7,
                alignSelf: 'center',
                height: 45,
                paddingHorizontal: 10,
                justifyContent: 'center',
                backgroundColor: '#EEEEEE',
                marginBottom: 8,
              }}
              onPress={() => {
                setOpen(true);
              }}
              activeOpacity={0.6}>
              <Text style={{ color: '#000' }}>
                {formattedDate === '' ? 'DD-MM-YYYY' : formattedDate}
              </Text>
            </TouchableOpacity>
            <DatePicker
              modal
              mode="date"
              open={open}
              date={date}
              onConfirm={selectedDate => handleDateChange(selectedDate)}
              onCancel={() => setOpen(false)}
            />
          </View>

          <View>
            <Text style={{ fontSize: textScale(16), color: colors.black }}>
              Email Address
            </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={_emailAlert}>
              <TextInputComp
                value={email}
                // placeholder={useDetails?.email}
                onChangeText={value => setEmail(value)}
                placeholderTextColor={colors.grayColor}
                inputStyle={styles.inputStyle}
                editable={false}
              />
            </TouchableOpacity>
          </View>

          <View>
            <Text style={{ fontSize: textScale(16), color: colors.black }}>
              Contact Number
            </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={_mobileAlert}>
              <TextInputComp
                value={mobile}
                // placeholder={(useDetails?.mobile).toStrin(g)}
                onChangeText={value => setMobile(value)}
                placeholderTextColor={colors.grayColor}
                inputStyle={styles.inputStyle}
                maxLength={10}
                editable={false}
              />
            </TouchableOpacity>
          </View>
          <View style={[styles.btnView, { marginBottom: hp(5) }]}>
            <ButtonComp
              btnStyle={styles.btnStyle}
              btnText="Save Change"
              onPress={() => updateProfile()}
            />
          </View>
        </View>
      </ScrollView>
    </WrapperContainer>
  );
};

export default EditProfile;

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
    // height: moderateScaleVertical(40),
    // padding:0,/
    // justifyContent:'center'
  },
  inputLabelStyle: {
    fontSize: textScale(16),
    color: colors.black,
    fontFamily: FontFamily.regular,
  },
  container: {
    marginTop: moderateScale(10),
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
