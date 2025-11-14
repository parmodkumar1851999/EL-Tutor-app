import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import WrapperContainer from '../../../../Components/WrapperContainer';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import colors from '../../../../styles/colors';
import HeaderComp from '../../../../Components/HeaderComp';
import { wp } from '../../../../constants/Responsive';

const TermsAndConditions = () => {
  return (
    <WrapperContainer containerStyle={{marginHorizontal:wp(0),paddingHorizontal:wp(0)} }>
      <HeaderComp
        leftText={'Terms & Conditions'}
        leftTextStyle={styles.leftTextStyle}
        //   onPressLeft={() => setModalVisible(!isModalVisible)}
      />
      <View style={styles.modalContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{padding: moderateScale(20),marginBottom:moderateScale(20)}}>
          <View>
            <Text style={styles.headingStyle}>Introduction</Text>
            <Text style={styles.descriptionStyle}>
              Welcome to the El Tutor app, an online platform designed to
              connect students with home tutors based on location, subject
              preferences, and language. By accessing or using the El Tutor app,
              you agree to comply with and be bound by these Terms and
              Conditions. If you do not agree to these terms, please do not use
              the app.
            </Text>
          </View>

          <View style={{marginTop: moderateScaleVertical(15)}}>
            <Text style={styles.headingStyle}>Use of the App</Text>
            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
              }}>
              <Text style={styles.descriptionStyle}>1.</Text>
              <Text style={styles.descriptionStyle}>
                You agree to use the El Tutor app solely for the purpose of
                connecting with tutors or students and not for any other
                unauthorized or illegal activities.
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
              }}>
              <Text style={styles.descriptionStyle}>2.</Text>
              <Text style={styles.descriptionStyle}>
                You must not use the app in any way that causes, or may cause,
                damage to the app or impairment of the availability or
                accessibility of the app.
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
              }}>
              <Text style={styles.descriptionStyle}>3.</Text>
              <Text style={styles.descriptionStyle}>
                You must not use the app to engage in any fraudulent, unlawful,
                or harmful activities.
              </Text>
            </View>

            <Text
              style={{
                ...styles.headingStyle,
                marginTop: moderateScale(10),
              }}>
              Services
            </Text>
            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
              }}>
              <Text style={styles.descriptionStyle}>1.</Text>
              <Text style={{...styles.descriptionStyle, color: colors.black}}>
                Acceptance of Terms
              </Text>
            </View>
            <Text style={{...styles.descriptionStyle, marginTop: 0}}>
              By creating an account or using the El Tutor app, you acknowledge
              that you have read, understood, and agree to be bound by these
              Terms and Conditions and our Privacy Policy.
            </Text>

            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
              }}>
              <Text
                style={{
                  ...styles.descriptionStyle,
                  color: colors.black,
                  fontWeight: '500',
                }}>
                2.Elegibility
              </Text>
            </View>
            <Text
              style={{
                ...styles.descriptionStyle,
                marginBottom: moderateScale(5),
              }}>
              To use the El Tutor app, you must be at least 18 years old or have
              the permission of a parent or guardian. By using the app, you
              represent and warrant that you meet this eligibility requirement.
            </Text>
            <Text
              style={{
                ...styles.descriptionStyle,
                color: colors.black,
                fontWeight: '500',
              }}>
              3. Account Registration
            </Text>
            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
                marginLeft: moderateScale(20),
              }}>
              <Text
                style={{
                  ...styles.descriptionStyle,
                  fontSize: textScale(30),
                  fontWeight: 'bold',
                  marginTop: moderateScale(-10),
                }}>
                .
              </Text>
              <Text style={styles.descriptionStyle}>
                To use the app's features, you must create an account by
                providing accurate and complete information. You are responsible
                for maintaining the confidentiality of your account credentials
                and for all activities that occur under your account.
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
                marginLeft: moderateScale(20),
                marginBottom: 15,
              }}>
              <Text
                style={{
                  ...styles.descriptionStyle,
                  fontSize: textScale(30),
                  fontWeight: 'bold',
                  marginTop: moderateScale(-10),
                }}>
                .
              </Text>
              <Text style={styles.descriptionStyle}>
                You agree to notify us immediately of any unauthorized use of
                your account or any other breach of security.
              </Text>
            </View>

            <Text style={styles.headingStyle}>User Responsibilities</Text>
            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
              }}>
              <Text style={styles.descriptionStyle}>1.</Text>
              <Text style={styles.descriptionStyle}>
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  {' '}
                  Student:
                </Text>{' '}
                Students are responsible for providing accurate information
                about their tutoring needs, including location, subject
                preferences, and language.
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
                marginBottom: 15,
              }}>
              <Text style={styles.descriptionStyle}>2.</Text>
              <Text style={styles.descriptionStyle}>
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  Tutors:
                </Text>{' '}
                Tutors are responsible for providing accurate information about
                their qualifications, availability, and services offered. Tutors
                must comply with all applicable laws and regulations related to
                providing tutoring services.
              </Text>
            </View>

            <Text style={styles.headingStyle}>User Conduct</Text>

            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
              }}>
              <Text style={styles.descriptionStyle}>1.</Text>
              <Text style={styles.descriptionStyle}>
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  {' '}
                  Prohibited Activities:
                </Text>{' '}
                You agree not to engage in any activity that may disrupt or
                interfere with the app’s functionality or security.
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
                marginBottom: 15,
              }}>
              <Text style={styles.descriptionStyle}>2.</Text>
              <Text style={styles.descriptionStyle}>
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  User Content:
                </Text>{' '}
                You are responsible for any content you post or share through
                the app. You agree not to post any content that is illegal,
                harmful, or violates the rights of others.
              </Text>
            </View>

            <Text style={styles.headingStyle}>Limitation of Liability</Text>

            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
              }}>
              <Text style={styles.descriptionStyle}>1.</Text>
              <Text style={styles.descriptionStyle}>
                The El Tutor app is provided on an "as-is" and "as-available"
                basis. We do not guarantee that the app will be free from
                errors, interruptions, or security breaches.
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
              }}>
              <Text style={styles.descriptionStyle}>2.</Text>
              <Text style={styles.descriptionStyle}>
                We do not endorse or guarantee the quality, safety, or legality
                of any tutoring services provided through the app.
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                gap: moderateScale(6),
                alignItems: '',
                marginBottom: 15,
              }}>
              <Text style={styles.descriptionStyle}>3.</Text>
              <Text style={styles.descriptionStyle}>
                To the fullest extent permitted by law, El Tutor shall not be
                liable for any indirect, incidental, special, consequential, or
                punitive damages arising out of or related to your use of the
                app.
              </Text>
            </View>

            <Text style={styles.headingStyle}>Termination</Text>
            <Text style={styles.descriptionStyle}>
              We reserve the right to suspend or terminate your account and
              access to the app at our sole discretion, without notice, for
              conduct that we believe violates these Terms and Conditions or is
              harmful to other users of the app or to El Tutor.
            </Text>

           <View style={{marginTop:moderateScaleVertical(15)}}>
           <Text style={styles.headingStyle}>Contact Us</Text>
            <Text style={{...styles.descriptionStyle,marginBottom:moderateScale(50)}}>
            If you have any questions or concerns about our Privacy Policy, please contact us at support@eltutor.com.
            </Text>
           </View>
          </View>
        </ScrollView>
      </View>
    </WrapperContainer>
  );
};

export default TermsAndConditions;

const styles = StyleSheet.create({
  modalContainer: {
    width: '100%',
    // height: moderateScaleVertical(580),
    backgroundColor: '#FBFBFB',
    alignSelf: 'center',
    borderTopRightRadius: moderateScale(10),
    borderTopLeftRadius: moderateScale(10),
    marginTop: moderateScaleVertical(10),
    marginBottom: moderateScale(40),
  },
  leftTextStyle: {
    fontWeight: '500',
    fontSize: textScale(18),
    color: colors.black,
  },
  headingStyle: {
    fontWeight: '500',
    fontSize: textScale(18),
    color: colors.black,
  },
  descriptionStyle: {
    marginTop: moderateScaleVertical(10),
    fontSize: textScale(14),
    color: colors.grayColor,
  },
});
