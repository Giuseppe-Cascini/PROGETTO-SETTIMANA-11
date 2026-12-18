import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    brani: []
};

const preferitiSlice = createSlice({
    name: "preferiti",
    initialState,

    reducers: {

        aggiungiPreferito: (state, action) => {
            state.brani.push(action.payload);
        },

        rimuoviPreferito: (state, action) => {
            state.brani = state.brani.filter(
                brano => brano.id !== action.payload
            );
        },

        svuotaPreferiti: (state) => {
            state.brani = [];
        }

    }
});

export const {
    aggiungiPreferito,
    rimuoviPreferito,
    svuotaPreferiti
} = preferitiSlice.actions;

export default preferitiSlice.reducer;