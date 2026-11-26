import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    language: 'he',
    theme: 'light',
    fontSize: 16
}

const settingsSlice = createSlice({

    name: 'settings', 
    initialState, 
    reducers:{
        toggleLanguage(state) {
            state.language = state.language === 'he' ? 'en' : 'he';
        },
        toggleTheme(state) {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
        },
        setFontSize(state, action) {
            state.fontSize = action.payload;
        }
        
    }
})

export const { toggleLanguage, toggleTheme, setFontSize } = settingsSlice.actions;
export default settingsSlice.reducer;