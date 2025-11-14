// import { Dimensions, FlatList, Image, StyleSheet, TouchableOpacity, View } from "react-native";
// import React, { useEffect, useRef, useState } from "react";
// // import ImagePath from "../Utails/ImagePath";
// // import { hp, wp } from "../Utails/Responsive";
// import imagePath from "../constants/imagePath";
// import { hp, wp } from "../constants/Responsive";
// import colors from "../styles/colors";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { StudentApiUrl } from "../apiConfig/apiurl";
// const windowWidth = Dimensions.get("window").width;
// const windowHeight = Dimensions.get("window").height;
// export default function SliderAutoPlay() {
//   const data = [
//     {
//       id: 1,
//       title: "Slide 1",
//       image: imagePath.thumbnail,
//     },
//     {
//       id: 2,
//       title: "Slide 2",
//       image: imagePath.thumbnail,
//     },
//     {
//       id: 3,
//       title: "Slide 3",
//       image: imagePath.thumbnail,

//     },
//     {
//       id: 4,
//       title: "Slide 4",
//       image: imagePath.thumbnail,

//     },
//   ];
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isLogout, setIsLogout] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const flatListRef = useRef(null);
//   const [banner, setBanner] = useState([]);
//   useEffect(() => {
//     _getUserData();
//   }, []);
//   const _getUserData = async () => {
//     let token = await AsyncStorage.getItem('token').catch(err =>
//       console.log(err),
//     );
//     // console.log('lllll', token)
//     try {
//       setLoading(true);

//       const response = await fetch(StudentApiUrl.getBannerApi, {
//         method: 'Get',
//         // body: fd,
//         headers: {
//           Accept: 'multipart/form-data',
//           'Content-Type': 'multipart/form-data',
//           Authorization: `Bearer ${token}`,
//           token: token,
//         },
//       });
//       const result = await response.json();
//       // console.log('Banner get  success...', result?.data);
//       setBanner(result?.data);
//       setLoading(false);
//     } catch (error) {
//       console.error(error);
//       ToastCom({type: 'error', text2: result?.message});
//     }
//   };

//   const autoRotate = () => {
//     const nextIndex = (currentIndex + 1) % data.length;
//     flatListRef?.current?.scrollToIndex({
//       animated: true,
//       index: nextIndex,
//     });
//     setCurrentIndex(nextIndex);
//   };
//   useEffect(() => {
//     const interval = setInterval(autoRotate, 3000);
//     return () => clearInterval(interval);
//   }, [currentIndex]);
//   const onViewRef = useRef(({ viewableItems }) => {
//     if (viewableItems.length > 0) {
//       const index = viewableItems[0].index;
//       setCurrentIndex(index);
//     }
//   });
//   const viewConfigRef = useRef({
//     waitForInteraction: false,
//     viewAreaCoveragePercentThreshold: 50,
//   });
//     const renderItems = ({item, index}) => (
//     <TouchableOpacity
//       key={item?._id}
//       onPress={() => setIsLogout(true)}
//       style={styles.carouselItem}>
//       <Image source={{uri: item?.uploadedfile}} style={styles.sliderImg} />
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.contianer}>
//       <FlatList
//         ref={flatListRef}
//         data={banner}
//         keyExtractor={(item, index) => index.toString()}
//         renderItem={renderItems}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         pagingEnabled={true}
//         onViewableItemsChanged={onViewRef.current}
//         viewabilityConfig={viewConfigRef.current}
//       />
//       <View style={styles.innerContainer}>
//         {data.map((item, index) => {
//           return (
//             <View
//               key={index}
//               style={{
//                 width: currentIndex == index ? 30 : 8,
//                 height: 8,
//                 borderRadius: 10,
//                 backgroundColor:
//                   currentIndex == index ? colors.greenColor : colors.grayColor,
//                 margin: wp(1),
//                 marginTop: -hp(6),
//               }}
//             ></View>
//           );
//         })}
//       </View>
//     </View>
//   );
// }
// const styles = StyleSheet.create({
//   contianer: {
//     width: "100%",
//     alignSelf: "center",
//   },
//   innerContainer: {
//     position: "absolute",
//     bottom:hp(-6),
//     flexDirection: "row",
//     // justifyContent: "center",
//     // alignItems: "center",
//     width: windowWidth,
//   },
//   carouselItem: {
//     width: windowWidth,
//     marginTop: hp(0.7),
//     marginBottom: hp(1),
//     justifyContent: "center",
//     alignSelf: "center",
//   },
//   sliderImg: {
//     width: "90%",
//     height: hp(18),
//     borderRadius: wp(2),
//   },
// });















import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Text } from 'react-native-paper'; // To display text
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StudentApiUrl } from '../apiConfig/apiurl';
import colors from '../styles/colors';
import { hp, wp } from '../constants/Responsive';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export default function SliderAutoPlay() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef(null);
  const [banner, setBanner] = useState([]); // Initialize as an empty array
  const [isLogout, setIsLogout] = useState(false);

  useEffect(() => {
    _getUserData();
  }, []);

  const _getUserData = async () => {
    let token = await AsyncStorage.getItem('token').catch(err =>
      console.log(err),
    );

    try {
      setLoading(true);

      const response = await fetch(StudentApiUrl.getBannerApi, {
        method: 'GET',
        headers: {
          Accept: 'multipart/form-data',
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
          token: token,
        },
      });
      const result = await response.json();
      setBanner(result?.data || []);  // Ensure it's an empty array if no data
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const autoRotate = () => {
    if (banner.length > 0) {
      const nextIndex = (currentIndex + 1) % banner.length;
      flatListRef?.current?.scrollToIndex({
        animated: true,
        index: nextIndex,
      });
      setCurrentIndex(nextIndex);
    }
  };

  useEffect(() => {
    const interval = setInterval(autoRotate, 3000);
    return () => clearInterval(interval);
  }, [currentIndex, banner]);  // Add `banner` as a dependency to handle updates

  const onViewRef = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      const index = viewableItems[0].index;
      setCurrentIndex(index);
    }
  });

  const viewConfigRef = useRef({
    waitForInteraction: false,
    viewAreaCoveragePercentThreshold: 50,
  });

  const renderItems = ({ item }) => (
    <TouchableOpacity
      activeOpacity={.9}
      onPress={() => setIsLogout(true)}
      style={styles.carouselItem}>
      <Image source={{ uri: item?.uploadedfile }} style={styles.sliderImg} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {banner.length === 0 ? (
        // Render "No Data Found" message if banner is empty
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No Banner Found</Text>
        </View>
      ) : (
        <>
          <FlatList
            ref={flatListRef}
            data={banner}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderItems}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled={true}
            onViewableItemsChanged={onViewRef.current}
            viewabilityConfig={viewConfigRef.current}
          />
          <View style={styles.innerContainer}>
            {banner.map((item, index) => {
              return (
                <View
                  key={index}
                  style={{
                    width: currentIndex === index ? 30 : 8,
                    height: 8,
                    borderRadius: 10,
                    backgroundColor:
                      currentIndex === index ? colors.greenColor : colors.grayColor,
                    margin: wp(1),
                    marginTop: -hp(6),
                  }}
                />
              );
            })}
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignSelf: 'center',
  },
  innerContainer: {
    position: 'absolute',
    bottom: hp(-6),
    flexDirection: 'row',
    width: windowWidth,
  },
  carouselItem: {
    width: windowWidth,
    marginTop: hp(0.7),
    marginBottom: hp(1),
    justifyContent: 'center',
    alignSelf: 'center',
  },
  sliderImg: {
    width: '90%',
    height: hp(18),
    borderRadius: wp(2),
  },
  // New styles for "No Data Found" message
  noDataContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  noDataText: {
    fontSize: 16,
    color: colors.grayColor,
    textAlign: 'center',
  },
});
