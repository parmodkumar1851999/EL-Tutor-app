import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import imagePath from '../../constants/imagePath';
import { moderateScale } from '../../styles/responsiveSize';
import colors from '../../styles/colors';
import Home from '../../Screens/Student/StudentScreens/Home/S_Home';
import Connected from '../../Screens/Student/StudentScreens/Connected/S_Connected';
import Profile from '../../Screens/Student/StudentScreens/Profile/S_Profile';
import S_Home from '../../Screens/Student/StudentScreens/Home/S_Home';
import S_Connected from '../../Screens/Student/StudentScreens/Connected/S_Connected';
import S_Profile from '../../Screens/Student/StudentScreens/Profile/S_Profile';


const Tab = createBottomTabNavigator();

const StudentBottomTab = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarActiveTintColor: colors.grayColor,
                tabBarInactiveTintColor: colors.greenColor,
                tabBarStyle: {...styles.tabBarStyle},
                tabBarShowLabel:false,
                tabBarIcon: ({ focused }) => {
                    if (route.name === 'S_Home') {
                       
                        return <Image source={imagePath.tabHome} style={{ tintColor: focused ? colors.greenColor : colors.grayColor,height:25,width:25 }} />;

                    }  else if(route.name === 'S_Connected'){
                        return <Image source={imagePath.tabNote} style={{ tintColor: focused ? colors.greenColor : colors.grayColor,height:35,width:35 }} />;

                    }

                    else if(route.name === 'S_Profile'){
                        return <Image source={imagePath.tabProfile} style={{ tintColor: focused ? colors.greenColor : colors.grayColor,height:25,width:25 }} />;

                    }

                },
            })}

        >

            <Tab.Screen name="S_Home" component={S_Home} options={{ headerShown: false, }} />
            <Tab.Screen name="S_Connected" component={S_Connected} options={{ headerShown: false }} />
            <Tab.Screen name="S_Profile" component={S_Profile} options={{ headerShown: false }} />
        </Tab.Navigator>
    );
};

export default StudentBottomTab;





const styles = StyleSheet.create({
     tabBarStyle:{
       width:"90%",
       backgroundColor:"#FFF",
       height:moderateScale(69),
       alignSelf:'center',
       borderRadius:moderateScale(20),
       position:"absolute",
    //    elevation:20,
       bottom:moderateScale(15),
       left:moderateScale(20)
     }
  });