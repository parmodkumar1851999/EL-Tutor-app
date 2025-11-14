import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Splash from '../Screens/CommonPages/Splash';
import OnBoarding3 from '../Screens/CommonPages/OnBoarding/OnBoarding3';
import OnBoarding1 from '../Screens/CommonPages/OnBoarding/OnBoarding1';
import OnBoarding2 from '../Screens/CommonPages/OnBoarding/OnBoarding2';
import Welcome from '../Screens/CommonPages/Welcome';
import TeacherMainRoute from './TeacherRoute/TeacherMainRoute';
import TeacherAuthRoute from './TeacherRoute/TeacherAuthRoute';
import StudentAuthRoute from './StudentRoute/StudentAuthRoute';
import StudentMainRoute from './StudentRoute/StudentMainRoute';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ChooseRole from '../Screens/CommonPages/ChooseRole/ChooseRole';
import {useDispatch, useSelector} from 'react-redux';
import {setLogin} from '../Redux/LoginSlice/LoginSlice';
import {setStudentLogin} from '../Redux/studentLoginSlice/studentLoginSlice';
const Stack = createNativeStackNavigator();
const animation = 'slide_from_right';
const headerShown = false;
const Routes = ({navigation}) => {
  const [isloading, setIsLoading] = useState(true);
  const isStudent = useSelector(state => state.isStudent?.isStudent);
  const dispatch = useDispatch();
  const isLogIn = useSelector(state => state.isLogin?.isLogin);
  const isStudentLogin = useSelector(
    state => state.isStudentLogin?.isStudentLogin,
  );
  useEffect(() => {
    GetToken();
    setTimeout(() => {
      setIsLoading(false);
    }, 3200);
  }, []);
  const GetToken = async () => {
    const studentToken = await AsyncStorage.getItem('studentToken').catch(err =>
      console.log(err, '----- token err'),
    );
    const teacherToken = await AsyncStorage.getItem('teacherToken').catch(err =>
      console.log(err, '----- token err'),
    );
    // console.log('studenttoken@', studentToken);
    // console.log('teachertoken@', teacherToken);

    if (studentToken) {
      console.log('student if');
      dispatch(setStudentLogin(true));
    }
    if (teacherToken) {
      dispatch(setLogin(true));
    }
  };
  // console.log('cheack Routing ', isStudent);
  // console.log('cheack isLogIn ', isLogIn);
  // console.log('cheack isStudentLogin ', isStudentLogin);
  return (
    <NavigationContainer>
      {isloading ? (
        <>
          <Splash />
        </>
      ) : (
        <Stack.Navigator>
          {/* Shared Screen */}
          {isLogIn || isStudentLogin ? null : (
            <>
              <Stack.Screen
                name={'OnBoarding1'}
                component={OnBoarding1}
                options={{animation: animation, headerShown: headerShown}}
              />
              <Stack.Screen
                name={'OnBoarding2'}
                component={OnBoarding2}
                options={{animation: animation, headerShown: headerShown}}
              />
              <Stack.Screen
                name={'OnBoarding3'}
                component={OnBoarding3}
                options={{animation: animation, headerShown: headerShown}}
              />
              <Stack.Screen
                name={'ChooseRole'}
                component={ChooseRole}
                options={{animation: animation, headerShown: headerShown}}
              />
              <Stack.Screen
                name={'Welcome'}
                component={Welcome}
                options={{animation: animation, headerShown: headerShown}}
              />
            </>
          )}
          {isStudent === 'student' ? (
            <>
              {isStudentLogin
                ? StudentMainRoute(Stack)
                : StudentAuthRoute(Stack)}
            </>
          ) : null}
          {isStudent === 'teacher' ? (
            <>{isLogIn ? TeacherMainRoute(Stack) : TeacherAuthRoute(Stack)}</>
          ) : null}
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};
export default Routes;
