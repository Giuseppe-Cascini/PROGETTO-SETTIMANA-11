import { configureStore } from "@reduxjs/toolkit";
import preferitiReducer from "./slices/preferitiSlice";
import playerReducer from "./slices/playerSlice";

const store = configureStore({
    reducer: {
        preferiti: preferitiReducer,
        player: playerReducer
    }
});

export default store;