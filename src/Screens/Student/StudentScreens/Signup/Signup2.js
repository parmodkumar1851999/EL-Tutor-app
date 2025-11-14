import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import WrapperContainer from '../../../../Components/WrapperContainer';
import imagePath from '../../../../constants/imagePath';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import colors from '../../../../styles/colors';
import ButtonComp from '../../../../Components/ButtonComp';
import DropDownPicker from 'react-native-dropdown-picker';
import { useDispatch } from 'react-redux';
import { setStudentRegister } from '../../../../Redux/studentRegisterSlice/studentRegisterSlice';
import CustomDropDown from '../../../Teacher/Components/DropDown';
import { hp, wp } from '../../../../constants/Responsive';
const Signup2 = ({ navigation, route }) => {
  const [qualification, setQualification] = useState('');
  const [qualificationError, setQualificationError] = useState('');
  const [genderError, setGenderError] = useState('');
  const [languageError, setLanguageError] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState([]);
  const [openLanguage, setOpenLaguage] = useState(false);
  const [languages, setLanguages] = useState(["Hindi", "English", "Kannada", "Marathi", "Tamil", "Telugu", "Punjabi", "Gujarati", "Malayalam", "Bengali", "Bhojpuri", "Marwari", "Kashmiri", "Assamese", "Maithili", "Urdu","French","German"]
  );
  const [openGender, setOpenGender] = useState(false);
  const [selectedGender, setSelectedGender] = useState("");
  const [gender, setGender] = useState([
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
  ]);
  const dispatch = useDispatch();
  const handleRegistration = () => {
    setQualificationError('');
    setGenderError('');
    setLanguageError('');
    let isValid = true;
    if (selectedGender === '') {
      setGenderError('Please enter your gender.');
      isValid = false;
    }
    if (selectedLanguage.length < 2) {
      setLanguageError('Please select minimum 2 language.');
      isValid = false;
    }
    if (isValid) {
      const registrationResult = { success: true };
      return registrationResult;
    } else {
      return { success: false };
    }
  };
  const handleNext = () => {
    const registrationResult = handleRegistration();
    if (registrationResult.success) {
      dispatch(
        setStudentRegister({
          gender: selectedGender,
          languages: selectedLanguage,
        }),
      );
      navigation.navigate("S_Signup3");
    }
  };
  return (
    <WrapperContainer containerStyle={{
      paddingHorizontal: wp(4),
      marginHorizontal: wp(-3),
      backgroundColor: 'white',
      flex:1
    }}>
      <View
        style={{
          marginTop: moderateScale(40),
          flexDirection: 'row',
          width: '60%',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}>
          <Image
            source={imagePath.ic_Back}
            resizeMode="contain"
            style={styles.arrowImg}
          />
        </TouchableOpacity>

        <View style={styles.dotView}>
          <View style={styles.dotStyle}></View>
          <View style={styles.viewStyle}></View>
          <View style={styles.dotStyle}></View>
        </View>
      </View>
      <ScrollView contentContainerStyle={{paddingBottom:hp(10)}} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <View
            style={{
              marginTop: moderateScale(20),
              gap: moderateScale(2),
            }}>
            <Text
              style={{
                fontSize: textScale(16),
                color: colors.black,
                marginTop: moderateScaleVertical(10),
              }}>
              Select Gender
            </Text>

            <View style={{ zIndex: 5000 }}>
              <DropDownPicker
                open={openGender}
                value={selectedGender}
                items={gender}
                setOpen={setOpenGender}
                setValue={setSelectedGender}
                setItems={setGender}
                // theme="LIGHT"
                placeholder="Select gender"
                multiple={false} 
                mode="SIMPLE"
                // style={{ backgroundColor: '#F6F4F4' ,backgroundColor:selectedGender?colors.greenColor:'#F6F4F4'}}
                style={{ backgroundColor: '#F6F4F4' ,}}

                badgeDotColors={['#8ac926']}
                containerStyle={[styles.containerStyle,]}
                
              />
              {genderError !== '' && (
                <Text
                  style={{ color: 'red', marginTop: moderateScaleVertical(2) }}>
                  {genderError}
                </Text>
              )}
            </View>
            <Text
              style={{
                fontSize: textScale(16),
                marginTop: moderateScale(14),
                color: colors.black,
              }}>
              Language known
            </Text>
            <View style={{ zIndex: 4000,}}>
              <CustomDropDown
                openclass={openLanguage}
                setOpenclass={setOpenLaguage}
                classes={languages}
                setClasses={setLanguages}
                selectedclasess={selectedLanguage}
                setSelectedclasess={setSelectedLanguage}
                style={{ backgroundColor: '#F6F4F4' ,backgroundColor:selectedLanguage?colors.greenColor:'#F6F4F4'}}
                placeholder={selectedLanguage.length>0?`${''}Your Selected Languages No ${selectedLanguage.length}`:"Choose Languages" } 
                />
              <Text
                style={{
                  fontSize: textScale(14),
                  color: colors.grayColor,
                  marginTop: moderateScale(1),
                  marginLeft: moderateScale(2),
                }}>
                Min 2.
              </Text>

              {languageError !== '' && (
                <Text
                  style={{ color: 'red', marginTop: moderateScaleVertical(2) }}>
                  {languageError}
                </Text>
              )}
            </View>
          </View>

          <View>
            <ButtonComp
              onPress={() => handleNext()}
              btnText="Next"
              btnStyle={styles.btnStyle}
            />
          </View>
        </View>
      </ScrollView>
    </WrapperContainer>
  );
};

export default Signup2;

const styles = StyleSheet.create({
  arrowImg: {
    height: moderateScale(32),
    width: moderateScale(32),
  },
  dotView: {
    flexDirection: 'row',
    // justifyContent: 'center',
    // alignItems: 'center',
    gap: moderateScale(5),
  },
  viewStyle: {
    height: moderateScale(7),
    width: moderateScale(28),
    borderRadius: moderateScale(3),
    backgroundColor: colors.greenColor,
  },
  dotStyle: {
    height: moderateScale(7),
    width: moderateScale(7),
    borderRadius: moderateScale(3.5),
    backgroundColor: colors.black,
  },
  formContainer: {
    height: '85%',
    width: '90%',
    alignSelf: 'center',
    // backgroundColor:"red",
    marginTop: moderateScaleVertical(20),
    justifyContent: 'space-between',
  },

  inputStyle: {
    width: '100%',
  },

  btnStyle: {
    marginTop: moderateScale(60),
    height: moderateScale(44),
    width: moderateScale(179),
  },
});
