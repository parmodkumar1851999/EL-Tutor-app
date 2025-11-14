import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  data: {
    fullName: '',
    fatherName:"",
    motherName:"",
    dob: '',
    email: '',
    password:'',
    mobile: '',
    state: '',
    distric: '',
    locality: '',
    qualification: '',
    gender: '',
    languages: [],
    subject:[],
    mode:"",
    fee:"",
    classes:[],
    board :[]
  },
};

// console.log('register slice .......',initialState.data )
const studentRegisterSlice = createSlice({
  name: 'studenetRegister',
  initialState,
  reducers: {
    setStudentRegister: (state, action) => {
      const data = {...state.data, ...action.payload};
      state.data = data;
    },
  },
});

// console.log('register slice .......',initialState)
export const {setStudentRegister} = studentRegisterSlice.actions;

export default studentRegisterSlice.reducer;