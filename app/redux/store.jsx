import {configureStore} from '@reduxjs/toolkit';
import cartReducer from './slices/cartReducer';
import enquiryReducer from './slices/enquiryReducer';

const store = configureStore({
  reducer: {
    cart: cartReducer,
    enquiry:enquiryReducer
  },
});

export default store;
