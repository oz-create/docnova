import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage"; 
import profileReducer from "./slices/profileSlice";
import invoicesReducer from "./slices/invoiceSlice";
import detailsReducer from "./slices/detailsSlice";

const rootReducer = combineReducers({
  profile: profileReducer,
  invoices: invoicesReducer,
  details: detailsReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["profile","details"], 
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, 
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
