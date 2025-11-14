// Teacher Main Route

import Create_Password from '../../Screens/Student/StudentScreens/Create_Password/Create_Password';
import EditProfile from '../../Screens/Student/StudentScreens/EditProfile/EditProfile';
import S_Notifications from '../../Screens/Student/StudentScreens/Notifications/S_Notifications';
import Privacy from '../../Screens/Student/StudentScreens/Privacy/Privacy';
import S_HelpAndSupportScreen from '../../Screens/Student/StudentScreens/S_HelpAndSupportScreen/S_HelpAndSupportScreen';
import Search from '../../Screens/Student/StudentScreens/Search/Search';
import TeacherDetails from '../../Screens/Student/StudentScreens/TeacherDetails/TeacherDetails';
import TeacherProfiles from '../../Screens/Student/StudentScreens/TeacherProfiles/TeacherProfiles';
import TermsAndConditions from '../../Screens/Student/StudentScreens/TermsAndConditions/TermsAndConditions';
import StudentBottomTab from './StudentBottomTab';


export default function (Stack) {
  return (
    <>
      <Stack.Screen
        name={'S_Homes'}
        component={StudentBottomTab}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'S_Notifications'}
        component={S_Notifications}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'S_EditProfile'}
        component={EditProfile}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'S_Create_Password'}
        component={Create_Password}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'S_Search'}
        component={Search}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'S_TeacherProfiles'}
        component={TeacherProfiles}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={'S_TeacherDetails'}
        component={TeacherDetails}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={'Privacy'}
        component={Privacy}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'TermsAndConditions'}
        component={TermsAndConditions}
        options={{ headerShown: false }}
      />
       <Stack.Screen
        name={'S_HelpAndSupportScreen'}
        component={S_HelpAndSupportScreen}
        options={{ headerShown: false }}
      />
  
    </>
  );
}
