import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface LanguageState {
  currentLang: 'en' | 'ar'
  direction: 'ltr' | 'rtl'
}

const initialState: LanguageState = {
  currentLang: 'en',
  direction: 'ltr'
}

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<'en' | 'ar'>) => {
      state.currentLang = action.payload
      state.direction = action.payload === 'ar' ? 'rtl' : 'ltr'
      
      // Update HTML dir attribute
      if (typeof document !== 'undefined') {
        document.documentElement.dir = state.direction
        document.documentElement.lang = state.currentLang
      }
    },
    toggleLanguage: (state) => {
      state.currentLang = state.currentLang === 'en' ? 'ar' : 'en'
      state.direction = state.direction === 'ltr' ? 'rtl' : 'ltr'
      
      // Update HTML dir attribute
      if (typeof document !== 'undefined') {
        document.documentElement.dir = state.direction
        document.documentElement.lang = state.currentLang
      }
    }
  }
})

export const { setLanguage, toggleLanguage } = languageSlice.actions
export default languageSlice.reducer