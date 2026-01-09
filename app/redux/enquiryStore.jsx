import {configureStore} from '@reduxjs/toolkit';
import enquiryReducer from './slices/enquiryReducer';

const store = configureStore({
  reducer: {
    enquiry: enquiryReducer,
  },
});

export default store;
