// Teacher Main Route

import S_HelpAndSupportScreen from '../../Screens/Student/StudentScreens/S_HelpAndSupportScreen/S_HelpAndSupportScreen';
import AllRequest from '../../Screens/Teacher/TeacherScreen/AllRequest/AllRequest';
import EditProfile from '../../Screens/Teacher/TeacherScreen/EditProfile/EditProfile';
import Notifications from '../../Screens/Teacher/TeacherScreen/Notifications/Notifications';
import PaymentHistory from '../../Screens/Teacher/TeacherScreen/PaymentHistory/PaymentHistory';
import PaymentSuccess from '../../Screens/Teacher/TeacherScreen/PaymentSuccess/PaymentSuccess';
import Privacy from '../../Screens/Teacher/TeacherScreen/Privacy/Privacy';
import Processing from '../../Screens/Teacher/TeacherScreen/Processing/Processing';
import RequestDetails from '../../Screens/Teacher/TeacherScreen/RequestDetails/RequestDetails';
import TeachingUpdate from '../../Screens/Teacher/TeacherScreen/TeachingUpdate/TeachingUpdate';
import TermsAndConditions from '../../Screens/Teacher/TeacherScreen/TermsAndConditions/TermsAndConditions';
import TeacherBottomTab from './TeacherBottomTab';

export default function (Stack) {
  return (
    <>
      <Stack.Screen
        name={'T_Home'}
        component={TeacherBottomTab}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'T_EditProfile'}
        component={EditProfile}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'T_Notifications'}
        component={Notifications}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'RequestDetails'}
        component={RequestDetails}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name={'AllRequest'}
        component={AllRequest}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'PaymentSuccess'}
        component={PaymentSuccess}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name={'Processing'}
        component={Processing}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name={'TeachingUpdate'}
        component={TeachingUpdate}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'PaymentHistory'}
        component={PaymentHistory}
        options={{headerShown: false}}
      />
      <Stack.Screen 
        name={'Privacy'}
        component={Privacy}
        options={{headerShown: false}}
      />
      <Stack.Screen 
        name={'TermsAndConditions'}
        component={TermsAndConditions}
        options={{headerShown: false}}
      />
       <Stack.Screen
        name={'S_HelpAndSupportScreen'}
        component={S_HelpAndSupportScreen}
        options={{ headerShown: false }}
      />

    </>
  );
}
