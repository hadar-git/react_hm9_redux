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
            if (action.payload >= 10 && action.payload <= 30)
                state.fontSize = action.payload;
        }, 
        resetSettings() {
            return initialState;
        }
        
    }
})

export const { toggleLanguage, toggleTheme, setFontSize, resetSettings } = settingsSlice.actions;
export default settingsSlice.reducer;