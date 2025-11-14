import { createSlice } from '@reduxjs/toolkit';

const initialState = {

  storeData: ''     // List of cartData
};

const StoreSlice = createSlice({
  name: 'isStore',
  initialState,
  reducers: {
    setStore: (state, action) => {
      state.storeData = action.payload;
    },
  },
});

export const { setStore } = StoreSlice.actions;

export default StoreSlice.reducer;