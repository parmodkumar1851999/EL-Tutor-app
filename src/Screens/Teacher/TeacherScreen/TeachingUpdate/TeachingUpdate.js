import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import WrapperContainer from '../../../../Components/WrapperContainer';
import HeaderComp from '../../../../Components/HeaderComp';
import {
  moderateScale,
  moderateScaleVertical,
  textScale,
} from '../../../../styles/responsiveSize';
import imagePath from '../../../../constants/imagePath';
import TextInputComp from '../../../../Components/TextInputComp';
import colors from '../../../../styles/colors';
import ButtonComp from '../../../../Components/ButtonComp';
// import { requestCameraPermission, requestImagePermission } from '../../Components/ImagePickerWithCrop';
import ImageCropPicker from 'react-native-image-crop-picker';
import {ToastModel} from '../../../../Components/ToastModel';
import {
  APIRequest,
  APIRequestWithFile,
  StudentApiUrl,
} from '../../../../apiConfig/apiurl';
import moment from 'moment';
import DropDownPicker from 'react-native-dropdown-picker';

import Loader from '../../../../apiConfig/Loader';
import CustomDropDown from '../../Components/DropDown';
import {hp, wp} from '../../../../constants/Responsive';
const TeachingUpdate = ({navigation}) => {
  const [timetoCall, settimetoCall] = useState('');
  const [Fees, setFees] = useState('');
  const [qualification, setqualification] = useState('');

  const [selectedclasess, setSelectedclasess] = useState([]);
  const [selectedSub, setselectedSub] = useState([]);
  const [selectedBoard, setselectedBoard] = useState([]);
  const [selectedtotalDay, setselectedtotalDay] = useState([]);
  const [selectedMode, setselectedMode] = useState([]);

  const [openclass, setOpenclass] = useState(false);
  const [classes, setClasses] = useState([
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
  ]);

  const [opensub, setOpensub] = useState(false);
  const [sub, setsub] = useState([
    'Hindi',
    'English',
    'Maths',
    'Science',
    'Social Science',
    'Computer',
    'Sanskrit',
    'Physics',
    'Chemistry',
    'Biology',
    'History',
    'Political Science',
    'Geography',
    'Economics',
    'Accounts',
    'Business Studies',
    'IT/IP',
    'French',
    'German',
  ]);

  const [openBoard, setopenBoard] = useState(false);
  const [board, setBoard] = useState(['CBSE', 'State', 'ICSE']);

  const [opentutoalDay, setopentutoalDay] = useState(false);
  const [tutoalDay, settutoalDay] = useState([
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ]);

  const [openMode, setopenMode] = useState(false);
  const [Mode, setMode] = useState(['Online', 'Offline', 'Both']);
  useEffect(() => {
    getProfileData();
  }, []);

  const getProfileData = () => {
    let config = {
      url: `${StudentApiUrl.getDetails}`,
      method: 'get',
    };
    APIRequest(
      config,
      res => {
        setqualification(res?.user?.qualification);
        setSelectedclasess(res?.user?.classes.map(cls => cls?.class));
        setselectedSub(res?.user?.subjects.map(sub => sub?.name));
        // setselectedBoard(res?.user?.board);
        setselectedBoard(res?.user?.board.map(bor => bor?.boards));
        setFees(res?.user?.rate);
        settimetoCall(res?.user?.bestTimeToCall);
        setselectedtotalDay(res?.user?.tutoringDay.map(day => day?.day));
        setselectedMode([res?.user?.mode]);
      },
      err => {
        if (err?.message) {
          ToastModel({type: 'error', text2: err?.message});
        }
      },
    );
  };
  const updateProfile = async () => {
    Loader.isLoading(true);
    const formattedClasses = await selectedclasess.map(classs => ({
      class: classs,
    }));
    // const formattedClasses = await selectedclasess.map(cl => ({
    //   class: cl.replace(/[^\d]/g, ''),
    // }));
    const formattedSubject = await selectedSub.map(sub => ({
      name: sub,
    }));

    const formattedDay = await selectedtotalDay.map(days => ({
      day: days,
    }));
    const Boards = await selectedBoard.map(boards => ({
      boards: boards,
    }));

    let config = {
      url: StudentApiUrl.updateTeching,
      method: 'post',
      body: {
        qualification: qualification,
        subjects: formattedSubject,
        classes: formattedClasses,
        board: Boards,
        rate: '' + Fees,
        bestTimeToCall: timetoCall,
        tutoringDay: formattedDay,
        mode: selectedMode && selectedMode[0],
      },
    };
    APIRequest(
      config,
      res => {
        Loader.isLoading(false);
        ToastModel({type: 'success', text2: res?.message});
      },
      err => {
        // console.log(err, '---------errr');
        Loader.isLoading(false);
        ToastModel({type: 'error', text2: err?.message});
      },
    );
  };

  return (
    <WrapperContainer containerStyle={{marginHorizontal: wp(0)}}>
      <HeaderComp
        leftText="Teacher Update"
        leftTextStyle={{fontWeight: 'bold', fontSize: textScale(18)}}
      />
      <ScrollView>
        <View style={[styles.container, {paddingHorizontal: wp(4)}]}>
          {/* <ScrollView> */}

          {/* highest qualificatin */}
          <View style={{}}>
            <Text style={{fontSize: textScale(16), color: colors.black}}>
              What’s your highest qualification
            </Text>
            <TextInputComp
              value={qualification}
              placeholder={'Enter highest qualification'}
              onChangeText={value => setqualification(value)}
              placeholderTextColor={colors.grayColor}
              inputStyle={styles.inputStyle}
            />
          </View>
          {/* classes */}
          <View>
            <Text
              style={{
                fontSize: textScale(16),
                color: colors.black,
                marginTop: hp(-1.2),
              }}>
              Class
            </Text>
            <CustomDropDown
              openclass={openclass}
              setOpenclass={setOpenclass}
              classes={classes}
              setClasses={setClasses}
              selectedclasess={selectedclasess}
              setSelectedclasess={setSelectedclasess}
              placeholder={
                selectedclasess.length > 0
                  ? `${''}Your Selected class  ${selectedclasess.length}`
                  : 'Choose class '
              }
            />
          </View>

          {/* Subjects */}
          <View>
            <Text style={{fontSize: textScale(16), color: colors.black}}>
              Subjects
            </Text>
            <CustomDropDown
              openclass={opensub}
              setOpenclass={setOpensub}
              classes={sub}
              setClasses={setsub}
              selectedclasess={selectedSub}
              setSelectedclasess={setselectedSub}
              placeholder={
                selectedSub.length > 0
                  ? `${''}Your Selected Subjects  no ${selectedSub.length}`
                  : 'Choose Subjects '
              }
            />
          </View>
          {/* Board */}
          <View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <Text style={{fontSize: textScale(16), color: colors.black}}>
                Board
              </Text>
              {selectedBoard.length > 1 ? (
                <Text style={{fontSize: textScale(16), color: 'red'}}>
                  You can select Only One Board
                </Text>
              ) : null}
            </View>
            <CustomDropDown
              openclass={openBoard}
              setOpenclass={setopenBoard}
              classes={board}
              setClasses={setBoard}
              selectedclasess={selectedBoard}
              setSelectedclasess={setselectedBoard}
              placeholder={
                selectedBoard.length == 1
                  ? `${''}You can show only one board : ${selectedBoard}`
                  : 'Choose board Only one '
              }
            />
          </View>
          {/* Fees */}
          <View>
            <Text style={{fontSize: textScale(16), color: colors.black}}>
              Monthly fees
            </Text>
            <TextInputComp
              value={Fees}
              placeholder={'Enter your Monthly fees'}
              onChangeText={value => setFees(value)}
              placeholderTextColor={colors.grayColor}
              inputStyle={styles.inputStyle}
            />
          </View>
          {/* Best time to call */}
          <View>
            <Text style={{fontSize: textScale(16), color: colors.black}}>
              Best time to call
            </Text>
            <TextInputComp
              value={timetoCall}
              placeholder={'Enter best time To call'}
              onChangeText={value => settimetoCall(value)}
              placeholderTextColor={colors.grayColor}
              inputStyle={styles.inputStyle}
            />
          </View>
          {/* Tutoring Day */}
          <View>
            <Text style={{fontSize: textScale(16), color: colors.black}}>
              Tutoring Day
            </Text>
            <CustomDropDown
              openclass={opentutoalDay}
              setOpenclass={setopentutoalDay}
              classes={tutoalDay}
              setClasses={settutoalDay}
              selectedclasess={selectedtotalDay}
              setSelectedclasess={setselectedtotalDay}
              placeholder={
                selectedtotalDay.length > 0
                  ? `${''}Your Selected tutoring  no ${selectedtotalDay.length}`
                  : 'Choose tutoring '
              }
            />
          </View>
          {/* Mode of Tuition */}
          <View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <Text style={{fontSize: textScale(16), color: colors.black}}>
                Mode of Tutoring
              </Text>

              {selectedMode.length > 1 ? (
                <Text style={{fontSize: textScale(16), color: 'red'}}>
                  You can select Only One Mode
                </Text>
              ) : null}
            </View>

            <CustomDropDown
              openclass={openMode}
              setOpenclass={setopenMode}
              classes={Mode}
              setClasses={setMode}
              selectedclasess={selectedMode}
              setSelectedclasess={setselectedMode}
              placeholder={
                selectedMode.length > 0
                  ? `${''}You can show only one Mode :  ${selectedMode}`
                  : 'Choose tutoring '
              }
            />
          </View>

          {/* </ScrollView> */}
        </View>

        <View style={styles.btnView}>
          <ButtonComp
            btnStyle={styles.btnStyle}
            btnText="Save Change"
            onPress={updateProfile}
          />
        </View>
      </ScrollView>
    </WrapperContainer>
  );
};
export default TeachingUpdate;
const styles = StyleSheet.create({
  profileView: {
    height: moderateScaleVertical(120),
    width: moderateScale(120),
    borderRadius: moderateScale(60),
    borderWidth: moderateScale(0.5),
    borderColor: '#3791E5',
    alignSelf: 'center',
    marginTop: moderateScaleVertical(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImg: {
    height: moderateScaleVertical(120),
    width: moderateScale(120),
    borderRadius: moderateScale(60),
  },
  cameraView: {
    position: 'absolute',
    top: moderateScaleVertical(155),
    left: moderateScale(190),
  },
  inputStyle: {
    height: moderateScaleVertical(40),
  },
  container: {
    marginTop: moderateScale(10),
    // flex:1,
    gap: moderateScale(10),
    width: '100%',
    padding: 10,
    alignSelf: 'center',
    backgroundColor: 'rgba(37,173,15,0.15)',
  },
  btnView: {
    width: '90%',
    alignSelf: 'center',
    marginVertical: moderateScaleVertical(20),
  },
  btnStyle: {
    width: '100%',
    alignSelf: 'center',
  },
});
