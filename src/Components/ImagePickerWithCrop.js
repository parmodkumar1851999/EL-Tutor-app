import {
    check,
    request,
    PERMISSIONS,
    RESULTS,
    openSettings,
  } from "react-native-permissions";
  import { PermissionsAndroid, Platform } from "react-native";
  import ImagePicker from "react-native-image-crop-picker";
  
  export const pickImageCrop = async (
    type = "image",
    cb,
    CropDimension,
    mediaType = "mixed"
  ) => {
    if (type === "image") {
      // requestImagePermission()
      requestCameraPermission();
    } else {
      requestCameraPermission();
    }
  
    ImagePicker.openCamera({
      ...CropDimension,
      cropping: true,
    })
      .then((image) => {
        console.log(image);
        let file = {
          path: image.path,
          type: image.mime,
          duration: image?.duration ? image?.duration : 0,
          fileSize: image?.size / (1024 * 1024),
          fileType: mediaType,
        };
        cb(file);
      })
      .catch((err) => {
        console.log(err);
      });
  
    // }
  };


  export const requestPermission = async (permissionFor) => {
    try {
      let permission = "";
      if (permissionFor == "storage") {
        permission = await request(
          Platform.OS == "ios"
            ? PERMISSIONS.IOS.PHOTO_LIBRARY
            : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE
        );
      } else if (permissionFor == "audio") {
        permission = await request(
          Platform.OS == "ios"
            ? PERMISSIONS.IOS.MICROPHONE
            : PERMISSIONS.ANDROID.RECORD_AUDIO
        );
      } else {
        permission = await request(
          Platform.OS == "ios"
            ? PERMISSIONS.IOS.CAMERA
            : PERMISSIONS.ANDROID.CAMERA
        );
      }
  
      if (permission == "granted") {
        return true;
      } else {
        alert("Please Enable Permissions from Settings");
        return false;
      }
    } catch (err) {
      console.log(err);
    }
  };
  
  // export const requestCameraPermission = async () => {
  //   try {
  //     if (Platform.OS !== 'ios') {
  //       const granted = await PermissionsAndroid.request(
  //         PermissionsAndroid.PERMISSIONS.CAMERA,
  //         {
  //           title: 'Cool Photo App Camera Permission',
  //           message:
  //             'Cool Photo App needs access to your camera ' +
  //             'so you can take awesome pictures.',
  //           buttonNeutral: 'Ask Me Later',
  //           buttonNegative: 'Cancel',
  //           buttonPositive: 'OK',
  //         },
  //       );
  //       if (granted === PermissionsAndroid.RESULTS.GRANTED) {
  //         console.log('You can use the camera');
  //       } else {
  //         console.log('Camera permission denied');
  //       }
  //     }
  //   } catch (err) {
  //     console.warn(err);
  //   }
  // };
  
  export const requestCameraPermission = async () => {
    try {
      if (Platform.OS !== "ios") {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: "Cool Photo App Camera Permission",
            message:
              "Cool Photo App needs access to your camera " +
              "so you can take awesome pictures.",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log("You can use the camera");
          console.log("inside permission+++++", granted);
  
          return true;
          // Initialize camera component here
        } else {
          console.log("Camera permission denied");
          return false;
        }
      }
    } catch (err) {
      console.warn(err);
    }
  };
  
  export const requestImagePermission = async () => {
    try {
      if (Platform.OS !== "ios") {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
          {
            title: "Cool Photo App Camera Permission",
            message:
              "Cool Photo App needs access to your camera " +
              "so you can take awesome pictures.",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log("You can use the image");
        } else {
          console.log("Image permission denied");
        }
      }
    } catch (err) {
      console.warn(err);
    }
  };
  