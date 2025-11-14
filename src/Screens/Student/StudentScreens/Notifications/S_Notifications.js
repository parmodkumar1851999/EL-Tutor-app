//import liraries
import React, {Component, useCallback, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import WrapperContainer from '../../../../Components/WrapperContainer';
import imagePath from '../../../../constants/imagePath';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import colors from '../../../../styles/colors';
import {FlashList} from '@shopify/flash-list';
import HeaderComp from '../../../../Components/HeaderComp';

// create a component
const S_Notifications = ({navigation}) => {
  const [notifications, setNotifications] = useState([]);

  const renderItem = useCallback(
    ({request, index}) => {
      // console.log('item+++++++', item);
      return (
        <View
          activeOpacity={0.7}
          // onPress={() =>
          //   navigation.navigate(navigationStrings.POST_DETAIL, {request: request})
          // }
          // style={styles.boxStyle}
        >
          <View style={styles.cardView}>
            <View style={styles.horizentalView}>
              <View style={styles.profileAndDescView}>
                <View style={styles.profileView}>
                  <Image
                    source={imagePath.profilePic}
                    resizeMode="contain"
                    style={styles.profilePicStyle}
                  />
                </View>
                <View style={styles.descView}>
                  <Text style={styles.nameLabel}>Darlene Robertson</Text>
                  <Text style={styles.descText}>
                    I want to talk about the hard
                  </Text>
                  <Text style={styles.descText}>stuff people wonder about</Text>
                  <Text style={styles.descText}>
                    but maybe are embarassed...
                  </Text>
                </View>
              </View>
              <View style={{marginLeft: moderateScale(-15)}}>
                <Text style={styles.timeLabel}>11m ago.</Text>
              </View>
            </View>
          </View>
        </View>
      );
    },
    [notifications],
  );
  return (
    <WrapperContainer
      containerStyle={{
        backgroundColor: colors.white,
        marginHorizontal: moderateScale(1),
      }}>
      <HeaderComp
        leftText="Notifcations"
        leftTextStyle={{fontWeight: 'bold', fontSize: textScale(18)}}
      />
      <View style={{marginLeft:moderateScale(20),marginVertical:moderateScaleVertical(10)}}>
        <Text style={styles.todayText}>Today</Text>
      </View>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Flat List */}

        <FlashList
          data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]}
          renderItem={renderItem}
          estimatedItemSize={200}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => (
            <View style={{height: moderateScale(10)}} />
          )}
          // ListEmptyComponent={listEmtComp}
        />
      </ScrollView>
    </WrapperContainer>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
    // backgroundColor:"black",
    marginTop: moderateScale(10),
  },

  cardView: {
    width: '100%',
    height: moderateScaleVertical(115),
    borderRadius: moderateScale(10),
    backgroundColor: '#FFFFFF',
    borderWidth: 0.5,
    borderColor: colors.grayColor,
    elevation: 20,
    padding: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileView: {
    width: moderateScale(45),
    height: moderateScale(45),
    borderRadius: moderateScale(45),
    borderWidth: moderateScale(1),
    borderColor: '#5105F1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  horizentalView: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
    // justifyContent: 'space-between',
    // backgroundColor:"black",
    width: '95%',
  },
  nameLabel: {
    fontSize: textScale(14),
    fontWeight: '500',
    color: '#454545',
  },

  descText: {
    fontSize: textScale(14),
    color: '#737373',
  },

  timeLabel: {
    fontSize: textScale(14),
    color: '#696969',
    marginRight: moderateScale(15),
  },
  descView: {
    width: '70%',
    // height: moderateScale(30),
    //    marginTop:moderateScale(),
    //    backgroundColor:"red"
  },

  profilePicStyle: {
    width: moderateScale(45),
    height: moderateScale(45),
    borderRadius: moderateScale(45),
  },

  profileAndDescView: {
    flexDirection: 'row',
    gap: moderateScale(10),
    alignItems: 'center',
  },
  todayText: {
    color: colors.black,
    fontSize: textScale(18),
    fontWeight: 'bold',
  },
});

//make this component available to the app
export default S_Notifications;
