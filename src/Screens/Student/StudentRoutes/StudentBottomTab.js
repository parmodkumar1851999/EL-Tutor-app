import React from 'react';
import {Image, StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import imagePath from '../../../constants/imagePath';
import {moderateScale} from '../../../styles/responsiveSize';
import colors from '../../../styles/colors';
const Tab = createBottomTabNavigator();
const StudentBottomTab = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarActiveTintColor: colors.grayColor,
        tabBarInactiveTintColor: colors.greenColor,
        tabBarStyle: {...styles.tabBarStyle},
        tabBarShowLabel: false,
        tabBarIcon: ({focused}) => {
          if (route.name === 'Home') {
            return (
              <Image
                source={imagePath.tabHome}
                style={{
                  tintColor: focused ? colors.greenColor : colors.grayColor,
                  height: 25,
                  width: 25,
                }}
              />
            );
          } else if (route.name === 'Connected') {
            return (
              <Image
                source={imagePath.tabNote}
                style={{
                  tintColor: focused ? colors.greenColor : colors.grayColor,
                  height: 35,
                  width: 35,
                }}
              />
            );
          } else if (route.name === 'Profile') {
            return (
              <Image
                source={imagePath.tabProfile}
                style={{
                  tintColor: focused ? colors.greenColor : colors.grayColor,
                  height: 25,
                  width: 25,
                }}
              />
            );
          }
        },
      })}>
      <Tab.Screen name="Home" component={Home} options={{headerShown: false}} />
      <Tab.Screen
        name="Connected"
        component={Connected}
        options={{headerShown: false}}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{headerShown: false}}
      />
    </Tab.Navigator>
  );
};

export default StudentBottomTab;
const styles = StyleSheet.create({
  tabBarStyle: {
    width: '90%',
    backgroundColor: '#FFF',
    height: moderateScale(69),
    alignSelf: 'center',
    borderRadius: moderateScale(20),
    position: 'absolute',
    bottom: moderateScale(15),
    left: moderateScale(20),
  },
});
