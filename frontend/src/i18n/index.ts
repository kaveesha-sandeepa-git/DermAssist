import en from './en.json'
import si from './si.json'
import ta from './ta.json'

export const translations = { en, si, ta }
export type Language = keyof typeof translations
export type TranslationKey = keyof typeof en
