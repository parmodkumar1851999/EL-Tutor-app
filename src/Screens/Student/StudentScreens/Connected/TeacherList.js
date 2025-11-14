import { View, Text, StyleSheet,TouchableOpacity,Image } from 'react-native'
import React, { useState } from 'react'
import { moderateScale, moderateScaleVertical, textScale } from '../../../../styles/responsiveSize';
import { FontFamily } from '../../../../styles/fontFamily';
import colors from '../../../../styles/colors';
import imagePath from '../../../../constants/imagePath';


const TeacherList =(item)=>{
   const [detail, setdetail] = useState(false)
   console.log("sdadasdasd",item);
   
   return(
     <View style={styles.cardView}>
     <Text style={styles.nameLabel}>{item?.item?.fullName}</Text>
     <View
       style={{
         gap: moderateScale(8),
         marginTop: moderateScaleVertical(10),
       }}>
       <View style={styles.descView}>
         <Text style={styles.descStyle}>Qualification : </Text>
         <Text style={styles.descStyle}>{item?.item?.qualification} </Text>
       </View>
       <View style={styles.descView}>
         <Text style={styles.descStyle}>Experience : </Text>
         <Text style={styles.descStyle}>{item?.item?.experience} years</Text>
       </View>
       <View style={styles.descView}>
         <Text style={styles.descStyle}>Address : </Text>
         <Text style={styles.descStyle}>Chawari Bazar, Delhi</Text>
         <TouchableOpacity
           activeOpacity={0.7}
           onPress={() => setdetail(!detail)}>
           <Image
             source={imagePath.downArrow}
             resizeMode="contain"
             style={styles.downArrowImg}
           />
         </TouchableOpacity>
       </View>
       {/* {detail ? ( */}
         <View>
           <View style={[styles.descView,{marginTop:5}]}>
             <Text style={styles.descStyle}>Class : </Text>
             <Text style={styles.descStyle}>{item?.item?.classes?.map((cls)=>(`${cls?.class},  `))}</Text>
           </View>
           <View style={[styles.descView,{marginTop:5}]}>
             <Text style={styles.descStyle}>Subject : </Text>
             <Text style={styles.descStyle}>{item?.item?.subjects?.map((sub)=>(`${sub?.name}, `))}</Text>
           </View>
           <View style={[styles.descView,{marginTop:5}]}>
             <Text style={styles.descStyle}>Tutoring Day :</Text>
             <Text style={[styles.descStyle,{width:'70%',textAlign:'right'}]}>{item?.item?.tutoringDay?.map((day)=>(`${day?.day}, `))}</Text>
           </View>
           <View style={[styles.descView,{marginTop:5}]}>
             <Text style={styles.descStyle}>Tutoring Time : </Text>
             <Text style={styles.descStyle}>{item?.item?.tutoringTime}</Text>
           </View>
           <View style={[styles.descView,{marginTop:5}]}>
             <Text style={styles.descStyle}>Board of education : </Text>
             <Text style={styles.descStyle}>{item?.item?.board}</Text>
           </View>
           <View style={[styles.descView,{marginTop:5}]}>
             <Text style={styles.descStyle}>Hiring :</Text>
             <Text style={styles.descStyle}>{item?.item?.hiring?"Immediately":"false"}</Text>
           </View>
           <Text style={styles.nameLabel}>Best Time to Call</Text>
           <View style={styles.descView}>
             <Text style={styles.descStyle}>Preferred Time :</Text>
             <Text style={styles.descStyle}> {item?.item?.bestTimeToCall}</Text>
           </View>
         </View>
       {/* ) : null} */}
     </View>
   </View>
   )
 
 }
 
 // define your styles
 const styles = StyleSheet.create({
   container: {
     width: '90%',
     // backgroundColor: 'black',
     height: moderateScaleVertical(100),
     alignSelf: 'center',
     marginTop: moderateScaleVertical(10),
   },
   nameLabel: {
     fontSize: textScale(16),
     fontWeight: 'bold',
     color: colors.black,
     fontFamily:FontFamily.regular
   },
   descView: {
     flexDirection: 'row',
     width: '100%',
     justifyContent: 'space-between',
     alignItems: 'center',
   },
   descStyle: {
     fontSize: textScale(14),
     color: '#363636',
     fontFamily:FontFamily.regular
   },
   btnView: {
     flexDirection: 'row',
     width: '100%',
     justifyContent: 'center',
     alignItems: 'center',
     marginTop: moderateScaleVertical(25),
   },
 
   cardView: {
     borderWidth: 1,
     borderColor: colors.greenColor,
     borderRadius: moderateScale(10),
     padding: moderateScale(15),
   },
   downArrowImg: {
     tintColor: '#757575',
     width: moderateScale(15),
     height: moderateScaleVertical(15),
   },
 });
 
export default TeacherList