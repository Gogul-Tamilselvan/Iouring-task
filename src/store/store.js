import { configureStore } from "@reduxjs/toolkit";
import postReducer from './Slices/postSlice';

export const store = configureStore({
    reducer:{
        post:postReducer,

    }
})

