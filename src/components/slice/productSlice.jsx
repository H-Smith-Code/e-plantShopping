import {createSlice} from '@reduxjs/toolkit'
import plantsArray from '../../data/plant_data.js'

const initialState = {
    plants: plantsArray,
    selPlants: [],
}

const ProdSlice = createSlice ({
    name: 'products',
    initialState,
    reducers: {
        clearItems(state) {
            state.selPlants = []
        }
    }
});

export const {
    clearItems
} = ProdSlice.actions;

export default ProdSlice.reducer;