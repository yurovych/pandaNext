import {configureStore, ThunkAction, Action} from '@reduxjs/toolkit';
// import booleanReducer from './../slices/booleanSlice';
// import playerReducer from './../slices/playerSlice';
// import messagesReducer from './../slices/fetchMessages';
import currentReducer from '@/slices/current'

export const store = configureStore({
    reducer: {
        // boolean: booleanReducer,
        current: currentReducer,
        // player: playerReducer,
        // messages: messagesReducer,
    },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export type AttThunk<ReturnType = void> = ThunkAction<
    ReturnType,
    RootState,
    unknown,
    Action<string>
>;
