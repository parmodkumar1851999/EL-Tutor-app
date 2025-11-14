import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isStudentLogin: false,
  userData: ''      // List of isLogin
};

const studentLoginSlice = createSlice({
  name: 'isStudentLogin',
  initialState,
  reducers: {
    setStudentLogin: (state, action) => {
      state.isStudentLogin = action.payload;
    },
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
  },
});

export const { setStudentLogin , setUserData} = studentLoginSlice.actions;

export default studentLoginSlice.reducer;