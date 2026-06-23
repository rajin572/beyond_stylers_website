/* eslint-disable @typescript-eslint/no-unused-vars */
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import conversationReducer from "./features/conversation/conversationSlice";
import stylistReducer from "./features/stylist/stylistSlice";
import { persistStore, persistReducer } from "redux-persist";
import createWebStorage from "redux-persist/lib/storage/createWebStorage";
import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

// Handle storage creation for SSR (Server-Side Rendering)
const createNoopStorage = () => {
  return {
    getItem(_key: string) {
      return Promise.resolve(null);
    },
    setItem(_key: string, value: string) {
      return Promise.resolve(value);
    },
    removeItem(_key: string) {
      return Promise.resolve();
    },
  };
};

// Use appropriate storage based on SSR or browser
const storage =
  typeof window === "undefined"
    ? createNoopStorage()
    : createWebStorage("local");

// Root persist config — nothing is persisted at the root level.
// (The stylist slice has its own nested persist below.)
const persistConfig = {
  key: "beyond_main",
  storage,
  whitelist: [], // persist nothing at the root level
  blacklist: ["conversation", "stylist"],
};

// Nested persist for the stylist slice: only `favorites` is saved,
// `selectedStylist` stays in memory and is cleared on reload.
const stylistPersistConfig = {
  key: "stylist",
  storage,
  whitelist: ["favorites", "selectedStylist"],
};

// Combine reducers
const rootReducer = {
  conversation: conversationReducer,
  stylist: persistReducer(stylistPersistConfig, stylistReducer),

  // gallery: galleryReducer,
};

// Create persisted reducer for the auth slice
const persistedAuthReducer = persistReducer(
  persistConfig,
  combineReducers(rootReducer),
);

// Configure the Redux store with persisted reducer
export const store = configureStore({
  reducer: persistedAuthReducer,
  devTools: process.env.NODE_ENV !== "production",
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// Create persistor for Redux store persistence
export const persistor = persistStore(store);

// Define RootState type to infer the store's state shape
export type RootState = ReturnType<typeof store.getState>;

// Define AppDispatch type for dispatching actions in the app
export type AppDispatch = typeof store.dispatch;
