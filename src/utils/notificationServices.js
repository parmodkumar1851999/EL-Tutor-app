import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage'
export async function requestUserPermission() {
  console.log("i am in fcm token;;;;;;;;;;;;;");
  const authStatus = await messaging().requestPermission();
  const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
      getFcmToken()
  }
}
// const getFcmToken = async () => {
//   let fcmToken = await AsyncStorage.getItem('fcmToken')
//   console.log(fcmToken, "the old Token;")

  
//   if (!fcmToken) {
//       try {
//           const fcmToken = await messaging().getToken();

//           console.log("fcm tokrn 0dfdsf",fcmToken);
          
//           // if (fcmToken) {
//           //     // UpdateFCm(fcmToken);
//           //     console.log('====================================');
//           //     console.log(fcmToken, "the new token generated");
//           //     console.log('====================================');
//           //     // await AsyncStorage.setItem('fcmToken', fcmToken)
//           // }
//       } catch (error) {
//           console.log('====================================');
//           console.log(error, "error Araised in fcm token");
//           console.log('====================================');
//       }
//   }
// }

const getFcmToken = async () => {
    let fcmToken = await AsyncStorage.getItem('fcmToken');
    console.log(fcmToken, "the old Token;");
  
    if (!fcmToken) {
      try {
        const fcmToken = await messaging().getToken();
        console.log("fcm token generated", fcmToken);
        // Store the token for future use
        if (fcmToken) {
          await AsyncStorage.setItem('fcmToken', fcmToken);
        }
      } catch (error) {
        console.log("Error generating FCM token:", error);
        // Retry mechanism
        setTimeout(() => {
          getFcmToken();
        }, 3000); // Retry after 3 seconds
      }
    }
  };
  
