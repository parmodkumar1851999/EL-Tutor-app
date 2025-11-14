import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import WrapperContainer from '../../../Components/WrapperContainer';
import imagePath from '../../../constants/imagePath';
import {
  height,
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
import ButtonComp from '../../../Components/ButtonComp';
import {useDispatch, useSelector} from 'react-redux';
import {setIsStudent} from '../../../Redux/RoleSlice/RoleSlice';
import {FontFamily} from '../../../styles/fontFamily';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {hp, wp} from '../../../constants/Responsive';
const ChooseRole = ({navigation}) => {
  const isStudent = useSelector(state => state.isStudent?.isStudent);
  const dispatch = useDispatch();
  const studentHandler = async () => {
    AsyncStorage.setItem('isStudent', 'student').catch(err => console.log(err));
    dispatch(setIsStudent('student'));
  };
  const teacherHandler = async () => {
    AsyncStorage.setItem('isStudent', 'teacher').catch(err => console.log(err));
    dispatch(setIsStudent('teacher'));
  };
  console.log('@@@@@@@@@@ ', isStudent);
  return (
    <WrapperContainer>
      {/* <HeaderComp /> */}
      <View
        style={{
          marginHorizontal: wp(-3),
          paddingHorizontal: wp(3),
          backgroundColor: 'white',
        }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{marginTop: 50}} />
          <View style={styles.container}>
            <Image
              source={imagePath.logo}
              style={styles.logoStyle}
              resizeMode="contain"
            />
            <View style={{gap: 20, marginTop: moderateScaleVertical(150)}}>
              <Text style={styles.titleStyle}>
                How would you like to proceed?
              </Text>
              <ButtonComp
                btnText="Student"
                btnStyle={{
                  ...styles.btnStyle,
                  borderColor:
                    isStudent === 'student'
                      ? colors.greenColor
                      : colors.grayColor,
                  borderWidth: isStudent === 'student' ? 2 : 1,
                }}
                onPress={() => studentHandler()}
                btnTextStyle={{
                  ...styles.btnTextStyle,
                }}
                imageSource={imagePath.studentIcon}
                imageStyle={{
                  tintColor:
                    isStudent === 'student'
                      ? colors.greenColor
                      : colors.grayColor,
                }}
              />
              <ButtonComp
                btnText="Teacher"
                btnStyle={{
                  ...styles.btnStyle,
                  borderColor:
                    isStudent === 'teacher'
                      ? colors.greenColor
                      : colors.grayColor,
                  borderWidth: isStudent === 'teacher' ? 2 : 1,
                }}
                onPress={() => teacherHandler()}
                btnTextStyle={styles.btnTextStyle}
                imageSource={imagePath.teacherIcon}
                imageStyle={{
                  tintColor:
                    isStudent === 'teacher'
                      ? colors.greenColor
                      : colors.grayColor,
                }}
              />
            </View>
            {isStudent === 'student' ? (
              <ButtonComp
                btnText="Next"
                btnStyle={styles.nextBtn}
                onPress={() => {
                  navigation.navigate('S_Login');
                }}
              />
            ) : (
              <ButtonComp
                btnText="Next"
                btnStyle={styles.nextBtn}
                onPress={() => {
                  navigation.navigate('T_Login');
                }}
              />
            )}
          </View>
        </ScrollView>
      </View>
    </WrapperContainer>
  );
};

export default ChooseRole;
const styles = StyleSheet.create({
  container: {
    height: height,
    width: '90%',
    alignSelf: 'center',
  },
  logoStyle: {
    height: moderateScale(50),
    alignSelf: 'center',
  },
  btnTextStyle: {
    fontSize: textScale(18),
    color: colors.grayColor,
    letterSpacing: moderateScale(1),
    fontFamily: FontFamily.regular,
  },
  titleStyle: {
    fontSize: textScale(20),
    textAlign: 'center',
    color: '#686868',
    fontFamily: FontFamily.regular,
  },
  btnStyle: {
    height: moderateScaleVertical(63),
    width: '63%',
    backgroundColor: '#F2F2F2',
    borderWidth: moderateScale(1),
    borderColor: colors.grayColor,
  },
  nextBtn: {
    height: moderateScaleVertical(63),
    height: hp(7),
    width: '100%',
    position: 'absolute',
    bottom: hp(11),
  },
});
