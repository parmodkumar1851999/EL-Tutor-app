// ContactForm.js

import React, {useState} from 'react';
import {Image, ScrollView, StyleSheet, View} from 'react-native';
// import {TextInput, HelperText, Title, Paragraph} from 'react-native-paper';
import {TextInput, HelperText, Title, Paragraph} from 'react-native-paper';

import {hp, wp} from '../../../../constants/Responsive';
import colors from '../../../../styles/colors';
import ButtonComp from '../../../../Components/ButtonComp';
import axios from 'axios';
import {APIRequest, BASEURL, StudentApiUrl} from '../../../../apiConfig/apiurl';
import Loader from '../../../../apiConfig/Loader';
import {ToastModel} from '../../../../Components/ToastModel';
import HeaderComp from '../../../../Components/HeaderComp';
import {textScale} from '../../../../styles/responsiveSize';
const S_HelpAndSupportScreen = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [mobileError, setMobileError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [responseData, setResponseData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  // Validate mobile number
  const validateMobile = number => {
    const regex = /^[0-9]{10}$/;
    setMobileError(!regex.test(number));
  };

  // Validate email
  const validateEmail = email => {
    const regex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    setEmailError(!regex.test(email));
  };
  // help api call
  const _HelpSupport = async () => {
    Loader.isLoading(true);
    let config = {
      url: `${StudentApiUrl.helpSupportApi}`,
      method: 'post',
      body: {
        email: email,
        mobile: mobileNumber,
      },
    };
    Loader.isLoading(true);
    APIRequest(
      config,
      res => {
        ToastModel({type: 'success', text2: 'We will contact soon 😊'});
        Loader.isLoading(false);
        setMobileNumber('');
        setEmail('');
      },
      err => {
        console.log(err.message, '---err');
        Loader.isLoading(false);
        if (err?.message) {
          ToastModel({type: 'error', text2: err?.message});
        }
      },
    );
    // }
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      <HeaderComp
        leftText="Help Support"
        leftTextStyle={{fontWeight: 'bold', fontSize: textScale(18)}}
      />
      <View style={styles.Innsercontainer}>
        <View style={{marginBottom: hp(2)}}>
          <Title style={{fontSize: hp(4), fontWeight: '600'}}>
            Contact Support{' '}
            <Image
              source={{
                uri: 'https://cdn-icons-png.flaticon.com/512/1067/1067566.png',
              }}
              style={{
                width: wp(7),
                height: hp(30),
                tintColor: colors.black,
                resizeMode: 'contain',
                marginLeft: wp(2),
              }}
            />
          </Title>
          <Paragraph style={{color: 'black'}}>
            If you need assistance, please provide your mobile number and Gmail
            email.
          </Paragraph>
        </View>

        {/* Mobile Number Input */}
        <TextInput
          label="Mobile Number"
          value={mobileNumber}
          onChangeText={text => setMobileNumber(text)}
          maxLength={10}
          keyboardType="phone-pad"
          onBlur={() => {
            setIsFocused(false);
            validateMobile(mobileNumber);
          }}
          onFocus={() => setIsFocused(true)}
          error={mobileError}
          style={[styles.input, isFocused && styles.inputFocused]}
          theme={{
            colors: {
              primary: isFocused ? colors.greenColor : 'lightgray',
              text: isFocused ? colors.greenColor : 'lightgray',
              placeholder: colors.black,
            },
          }}
        />
        {mobileError && (
          <HelperText type="error">
            Please enter a valid 10-digit mobile number.
          </HelperText>
        )}

        {/* Gmail Email Input */}
        <TextInput
          label="Gmail Email"
          value={email}
          onChangeText={text => setEmail(text)}
          keyboardType="email-address"
          onBlur={() => {
            setEmailFocused(false);
            validateEmail(email);
          }}
          onFocus={() => setEmailFocused(true)}
          error={emailError}
          style={[styles.input, emailFocused && styles.inputFocused]}
          theme={{
            colors: {
              primary: emailFocused ? colors.greenColor : 'lightgray',
              text: emailFocused ? colors.greenColor : 'lightgray',
              placeholder: colors.black,
            },
          }}
        />
        {emailError && (
          <HelperText type="error">
            Please enter a valid Gmail address.
          </HelperText>
        )}

        {/* Submit Button */}
        <ButtonComp
          btnStyle={styles.btnStyle}
          btnText="Submit"
          onPress={_HelpSupport}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    backgroundColor: colors.white,
  },
  Innsercontainer: {
    width: '90%',
    flex: 1,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  card: {
    marginBottom: 20,
    padding: 16,
  },
  input: {
    marginBottom: hp(1),
    color: colors.black,
    backgroundColor: null,
  },
  btnStyle: {
    marginVertical: hp(5),
  },
});

export default S_HelpAndSupportScreen;
