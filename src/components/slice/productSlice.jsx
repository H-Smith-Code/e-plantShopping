import {createSlice} from '@reduxjs/toolkit'
import plantsArray from '../../data/plant_data.js'

const initialState = {
    plants: plantsArray,
    cart: [],
    total: ''
}

const ProdSlice = createSlice ({
    name: 'products',
    initialState,
    reducers: {
        clearItems(state) {
            state.cart = []
        },

        addToCart(state, action) {
            state.cart.push({ ...action.payload, quantity: 1 });
        },

        removeFromCart(state, action) {
            state.cart = state.cart.filter(item => item.id !== action.payload.id)
        },

        increaseQuantity(state, action) {
            const item = state.cart.find(item => item.id === action.payload);
            if (item) item.quantity += 1;
        },

        decreaseQuantity(state, action) {
            const item = state.cart.find(item => item.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
        }
    }
});

export const {
    clearItems,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
} = ProdSlice.actions;

export default ProdSlice.reducer;