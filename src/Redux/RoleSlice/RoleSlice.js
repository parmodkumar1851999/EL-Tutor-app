import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isStudent: 'student',
  userData: ''      // List of isLogin
};

const RoleSlice = createSlice({
  name: 'isStudent',
  initialState,
  reducers: {
    setIsStudent: (state, action) => {
      state.isStudent = action.payload;
    },
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
  },
});

export const { setIsStudent , setUserData} = RoleSlice.actions;
export default RoleSlice.reducer;
