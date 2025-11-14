import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import WrapperContainer from '../../../../Components/WrapperContainer';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import colors from '../../../../styles/colors';
import imagePath from '../../../../constants/imagePath';
import TextInputComp from '../../../../Components/TextInputComp';
import ButtonComp from '../../../../Components/ButtonComp';
import { useDispatch, useSelector } from 'react-redux';
import { setRegister } from '../../../../Redux/RagisterSlice/RegisterSlice';
import DropDownPicker from 'react-native-dropdown-picker';
import { FontFamily } from '../../../../styles/fontFamily';
import CustomDropDown from '../../Components/DropDown';
import { wp } from '../../../../constants/Responsive';

const Signup2 = ({ navigation, route }) => {
  const [qualification, setQualification] = useState('');
  const [qualificationError, setQualificationError] = useState('');
  // const [gender, setGender] = useState('');
  const [genderError, setGenderError] = useState('');
  const [experience, setExperience] = useState('');
  const [experienceError, setExperienceError] = useState('');
  const [languageError, setLanguageError] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState([]);
  const [openLanguage, setOpenLaguage] = useState(false);
  const [languages, setLanguages] = useState([
    'Hindi',
    'English',
    'Kannada',
    'Marathi',
    'Tamil',
    'Telugu',
    'Punjabi',
    'Gujarati',
    'Malayalam',
    'Bengali',
    'Bhojpuri',
    'Marwari',
    'Kashmiri',
    'Assamese',
    'Maithili',
    'Urdu',
    'French',
    'German',
  ]);

  const [openGender, setOpenGender] = useState(false);
  const [selectedGender, setSelectedGender] = useState('');
  const [gender, setGender] = useState([
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
  ]);
  const dispatch = useDispatch();
  const handleRegistration = () => {
    setQualificationError('');
    setGenderError('');
    setExperienceError('');
    setLanguageError('');
    let isValid = true;
    if (qualification === '') {
      setQualificationError('Please enter qualification.');
      isValid = false;
    }
    if (selectedGender.length === 0) {
      setGenderError('Please enter your gender.');
      isValid = false;
    }

    if (experience === '') {
      setExperienceError('Please enter experience.');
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

  const handleNext = async () => {
    const registrationResult = handleRegistration();

    if (registrationResult.success) {
      const formattedLanguages = await selectedLanguage.map(language => ({
        name: language,
      }));

      dispatch(
        setRegister({
          qualification: qualification,
          gender: selectedGender,
          experience: experience,
          languages: formattedLanguages,
        }),
      );
      navigation.navigate('T_Signup3');
    }
  };

  return (
    <WrapperContainer
      containerStyle={{ marginHorizontal: wp(0), paddingHorizontal: wp(2) }}>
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

      <View style={styles.formContainer}>
        <ScrollView>
          <View
            style={{
              marginTop: moderateScale(20),
              gap: moderateScale(2),
            }}>
            <Text style={styles.labelStyle}>
              What’s your highest qualification
            </Text>
            <TextInputComp
              value={qualification}
              placeholder={'Enter highest qualification'}
              onChangeText={value => setQualification(value)}
              placeholderTextColor={colors.grayColor}
            />
            {qualificationError !== '' && (
              <Text
                style={{ color: 'red', marginTop: moderateScaleVertical(-8) }}>
                {qualificationError}
              </Text>
            )}

            <View></View>
            <Text style={styles.labelStyle}>Gender</Text>
            <View style={{ zIndex: 5000 }}>
              <DropDownPicker
                open={openGender}
                value={selectedGender}
                items={gender}
                setOpen={setOpenGender}
                setValue={setSelectedGender}
                setItems={setGender}
                placeholder="Select gender"
                multiple={false}
                mode="SIMPLE"
                style={{ backgroundColor: '#F6F4F4' }}
                badgeDotColors={['#8ac926']}
                containerStyle={styles.containerStyle}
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
                ...styles.labelStyle,
                marginTop: moderateScaleVertical(10),
              }}>
              Experience
            </Text>
            <TextInputComp
              value={experience}
              placeholder={'Enter experience (eg. 1 year, 1 Month)'}
              onChangeText={value => setExperience(value)}
              placeholderTextColor={colors.grayColor}
              keyboardType={true}
            />
            {experienceError !== '' && (
              <Text
                style={{ color: 'red', marginTop: moderateScaleVertical(-8) }}>
                {experienceError}
              </Text>
            )}
            <Text style={styles.labelStyle}>Language known</Text>
            <CustomDropDown
              openclass={openLanguage}
              setOpenclass={setOpenLaguage}
              classes={languages}
              setClasses={setLanguages}
              selectedclasess={selectedLanguage}
              setSelectedclasess={setSelectedLanguage}
              placeholder={
                selectedLanguage.length > 0
                  ? `${''}Your Selected Languages  no ${selectedLanguage.length
                  }`
                  : 'Choose Languages '
              }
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
              <Text style={{ color: 'red', marginTop: moderateScaleVertical(2) }}>
                {languageError}
              </Text>
            )}
          </View>
          <View>
            <ButtonComp
              onPress={() => handleNext()}
              btnText="Next"
              btnStyle={styles.btnStyle}
            />
          </View>
        </ScrollView>
      </View>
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
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateScaleVertical(20),
    justifyContent: 'space-between',
  },

  inputStyle: {
    width: '100%',
  },

  labelStyle: {
    fontSize: textScale(16),
    color: colors.black,
    fontFamily: FontFamily.regular,
  },

  btnStyle: {
    marginTop: moderateScale(60),
    height: moderateScale(44),
    width: moderateScale(179),
  },
});
