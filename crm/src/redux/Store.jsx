import { combineReducers, configureStore } from "@reduxjs/toolkit";
import persistReducer from "redux-persist/es/persistReducer";
import persistStore from "redux-persist/es/persistStore";
import sessionStorage from "redux-persist/es/storage/session";
import { AuthSlice } from "./AuthSlice";
import { AuthApi } from "./api/AuthApi";
import { BusinessApi } from "./api/BusinessApi";
import { DashboardApi } from "./api/DashboardApi";
import { QueueApi } from "./api/QueueApi";
import { TokenApi } from "./api/TokenApi";



const userpersistconfig={
    key:"Auth",
    storage:sessionStorage
}

const persistconfiguser = persistReducer(userpersistconfig,AuthSlice.reducer)
const rootReducer = combineReducers({
    Auth:persistconfiguser,
   [AuthApi.reducerPath]:AuthApi.reducer,
   [BusinessApi.reducerPath]:BusinessApi.reducer,
   [DashboardApi.reducerPath]:DashboardApi.reducer,
   [QueueApi.reducerPath]:QueueApi.reducer,
   [TokenApi.reducerPath]:TokenApi.reducer,
})
export const Store = configureStore({
    reducer:rootReducer,
        middleware:(getDefaultMiddleware)=>getDefaultMiddleware({serializableCheck:false}).concat(AuthApi.middleware).concat(BusinessApi.middleware).concat(DashboardApi.middleware).concat(QueueApi.middleware).concat(TokenApi.middleware)
})
export const Persistor = persistStore(Store)