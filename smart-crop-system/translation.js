// translations.js
const translations = {
  en: {
    // ... your existing English translations ...
    // ADD THE ALERTS TRANSLATIONS:
    alertsTitle: "Recent Alerts & Recommendations",
    alert1Title: "Nitrogen Level Alert",
    alert1Desc: "Nitrogen levels are approaching lower threshold. Consider applying urea fertilizer in the next 7 days.",
    alert2Title: "Irrigation Recommended",
    alert2Desc: "Soil moisture is optimal now. Next irrigation recommended in 3 days based on weather forecast.",
    alert3Title: "Crop Health Update",
    alert3Desc: "Current conditions are favorable for wheat growth. Monitor for signs of rust disease.",
    alert4Title: "Weather Advisory",
    alert4Desc: "Light rainfall expected in 48 hours. Adjust irrigation schedule accordingly.",
    alertTime: "2 hours ago"
  },
  hi: {
    // ... your existing Hindi translations ...
    // ADD THE ALERTS TRANSLATIONS:
    alertsTitle: "हाल की सचेतक और सिफारिशें",
    alert1Title: "नाइट्रोजन स्तर सचेतक",
    alert1Desc: "नाइट्रोजन का स्तर निचली सीमा के करीब पहुंच रहा है। अगले 7 दिनों में यूरिया उर्वरक लगाने पर विचार करें।",
    alert2Title: "सिंचाई की सिफारिश",
    alert2Desc: "मिट्टी की नमी अभी इष्टतम है। मौसम पूर्वानुमान के आधार पर अगली सिंचाई 3 दिनों में करने की सिफारिश है।",
    alert3Title: "फसल स्वास्थ्य अपडेट",
    alert3Desc: "वर्तमान परिस्थितियां गेहूं की वृद्धि के लिए अनुकूल हैं। जंग रोग के लक्षणों पर नजर रखें।",
    alert4Title: "मौसम सलाह",
    alert4Desc: "48 घंटों में हल्की बारिश की संभावना है। सिंचाई कार्यक्रम को तदनुसार समायोजित करें।",
    alertTime: "2 घंटे पहले"
  },
  mr: {
    // ... your existing Marathi translations ...
    // ADD THE ALERTS TRANSLATIONS:
    alertsTitle: "अलीकडील सतर्कता आणि शिफारसी",
    alert1Title: "नायट्रोजन पातळी सतर्कता",
    alert1Desc: "नायट्रोजनची पातळी कमी उंबरठ्याजवळ पोहोचत आहे. पुढील 7 दिवसांत युरिया खत लावण्याचा विचार करा.",
    alert2Title: "सिंचन शिफारस",
    alert2Desc: "मातीची ओलावा सध्या इष्टतम आहे. हवामान अंदाजावर आधारित पुढील सिंचन 3 दिवसांत शिफारस केले आहे.",
    alert3Title: "पीक आरोग्य अद्यतन",
    alert3Desc: "सध्याच्या परिस्थिती गव्हाच्या वाढीसाठी अनुकूल आहेत. गंज रोगाची चिन्हे तपासत रहा.",
    alert4Title: "हवामान सल्ला",
    alert4Desc: "48 तासांत हलक्या पावसाची शक्यता आहे. सिंचन वेळापत्रक त्यानुसार समायोजित करा.",
    alertTime: "2 तासांपूर्वी"
  }
};

// Language switching functionality
let currentLanguage = "en";

function changeLanguage(lang) {
  currentLanguage = lang;
  const elements = document.querySelectorAll("[data-translate]");
  
  console.log(`Changing language to: ${lang}`);
  console.log(`Found ${elements.length} translatable elements`);

  elements.forEach((element) => {
    const key = element.getAttribute("data-translate");
    if (translations[lang] && translations[lang][key]) {
      if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
        element.placeholder = translations[lang][key];
      } else {
        element.textContent = translations[lang][key];
      }
      console.log(`Translated: ${key}`);
    } else {
      console.warn(`Translation not found for key: ${key} in language: ${lang}`);
    }
  });

  // Save language preference
  localStorage.setItem("preferredLanguage", lang);
}

// Initialize language on page load
function initializeLanguage() {
  console.log("Initializing language system...");
  
  // Load saved language preference
  const savedLanguage = localStorage.getItem("preferredLanguage") || "en";
  console.log(`Saved language preference: ${savedLanguage}`);

  // Set language selector if it exists
  const languageSelector = document.getElementById("languageSelector");
  if (languageSelector) {
    console.log("Language selector found");
    languageSelector.value = savedLanguage;
    languageSelector.addEventListener("change", function() {
      console.log(`Language changed to: ${this.value}`);
      changeLanguage(this.value);
    });
  } else {
    console.log("Language selector not found");
  }

  // Apply saved language
  changeLanguage(savedLanguage);
}

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeLanguage);
} else {
  // DOM is already ready
  initializeLanguage();
}

// Make functions available globally
window.changeLanguage = changeLanguage;
window.translations = translations;

console.log("Translation system loaded successfully");