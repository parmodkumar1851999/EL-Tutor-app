import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  data: {
    fullName: '',
    dob: '',
    email: '',
    mobile: '',
    state: '',
    distric: '',
    locality: '',
    term: '',
    qualification: '',
    tutoringTime:'',
    bestTimeToCall:"",
    gender: '',
    experience: '',
    languages: [],
    subjects:[],
    mode:"",
    rate:"",
    tutoringDay:"",
    classes:[],
    board :[],
    password:""
  },
};

const RegisterSlice = createSlice({
  name: 'register',
  initialState,
  reducers: {
    setRegister: (state, action) => {
      const data = {...state.data, ...action.payload};
      state.data = data;
    },
  },
});

export const {setRegister} = RegisterSlice.actions;

export default RegisterSlice.reducer;
