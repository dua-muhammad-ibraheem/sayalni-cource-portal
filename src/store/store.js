import { configureStore } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

// Ek chota sa slice banate hain taake store khali na rahe
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1 },
  },
});

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    // Jab hum Supabase auth lagayenge to yahan authReducer ayega
  },
});