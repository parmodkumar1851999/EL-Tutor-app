import { StyleSheet, Text, View,StatusBar } from 'react-native'
import React, { useEffect } from 'react'
import colors from '../../styles/colors'
import WrapperContainer from '../../Components/WrapperContainer'
import navigationStrings from '../../Constants/teacherNavigationStrings'
import { height, textScale, width } from '../../styles/responsiveSize'

const Splash = ({navigation}) => {

  useEffect(()=>{
    setTimeout(() => {
      navigation.replace(navigationStrings.ON_BOARDING1)
    }, 5000);
  },[])


  return (
   <WrapperContainer statusBarColor={colors.themeColor}>
      <View style={styles.container}>
        <Text style={styles.titleStyle}>EL Tutors</Text>
      </View>
   </WrapperContainer>
  )
}

export default Splash

const styles = StyleSheet.create({
  titleStyle:{
    fontSize:textScale(40),
    color:colors.black,
    fontWeight:'bold'
  },
  container:{
   height:height,
   justifyContent:"center",
   alignItems:"center",   
  }
})