import {View, Text, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import colors from '../../../styles/colors';
import {hp, wp} from '../../../constants/Responsive';

const CustomDropDown = ({
  setSelectedclasess,
  selectedclasess,
  setClasses,
  classes,
  setOpenclass,
  openclass,
  placeholder,
}) => {
  const handleDoubleClick = classId => {
    setSelectedclasess(prev => {
      if (prev.includes(classId)) {
        return prev.filter(id => id !== classId);
      } else {
        return [...prev, classId];
      }
    });
  };
  return (
    <View>
      <TouchableOpacity
      activeOpacity={.5}
        style={{
          height: 40,
          backgroundColor: colors.white,
          borderRadius: 10,
          borderWidth:1,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 10,
        }}
        onPress={() => setOpenclass(!openclass)}>
        <Text style={{color: colors.black}}>{placeholder}</Text>
        <TouchableOpacity onPress={() => setOpenclass(!openclass)}>
          <Image
            source={
              openclass
                ? require('../../../assets/images/down-arrow.png')
                : require('../../../assets/images/down-arrow.png')
            }
            style={{
              height: wp(5.2),
              width: wp(5.2),
              tintColor: 'black',
              resizeMode: 'contain',
              marginRight: wp(0.1),
            }}
          />
        </TouchableOpacity>
      </TouchableOpacity>
      {openclass ? (
        <View
          style={{
            backgroundColor: colors.white,
            borderRadius: 10,
            borderWidth: 0.5,
            padding: 5,
          }}>
          {classes.map((clas, index) => (
            <TouchableOpacity
              style={{
                padding: 5,
                paddingHorizontal: 15,
                borderBottomWidth: 0.5,
                flexDirection: 'row',
              }}
              key={`class${index}`}>
              <TouchableOpacity
                style={{
                  height: 20,
                  width: 20,
                  borderRadius: 5,
                  borderWidth: 0.5,
                  marginRight: 15,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: selectedclasess.includes(clas)
                    ? colors.greenColor
                    : colors.white,
                }}
                onPress={() => handleDoubleClick(clas)}>
                <Image
                  source={require('../../../assets/images/check.png')}
                  style={{
                    height: 15,
                    width: 15,
                    resizeMode: 'contain',
                    tintColor: colors.white,
                  }}
                />
              </TouchableOpacity>
              <Text
                onPress={() => handleDoubleClick(clas)}
                style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#000',
                  flex: 1,
                }}>
                {clas}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : null}
    </View>
  );
};

export default CustomDropDown;
