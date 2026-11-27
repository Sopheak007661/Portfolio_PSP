import i18n from "i18next";
import { initReactI18next } from "react-i18next";


const resources = {
  en: {
    translation: {
        "Logo_name":"PSP DEV",
        "Home":"Home",
        "About":"About",
        "Project":"Project",
        "Service" :"Service",
        "Team":"Team",
        "Login":"Login",
    }

  },
  kh: {
    translation: {
        "Logo_name":"ភីអេសភីឌីវ",
        "Home":"ទំព័រដើម",
        "About":"អំពីខ្ញុំ",
        "Project":"គម្រោង",
        "Service" :"សេវាកម្ម",
        "Team":"ក្រុម",

        "Login":"ចុះឈ្មោះ"
    }
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "en", 

    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

  export default i18n;