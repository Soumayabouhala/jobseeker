import { combineReducers, configureStore } from "@reduxjs/toolkit";
import persistReducer from "redux-persist/es/persistReducer";
import persistStore from "redux-persist/es/persistStore";
import storage from "redux-persist/lib/storage";
import authReducer from "./AuthSlice"
import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist"
const persisteConfig={
    key:"root",
    storage,
    whiteList:["auth"]
}
const rootReducer = combineReducers({
    auth:authReducer,
})
const persisteRootReducer = persistReducer(persisteConfig,rootReducer)
export const store = configureStore({
    reducer:persisteRootReducer,
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      }
    })
})
export const persistor = persistStore(store);
export default store;