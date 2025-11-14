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

const Privacy = () => {
  return (
    <WrapperContainer containerStyle={{marginHorizontal:wp(0),paddingHorizontal:wp(1)} }>
      <HeaderComp
        leftText={'Privacy Policy'}
        leftTextStyle={styles.leftTextStyle}
        //   onPressLeft={() => setModalVisible(!isModalVisible)}
      />
      <View style={styles.modalContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{padding: moderateScale(20), marginBottom: moderateScale(20)}}>
          <View>
            <Text style={styles.headingStyle}>Introduction</Text>
            <Text style={styles.descriptionStyle}>
              Welcome to the El Tutor app, where we connect students with home
              tutors. We are committed to protecting your privacy and ensuring
              the security of your personal information. This Privacy Policy
              outlines how we collect, use, and safeguard your data when you use
              our app.
            </Text>
            <Text style={styles.descriptionStyle}>information We Collect</Text>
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
                  Personal Information:
                </Text>{' '}
                When you sign up, we collect information such as your name,
                email address, phone number, and preferred language.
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
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  {' '}
                  Location Data:
                </Text>{' '}
                We collect your location data to match students with nearby
                tutors and vice versa. You can manage location permissions
                through your device settings.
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
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  {' '}
                  Usage Data:
                </Text>{' '}
                We collect data on how you use the app, including your
                interactions, preferences, and search history, to improve our
                services and user experience.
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
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  {' '}
                  Device Information:
                </Text>{' '}
                We collect information about your device, such as the device
                model, operating system, and unique device identifiers, to
                enhance the app's performance and compatibility.
              </Text>
            </View>
            <Text
              style={{
                ...styles.headingStyle,
                marginTop: moderateScaleVertical(15),
                marginBottom: moderateScale(15),
              }}>
              How We Use Your Information
            </Text>
            <Text style={styles.descriptionStyle}>
              We use the information we collect for the following purposes:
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
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  {' '}
                  Matching Services:
                </Text>
                To connect students with nearby tutors based on location,
                subject preferences, and language.
              </Text>
            </View>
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
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  {' '}
                  Communication:
                </Text>
                To send you updates, notifications, and important information
                about the app.
              </Text>
            </View>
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
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  {' '}
                  Personalization:
                </Text>
                To tailor your experience based on your preferences and usage
                patterns.
              </Text>
            </View>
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
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  {' '}
                  Security:
                </Text>
                To protect our users, prevent fraud, and ensure the integrity of
                our services.
              </Text>
            </View>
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
                <Text style={{fontSize: textScale(16), fontWeight: 'bold'}}>
                  {' '}
                  Legal Compliance:
                </Text>
                Authorities or law enforcement if required by law or to protect
                our rights and users.
              </Text>
            </View>
            <Text
              style={{
                ...styles.headingStyle,
                marginTop: moderateScaleVertical(15),
                marginBottom: moderateScale(5),
              }}>
              Your Choices
            </Text>
            <Text style={styles.descriptionStyle}>
              Account Information: You can update or delete your account
              information at any time through the app's settings.
            </Text>
            <Text style={styles.descriptionStyle}>
              Location Data: You can manage your location permissions through
              your device settings.
            </Text>
            <Text style={styles.descriptionStyle}>
              Communication Preferences: You can opt out of receiving
              promotional communications by following the unsubscribe
              instructions in the emails we send.
            </Text>
            <Text
              style={{
                ...styles.headingStyle,
                marginTop: moderateScaleVertical(15),
                marginBottom: moderateScale(5),
              }}>
              Children's Privacy
            </Text>

            <Text style={styles.descriptionStyle}>
              The El Tutor app is not intended for use by individuals under the
              age of 13. We do not knowingly collect personal information from
              children under 13. If we learn that we have collected personal
              information from a child under 13, we will take steps to delete it
              promptly.
            </Text>
            <Text
              style={{
                ...styles.headingStyle,
                marginTop: moderateScaleVertical(15),
                marginBottom: moderateScale(5),
              }}>
              Changes to This Privacy Policy
            </Text>
            <Text style={styles.descriptionStyle}>
              We may update this Privacy Policy from time to time. We will
              notify you of any changes by posting the new policy on the app and
              updating the effective date. Your continued use of the app after
              any changes indicates your acceptance of the revised policy.
            </Text>

            <Text
              style={{
                ...styles.headingStyle,
                marginTop: moderateScaleVertical(15),
                marginBottom: moderateScale(5),
              }}>
              Contact Us
            </Text>
            <Text
              style={{
                ...styles.descriptionStyle,
                marginBottom: moderateScale(30),
              }}>
              If you have any questions or concerns about our Privacy Policy,
              please contact us at support@eltutor.com.
            </Text>
          </View>
        </ScrollView>
      </View>
    </WrapperContainer>
  );
};
// Changes to This Privacy Policy
export default Privacy;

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
