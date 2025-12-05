import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userdetails: null,
  userToken: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserDetails: (state, action) => {
      state.userdetails = action.payload;
    },
    setUserToken: (state, action) => {
      state.userToken = action.payload;
    },
  },
});

export const { setUserDetails, setUserToken } = userSlice.actions;

export default userSlice.reducer;
