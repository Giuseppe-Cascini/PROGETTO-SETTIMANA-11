import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    branoCorrente: null,
    isPlaying: false
};

const playerSlice = createSlice({
    name: "player",
    initialState,

    reducers: {
        selezionaBrano: (state, action) => {
            state.branoCorrente = action.payload;
            state.isPlaying = true;
        },

        cambiaRiproduzione: (state) => {
            state.isPlaying = !state.isPlaying;
        },

        setIsPlaying: (state, action) => {
            state.isPlaying = action.payload;
        }
    }
});

export const {
    selezionaBrano,
    cambiaRiproduzione,
    setIsPlaying
} = playerSlice.actions;

export default playerSlice.reducer;