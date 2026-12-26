import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchData } from "../helpers/fetchData";

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => { 
  return fetchData('https://jsonplaceholder.typicode.com/users') 
});

export const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
})

export default usersSlice.reducer;