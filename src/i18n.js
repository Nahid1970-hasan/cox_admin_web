import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        home: "Home",
        login: "Login",
        bmd: "BMD",
        faqs: "FAQs",
        info: "Info",
        forcast: "Forecast",
        feedback: "Feedback",
        sop: "SOP",
        do_dont_info: "Do & Don't",
        cyclone_info: "Cyclone info",
        bmd_photo_gallery: "Photo gallery",
        bmd_ref_data: "Reference data",
        weather_forecast: "Weather forecast",
        divisional_forecast: "Divisional forecast",
        dhaka_nhood_forecast: "Dhaka neighbourhood forecast",
        bmd_data_type: "Data types",
        bmd_focal_officers: "Focal officers",
        bmd_resp_per: "Responsible personnel",
        bmdstation_obser: "Station observatory",
        signal_data: "Signal data",
        rainfall_forcast: "Rainfall forecast",
        heat_wave_data: "Heat wave data",
        tropical_disturbance: "Tropical disturbance",
      },
    },
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
