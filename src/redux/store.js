import { configureStore } from "@reduxjs/toolkit";
import calReducer from './slice'

export const store = configureStore({
    reducer:{
        operations:calReducer,
    }
})
