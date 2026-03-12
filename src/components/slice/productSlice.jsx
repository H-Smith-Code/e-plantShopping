import {createSlice} from '@reduxjs/toolkit'
import plantsArray from '../../data/plant_data.js'

const initialState = {
    plants: plantsArray,
    cart: [],
    total: 0,
    quantity: 0,
    prodReveal: false,
    cartReveal: false
}

const ProdSlice = createSlice ({
    name: 'products',
    initialState,
    reducers: {
        clearItems(state) {
            state.cart = [];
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
        },

        calcTotal(state) {
            state.total = state.cart.reduce((sum, element) => 
                sum + (Number(element.cost.slice(1)) * element.quantity), 0
            )
        },

        cartQuantity(state) {
            state.quantity = state.cart.reduce((sum, item) => sum + item.quantity, 0
            )
        },

        openProds(state) {
            state.prodReveal = true;
        },

        closeProds(state) {
            state.prodReveal = false;
        },

        openCart(state) {
            state.cartReveal = true;
        },

        closeCart(state) {
            state.cartReveal = false;
        },

        openCheckOut(state) {
            alert('Coming Soon!')
        }
    }
});

export const {
    clearItems,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    calcTotal,
    cartQuantity,
    openProds,
    closeProds,
    openCart,
    closeCart,
    openCheckOut,
    closeCheckOut
} = ProdSlice.actions;

export default ProdSlice.reducer;