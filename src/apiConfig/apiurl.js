import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const BASEURL = "https://api.eltutor.in/api/";
export const APIKEY = "AIzaSyB_r8riU_zCwCGZLQeqM8I8f-QO3_jAANk";

// https://el-tutor-backend.onrender.com/api/

// const BASEURL = config.BASEURL
const APIStudent = `${BASEURL}auth/`;
const APITeacher = `${BASEURL}teacher/`;
export const StudentApiUrl = {

  // common route
  login: `${APIStudent}login`,
  verifyAccount:`${APIStudent}account/verification`,
  forgetPassword: `${APIStudent}forgot/password`,
  resetPassword: `${APIStudent}reset/password`,
  getDetails: `${APIStudent}get/details`,
  updateProfile: `${APIStudent}update/profile`,
  changePassword: `${APIStudent}change/password`,
  loginWithMobileApi: `${APIStudent}/login/mobile`,


  // for both  teacher and student  start 
  helpSupportApi:`${BASEURL}help/section/add`,
  // for both  teacher and student  End 

  //teacher routes
  signupTeacher:`${APITeacher}signup`,
  getRequests: `${BASEURL}query/get/all/for/teacher`,
  updateTeching:`${BASEURL}teacher/update/teaching/skills`,
  createPayment:`${BASEURL}transaction/order/create`,
  verifyPayment:`${BASEURL}transaction/verify/payment`,
  getConnecctedStudent:`${BASEURL}get/all/connected/student`,
  getBannerApi:`${BASEURL}banner/image/get/all`,


  // banner/image/get/all

 
  //student routes
  signup: `${BASEURL}student/signup`,
  searchTeacher: `${BASEURL}student/searchTeacher`,
  intrestedTeacher: `${BASEURL}student/query/interested/teacher`,
  getRecommendedTeacher:`${BASEURL}student/query/recommended/teacher`,
  getConnecctedTeacher:`${BASEURL}get/all/connected/teacher`
 
  // changepassword: `${APIStudent}change/password`,


};

export const APIRequest = async (
  config = {},
  onSuccess,
  onError,
  noAuth = null
) => {
  // const token = new User().getToken();
  const token = await AsyncStorage.getItem("studentToken").catch((err) =>
    console.log(err)
  );
  console.log("student token",token);
  

  const token1 = await AsyncStorage.getItem("teacherToken").catch((err) =>
    console.log(err)
  );
  console.log("teacher token",token1);


  // teacherToken
  // const token = false;
  // console.log("tokentokentoken", token);


  try {
    let data = {};
    if (token && noAuth == null) {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          // Accept: 'application/json',
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          // token: token
        },
      };
    }
    else if (token1 && noAuth == null) {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          // Accept: 'application/json',
          "Content-Type": "application/json",
          Authorization: `Bearer ${token1}`,
          // token: token
        },
      };
    }  else {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          // Accept: 'application/json',
          "Content-Type": "application/json",
        },
      };
    }
    console.log("1234555",data?.data);
    axios(data)
      .then((res) => {

        // console.log("FFFFFF", res?.data);
        if (!res?.data?.error) {
          onSuccess(res?.data);
        } else {
          onError(res?.data ? res.data : res);
        }
      })
      .catch((err) => {
        console.log(err);
        onError(err?.response?.data ? err?.response?.data : err?.response);
      });
  } catch (error) {
    console.log("error", error);
  }
};
export const APIRequestTeacher = async (
  config = {},
  onSuccess,
  onError,
  noAuth = null
) => {

  

  const token1 = await AsyncStorage.getItem("teacherToken").catch((err) =>
    console.log(err)
  );
  console.log("teacher token",token1);


  // teacherToken
  // const token = false;
  // console.log("tokentokentoken", token);


  try {
    let data = {};
   
     if(token1 && noAuth == null) 
      {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          // Accept: 'application/json',
          "Content-Type": "application/json",
          Authorization: `Bearer ${token1}`,
          // token: token
        },
      };
    }  
    else {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          // Accept: 'application/json',
          "Content-Type": "application/json",
        },
      };
    }
    console.log("",data);
    axios(data)
      .then((res) => {

        // console.log("FFFFFF", res?.data);
        if (!res?.data?.error) {
          onSuccess(res?.data);
        } else {
          onError(res?.data ? res.data : res);
        }
      })
      .catch((err) => {
        console.log(err);
        onError(err?.response?.data ? err?.response?.data : err?.response);
      });
  } catch (error) {
    console.log("error", error);
  }
};

export const APIRequestWithFile = async (config = {}, onSuccess, onError) => {
  // const token = new User().getToken();
  const token = await AsyncStorage.getItem("studentToken").catch((err) =>
    console.log(err)
  );

  const token1 = await AsyncStorage.getItem("teacherToken").catch((err) =>
    console.log(err)
  );

  try {
    let data = {};
    if (token) {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          Accept: "multipart/form-data",
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,          // token: token
        },
      };
    } else if(token1)
      {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          Accept: "multipart/form-data",
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token1}`,          // token: token
        },
      };
    }
    
    else {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          Accept: "multipart/form-data",
          "Content-Type": "multipart/form-data",
        },
      };
    }

    // console.log('config@@@', data);
    axios(data)
      .then((res) => {
        console.log("@@@@@@@", res);

        // if (res.status == 200 || res.status == 201) {
        //   console.log(res.data);
        //   onSuccess(res.data);
        // }
        if (!res?.data?.error) {
          onSuccess(res?.data);
        } else {
          onError(res?.data ? res.data : res);
        }
      })
      .catch((err) => {
        // console.log("errr",err);
        onError(err?.response);
      });
  } catch (error) {
    console.log(error);
  }
};
