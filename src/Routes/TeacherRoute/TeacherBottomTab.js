// import React from 'react';
// import { Image, StyleSheet } from 'react-native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import imagePath from '../../constants/imagePath';
// import { moderateScale } from '../../styles/responsiveSize';
// import colors from '../../styles/colors';
// import { Connected, Home, Profile } from '../../Screens/Teacher/TeacherScreen';


// const Tab = createBottomTabNavigator();

// const TeacherBottomTab = () => {
//     return (
//         <Tab.Navigator
//             screenOptions={({ route }) => ({
//                 tabBarActiveTintColor: colors.grayColor,
//                 tabBarInactiveTintColor: colors.greenColor,
//                 tabBarStyle: {...styles.tabBarStyle},
//                 tabBarShowLabel:false,
//                 tabBarIcon: ({ focused }) => {
//                     if (route.name === 'T_Home') {
                       
//                         return <Image source={imagePath.tabHome} style={{ tintColor: focused ? colors.black : colors.grayColor,height:25,width:25 ,}} />;

//                     }  else if(route.name === 'T_Connected'){
//                         return <Image source={imagePath.tabNote} style={{ tintColor: focused ? colors.black : colors.grayColor,height:35,width:35 }} />;

//                     }

//                     else if(route.name === 'T_Profile'){
//                         return <Image source={imagePath.tabProfile} style={{ tintColor: focused ? colors.black : colors.grayColor,height:25,width:25 }} />;

//                     }

//                 },
//             })}

//         >

//             <Tab.Screen name="T_Home" component={Home} options={{ headerShown: false, }} />
//             <Tab.Screen name="T_Connected" component={Connected} options={{ headerShown: false }} />
//             <Tab.Screen name="T_Profile" component={Profile} options={{ headerShown: false }} />
            
           

//         </Tab.Navigator>
//     );
// };

// export default TeacherBottomTab;





// const styles = StyleSheet.create({
//      tabBarStyle:{
//        width:"90%",
//        backgroundColor:"#FFF",
//        height:moderateScale(69),
//        alignSelf:'center',
//        borderRadius:moderateScale(20),
//        position:"absolute",
//     //    elevation:20,
//        bottom:moderateScale(15),
//        left:moderateScale(20)
//      }
//   });




import React from 'react';
import { Image, StyleSheet, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import imagePath from '../../constants/imagePath';
import { moderateScale } from '../../styles/responsiveSize';
import colors from '../../styles/colors';
import { Connected, Home, Profile } from '../../Screens/Teacher/TeacherScreen';

const Tab = createBottomTabNavigator();

const TeacherBottomTab = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: colors.grayColor,
        tabBarInactiveTintColor: colors.greenColor,
        tabBarStyle: { ...styles.tabBarStyle },
        tabBarShowLabel: true, // Ensures labels are shown
        tabBarIcon: ({ focused }) => {
          if (route.name === 'T_Home') {
            return (
              <Image
                source={imagePath.tabHome}
                style={{
                  tintColor: focused ? colors.black : colors.grayColor,
                  height: 25,
                  width: 25,
                }}
              />
            );
          } else if (route.name === 'T_Connected') {
            return (
              <Image
                source={imagePath.tabNote}
                style={{
                  tintColor: focused ? colors.black : colors.grayColor,
                  height: 35,
                  width: 35,
                }}
              />
            );
          } else if (route.name === 'T_Profile') {
            return (
              <Image
                source={imagePath.tabProfile}
                style={{
                  tintColor: focused ? colors.black : colors.grayColor,
                  height: 25,
                  width: 25,
                }}
              />
            );
          }
        },
        tabBarLabel: ({ focused }) => {
          if (focused) {
            // Show the label when the tab is focused
            if (route.name === 'T_Home') {
              return <Text style={styles.tabBarLabel}>Home</Text>;
            } else if (route.name === 'T_Connected') {
              return <Text style={styles.tabBarLabel}>Connected</Text>;
            } else if (route.name === 'T_Profile') {
              return <Text style={styles.tabBarLabel}>Profile</Text>;
            }
          }
          return null; 
        },
      })}
    >
      <Tab.Screen name="T_Home" component={Home} options={{ headerShown: false }} />
      <Tab.Screen name="T_Connected" component={Connected} options={{ headerShown: false }} />
      <Tab.Screen name="T_Profile" component={Profile} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default TeacherBottomTab;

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
  tabBarLabel: {
    fontSize: moderateScale(12),
    color: colors.black, // Style the label (optional)
    textAlign: 'center',
    marginBottom:moderateScale(5)
  },
});
