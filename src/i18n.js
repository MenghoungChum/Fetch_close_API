import { createI18n } from "vue-i18n";
import km from './locales/km.json'
import en from './locales/en.json'

const saveLange=localStorage.getItem('lang') ||'km'
const i18n =createI18n({
    legacy:false,
    locale: saveLange,
    fallbackLocale: 'kh',
    messages:{
        en,
        km
    }
})

export default i18n