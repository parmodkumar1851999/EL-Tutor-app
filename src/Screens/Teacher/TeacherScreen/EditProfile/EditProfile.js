import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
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
// import { requestCameraPermission, requestImagePermission } from '../../Components/ImagePickerWithCrop';
import ImageCropPicker from 'react-native-image-crop-picker';
import {ToastModel} from '../../../../Components/ToastModel';
import {
  APIRequest,
  APIRequestWithFile,
  StudentApiUrl,
} from '../../../../apiConfig/apiurl';
import moment from 'moment';
import Loader from '../../../../apiConfig/Loader';
import DatePicker from 'react-native-date-picker';
import useLocation from '../../../../hooks/useLocation';
import {wp} from '../../../../constants/Responsive';
const EditProfile = ({navigation}) => {
  const [fullName, setFullName] = useState('');
  const [experience, setExperience] = useState('');
  const [qualifications, setQualifications] = useState('');
  const [DOB, setDOB] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [image, setimage] = useState('');
  const [useDetails, setuseDetails] = useState([]);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date());
  const [formattedDate, setFormattedDate] = useState('');
  // const [imageuplord, setimageuplord] = useState("");
  const handleImagePicker = async () => {
    const image = await ImageCropPicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
    });
    setimage(image);
  };
  useEffect(() => {
    getProfileData();
  }, []);
  const getProfileData = async () => {
    let config = {
      url: `${StudentApiUrl.getDetails}`,
      method: 'get',
    };
    APIRequest(
      config,
      res => {
        // setuseDetails(res?.user);
        // console.log('====================================')
        console.log('ESSADasd', res?.user);
        setuseDetails(res?.user);
        setFullName(res?.user?.fullName);
        setExperience(res?.user?.experience);
        setQualifications(res?.user?.qualification);
        setFormattedDate(moment(res?.user?.dob).format('DD-MM-YYYY'));
        setEmail(res?.user?.email);
        setMobile((res?.user?.mobile).toString());
        setimage(res?.user?.image ? res?.user?.image : '');
      },
      err => {
        if (err?.message) {
          ToastModel({type: 'error', text2: err?.message});
        }
      },
    );
  };
  const location = useLocation();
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
  console.log('bcjhb location ', location);
  const updateProfile = () => {
    Loader.isLoading(true);
    const fd = new FormData();
    if (fullName) {
      fd.append('fullName', fullName);
    }
    if (experience) {
      fd.append('experience', experience);
    }

    if (qualifications) {
      fd.append('qualification', qualifications);
    }

    if (formattedDate) {
      fd.append('dob', formattedDate);
    }
    if (email) {
      fd.append('email', email);
    }
    if (mobile) {
      fd.append('mobile', mobile);
      // fd.append('countryCode', '+91');
    }
    fd.append('longitude', location?.longitude);
    fd.append('latitude', location?.latitude);
    if (image?.path) {
      fd.append('image', {
        uri: image?.path,
        name: image?.modificationDate,
        type: image?.mime,
      });
    }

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
        // setisEdit(false)
        setimage('');
        ToastModel({type: 'success', text2: 'Profile Updated Successfully !'});
      },
      err => {
        Loader.isLoading(false);
        ToastModel({type: 'error', text2: err?.message});
      },
    );
  };

  const handleDateChange = selectedDate => {
    setOpen(false);
    setDate(selectedDate);
    const formattedDate = moment(selectedDate).format('DD-MM-YYYY');
    setFormattedDate(formattedDate);
  };

  return (
    <WrapperContainer
      containerStyle={{marginHorizontal: wp(0), paddingHorizontal: wp(0)}}>
      <HeaderComp
        leftText="Edit Profile"
        leftTextStyle={{fontWeight: 'bold', fontSize: textScale(18)}}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={[styles.profileView]}
          onPress={() => handleImagePicker()}>
          {image && image?.path ? (
            <Image source={{uri: image?.path}} style={styles.profileImg} />
          ) : (
            <>
              {useDetails?.image ? (
                <Image
                  source={{uri: useDetails?.image}}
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
            <Text style={{fontSize: textScale(16), color: colors.black}}>
              Name
            </Text>
            <TextInputComp
              value={fullName}
              placeholder={'Riya Jain'}
              onChangeText={value => setFullName(value)}
              placeholderTextColor={colors.grayColor}
              inputStyle={styles.inputStyle}
            />
          </View>

          <View>
            <Text style={{fontSize: textScale(16), color: colors.black}}>
              Experience
            </Text>
            <TextInputComp
              value={experience}
              placeholder={'Enter experience (eg. 1 year, 1 Month)'}
              onChangeText={value => setExperience(value)}
              placeholderTextColor={colors.grayColor}
              inputStyle={styles.inputStyle}
            />
          </View>

          <View>
            <Text style={{fontSize: textScale(16), color: colors.black}}>
              What’s your highest qualification
            </Text>
            <TextInputComp
              value={qualifications}
              placeholder={'Enter highest qualification'}
              onChangeText={value => setQualifications(value)}
              placeholderTextColor={colors.grayColor}
              inputStyle={styles.inputStyle}
            />
          </View>

          <View>
            <Text style={{fontSize: textScale(16), color: colors.black}}>
              D.O.B
            </Text>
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
              <Text style={{color: '#000'}}>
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
            <Text style={{fontSize: textScale(16), color: colors.black}}>
              Email Address
            </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={_emailAlert}>
              <TextInputComp
                value={email}
                placeholder={'example@email.com'}
                onChangeText={value => setEmail(value)}
                placeholderTextColor={colors.grayColor}
                inputStyle={styles.inputStyle}
                editable={false}
              />
            </TouchableOpacity>
          </View>

          <View>
            <Text style={{fontSize: textScale(16), color: colors.black}}>
              Contact Number
            </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={_mobileAlert}>
              <TextInputComp
                value={mobile}
                placeholder={'1234567890'}
                editable={false}
                onChangeText={value => setMobile(value)}
                placeholderTextColor={colors.grayColor}
                inputStyle={styles.inputStyle}
                maxLength={10}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.btnView}>
            <ButtonComp
              btnStyle={styles.btnStyle}
              btnText="Save Change"
              onPress={updateProfile}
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
    borderWidth: moderateScale(0.5),
    borderColor: '#3791E5',
    alignSelf: 'center',
    marginTop: moderateScaleVertical(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImg: {
    height: moderateScaleVertical(120),
    width: moderateScale(120),
    borderRadius: moderateScale(60),
  },
  cameraView: {
    position: 'absolute',
    top: moderateScaleVertical(155),
    left: moderateScale(190),
  },
  inputStyle: {
    height: moderateScaleVertical(40),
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
