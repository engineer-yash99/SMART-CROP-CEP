// Multilingual translations
const translations = {
  en: {
    // Login Page
    loginTitle: "Smart Crop Advisory System",
    loginSubtitle: "Empowering Farmers with Technology",
    username: "Username",
    password: "Password",
    loginButton: "Login",
    loginFooter: "Join thousands of farmers making smarter decisions",

    // Navigation
    systemName: "Smart Crop Advisory",
    navDashboard: "Dashboard",
    navCrops: "Crops",
    navFertilizers: "Fertilizers",
    navMarketplace: "Marketplace",
    navLogout: "Logout",

    // Dashboard
    dashboardTitle: "Sensor Dashboard",
    dashboardSubtitle: "Real-time monitoring of your farm conditions",
    soilMoisture: "Soil Moisture",
    temperature: "Temperature",
    humidity: "Humidity",
    phLevel: "pH Level",
    nitrogen: "Nitrogen (N)",
    phosphorus: "Phosphorus (P)",
    potassium: "Potassium (K)",
    rainfall: "Rainfall",
    statusOptimal: "Optimal",
    statusGood: "Good",

    // Crops Page
    cropsTitle: "Crop Information",
    cropsSubtitle: "Comprehensive guide to major crops and their requirements",
    cropWheat: "Wheat",
    cropRice: "Rice",
    cropMaize: "Maize",
    cropCotton: "Cotton",
    cropSugarcane: "Sugarcane",
    cropSoybean: "Soybean",
    soilType: "Soil Type",
    season: "Season",
    waterNeeds: "Water Needs",
    yield: "Yield",
    wheatSoil: "Loamy, well-drained",
    wheatSeason: "Rabi (Oct-Mar)",
    wheatWater: "Moderate (4-6 irrigations)",
    wheatYield: "25-30 quintals/hectare",
    riceSoil: "Clayey, water-retentive",
    riceSeason: "Kharif (Jun-Nov)",
    riceWater: "High (standing water)",
    riceYield: "35-40 quintals/hectare",
    maizeSoil: "Well-drained loamy",
    maizeSeason: "Kharif & Rabi",
    maizeWater: "Moderate (5-7 irrigations)",
    maizeYield: "30-35 quintals/hectare",
    cottonSoil: "Black cotton soil",
    cottonSeason: "Kharif (Apr-Oct)",
    cottonWater: "Moderate (6-8 irrigations)",
    cottonYield: "15-20 quintals/hectare",
    sugarcaneSoil: "Deep, fertile loamy",
    sugarcaneSeason: "Year-round (12-18 months)",
    sugarcaneWater: "High (15-20 irrigations)",
    sugarcaneYield: "600-800 quintals/hectare",
    soybeanSoil: "Well-drained loamy",
    soybeanSeason: "Kharif (Jun-Oct)",
    soybeanWater: "Moderate (3-4 irrigations)",
    soybeanYield: "20-25 quintals/hectare",

    // Fertilizers Page
    fertilizersTitle: "Fertilizers & Pesticides",
    fertilizersSubtitle: "Recommended products for optimal crop health",
    fertilizersHeading: "Fertilizers",
    pesticidesHeading: "Pesticides & Pest Control",
    fertUrea: "Urea",
    fertUreaNutrient: "Nitrogen (46%)",
    fertUreaDesc: "Promotes leaf growth and green color. Apply during vegetative stage.",
    fertUreaDosage: "Dosage: 100-150 kg/hectare",
    fertDAP: "DAP",
    fertDAPNutrient: "Phosphorus (46%) + Nitrogen (18%)",
    fertDAPDesc: "Enhances root development and flowering. Apply at sowing time.",
    fertDAPDosage: "Dosage: 80-120 kg/hectare",
    fertMOP: "MOP (Muriate of Potash)",
    fertMOPNutrient: "Potassium (60%)",
    fertMOPDesc: "Improves fruit quality and disease resistance. Apply during flowering.",
    fertMOPDosage: "Dosage: 60-100 kg/hectare",
    fertNPK: "NPK Complex",
    fertNPKNutrient: "N:P:K (19:19:19)",
    fertNPKDesc: "Balanced nutrition for all growth stages. All-purpose fertilizer.",
    fertNPKDosage: "Dosage: 100-150 kg/hectare",
    fertCompost: "Organic Compost",
    fertCompostNutrient: "Organic Matter",
    fertCompostDesc: "Improves soil structure and microbial activity. Apply before sowing.",
    fertCompostDosage: "Dosage: 5-10 tons/hectare",
    fertZinc: "Zinc Sulphate",
    fertZincNutrient: "Zinc (21%)",
    fertZincDesc: "Prevents zinc deficiency. Essential for enzyme activation.",
    fertZincDosage: "Dosage: 25-50 kg/hectare",
    pestNeem: "Neem Oil",
    pestNeemType: "Organic Pesticide",
    pestNeemDesc: "Controls aphids, whiteflies, and mites. Safe for beneficial insects.",
    pestNeemDosage: "Dosage: 3-5 ml/liter water",
    pestChlor: "Chlorpyrifos",
    pestChlorType: "Insecticide",
    pestChlorDesc: "Effective against termites, beetles, and borers. Use with caution.",
    pestChlorDosage: "Dosage: 2-2.5 ml/liter water",
    pestManc: "Mancozeb",
    pestMancType: "Fungicide",
    pestMancDesc: "Controls fungal diseases like blight and rust. Preventive application.",
    pestMancDosage: "Dosage: 2-3 gm/liter water",
    pestGlyph: "Glyphosate",
    pestGlyphType: "Herbicide",
    pestGlyphDesc: "Non-selective weed control. Apply before crop emergence.",
    pestGlyphDosage: "Dosage: 2-3 liter/hectare",

    // Marketplace Page
    marketTitle: "Marketplace",
    marketSubtitle: "Current market prices and government schemes",
    marketPricesHeading: "Current Market Prices",
    tableCrop: "Crop",
    tableVariety: "Variety",
    tablePrice: "Price (₹/Quintal)",
    tableTrend: "Trend",
    tableDate: "Date",
    wheatVariety: "Lokwan",
    riceVariety: "Basmati",
    maizeVariety: "Yellow",
    cottonVariety: "Medium Staple",
    sugarcaneVariety: "Common",
    soybeanVariety: "Yellow",
    mandiHeading: "Nearby Mandis",
    mandi1: "Pune APMC",
    mandi1Location: "Gultekdi, Pune",
    mandi1Timing: "6:00 AM - 2:00 PM",
    mandi2: "Nashik Mandi",
    mandi2Location: "Satpur, Nashik",
    mandi2Timing: "5:30 AM - 1:30 PM",
    mandi3: "Ahmednagar APMC",
    mandi3Location: "Nagar Road, Ahmednagar",
    mandi3Timing: "6:00 AM - 2:00 PM",
    mandiLocation: "Location",
    mandiDistance: "Distance",
    mandiTiming: "Timing",
    mandiContact: "Contact",
    schemesHeading: "Government Schemes",
    scheme1: "PM-KISAN",
    scheme1Desc: "Direct income support of ₹6,000 per year to all farmer families in three equal installments.",
    scheme2: "PMFBY",
    scheme2Desc:
      "Crop insurance scheme providing financial support to farmers in case of crop failure due to natural calamities.",
    scheme3: "Soil Health Card",
    scheme3Desc:
      "Free soil testing and recommendations for appropriate dosage of nutrients for improving soil health and fertility.",
    scheme4: "Kisan Credit Card",
    scheme4Desc:
      "Provides adequate and timely credit support to farmers for their cultivation and other needs at concessional rates.",
    schemeLearn: "Learn More →",

    // Footer
    allRights: "All rights reserved.",
    footerHelp: "Help",
    footerContact: "Contact",
    footerAbout: "About",
  },
  hi: {
    // Login Page
    loginTitle: "स्मार्ट फसल सलाहकार प्रणाली",
    loginSubtitle: "प्रौद्योगिकी से किसानों को सशक्त बनाना",
    username: "उपयोगकर्ता नाम",
    password: "पासवर्ड",
    loginButton: "लॉगिन करें",
    loginFooter: "हजारों किसानों के साथ जुड़ें जो स्मार्ट निर्णय ले रहे हैं",

    // Navigation
    systemName: "स्मार्ट फसल सलाहकार",
    navDashboard: "डैशबोर्ड",
    navCrops: "फसलें",
    navFertilizers: "उर्वरक",
    navMarketplace: "बाजार",
    navLogout: "लॉगआउट",

    // Dashboard
    dashboardTitle: "सेंसर डैशबोर्ड",
    dashboardSubtitle: "आपके खेत की स्थितियों की वास्तविक समय निगरानी",
    soilMoisture: "मिट्टी की नमी",
    temperature: "तापमान",
    humidity: "आर्द्रता",
    phLevel: "पीएच स्तर",
    nitrogen: "नाइट्रोजन (N)",
    phosphorus: "फास्फोरस (P)",
    potassium: "पोटेशियम (K)",
    rainfall: "वर्षा",
    statusOptimal: "इष्टतम",
    statusGood: "अच्छा",

    // Crops Page
    cropsTitle: "फसल जानकारी",
    cropsSubtitle: "प्रमुख फसलों और उनकी आवश्यकताओं के लिए व्यापक मार्गदर्शिका",
    cropWheat: "गेहूं",
    cropRice: "चावल",
    cropMaize: "मक्का",
    cropCotton: "कपास",
    cropSugarcane: "गन्ना",
    cropSoybean: "सोयाबीन",
    soilType: "मिट्टी का प्रकार",
    season: "मौसम",
    waterNeeds: "पानी की आवश्यकता",
    yield: "उपज",
    wheatSoil: "दोमट, अच्छी जल निकासी",
    wheatSeason: "रबी (अक्टू-मार्च)",
    wheatWater: "मध्यम (4-6 सिंचाई)",
    wheatYield: "25-30 क्विंटल/हेक्टेयर",
    riceSoil: "चिकनी, जल धारण करने वाली",
    riceSeason: "खरीफ (जून-नवं)",
    riceWater: "उच्च (खड़ा पानी)",
    riceYield: "35-40 क्विंटल/हेक्टेयर",
    maizeSoil: "अच्छी जल निकासी दोमट",
    maizeSeason: "खरीफ और रबी",
    maizeWater: "मध्यम (5-7 सिंचाई)",
    maizeYield: "30-35 क्विंटल/हेक्टेयर",
    cottonSoil: "काली कपास मिट्टी",
    cottonSeason: "खरीफ (अप्रैल-अक्टू)",
    cottonWater: "मध्यम (6-8 सिंचाई)",
    cottonYield: "15-20 क्विंटल/हेक्टेयर",
    sugarcaneSoil: "गहरी, उपजाऊ दोमट",
    sugarcaneSeason: "साल भर (12-18 महीने)",
    sugarcaneWater: "उच्च (15-20 सिंचाई)",
    sugarcaneYield: "600-800 क्विंटल/हेक्टेयर",
    soybeanSoil: "अच्छी जल निकासी दोमट",
    soybeanSeason: "खरीफ (जून-अक्टू)",
    soybeanWater: "मध्यम (3-4 सिंचाई)",
    soybeanYield: "20-25 क्विंटल/हेक्टेयर",

    // Fertilizers Page
    fertilizersTitle: "उर्वरक और कीटनाशक",
    fertilizersSubtitle: "इष्टतम फसल स्वास्थ्य के लिए अनुशंसित उत्पाद",
    fertilizersHeading: "उर्वरक",
    pesticidesHeading: "कीटनाशक और कीट नियंत्रण",
    fertUrea: "यूरिया",
    fertUreaNutrient: "नाइट्रोजन (46%)",
    fertUreaDesc: "पत्ती वृद्धि और हरे रंग को बढ़ावा देता है। वानस्पतिक अवस्था में लागू करें।",
    fertUreaDosage: "खुराक: 100-150 किग्रा/हेक्टेयर",
    fertDAP: "डीएपी",
    fertDAPNutrient: "फास्फोरस (46%) + नाइट्रोजन (18%)",
    fertDAPDesc: "जड़ विकास और फूल को बढ़ाता है। बुवाई के समय लागू करें।",
    fertDAPDosage: "खुराक: 80-120 किग्रा/हेक्टेयर",
    fertMOP: "एमओपी (म्यूरिएट ऑफ पोटाश)",
    fertMOPNutrient: "पोटेशियम (60%)",
    fertMOPDesc: "फल की गुणवत्ता और रोग प्रतिरोध में सुधार करता है। फूल के दौरान लागू करें।",
    fertMOPDosage: "खुराक: 60-100 किग्रा/हेक्टेयर",
    fertNPK: "एनपीके कॉम्प्लेक्स",
    fertNPKNutrient: "N:P:K (19:19:19)",
    fertNPKDesc: "सभी वृद्धि चरणों के लिए संतुलित पोषण। सर्वउद्देशीय उर्वरक।",
    fertNPKDosage: "खुराक: 100-150 किग्रा/हेक्टेयर",
    fertCompost: "जैविक खाद",
    fertCompostNutrient: "जैविक पदार्थ",
    fertCompostDesc: "मिट्टी की संरचना और सूक्ष्मजीव गतिविधि में सुधार करता है। बुवाई से पहले लागू करें।",
    fertCompostDosage: "खुराक: 5-10 टन/हेक्टेयर",
    fertZinc: "जिंक सल्फेट",
    fertZincNutrient: "जिंक (21%)",
    fertZincDesc: "जिंक की कमी को रोकता है। एंजाइम सक्रियण के लिए आवश्यक।",
    fertZincDosage: "खुराक: 25-50 किग्रा/हेक्टेयर",
    pestNeem: "नीम का तेल",
    pestNeemType: "जैविक कीटनाशक",
    pestNeemDesc: "एफिड्स, व्हाइटफ्लाइज और माइट्स को नियंत्रित करता है। लाभकारी कीड़ों के लिए सुरक्षित।",
    pestNeemDosage: "खुराक: 3-5 मिली/लीटर पानी",
    pestChlor: "क्लोरपाइरीफॉस",
    pestChlorType: "कीटनाशक",
    pestChlorDesc: "दीमक, बीटल और बोरर के खिलाफ प्रभावी। सावधानी से उपयोग करें।",
    pestChlorDosage: "खुराक: 2-2.5 मिली/लीटर पानी",
    pestManc: "मैनकोजेब",
    pestMancType: "फफूंदनाशक",
    pestMancDesc: "ब्लाइट और रस्ट जैसी फंगल बीमारियों को नियंत्रित करता है। निवारक अनुप्रयोग।",
    pestMancDosage: "खुराक: 2-3 ग्राम/लीटर पानी",
    pestGlyph: "ग्लाइफोसेट",
    pestGlyphType: "शाकनाशी",
    pestGlyphDesc: "गैर-चयनात्मक खरपतवार नियंत्रण। फसल उभरने से पहले लागू करें।",
    pestGlyphDosage: "खुराक: 2-3 लीटर/हेक्टेयर",

    // Marketplace Page
    marketTitle: "बाजार",
    marketSubtitle: "वर्तमान बाजार मूल्य और सरकारी योजनाएं",
    marketPricesHeading: "वर्तमान बाजार मूल्य",
    tableCrop: "फसल",
    tableVariety: "किस्म",
    tablePrice: "मूल्य (₹/क्विंटल)",
    tableTrend: "रुझान",
    tableDate: "तारीख",
    wheatVariety: "लोकवान",
    riceVariety: "बासमती",
    maizeVariety: "पीला",
    cottonVariety: "मध्यम स्टेपल",
    sugarcaneVariety: "सामान्य",
    soybeanVariety: "पीला",
    mandiHeading: "नजदीकी मंडियां",
    mandi1: "पुणे एपीएमसी",
    mandi1Location: "गुलटेकडी, पुणे",
    mandi1Timing: "सुबह 6:00 - दोपहर 2:00",
    mandi2: "नासिक मंडी",
    mandi2Location: "सातपुर, नासिक",
    mandi2Timing: "सुबह 5:30 - दोपहर 1:30",
    mandi3: "अहमदनगर एपीएमसी",
    mandi3Location: "नगर रोड, अहमदनगर",
    mandi3Timing: "सुबह 6:00 - दोपहर 2:00",
    mandiLocation: "स्थान",
    mandiDistance: "दूरी",
    mandiTiming: "समय",
    mandiContact: "संपर्क",
    schemesHeading: "सरकारी योजनाएं",
    scheme1: "पीएम-किसान",
    scheme1Desc: "सभी किसान परिवारों को तीन समान किस्तों में प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता।",
    scheme2: "पीएमएफबीवाई",
    scheme2Desc: "प्राकृतिक आपदाओं के कारण फसल विफलता के मामले में किसानों को वित्तीय सहायता प्रदान करने वाली फसल बीमा योजना।",
    scheme3: "मृदा स्वास्थ्य कार्ड",
    scheme3Desc: "मिट्टी के स्वास्थ्य और उर्वरता में सुधार के लिए पोषक तत्वों की उचित खुराक के लिए मुफ्त मिट्टी परीक्षण और सिफारिशें।",
    scheme4: "किसान क्रेडिट कार्ड",
    scheme4Desc: "रियायती दरों पर किसानों को उनकी खेती और अन्य जरूरतों के लिए पर्याप्त और समय पर ऋण सहायता प्रदान करता है।",
    schemeLearn: "और जानें →",

    // Footer
    allRights: "सर्वाधिकार सुरक्षित।",
    footerHelp: "सहायता",
    footerContact: "संपर्क",
    footerAbout: "के बारे में",
  },
  mr: {
    // Login Page
    loginTitle: "स्मार्ट पीक सल्लागार प्रणाली",
    loginSubtitle: "तंत्रज्ञानाद्वारे शेतकऱ्यांना सशक्त करणे",
    username: "वापरकर्ता नाव",
    password: "पासवर्ड",
    loginButton: "लॉगिन करा",
    loginFooter: "हजारो शेतकऱ्यांसोबत सामील व्हा जे स्मार्ट निर्णय घेत आहेत",

    // Navigation
    systemName: "स्मार्ट पीक सल्लागार",
    navDashboard: "डॅशबोर्ड",
    navCrops: "पिके",
    navFertilizers: "खते",
    navMarketplace: "बाजार",
    navLogout: "लॉगआउट",

    // Dashboard
    dashboardTitle: "सेन्सर डॅशबोर्ड",
    dashboardSubtitle: "तुमच्या शेताच्या परिस्थितीचे रिअल-टाइम निरीक्षण",
    soilMoisture: "मातीची ओलावा",
    temperature: "तापमान",
    humidity: "आर्द्रता",
    phLevel: "पीएच पातळी",
    nitrogen: "नायट्रोजन (N)",
    phosphorus: "फॉस्फरस (P)",
    potassium: "पोटॅशियम (K)",
    rainfall: "पाऊस",
    statusOptimal: "इष्टतम",
    statusGood: "चांगले",

    // Crops Page
    cropsTitle: "पीक माहिती",
    cropsSubtitle: "प्रमुख पिकांसाठी आणि त्यांच्या आवश्यकतांसाठी सर्वसमावेशक मार्गदर्शक",
    cropWheat: "गहू",
    cropRice: "तांदूळ",
    cropMaize: "मका",
    cropCotton: "कापूस",
    cropSugarcane: "ऊस",
    cropSoybean: "सोयाबीन",
    soilType: "मातीचा प्रकार",
    season: "हंगाम",
    waterNeeds: "पाण्याची गरज",
    yield: "उत्पन्न",
    wheatSoil: "दुमट, चांगला निचरा",
    wheatSeason: "रब्बी (ऑक्टो-मार्च)",
    wheatWater: "मध्यम (4-6 पाणी)",
    wheatYield: "25-30 क्विंटल/हेक्टर",
    riceSoil: "चिकणमाती, पाणी धरून ठेवणारी",
    riceSeason: "खरीप (जून-नोव्हें)",
    riceWater: "उच्च (उभे पाणी)",
    riceYield: "35-40 क्विंटल/हेक्टर",
    maizeSoil: "चांगला निचरा दुमट",
    maizeSeason: "खरीप आणि रब्बी",
    maizeWater: "मध्यम (5-7 पाणी)",
    maizeYield: "30-35 क्विंटल/हेक्टर",
    cottonSoil: "काळी कापूस माती",
    cottonSeason: "खरीप (एप्रिल-ऑक्टो)",
    cottonWater: "मध्यम (6-8 पाणी)",
    cottonYield: "15-20 क्विंटल/हेक्टर",
    sugarcaneSoil: "खोल, सुपीक दुमट",
    sugarcaneSeason: "वर्षभर (12-18 महिने)",
    sugarcaneWater: "उच्च (15-20 पाणी)",
    sugarcaneYield: "600-800 क्विंटल/हेक्टर",
    soybeanSoil: "चांगला निचरा दुमट",
    soybeanSeason: "खरीप (जून-ऑक्टो)",
    soybeanWater: "मध्यम (3-4 पाणी)",
    soybeanYield: "20-25 क्विंटल/हेक्टर",

    // Fertilizers Page
    fertilizersTitle: "खते आणि कीटकनाशके",
    fertilizersSubtitle: "इष्टतम पीक आरोग्यासाठी शिफारस केलेली उत्पादने",
    fertilizersHeading: "खते",
    pesticidesHeading: "कीटकनाशके आणि कीटक नियंत्रण",
    fertUrea: "युरिया",
    fertUreaNutrient: "नायट्रोजन (46%)",
    fertUreaDesc: "पानांची वाढ आणि हिरवा रंग वाढवते. वनस्पति अवस्थेत लागू करा.",
    fertUreaDosage: "डोस: 100-150 किलो/हेक्टर",
    fertDAP: "डीएपी",
    fertDAPNutrient: "फॉस्फरस (46%) + नायट्रोजन (18%)",
    fertDAPDesc: "मूळ विकास आणि फुलणे वाढवते. पेरणीच्या वेळी लागू करा.",
    fertDAPDosage: "डोस: 80-120 किलो/हेक्टर",
    fertMOP: "एमओपी (म्युरिएट ऑफ पोटॅश)",
    fertMOPNutrient: "पोटॅशियम (60%)",
    fertMOPDesc: "फळांची गुणवत्ता आणि रोग प्रतिकारशक्ती सुधारते. फुलांच्या वेळी लागू करा.",
    fertMOPDosage: "डोस: 60-100 किलो/हेक्टर",
    fertNPK: "एनपीके कॉम्प्लेक्स",
    fertNPKNutrient: "N:P:K (19:19:19)",
    fertNPKDesc: "सर्व वाढीच्या टप्प्यांसाठी संतुलित पोषण. सर्व-उद्देशीय खत.",
    fertNPKDosage: "डोस: 100-150 किलो/हेक्टर",
    fertCompost: "सेंद्रिय खत",
    fertCompostNutrient: "सेंद्रिय पदार्थ",
    fertCompostDesc: "मातीची रचना आणि सूक्ष्मजीव क्रियाकलाप सुधारते. पेरणीपूर्वी लागू करा.",
    fertCompostDosage: "डोस: 5-10 टन/हेक्टर",
    fertZinc: "झिंक सल्फेट",
    fertZincNutrient: "झिंक (21%)",
    fertZincDesc: "झिंकची कमतरता प्रतिबंधित करते. एन्झाइम सक्रियतेसाठी आवश्यक.",
    fertZincDosage: "डोस: 25-50 किलो/हेक्टर",
    pestNeem: "कडुलिंबाचे तेल",
    pestNeemType: "सेंद्रिय कीटकनाशक",
    pestNeemDesc: "एफिड्स, व्हाइटफ्लाय आणि माइट्स नियंत्रित करते. फायदेशीर कीटकांसाठी सुरक्षित.",
    pestNeemDosage: "डोस: 3-5 मिली/लिटर पाणी",
    pestChlor: "क्लोरपायरीफॉस",
    pestChlorType: "कीटकनाशक",
    pestChlorDesc: "दीमक, बीटल आणि बोरर विरुद्ध प्रभावी. सावधगिरीने वापरा.",
    pestChlorDosage: "डोस: 2-2.5 मिली/लिटर पाणी",
    pestManc: "मॅनकोझेब",
    pestMancType: "बुरशीनाशक",
    pestMancDesc: "ब्लाइट आणि गंज यासारखे बुरशीजन्य रोग नियंत्रित करते. प्रतिबंधात्मक वापर.",
    pestMancDosage: "डोस: 2-3 ग्रॅम/लिटर पाणी",
    pestGlyph: "ग्लायफोसेट",
    pestGlyphType: "तणनाशक",
    pestGlyphDesc: "गैर-निवडक तण नियंत्रण. पीक उगवण्यापूर्वी लागू करा.",
    pestGlyphDosage: "डोस: 2-3 लिटर/हेक्टर",

    // Marketplace Page
    marketTitle: "बाजार",
    marketSubtitle: "सध्याच्या बाजार किमती आणि सरकारी योजना",
    marketPricesHeading: "सध्याच्या बाजार किमती",
    tableCrop: "पीक",
    tableVariety: "जात",
    tablePrice: "किंमत (₹/क्विंटल)",
    tableTrend: "ट्रेंड",
    tableDate: "तारीख",
    wheatVariety: "लोकवान",
    riceVariety: "बासमती",
    maizeVariety: "पिवळा",
    cottonVariety: "मध्यम स्टेपल",
    sugarcaneVariety: "सामान्य",
    soybeanVariety: "पिवळा",
    mandiHeading: "जवळच्या मंड्या",
    mandi1: "पुणे एपीएमसी",
    mandi1Location: "गुलटेकडी, पुणे",
    mandi1Timing: "सकाळी 6:00 - दुपारी 2:00",
    mandi2: "नाशिक मंडी",
    mandi2Location: "सातपूर, नाशिक",
    mandi2Timing: "सकाळी 5:30 - दुपारी 1:30",
    mandi3: "अहमदनगर एपीएमसी",
    mandi3Location: "नगर रोड, अहमदनगर",
    mandi3Timing: "सकाळी 6:00 - दुपारी 2:00",
    mandiLocation: "स्थान",
    mandiDistance: "अंतर",
    mandiTiming: "वेळ",
    mandiContact: "संपर्क",
    schemesHeading: "सरकारी योजना",
    scheme1: "पीएम-किसान",
    scheme1Desc: "सर्व शेतकरी कुटुंबांना तीन समान हप्त्यांमध्ये दरवर्षी ₹6,000 ची थेट उत्पन्न सहाय्य.",
    scheme2: "पीएमएफबीवाय",
    scheme2Desc: "नैसर्गिक आपत्तींमुळे पीक अपयशाच्या बाबतीत शेतकऱ्यांना आर्थिक सहाय्य प्रदान करणारी पीक विमा योजना.",
    scheme3: "मृदा आरोग्य कार्ड",
    scheme3Desc: "मातीचे आरोग्य आणि सुपीकता सुधारण्यासाठी पोषक तत्वांच्या योग्य डोससाठी मोफत माती चाचणी आणि शिफारसी.",
    scheme4: "किसान क्रेडिट कार्ड",
    scheme4Desc: "सवलतीच्या दरांवर शेतकऱ्यांना त्यांच्या लागवडीसाठी आणि इतर गरजांसाठी पुरेसे आणि वेळेवर कर्ज सहाय्य प्रदान करते.",
    schemeLearn: "अधिक जाणून घ्या →",

    // Footer
    allRights: "सर्व हक्क राखीव.",
    footerHelp: "मदत",
    footerContact: "संपर्क",
    footerAbout: "बद्दल",
  },
}

// Language switching functionality
let currentLanguage = "en";

function changeLanguage(lang) {
  currentLanguage = lang;
  const elements = document.querySelectorAll("[data-translate]");

  elements.forEach((element) => {
    const key = element.getAttribute("data-translate");
    if (translations[lang] && translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });

  // Save language preference
  localStorage.setItem("preferredLanguage", lang);
}

// Initialize language on page load
document.addEventListener("DOMContentLoaded", () => {
  // Load saved language preference
  const savedLanguage = localStorage.getItem("preferredLanguage") || "en";

  // Set language selector if it exists
  const languageSelector = document.getElementById("languageSelector");
  if (languageSelector) {
    languageSelector.value = savedLanguage;
    languageSelector.addEventListener("change", function () {
      changeLanguage(this.value);
    });
  }

  // Apply saved language
  changeLanguage(savedLanguage);
});


  // Add smooth scroll behavior
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
        })
      }
    })
  })
// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe cards for animation
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".sensor-card, .crop-card, .fertilizer-card, .mandi-card, .scheme-card")
  cards.forEach((card) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(20px)"
    card.style.transition = "opacity 0.5s ease, transform 0.5s ease"
    observer.observe(card)
  })
})
