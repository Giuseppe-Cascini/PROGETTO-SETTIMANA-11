import { configureStore } from "@reduxjs/toolkit";

import preferitiReducer from "./slices/preferitiSlice";
import playerReducer from "./slices/playerSlice";

import { loadState, saveState } from "./localStorage";

const store = configureStore({
    reducer: {
        preferiti: preferitiReducer,
        player: playerReducer
    },

    preloadedState: loadState()
});

store.subscribe(() => {
    saveState({
        preferiti: store.getState().preferiti
    });
});

export default store;