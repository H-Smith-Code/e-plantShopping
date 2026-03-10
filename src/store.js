import { configureStore } from '@reduxjs/toolkit';
import productReducer from './components/slice/productSlice.jsx';

const store = configureStore({
  reducer: {
    products: productReducer,
  },
});

export default store;