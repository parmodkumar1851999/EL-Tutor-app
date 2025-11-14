// import {StyleSheet, Text, View, StatusBar} from 'react-native';
// import React, {useEffect} from 'react';
// import colors from '../../styles/colors';
// import WrapperContainer from '../../Components/WrapperContainer';
// import navigationStrings from '../../constants/navigationStrings';
// import {height, textScale, width} from '../../styles/responsiveSize';
// import {useNavigation} from '@react-navigation/native';

// const Splash = () => {

//   const navigation = useNavigation();

  

//   return (
//     <WrapperContainer statusBarColor={colors.themeColor}>
//       <View style={styles.container}>
//         <Text style={styles.titleStyle}>EL Tutors</Text>
//       </View>
//     </WrapperContainer>
//   );
// };

// export default Splash;

// const styles = StyleSheet.create({
//   titleStyle: {
//     fontSize: textScale(40),
//     color: colors.black,
//     fontWeight: 'bold',
//   },
//   container: {
//     height: height,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { FontFamily } from '../../styles/fontFamily';

const Splash = () => {
  const letters = ['E', 'L', '    ','t', 'u', 't', 'o', 'r'];

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        {letters.map((letter, index) => (
          <Animatable.Text
            key={index}
            animation="slideInDown"
            duration={500}
            delay={index * 300} // Delay based on the index
            style={styles.letter}
          >
            {letter}
          </Animatable.Text>
        ))}
      </View>
      <Animatable.Image
        animation="slideInDown"
        duration={500}
        delay={(letters.length) * 300} // Delay after all letters
        source={require('../../assets/images/home.png')} // Replace with your image URL
        style={styles.image}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
  },
  textContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  letter: {
    fontSize: 45,
    fontWeight: 'bold',
    // fontFamily:FontFamily.extra,
    color: '#333',
  },
  image: {
    width: 60, // Adjust the size as needed
    height: 60, 
    marginLeft:-50,// Adjust the size as needed
    // marginTop: 20,
    marginTop:-60 // Space between text and image
  },
});
export default Splash