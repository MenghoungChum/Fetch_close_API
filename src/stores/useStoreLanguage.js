import { useI18n } from "vue-i18n"


export const useLanguage=('lang',()=>{
    const {locale,t,tm}=useI18n()
    function changeLang(lang){
        locale.value=lang
        localStorage.setItem('lang',lang)
    }


    return{
        locale,
        t,
        tm,
        changeLang
    }
})