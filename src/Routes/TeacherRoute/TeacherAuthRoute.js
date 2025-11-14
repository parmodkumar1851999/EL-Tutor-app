// Student Auth Route
import ForgotPassword from '../../Screens/Teacher/TeacherScreen/ForgotPassword/ForgotPassword';
import Login1 from '../../Screens/Teacher/TeacherScreen/Login/Login1';
import ResetPassword from '../../Screens/Teacher/TeacherScreen/ResetPassword/ResetPassword';
import Signup1 from '../../Screens/Teacher/TeacherScreen/Signup/Signup1';
import Signup2 from '../../Screens/Teacher/TeacherScreen/Signup/Signup2';
import Signup3 from '../../Screens/Teacher/TeacherScreen/Signup/Signup3';
export default function (Stack) {
  return (
    <>
      <Stack.Screen
        name={'T_Signup1'}
        component={Signup1}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'T_Signup2'}
        component={Signup2}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'T_Signup3'}
        component={Signup3}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'T_Login'}
        component={Login1}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'T_ForgotPassword'}
        component={ForgotPassword}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={'T_ResetPassword'}
        component={ResetPassword}
        options={{headerShown: false}}
      />
    </>
  );
}
