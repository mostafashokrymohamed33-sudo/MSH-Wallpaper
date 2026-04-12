import { configureStore } from "@reduxjs/toolkit";
import favReducer from "./featurse/favSlice.js";
export const store = configureStore({
    reducer:{
        fav:favReducer
    }
})