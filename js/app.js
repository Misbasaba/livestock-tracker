const uiText = {
    en: { logo: "Livestock Tracker", welcome: "Welcome", enterId: "Enter your Gmail or Phone", continue: "Continue", otp: "Enter OTP", verify: "Verify & Login", setupFarm: "Setup your farm", selectLang: "Select Language", finish: "Finish Setup", enableNotif: "Enable Alerts", dashboard: "Dashboard", myAnimals: "My Animals", upcoming: "Upcoming Vaccinations", manageAnimals: "Manage Animals", saveAnimal: "+ Save & Calculate Schedule", finances: "Farm Finances", balance: "Total Balance", addTrans: "Add Transaction", records: "Health Records", saveRecord: "Save Record", more: "More Settings", diseaseCenter: "Disease Center", careGuide: "Pre/Post Care Guide", backup: "Backup Data", logout: "Logout & Delete", careTitle: "Care Instructions", beforeVac: "Before Vaccination", afterVac: "After Vaccination", navHome: "Home", navAnimals: "Animals", navFinance: "Finance", navRecords: "Records", navMore: "More" },
    kn: { logo: "ಜಾನುವಾರು ಟ್ರ್ಯಾಕರ್", welcome: "ಸ್ವಾಗತ", enterId: "ನಿಮ್ಮ Gmail ಅಥವಾ ಫೋನ್ ನಮೂದಿಸಿ", continue: "ಮುಂದುವರಿಸಿ", otp: "OTP ನಮೂದಿಸಿ", verify: "ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಲಾಗಿನ್ ಆಗಿ", setupFarm: "ನಿಮ್ಮ ಫಾರ್ಮ್ ಸೆಟಪ್ ಮಾಡಿ", selectLang: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ", finish: "ಸೆಟಪ್ ಪೂರ್ಣಗೊಳಿಸಿ", enableNotif: "ಅಲರ್ಟ್ಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ", dashboard: "ಡ್ಯಾಶ್ಬೋರ್ಡ್", myAnimals: "ನನ್ನ ಜಾನುವಾರುಗಳು", upcoming: "ಮುಂಬರುವ ಲಸಿಕೆಗಳು", manageAnimals: "ಜಾನುವಾರು ನಿರ್ವಹಣೆ", saveAnimal: "+ ಉಳಿಸಿ ಮತ್ತು ವೇಳಾಪಟ್ಟಿ ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ", finances: "ಫಾರ್ಮ್ ಹಣಕಾಸು", balance: "ಒಟ್ಟು ಬಾಕಿ", addTrans: "ವಹಿವಾಟು ಸೇರಿಸಿ", records: "ಆರೋಗ್ಯ ದಾಖಲೆಗಳು", saveRecord: "ದಾಖಲೆ ಉಳಿಸಿ", more: "ಇತರೆ ಸೆಟ್ಟಿಂಗ್ಗಳು", diseaseCenter: "ರೋಗ ಕೇಂದ್ರ", careGuide: "ಲಸಿಕೆ ಪೂರ್ವ/ನಂತರದ ಆರೈಕೆ", backup: "ಡೇಟಾ ಬ್ಯಾಕಪ್", logout: "ಲಾಗ್ ಔಟ್ ಮತ್ತು ಅಳಿಸಿ", careTitle: "ಆರೈಕೆ ಸೂಚನೆಗಳು", beforeVac: "ಲಸಿಕೆ ಹಾಕುವ ಮೊದಲು", afterVac: "ಲಸಿಕೆ ಹಾಕಿದ ನಂತರ", navHome: "ಮುಖಪುಟ", navAnimals: "ಜಾನುವಾರು", navFinance: "ಹಣಕಾಸು", navRecords: "ದಾಖಲೆಗಳು", navMore: "ಇತರೆ" },
    hi: { logo: "पशुधन ट्रैकर", welcome: "स्वागत है", enterId: "अपना Gmail या फोन दर्ज करें", continue: "जारी रखें", otp: "OTP दर्ज करें", verify: "सत्यापित करें और लॉगिन करें", setupFarm: "अपना फार्म सेटअप करें", selectLang: "भाषा चुनें", finish: "सेटअप पूरा करें", enableNotif: "अलर्ट सक्षम करें", dashboard: "डैशबोर्ड", myAnimals: "मेरे जानवर", upcoming: "आने वाले टीके", manageAnimals: "जानवरों का प्रबंधन", saveAnimal: "+ सहेजें और शेड्यूल की गणना करें", finances: "खेत का वित्त", balance: "कुल शेष", addTrans: "लेनदेन जोड़ें", records: "स्वास्थ्य रिकॉर्ड", saveRecord: "रिकॉर्ड सहेजें", more: "अधिक सेटिंग्स", diseaseCenter: "रोग केंद्र", careGuide: "टीकाकरण से पहले/बाद की देखभाल", backup: "डेटा बैकअप", logout: "लॉगआउट और हटाएं", careTitle: "देखभाल निर्देश", beforeVac: "टीकाकरण से पहले", afterVac: "टीकाकरण के बाद", navHome: "होम", navAnimals: "जानवर", navFinance: "वित्त", navRecords: "रिकॉर्ड", navMore: "अधिक" }
};

window.onload = function() {
    // FIX: Hide notification button permanently if clicked before
    if(localStorage.getItem("alertsEnabled") === "true") {
        if(document.getElementById("enable-notif-btn")) {
            document.getElementById("enable-notif-btn").style.display = "none";
        }
    }

    let savedFarmName = localStorage.getItem("farmName");
    let isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true" && savedFarmName) { showMainApp(savedFarmName); }
    else if (isLoggedIn === "true") {
        document.getElementById("step-identity").classList.add("hidden");
        document.getElementById("step-password").classList.add("hidden");
        document.getElementById("step-farm").classList.remove("hidden");
    }
};

function applyLanguage(lang) {
    window.currentLang = lang;
    localStorage.setItem("appLang", lang);
    let t = uiText[lang];

    if(document.getElementById("txt_logo_title")) document.getElementById("txt_logo_title").innerText = t.logo;
    if(document.getElementById("txt_welcome")) document.getElementById("txt_welcome").innerText = t.welcome;
    if(document.getElementById("txt_enter_id")) document.getElementById("txt_enter_id").innerText = t.enterId;
    if(document.getElementById("btn_continue1")) document.getElementById("btn_continue1").innerText = t.continue;
    if(document.getElementById("txt_enter_otp")) document.getElementById("txt_enter_otp").innerText = t.otp;
    if(document.getElementById("btn_verify")) document.getElementById("btn_verify").innerText = t.verify;
    if(document.getElementById("txt_setup_farm")) document.getElementById("txt_setup_farm").innerText = t.setupFarm;
    if(document.getElementById("btn_continue2")) document.getElementById("btn_continue2").innerText = t.continue;
    if(document.getElementById("txt_select_lang")) document.getElementById("txt_select_lang").innerText = t.selectLang;
    if(document.getElementById("btn_finish")) document.getElementById("btn_finish").innerText = t.finish;
    if(document.getElementById("txt_enable_notif")) document.getElementById("txt_enable_notif").innerText = t.enableNotif;
    if(document.getElementById("txt_dashboard")) document.getElementById("txt_dashboard").innerText = t.dashboard;
    if(document.getElementById("txt_animal_list_title")) document.getElementById("txt_animal_list_title").innerText = t.myAnimals;
    if(document.getElementById("txt_upcoming_vaccines")) document.getElementById("txt_upcoming_vaccines").innerText = t.upcoming;
    if(document.getElementById("txt_manage_animals")) document.getElementById("txt_manage_animals").innerText = t.manageAnimals;
    if(document.getElementById("btn_save_animal")) document.getElementById("btn_save_animal").innerText = t.saveAnimal;
    if(document.getElementById("txt_finances")) document.getElementById("txt_finances").innerText = t.finances;
    if(document.getElementById("txt_total_balance")) document.getElementById("txt_total_balance").innerText = t.balance;
    if(document.getElementById("btn_add_trans")) document.getElementById("btn_add_trans").innerText = t.addTrans;
    if(document.getElementById("txt_records")) document.getElementById("txt_records").innerText = t.records;
    if(document.getElementById("btn_save_record")) document.getElementById("btn_save_record").innerText = t.saveRecord;
    if(document.getElementById("txt_more")) document.getElementById("txt_more").innerText = t.more;
    if(document.getElementById("txt_disease_center")) document.getElementById("txt_disease_center").innerText = t.diseaseCenter;
    if(document.getElementById("txt_care_guide")) document.getElementById("txt_care_guide").innerText = t.careGuide;
    if(document.getElementById("txt_backup")) document.getElementById("txt_backup").innerText = t.backup;
    if(document.getElementById("txt_logout")) document.getElementById("txt_logout").innerText = t.logout;
    if(document.getElementById("txt_care_title")) document.getElementById("txt_care_title").innerText = t.careTitle;
    if(document.getElementById("txt_before_vac")) document.getElementById("txt_before_vac").innerText = t.beforeVac;
    if(document.getElementById("txt_after_vac")) document.getElementById("txt_after_vac").innerText = t.afterVac;
    if(document.getElementById("txt_disease_title")) document.getElementById("txt_disease_title").innerText = t.diseaseCenter;
    if(document.getElementById("nav_txt_home")) document.getElementById("nav_txt_home").innerText = t.navHome;
    if(document.getElementById("nav_txt_animals")) document.getElementById("nav_txt_animals").innerText = t.navAnimals;
    if(document.getElementById("nav_txt_finance")) document.getElementById("nav_txt_finance").innerText = t.navFinance;
    if(document.getElementById("nav_txt_records")) document.getElementById("nav_txt_records").innerText = t.navRecords;
    if(document.getElementById("nav_txt_more")) document.getElementById("nav_txt_more").innerText = t.navMore;

    refreshAllData();
    renderDiseases();
}

let generatedOTP = "";
function proceedToPassword() {
    let id = document.getElementById("login-id").value;
    if (!id) return alert("Please enter your Gmail or Phone.");
    localStorage.setItem("userLoginId", id);
    generatedOTP = Math.floor(1000 + Math.random() * 9000).toString();
    alert("SIMULATED OTP SENT!\n\nYour OTP is: " + generatedOTP);
    document.getElementById("otp-message").innerText = "OTP sent to " + id;
    document.getElementById("step-identity").classList.add("hidden");
    document.getElementById("step-password").classList.remove("hidden");
}
function verifyLogin() {
    if (document.getElementById("login-pass").value === generatedOTP) {
        localStorage.setItem("isLoggedIn", "true");
        document.getElementById("step-password").classList.add("hidden");
        document.getElementById("step-farm").classList.remove("hidden");
    } else { alert("Incorrect OTP! Please try again."); }
}
function proceedToLanguage() {
    let farmName = document.getElementById("setup-farm-name").value;
    if (!farmName) return alert("Please enter a farm name.");
    localStorage.setItem("farmName", farmName);
    document.getElementById("step-farm").classList.add("hidden");
    document.getElementById("step-language").classList.remove("hidden");
}
function finishSetup() {
    let lang = document.getElementById("setup-lang").value;
    applyLanguage(lang);
    showMainApp(localStorage.getItem("farmName"));
}

function showMainApp(farmName) {
    document.getElementById("screen-onboarding").classList.add("hidden");
    document.getElementById("main-app").classList.remove("hidden");
    document.getElementById("display-farm-name").innerText = farmName;
    document.getElementById("user-avatar").innerText = farmName.charAt(0).toUpperCase();
    document.getElementById("settings-farm-name").innerText = farmName;
    document.getElementById("settings-avatar").innerText = farmName.charAt(0).toUpperCase();
    document.getElementById("settings-login-id").innerText = localStorage.getItem("userLoginId") || "user@farm.com";
    
    let hour = new Date().getHours();
    document.getElementById("greeting").innerText = hour < 12 ? "Good morning!" : (hour < 18 ? "Good afternoon!" : "Good evening!");

    refreshAllData();
    renderDiseases(); // Force render diseases here
    
    let savedLang = localStorage.getItem("appLang") || "en";
    applyLanguage(savedLang);
}

function resetApp() { if(confirm("Logout and delete all data?")) { localStorage.clear(); location.reload(); } }
function backupData() {
    let data = { farmName: localStorage.getItem("farmName"), animals: animals, finances: transactions, records: records };
    let dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    let dlAnchorElem = document.createElement('a'); dlAnchorElem.setAttribute("href", dataStr); dlAnchorElem.setAttribute("download", "farm_backup.json"); dlAnchorElem.click();
}

function switchTab(viewId, navId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    if (navId) {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        document.getElementById(navId).classList.add('active');
    }
}

function refreshAllData() {
    renderAnimals(); renderFinances(); populateRecordDropdown(); renderRecords(); renderHomeAlerts();
}

// FIX: Notification Button Memory
function requestNotificationPermission() {
    // Save to memory so it hides permanently
    localStorage.setItem("alertsEnabled", "true");
    document.getElementById("enable-notif-btn").style.display = "none";
    
    if ("Notification" in window) {
        Notification.requestPermission().then((permission) => {
            if (permission === "granted") {
                checkTomorrowAlerts();
            }
        });
    }
}
function checkTomorrowAlerts() {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    let tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
    let tomorrowStr = tomorrow.toISOString().split('T')[0];
    animals.forEach(a => {
        if (a.fmdDateStr === tomorrowStr) {
            new Notification("Vaccination Alert!", { body: `${a.name} needs FMD Booster tomorrow!` });
        }
    });
}

let animals = JSON.parse(localStorage.getItem("farmAnimals")) || [];
function addAnimal() {
    let tag = document.getElementById("animal-tag").value;
    let name = document.getElementById("animal-name").value;
    let breed = document.getElementById("animal-breed").value;
    let ageMonths = parseInt(document.getElementById("animal-age").value);
    let type = document.getElementById("animal-type").value;
    let gender = document.getElementById("animal-gender").value;

    if(!tag || !name || !breed || isNaN(ageMonths)) return alert("Please fill all fields.");

    let schedule = calculateVaccineSchedule(ageMonths, type, gender, breed);

    animals.push({ 
        id: Date.now(), tag, name, breed, ageMonths, type, gender,
        nextFMD: schedule.fmd, nextHS: schedule.hs, nextDeworming: schedule.deworming, nextBruc: schedule.bruc,
        nextLSD: schedule.lsd, nextPPR: schedule.ppr, nextAnthrax: schedule.anthrax, nextET: schedule.et,
        fmdDateStr: schedule.rawFmdDate 
    });
    
    localStorage.setItem("farmAnimals", JSON.stringify(animals));
    document.getElementById("animal-tag").value = ""; document.getElementById("animal-name").value = ""; document.getElementById("animal-breed").value = ""; document.getElementById("animal-age").value = "";
    
    // FIX: Unlock audio on mobile when user interacts
    unlockAudioOnMobile();
    
    refreshAllData(); checkTomorrowAlerts();
}

function calculateVaccineSchedule(age, type, gender, breed) {
    let today = new Date();
    let rawFmdDate = null;
    let fmdMsg = "", hsMsg = "", brucMsg = "", dewMsg = "", lsdMsg = "", pprMsg = "", anthraxMsg = "", etMsg = "";

    let currentYear = today.getFullYear();
    let may15 = new Date(currentYear, 4, 15); 
    if (today > may15) { may15 = new Date(currentYear + 1, 4, 15); }
    let may15Str = may15.toLocaleDateString();

    if (age < 4) {
        let wait = 4 - age; let d = new Date(); d.setMonth(today.getMonth() + wait);
        fmdMsg = `First Dose on: ${d.toLocaleDateString()}`;
    } else if (age >= 4 && age < 5) {
        let d = new Date(); d.setMonth(today.getMonth() + 1); rawFmdDate = d.toISOString().split('T')[0];
        fmdMsg = `Booster on: ${d.toLocaleDateString()}`;
    } else {
        let monthsOverdue = age % 6; let monthsToAdd = 6 - monthsOverdue; let d = new Date(); d.setMonth(today.getMonth() + monthsToAdd); rawFmdDate = d.toISOString().split('T')[0];
        fmdMsg = `Maintenance on: ${d.toLocaleDateString()}`;
    }

    if (age >= 6) { hsMsg = `Due on: ${may15Str}`; anthraxMsg = `Due on: ${may15Str}`; } 
    else { hsMsg = "Not required (Must be 6+ months)"; anthraxMsg = "Not required (Must be 6+ months)"; }

    if (gender === "Female" && age >= 4 && age <= 8) { brucMsg = "URGENT: Due now (Age 4-8 months)"; } 
    else if (gender === "Female" && age < 4) { brucMsg = "Wait until age 4 months"; } 
    else { brucMsg = "Not applicable (Male or over 8 months)"; }

    let dewMonthsToAdd = 3 - (age % 3); if (dewMonthsToAdd === 0) dewMonthsToAdd = 3; let offsetDays = age % 7; 
    let dewDate = new Date(); dewDate.setMonth(today.getMonth() + dewMonthsToAdd); dewDate.setDate(dewDate.getDate() + offsetDays);
    dewMsg = `Next due: ${dewDate.toLocaleDateString()}`;

    if ((type === "Cow" || type === "Buffalo") && age >= 6) { let d = new Date(); d.setMonth(today.getMonth() + 12); lsdMsg = `Annual due: ${d.toLocaleDateString()}`; } 
    else if ((type === "Cow" || type === "Buffalo") && age < 6) { lsdMsg = "Wait until 6 months"; } 
    else { lsdMsg = "Not applicable (Cattle/Buffalo only)"; }

    if ((type === "Goat" || type === "Sheep") && age >= 4) { let d = new Date(); d.setMonth(today.getMonth() + 12); pprMsg = `Annual due: ${d.toLocaleDateString()}`; let d2 = new Date(); d2.setMonth(today.getMonth() + 6); etMsg = `Due in 6 months: ${d2.toLocaleDateString()}`; } 
    else if ((type === "Goat" || type === "Sheep") && age < 4) { pprMsg = "Wait until 4 months"; etMsg = "Wait until 4 months"; } 
    else { pprMsg = "Not applicable (Goat/Sheep only)"; etMsg = "Not applicable (Goat/Sheep only)"; }

    return { fmd: fmdMsg, rawFmdDate: rawFmdDate, hs: hsMsg, deworming: dewMsg, bruc: brucMsg, lsd: lsdMsg, ppr: pprMsg, anthrax: anthraxMsg, et: etMsg };
}

function deleteAnimal(id) {
    if(confirm("Remove this animal?")) {
        animals = animals.filter(a => a.id !== id);
        localStorage.setItem("farmAnimals", JSON.stringify(animals));
        refreshAllData(); checkTomorrowAlerts();
    }
}

function renderAnimals() {
    let container = document.getElementById("animal-list-container");
    if(container) {
        container.innerHTML = animals.length === 0 ? `<p style='color:#666; text-align:center;'>No animals added.</p>` : "";
        animals.forEach(a => {
            container.innerHTML += `
                <div class="list-item" style="flex-direction: column; align-items: flex-start;">
                    <div style="display:flex; justify-content:space-between; width:100%; align-items:center; margin-bottom:10px;">
                        <div><h4 style="font-size:18px;">${a.tag} - ${a.name}</h4><p>${a.gender} • ${a.type} • ${a.breed} • ${a.ageMonths} months</p></div>
                        <i class="fa-solid fa-trash delete-icon" onclick="deleteAnimal(${a.id})"></i>
                    </div>
                    <div style="background:#f0f8ff; padding:10px; border-radius:8px; width:100%; font-size:13px; line-height: 1.6;">
                        <p><i class="fa-solid fa-syringe text-blue"></i> <strong>FMD:</strong> ${a.nextFMD}</p>
                        <p><i class="fa-solid fa-shield-virus text-red"></i> <strong>HS/BQ:</strong> ${a.nextHS}</p>
                        <p><i class="fa-solid fa-triangle-exclamation text-orange"></i> <strong>Brucellosis:</strong> ${a.nextBruc}</p>
                        <p><i class="fa-solid fa-pills text-green"></i> <strong>Deworming:</strong> ${a.nextDeworming}</p>
                        <p><i class="fa-solid fa-bug text-red"></i> <strong>LSD:</strong> ${a.nextLSD}</p>
                        <p><i class="fa-solid fa-virus-slash text-orange"></i> <strong>PPR:</strong> ${a.nextPPR}</p>
                        <p><i class="fa-solid fa-biohazard text-red"></i> <strong>Anthrax:</strong> ${a.nextAnthrax}</p>
                        <p><i class="fa-solid fa-disease text-blue"></i> <strong>ET:</strong> ${a.nextET}</p>
                    </div>
                </div>`;
        });
    }
    let dashContainer = document.getElementById("dashboard-animal-list");
    if(dashContainer) {
        dashContainer.innerHTML = animals.length === 0 ? `<p style='color:#666;'>No animals added.</p>` : "";
        animals.forEach(a => {
            dashContainer.innerHTML += `<div class="list-item" style="border-left-color: var(--green-main);"><div><h4>${a.tag} - ${a.name} (${a.gender})</h4><p>${a.type} • ${a.breed}</p></div></div>`;
        });
    }
}

function renderHomeAlerts() {
    let container = document.getElementById("home-vaccine-alerts");
    if(!container) return;
    container.innerHTML = animals.length === 0 ? `<p style='color:#666;'>No upcoming vaccines.</p>` : "";
    animals.forEach(a => {
        container.innerHTML += `<div class="vaccine-alert"><h4>${a.tag} - ${a.name} (${a.type})</h4><p><i class="fa-solid fa-syringe"></i> ${a.nextFMD}</p><small>Deworming: ${a.nextDeworming}</small></div>`;
    });
}

const diseaseData = [
    { id: 'fmd', title: '1. FMD (Foot & Mouth Disease)', spread: 'Contact, saliva, contaminated water.', symptoms: 'Blisters on mouth/hooves, high fever.' },
    { id: 'hsbq', title: '2. HS & BQ (Septicaemia & Black Quarter)', spread: 'Contaminated water/feed, rainy season.', symptoms: 'Sudden fever, throat swelling, lameness.' },
    { id: 'bruc', title: '3. Brucellosis', spread: 'Contaminated feed. Spreads to humans.', symptoms: 'Abortion in females. Never give to males.' },
    { id: 'lsd', title: '4. LSD (Lumpy Skin Disease)', spread: 'Biting insects (mosquitoes, flies).', symptoms: 'Firm lumps on skin, fever.' },
    { id: 'ppr', title: '5. PPR (Goat Plague)', spread: 'Close contact. Affects sheep/goats.', symptoms: 'High fever, mouth sores, diarrhea.' },
    { id: 'anthrax', title: '6. Anthrax', spread: 'Soil-borne spores, grazing.', symptoms: 'Sudden death, high fever, bleeding.' },
    { id: 'et', title: '7. ET (Enterotoxaemia)', spread: 'Bacteria in gut, diet changes.', symptoms: 'Sudden death, stiffness, convulsions.' }
];

function renderDiseases() {
    let container = document.getElementById("disease-list-container");
    if(container) {
        container.innerHTML = "";
        diseaseData.forEach(d => {
            container.innerHTML += `
                <div class="disease-card">
                    <div class="disease-header">
                        <h3>${d.title}</h3>
                        <button class="play-voice-btn" onclick="playGlobalVoice('${d.id}')"><i class="fa-solid fa-volume-high"></i></button>
                    </div>
                    <div class="disease-details">
                        <p><strong>Spreads:</strong> ${d.spread}</p>
                        <p><strong>Symptoms:</strong> ${d.symptoms}</p>
                    </div>
                </div>
            `;
        });
    }

    // FIX: Ensure instructions load into the HTML lists
    let lang = window.currentLang || "en";
    let beforeList = document.getElementById("list_before");
    let afterList = document.getElementById("list_after");
    if(beforeList && afterList && typeof careTexts !== 'undefined') {
        beforeList.innerHTML = careTexts.before[lang + "_html"];
        afterList.innerHTML = careTexts.after[lang + "_html"];
    }
}

let transactions = JSON.parse(localStorage.getItem("farmFinances")) || [];
function addFinance() {
    let desc = document.getElementById("fin-desc").value; let amount = parseFloat(document.getElementById("fin-amount").value); let type = document.getElementById("fin-type").value;
    if (!desc || isNaN(amount)) return alert("Enter valid description and amount.");
    transactions.push({ id: Date.now(), desc, amount, type });
    localStorage.setItem("farmFinances", JSON.stringify(transactions));
    document.getElementById("fin-desc").value = ""; document.getElementById("fin-amount").value = "";
    renderFinances();
}
function renderFinances() {
    let list = document.getElementById("finance-list"); if(!list) return;
    let totalBalance = 0; list.innerHTML = "";
    transactions.slice().reverse().forEach(t => {
        let sign = t.type === "income" ? "+" : "-"; let color = t.type === "income" ? "green" : "red";
        list.innerHTML += `<div class="list-item" style="border-left-color: ${color};"><div><h4>${t.desc}</h4><p>${t.type.toUpperCase()}</p></div><strong style="color: ${color};">${sign} ₹${t.amount}</strong></div>`;
        if (t.type === "income") totalBalance += t.amount; else totalBalance -= t.amount;
    });
    document.getElementById("total-balance").innerText = `₹${totalBalance.toFixed(2)}`;
}

let records = JSON.parse(localStorage.getItem("farmRecords")) || [];
function populateRecordDropdown() {
    let select = document.getElementById("record-animal-select"); if(!select) return;
    select.innerHTML = "<option value=''>Select Animal</option>";
    animals.forEach(a => { select.innerHTML += `<option value="${a.name}">${a.tag} - ${a.name} (${a.type})</option>`; });
}
function addRecord() {
    let animalName = document.getElementById("record-animal-select").value; let note = document.getElementById("record-note").value;
    if(!animalName || !note) return alert("Select an animal and write a note.");
    records.push({ id: Date.now(), animal: animalName, note: note, date: new Date().toLocaleDateString() });
    localStorage.setItem("farmRecords", JSON.stringify(records));
    document.getElementById("record-note").value = "";
    renderRecords();
}
function renderRecords() {
    let list = document.getElementById("records-list"); if(!list) return;
    list.innerHTML = "";
    records.slice().reverse().forEach(r => { list.innerHTML += `<div class="list-item" style="border-left-color: #fbc02d;"><div><h4>${r.animal}</h4><p>${r.note} (${r.date})</p></div></div>`; });
}