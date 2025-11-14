import {Alert, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import WrapperContainer from '../../../../Components/WrapperContainer';
import FastImage from 'react-native-fast-image';
import imagePath from '../../../../constants/imagePath';
import {textScale} from '../../../../styles/responsiveSize';
import RazorpayCheckout from 'react-native-razorpay';
import {ToastModel} from '../../../../Components/ToastModel';
import {APIRequest, StudentApiUrl} from '../../../../apiConfig/apiurl';
import colors from '../../../../styles/colors';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import Clipboard from '@react-native-clipboard/clipboard';


const Processing = ({navigation, route}) => {
  const data = route?.params?.request;
  const keyId = route?.params?.keyId;
  const profileData = route?.params?.profile;

  // console.log('datadatadata...', data?.data?.amount_due);
  // console.log('keyIdkeyId...', keyId);
  // console.log('profileData.profileData..', profileData);

  useEffect(()=>{
      setTimeout(() => {
        navigation.navigate('PaymentSuccess')
      }, 2000);
    },[])

  useEffect(() => {
    var options = {
      description: 'Credits towards consultation',
      image: 'https://eltutor.in/assets/images/logo.png',
      // image: '.././../../../assets/images/paymenImg.png',
      currency: data?.currency,
      key: keyId,
      amount: data?.amount_due,
      name: 'Eltutor Team',
      order_id: data?.id,
      prefill: {
        email: profileData?.email,
        contact: profileData?.mobile,
        name: profileData?.fullName,
      },
      theme: {color:'#25AD0F'},
    };
    console.log('ahdhjda', options);
    RazorpayCheckout.open(options)
      .then(data => {
        console.log("askjhabcdbdahjsd pamord",data);
        verifyPayment(data);
        // Alert.alert('Success', `Payment Successful: ${data.razorpay_payment_id}`);
      })
      .catch(error => {
        if (error.code === 'E_USER_CANCELLED') {
          Alert.alert('Payment Cancelled', 'The payment was cancelled!');
        } else {
        }
        Alert.alert('Cancel Payment', 'are Payment is Canceled ', [
          {text: 'go Back', onPress: () => navigation.navigate('T_Home')},
        ]);
      });
  }, []);
  

  const verifyPayment = data => {
    console.log("verifyPayment....", data)
    let config = {
      url: `${StudentApiUrl.verifyPayment}`,
      method: 'post',
      body: {
        razorpayOrderId: data?.razorpay_order_id,
        razorpayPaymentId: data?.razorpay_payment_id,
        signature: data?.razorpay_signature,
      },
    };
    APIRequest(
      config,
      res => {
        // Alert.alert(
        //   'Payment Verification Details ',
        //   `
        //   Razorpay Order ID: ${res?.data?.orderId}
        //   Razorpay Payment ID: ${res?.data?.paymentId}
        //   `
        //   // Razorpay Signature: ${verifyPayment.razorpay_signature}
        //   [{ text: 'OK' }]
        // );
        setTimeout(() => {
          navigation.navigate('PaymentSuccess', { data: res?.user })
        }, 2000); 
        // console.log('parmod........paymen..',res?.data?.orderId)
        // console.log('parmod........paymen..',res?.data?.paymentId)
      },
      err => {
        if (err?.message) {
          Alert.alert('Cencel payment', 'Want to Cencel Payment', [
            {
              text: 'Cancel',
              onPress: () => console.log('Cancel Pressed'),
              style: 'cancel',
            },
            {text: 'OK', onPress: () => console.log('OK Pressed')},
          ]);
        }
      },
    );
  };

  return (
    <WrapperContainer>
      <View style={styles.container}>
        <FastImage
          style={styles.gif}
          source={imagePath.loading}
          resizeMode={FastImage.resizeMode.contain}
        />
        <Text style={styles.processingText}>Please wait!</Text>
        <Text style={styles.processingText}>
          Redirecting to payment gateway.
        </Text>
      </View>
    </WrapperContainer>
  );
};

export default Processing;

const styles = StyleSheet.create({
  gif: {
    width: 40,
    height: 40,
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  processingText: {
    fontSize: textScale(16),
    fontWeight: '500',
    color: '#525252',
    textAlign: 'center',
  },
});
