import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';
import {PermissionsAndroid, Platform} from 'react-native';
export async function _requestUserPermission() {
  if (Platform.OS == 'android' && Platform.Version >= 33) {
    const granted = PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      getFcmToken();
    } else {
      console.log('NotifactionsServices.js....Permission denied');
    }
  } else {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;
    if (enabled) {
      console.log('Authorization status:', authStatus);
      getFcmToken();
    }
  }
}
const getFcmToken = async () => {
  try {
    await messaging().registerDeviceForRemoteMessages();
    let fcmToken = await AsyncStorage.getItem('Fcm_Token');
    if (!!fcmToken) {
      console.log('OLD FCM_TOKEN FOUND', fcmToken);
    } else {
      const token = await messaging().getToken();
      await AsyncStorage.setItem('Fcm_Token', token);
      console.log('NEW FCM_TOKEN ', fcmToken);
    }
    console.log('NotifactionsServices.js....Get Token......', token);
  } catch (error) {
    console.log('Error during generating token', error);
  }
};
