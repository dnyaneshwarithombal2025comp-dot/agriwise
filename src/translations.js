// src/translations.js
const translations = {
  en: {
    // General
    appTitle: "🌾 AgriWise",
    tagline: "Plot-level water calculator for your farm",
    dataSaved: "Data saved locally in your browser",
    addPlot: "➕ Add New Plot",
    crop: "Crop",
    acres: "Acres",
    season: "Season",
    soil: "Soil Type",
    summer: "Summer",
    rainy: "Rainy",
    winter: "Winter",
    sandy: "Sandy",
    loamy: "Loamy",
    clay: "Clay",
    addPlotBtn: "Add Plot",
    noPlots: "No plots added yet. Use the form above to add your first crop.",
    totalWater: "💧 Total Daily Water Requirement",
    liters: "liters",
    forAllPlots: "for all {count} plot(s)",
    delete: "Delete",
    litersPerDay: "L/day",
    footer: "⚡ Data persists locally • Add unlimited plots • Adjust season/soil for accuracy",

    // Crop names
    Pomegranate: "Pomegranate",
    Sugarcane: "Sugarcane",
    Cotton: "Cotton",
    Onion: "Onion",
    Wheat: "Wheat",
    Corn: "Corn",

    // Day 1: Irrigation & Pump
    irrigation: "Irrigation",
    pumpHP: "Pump HP",
    hoursPerDay: "hrs/day",
    costPerDay: "₹/day",
    drip: "Drip",
    flood: "Flood",
    pumpCapacity: "Pump capacity (L/hr)",
    electricityRate: "Electricity rate (₹/kWh)",
    day: "day",

    // Day 2: Weather
    weatherError: "Could not fetch weather. Using offline mode.",
    heatAlert: "Heat Alert!",
    rainAlert: "Rain Alert!",
    heatTip: "Temperature above 35°C – increase water by 10% today.",
    rainTip: "Tomorrow rain > 60% – consider skipping irrigation.",
    goodWeatherTip: "Good weather. Follow your regular watering schedule.",

    // Day 3: Crop Planning & Growth Stage
    "Early (Seedling)": "Early (Seedling)",
    "Mid (Vegetative)": "Mid (Vegetative)",
    "Late (Flowering/Ripening)": "Late (Flowering/Ripening)",
    growthStage: "Growth Stage",

    // Day 4: Cost & Profit
    yield: "Yield",
    revenue: "Revenue",
    inputCost: "Input Cost",
    waterCost: "Water Cost",
    totalExpense: "Total Expense",
    netProfit: "Net Profit",

    // Day 5: Sharing & Reporting
    whatsappShare: "Share on WhatsApp",
    downloadPDF: "Download PDF Report",
    share: "Share",

    // Day 1: Activity Log
    addActivity: "Add Activity",
    activityType: "Activity Type",
    date: "Date",
    cost: "Cost",
    notes: "Notes",
    saveActivity: "Save Activity",
    cancel: "Cancel",
    activityTimeline: "Activity Timeline",
    noActivitiesYet: "No activities logged yet.",
    logCost: "Log Cost",
    totalFarmExpense: "💰 Total Farm Investment",
    sowing: "Sowing",
    fertilizing: "Fertilizing",
    pesticide: "Pesticide",
    weeding: "Weeding",
    irrigation: "Irrigation",
    harvesting: "Harvesting",
    other: "Other",

    // Day 2: To-Do List & Notifications
    todayTasks: "Today's Tasks",
    pending: "pending",
    clearDone: "Clear Done",
    refreshTasks: "Refresh",
    noTasks: "No pending tasks. All caught up! 🌾",
    allDone: "All tasks completed! 🎉",
    completed: "Completed",

    // Day 3: Market Prices & Export
    marketPrices: "Market Prices",
    editPrices: "Edit Prices",
    savePrices: "Save Prices",
    price: "Price",
    change: "Change",
    trend: "Trend",
    priceNote: "Update prices daily to track market trends. Your father can edit these values.",
    exportCSV: "Export CSV",

    // Option 1: Fertilizer Calculator
    fertilizerRecommendation: "Fertilizer Recommendation",
    applyNow: "Apply Now",
    applyFertilizerMessage: "Apply this fertilizer to your plot? It will be logged automatically.",
    quantity: "Quantity",
    estimatedCost: "Estimated Cost",

    // Option 2: Crop Rotation
    rotationAdvice: "Crop Rotation Advice",
    nextCropSuggestion: "🌱 Next Crop Suggestion",
    genericRotation: "Consider rotating with a cereal or legume to maintain soil health.",

    // Option 3: Inventory Management
    inventoryManagement: "📦 Inventory Management",
    itemName: "Item Name",
    category: "Category",
    stockQuantity: "Stock Quantity",
    pricePerUnit: "Price (₹/unit)",
    addItem: "Add Item",
    noInventory: "No items in inventory. Add your seeds, fertilizers, or pesticides.",
    inventoryNote: "Track your stock. Applying fertilizer will automatically deduct from inventory if available.",
    availableStock: "Available Stock",
    deductFromStock: "Deduct from Stock",
    inStock: "In stock",
    outOfStock: "Out of stock",
    actions: "Actions"
  },

  hi: {
    // General
    appTitle: "🌾 एग्रीवाइज़",
    tagline: "आपके खेत के लिए प्लॉट-स्तरीय पानी कैलकुलेटर",
    dataSaved: "डेटा आपके ब्राउज़र में सेव रहता है",
    addPlot: "➕ नया प्लॉट जोड़ें",
    crop: "फसल",
    acres: "एकड़",
    season: "मौसम",
    soil: "मिट्टी का प्रकार",
    summer: "गर्मी",
    rainy: "बरसात",
    winter: "सर्दी",
    sandy: "बलुई",
    loamy: "दोमट",
    clay: "चिकनी",
    addPlotBtn: "प्लॉट जोड़ें",
    noPlots: "अभी कोई प्लॉट नहीं जोड़ा गया। कृपया ऊपर फॉर्म का उपयोग करें।",
    totalWater: "💧 कुल दैनिक पानी की आवश्यकता",
    liters: "लीटर",
    forAllPlots: "कुल {count} प्लॉट के लिए",
    delete: "हटाएँ",
    litersPerDay: "लीटर/दिन",
    footer: "⚡ डेटा लोकल रहेगा • असीमित प्लॉट • मौसम/मिट्टी के अनुसार सटीकता",

    // Crop names
    Pomegranate: "अनार",
    Sugarcane: "गन्ना",
    Cotton: "कपास",
    Onion: "प्याज",
    Wheat: "गेहूं",
    Corn: "मक्का",

    // Day 1: Irrigation & Pump
    irrigation: "सिंचाई",
    pumpHP: "पंप एचपी",
    hoursPerDay: "घंटे/दिन",
    costPerDay: "₹/दिन",
    drip: "ड्रिप",
    flood: "फ्लड",
    pumpCapacity: "पंप क्षमता (लीटर/घंटा)",
    electricityRate: "बिजली दर (₹/kWh)",
    day: "दिन",

    // Day 2: Weather
    weatherError: "मौसम नहीं लाया जा सका। ऑफलाइन मोड में।",
    heatAlert: "गर्मी का अलर्ट!",
    rainAlert: "बारिश का अलर्ट!",
    heatTip: "तापमान 35°C से अधिक – आज पानी 10% बढ़ाएं।",
    rainTip: "कल बारिश > 60% – सिंचाई छोड़ने पर विचार करें।",
    goodWeatherTip: "अच्छा मौसम। अपना नियमित पानी का शेड्यूल फॉलो करें।",

    // Day 3: Growth Stage
    "Early (Seedling)": "प्रारंभिक (अंकुर)",
    "Mid (Vegetative)": "मध्य (वनस्पति)",
    "Late (Flowering/Ripening)": "अंतिम (फूल/पकना)",
    growthStage: "विकास चरण",

    // Day 4: Cost & Profit
    yield: "उपज",
    revenue: "आय",
    inputCost: "लागत (बीज/खाद)",
    waterCost: "जल लागत",
    totalExpense: "कुल खर्च",
    netProfit: "शुद्ध लाभ",

    // Day 5: Sharing
    whatsappShare: "व्हाट्सएप पर शेयर करें",
    downloadPDF: "PDF रिपोर्ट डाउनलोड करें",
    share: "शेयर करें",

    // Day 1: Activity Log
    addActivity: "गतिविधि जोड़ें",
    activityType: "गतिविधि प्रकार",
    date: "तारीख",
    cost: "लागत",
    notes: "नोट्स",
    saveActivity: "गतिविधि सहेजें",
    cancel: "रद्द करें",
    activityTimeline: "गतिविधि टाइमलाइन",
    noActivitiesYet: "अभी कोई गतिविधि लॉग नहीं की गई।",
    logCost: "लॉग लागत",
    totalFarmExpense: "💰 कुल फार्म निवेश",
    sowing: "बुवाई",
    fertilizing: "खाद डालना",
    pesticide: "कीटनाशक",
    weeding: "निराई",
    irrigation: "सिंचाई",
    harvesting: "कटाई",
    other: "अन्य",

    // Day 2: To-Do List & Notifications
    todayTasks: "आज के कार्य",
    pending: "लंबित",
    clearDone: "पूर्ण हटाएं",
    refreshTasks: "ताज़ा करें",
    noTasks: "कोई लंबित कार्य नहीं। सब ठीक है! 🌾",
    allDone: "सभी कार्य पूर्ण! 🎉",
    completed: "पूर्ण",

    // Day 3: Market Prices & Export
    marketPrices: "मंडी भाव",
    editPrices: "भाव संपादित करें",
    savePrices: "भाव सहेजें",
    price: "कीमत",
    change: "बदलाव",
    trend: "रुझान",
    priceNote: "बाजार के रुझान ट्रैक करने के लिए रोजाना कीमतें अपडेट करें। आपके पिता इन मूल्यों को संपादित कर सकते हैं।",
    exportCSV: "CSV निर्यात करें",

    // Option 1: Fertilizer Calculator
    fertilizerRecommendation: "उर्वरक सिफारिश",
    applyNow: "अभी लागू करें",
    applyFertilizerMessage: "इस उर्वरक को अपने प्लॉट में लगाएं? यह स्वचालित रूप से लॉग हो जाएगा।",
    quantity: "मात्रा",
    estimatedCost: "अनुमानित लागत",

    // Option 2: Crop Rotation
    rotationAdvice: "फसल चक्र सलाह",
    nextCropSuggestion: "🌱 अगली फसल सुझाव",
    genericRotation: "मिट्टी के स्वास्थ्य को बनाए रखने के लिए अनाज या दलहन के साथ चक्र लगाने पर विचार करें।",

    // Option 3: Inventory Management
    inventoryManagement: "📦 इन्वेंटरी प्रबंधन",
    itemName: "वस्तु का नाम",
    category: "श्रेणी",
    stockQuantity: "स्टॉक मात्रा",
    pricePerUnit: "मूल्य (₹/इकाई)",
    addItem: "वस्तु जोड़ें",
    noInventory: "इन्वेंटरी में कोई वस्तु नहीं। बीज, उर्वरक या कीटनाशक जोड़ें।",
    inventoryNote: "अपना स्टॉक ट्रैक करें। उर्वरक लगाने पर स्वचालित रूप से इन्वेंटरी से घट जाएगा।",
    availableStock: "उपलब्ध स्टॉक",
    deductFromStock: "स्टॉक से घटाएं",
    inStock: "स्टॉक में है",
    outOfStock: "स्टॉक खत्म",
    actions: "कार्य"
  },

  mr: {
    // General
    appTitle: "🌾 ॲग्रीवाईझ",
    tagline: "तुमच्या शेतासाठी प्लॉट-स्तरीय पाणी कॅल्क्युलेटर",
    dataSaved: "डेटा तुमच्या ब्राउझरमध्ये सेव्ह होतो",
    addPlot: "➕ नवीन प्लॉट जोडा",
    crop: "पीक",
    acres: "एकर",
    season: "हंगाम",
    soil: "जमिनीचा प्रकार",
    summer: "उन्हाळा",
    rainy: "पावसाळा",
    winter: "हिवाळा",
    sandy: "वालुकामय",
    loamy: "खोल माती",
    clay: "चिकणमाती",
    addPlotBtn: "प्लॉट जोडा",
    noPlots: "अद्याप कोणतेही प्लॉट जोडले गेले नाहीत. कृपया वरील फॉर्म वापरा.",
    totalWater: "💧 एकूण दैनंदिन पाण्याची गरज",
    liters: "लीटर",
    forAllPlots: "एकूण {count} प्लॉटसाठी",
    delete: "हटवा",
    litersPerDay: "लीटर/दिवस",
    footer: "⚡ डेटा स्थानिक राहील • अमर्याद प्लॉट • हंगाम/जमीन नुसार अचूकता",

    // Crop names
    Pomegranate: "डाळिंब",
    Sugarcane: "ऊस",
    Cotton: "कापूस",
    Onion: "कांदा",
    Wheat: "गहू",
    Corn: "मका",

    // Day 1: Irrigation & Pump
    irrigation: "सिंचन",
    pumpHP: "पंप एचपी",
    hoursPerDay: "तास/दिवस",
    costPerDay: "₹/दिवस",
    drip: "ठिबक",
    flood: "पूर",
    pumpCapacity: "पंप क्षमता (लीटर/तास)",
    electricityRate: "वीज दर (₹/kWh)",
    day: "दिवस",

    // Day 2: Weather
    weatherError: "हवामान मिळू शकले नाही. ऑफलाइन मोड.",
    heatAlert: "उष्णतेचा इशारा!",
    rainAlert: "पावसाचा इशारा!",
    heatTip: "तापमान 35°C पेक्षा जास्त – आज 10% पाणी वाढवा.",
    rainTip: "उद्या पाऊस > 60% – सिंचन वगळण्याचा विचार करा.",
    goodWeatherTip: "चांगले हवामान. नियमित पाणी वेळापत्रक पाळा.",

    // Day 3: Growth Stage
    "Early (Seedling)": "सुरुवाती (अंकुर)",
    "Mid (Vegetative)": "मध्यम (वनस्पति)",
    "Late (Flowering/Ripening)": "अंतिम (फूल/पिकणे)",
    growthStage: "वाढीचा टप्पा",

    // Day 4: Cost & Profit
    yield: "उत्पन्न",
    revenue: "उत्पन्न (₹)",
    inputCost: "बी/खत खर्च",
    waterCost: "पाणी खर्च",
    totalExpense: "एकूण खर्च",
    netProfit: "निव्वळ नफा",

    // Day 5: Sharing
    whatsappShare: "व्हॉट्सॲपवर शेअर करा",
    downloadPDF: "PDF अहवाल डाउनलोड करा",
    share: "शेअर करा",

    // Day 1: Activity Log
    addActivity: "क्रिया जोडा",
    activityType: "क्रिया प्रकार",
    date: "तारीख",
    cost: "खर्च",
    notes: "नोट्स",
    saveActivity: "क्रिया जतन करा",
    cancel: "रद्द करा",
    activityTimeline: "क्रिया टाइमलाइन",
    noActivitiesYet: "अद्याप कोणतीही क्रिया लॉग केलेली नाही.",
    logCost: "लॉग खर्च",
    totalFarmExpense: "💰 एकूण शेत गुंतवणूक",
    sowing: "पेरणी",
    fertilizing: "खत घालणे",
    pesticide: "कीटकनाशक",
    weeding: "तण काढणे",
    irrigation: "सिंचन",
    harvesting: "कापणी",
    other: "इतर",

    // Day 2: To-Do List & Notifications
    todayTasks: "आजची कार्ये",
    pending: "प्रलंबित",
    clearDone: "पूर्ण हटवा",
    refreshTasks: "ताजे करा",
    noTasks: "कोणतीही प्रलंबित कार्ये नाहीत. सर्व व्यवस्थित! 🌾",
    allDone: "सर्व कार्ये पूर्ण! 🎉",
    completed: "पूर्ण",

    // Day 3: Market Prices & Export
    marketPrices: "मंडी भाव",
    editPrices: "भाव संपादित करा",
    savePrices: "भाव जतन करा",
    price: "किंमत",
    change: "बदल",
    trend: "कल",
    priceNote: "बाजाराचे कल ट्रॅक करण्यासाठी दररोज किंमती अपडेट करा. तुमचे वडील या किमती संपादित करू शकतात.",
    exportCSV: "CSV निर्यात करा",

    // Option 1: Fertilizer Calculator
    fertilizerRecommendation: "खत शिफारस",
    applyNow: "आता लागू करा",
    applyFertilizerMessage: "हा खत तुमच्या प्लॉटमध्ये लावा? हे स्वयंचलितपणे लॉग होईल.",
    quantity: "प्रमाण",
    estimatedCost: "अंदाजे खर्च",

    // Option 2: Crop Rotation
    rotationAdvice: "पीक फेरपाल सल्ला",
    nextCropSuggestion: "🌱 पुढील पीक सूचना",
    genericRotation: "मातीचे आरोग्य राखण्यासाठी धान्य किंवा डाळींसह फेरपाल करण्याचा विचार करा.",

    // Option 3: Inventory Management
    inventoryManagement: "📦 यादी व्यवस्थापन",
    itemName: "वस्तूचे नाव",
    category: "वर्ग",
    stockQuantity: "स्टॉक प्रमाण",
    pricePerUnit: "किंमत (₹/एकक)",
    addItem: "वस्तू जोडा",
    noInventory: "यादीत कोणतीही वस्तू नाही. बियाणे, खते किंवा कीटकनाशके जोडा.",
    inventoryNote: "तुमचा स्टॉक ट्रॅक करा. खत लावल्यास स्वयंचलितपणे यादीतून वजा होईल.",
    availableStock: "उपलब्ध स्टॉक",
    deductFromStock: "स्टॉकमधून वजा करा",
    inStock: "स्टॉकमध्ये आहे",
    outOfStock: "स्टॉक संपला",
    actions: "क्रिया"
  }
};

export default translations;