import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import axios from "axios";

export const loginUser = createAsyncThunk(
    "auth/login",
    async (data, thunkAPI) => {
        try {
            const res = await axios.post(
                "https://dummyjson.com/auth/login",
                data
            );
            localStorage.setItem(
                "accessToken",
                res.data.accessToken
            );
            localStorage.setItem(
                "refreshToken",
                res.data.refreshToken
            );
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response.data.message
            );
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        loading: false,
        error: null,
    },

    reducers: {
        logout: (state) => {
            localStorage.clear();
            state.user = null;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })

            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
