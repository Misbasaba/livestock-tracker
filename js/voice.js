const voiceTexts = {
    fmd: { en: "Foot and Mouth Disease. Spreads through contact and saliva. Symptoms include blisters and high fever.", kn: "ಕಾಲು ಮತ್ತು ಬಾಯಿ ರೋಗ. ಸಂಪರ್ಕ ಮತ್ತು ಜೊಲ್ಲಿನ ಮೂಲಕ ಹರಡುತ್ತದೆ. ಗುಳ್ಳೆಗಳು ಮತ್ತು ಜ್ವರ ಲಕ್ಷಣಗಳು.", hi: "पैर और मुंह की बीमारी। संपर्क और लार से फैलती है। छाले और बुखार इसके लक्षण हैं।" },
    hsbq: { en: "Hemorrhagic Septicemia and Black Quarter. Bacterial infections spreading in rainy season.", kn: "ಹೆಮರಾಜಿಕ್ ಸೆಪ್ಟಿಸೀಮಿಯಾ ಮತ್ತು ಬ್ಲಾಕ್ ಕ್ವಾರ್ಟರ್. ಮಳೆಗಾಲದಲ್ಲಿ ಹರಡುವ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸೋಂಕು.", hi: "हेमोरेजिक सेप्टिसीमिया और ब्लैक क्वार्टर। बरसात में फैलने वाला जीवाणु संक्रमण।" },
    bruc: { en: "Brucellosis. Spreads to humans. Causes abortion. Only female calves between 4 to 8 months should be vaccinated.", kn: "ಬ್ರುಸೆಲೋಸಿಸ್. ಮಾನವರಿಗೆ ಹರಡುತ್ತದೆ. ಗರ್ಭಪಾತ ಉಂಟುಮಾಡುತ್ತದೆ. 4 ರಿಂದ 8 ತಿಂಗಳ ಹೆಣ್ಣು ಕರುಗಳಿಗೆ ಮಾತ್ರ ಲಸಿಕೆ ನೀಡಬೇಕು.", hi: "ब्रुसेलोसिस। मनुष्यों में फैलता है। गर्भपात का कारण बनता है। केवल 4 से 8 महीने की मादा बछड़ों को टीका लगाया जाना चाहिए।" },
    lsd: { en: "Lumpy Skin Disease. Spreads by biting insects. Causes firm lumps on skin and fever.", kn: "ಲಂಪಿ ಸ್ಕಿನ್ ರೋಗ. ಕಡಿಯುವ ಕೀಟಗಳಿಂದ ಹರಡುತ್ತದೆ. ಚರ್ಮದ ಮೇಲೆ ಗಡಸು ಗಂಟುಗಳು ಮತ್ತು ಜ್ವರ.", hi: "लंपी स्किन रोग। काटने वाले कीड़ों से फैलता है। त्वचा पर सख्त गांठें और बुखार।" },
    ppr: { en: "Peste des Petits Ruminants. Affects goats and sheep. Causes high fever and mouth sores.", kn: "ಪಿಪಿಆರ್. ಮೇಕೆ ಮತ್ತು ಕುರಿಗಳಿಗೆ ಸೋಂಕು. ತೀವ್ರ ಜ್ವರ ಮತ್ತು ಬಾಯಿ ಹುಣ್ಣು.", hi: "पीपीआर। बकरियों और भेड़ों को प्रभावित करता है। तेज बुखार और मुंह के छाले।" },
    anthrax: { en: "Anthrax. Serious soil borne disease. Causes sudden death and bleeding. Can spread to humans.", kn: "ಆಂಥ್ರಾಕ್ಸ್. ಮಣ್ಣಿನಿಂದ ಹರಡುವ ಗಂಭೀರ ಕಾಯಿಲೆ. ಹಠಾತ್ ಸಾವು ಮತ್ತು ರಕ್ತಸ್ರಾವ.", hi: "एंथ्रेक्स। मिट्टी से फैलने वाली गंभीर बीमारी। अचानक मौत और खून बहना।" },
    et: { en: "Enterotoxaemia. Caused by bacteria in gut. Causes sudden death.", kn: "ಎಂಟರೊಟಾಕ್ಸಿಮಿಯಾ. ಕರುಳಿನಲ್ಲಿನ ಬ್ಯಾಕ್ಟೀರಿಯಾದಿಂದ ಉಂಟಾಗುತ್ತದೆ. ಹಠಾತ್ ಸಾವು.", hi: "एंटरोटोक्सेमिया। आंत में बैक्टीरिया के कारण होता है। अचानक मौत।" }
};

const careTexts = {
    before: {
        en_html: "<li><strong>Deworming:</strong> Done 1-2 weeks ago.</li><li><strong>Water:</strong> Give plenty of clean water.</li><li><strong>Health:</strong> Do NOT vaccinate if sick.</li><li><strong>Food:</strong> Feed normally.</li>",
        kn_html: "<li><strong>ಜಂತುನಾಶಕ:</strong> 1-2 ವಾರಗಳ ಹಿಂದೆ ಮಾಡಿಸಿ.</li><li><strong>ನೀರು:</strong> ಸ್ವಚ್ಛ ನೀರು ಕೊಡಿ.</li><li><strong>ಆರೋಗ್ಯ:</strong> ಅಸ್ವಸ್ಥವಾಗಿದ್ದರೆ ಲಸಿಕೆ ಹಾಕಬೇಡಿ.</li><li><strong>ಆಹಾರ:</strong> ಸಾಮಾನ್ಯವಾಗಿ ಆಹಾರ ನೀಡಿ.</li>",
        hi_html: "<li><strong>कृमिनाशन:</strong> 1-2 सप्ताह पहले करें।</li><li><strong>पानी:</strong> साफ पानी दें।</li><li><strong>स्वास्थ्य:</strong> बीमार होने पर टीका न लगवाएं।</li><li><strong>भोजन:</strong> सामान्य भोजन दें।</li>"
    },
    after: {
        en_html: "<li><strong>Observe:</strong> Watch for 30 mins.</li><li><strong>Rest:</strong> Cool, shaded area.</li><li><strong>Water:</strong> Keep available.</li><li><strong>Food:</strong> Soft food first day.</li><li><strong>No Wash:</strong> No bathing for 24 hrs.</li>",
        kn_html: "<li><strong>ಗಮನಿಸಿ:</strong> 30 ನಿಮಿಷ ಗಮನಿಸಿ.</li><li><strong>ವಿಶ್ರಾಂತಿ:</strong> ತಂಪಾದ ನೆರಳಿನಲ್ಲಿ.</li><li><strong>ನೀರು:</strong> ಯಾವಾಗಲೂ ಇರಲಿ.</li><li><strong>ಆಹಾರ:</strong> ಮೊದಲ ದಿನ ಮೃದು ಆಹಾರ.</li><li><strong>ಸ್ನಾನ ಬೇಡ:</strong> 24 ಗಂಟೆ ಸ್ನಾನ ಮಾಡಿಸಬೇಡಿ.</li>",
        hi_html: "<li><strong>निगरानी:</strong> 30 मिनट देखें।</li><li><strong>आराम:</strong> ठंडी छाया में।</li><li><strong>पानी:</strong> उपलब्ध रखें।</li><li><strong>भोजन:</strong> पहले दिन नरम भोजन।</li><li><strong>न नहलाएं:</strong> 24 घंटे तक न नहलाएं।</li>"
    }
};

// FIX: Unlock Mobile Audio Engine
function unlockAudioOnMobile() {
    if ('speechSynthesis' in window) {
        let emptyUtterance = new SpeechSynthesisUtterance('');
        emptyUtterance.volume = 0;
        window.speechSynthesis.speak(emptyUtterance);
    }
}

function playGlobalVoice(diseaseKey) {
    let lang = window.currentLang || localStorage.getItem("appLang") || "en";
    speakText(voiceTexts[diseaseKey][lang], lang);
}

function speakInstructions(type) {
    let lang = window.currentLang || localStorage.getItem("appLang") || "en";
    let textToSpeak = "";
    if(type === 'before') textToSpeak = "Please ensure deworming is done. Give clean water. Do not vaccinate if sick.";
    if(type === 'after') textToSpeak = "Watch for 30 minutes. Let it rest. No bathing for 24 hours.";
    
    // Fallback to local language text if available
    if(lang === 'hi' && type === 'before') textToSpeak = "कृमिनाशन सुनिश्चित करें। साफ पानी दें। बीमार होने पर टीका न लगवाएं।";
    if(lang === 'kn' && type === 'before') textToSpeak = "ಜಂತುನಾಶಕ ಮಾಡಿಸಿ. ಸ್ವಚ್ಛ ನೀರು ಕೊಡಿ. ಅಸ್ವಸ್ಥವಾಗಿದ್ದರೆ ಲಸಿಕೆ ಹಾಕಬೇಡಿ.";
    
    speakText(textToSpeak, lang);
}

function speakText(text, lang) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        let speech = new SpeechSynthesisUtterance(text);
        speech.lang = lang === "kn" ? "kn-IN" : (lang === "hi" ? "hi-IN" : "en-US");
        speech.rate = 0.85;
        speech.volume = 1.0; // Force max volume
        window.speechSynthesis.speak(speech);
    } else {
        alert("Voice not supported on this device.");
    }
}