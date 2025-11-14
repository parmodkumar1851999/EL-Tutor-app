// Teacher Auth Route
import ForgotPassword from '../../Screens/Student/StudentScreens/ForgotPassword/ForgotPassword';
import Login1 from '../../Screens/Student/StudentScreens/Login/Login1';
import ResetPassword from '../../Screens/Student/StudentScreens/ResetPassword/ResetPassword';
import Signup1 from '../../Screens/Student/StudentScreens/Signup/Signup1';
import Signup2 from '../../Screens/Student/StudentScreens/Signup/Signup2';
import Signup3 from '../../Screens/Student/StudentScreens/Signup/Signup3';
export default function (Stack) {
  return (
    <>
      <Stack.Screen
        name={'S_Login'}
        component={Login1}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'S_Signup1'}
        component={Signup1}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'S_Signup2'}
        component={Signup2}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'S_Signup3'}
        component={Signup3}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'S_ForgotPassword'}
        component={ForgotPassword}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'S_ResetPassword'}
        component={ResetPassword}
        options={{headerShown: false}}
      />
    </>
  );
}
