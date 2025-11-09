import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import languageReducer from './Slices/languageSlice'
import searchReducer from './Slices/searchSlice'
import subscriptionReducer from './Slices/subscriptionSlice'


import articleReducer from  "./Slices/articleSlice";
export const store = configureStore({
  reducer: {
 
    articles: articleReducer,
        language: languageReducer,
    search: searchReducer,
    subscription: subscriptionReducer,
  },
 
}
);

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
