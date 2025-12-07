// Password & Terms Elements
const passwordScreen = document.getElementById('passwordScreen');
const termsScreen = document.getElementById('termsScreen');
const mainApp = document.getElementById('mainApp');
const passwordInput = document.getElementById('passwordInput');
const loginBtn = document.getElementById('loginBtn');
const errorMsg = document.getElementById('errorMsg');
const agreeBtn = document.getElementById('agreeBtn');
const APP_PASSWORD = "949812";

// Password Logic
loginBtn.addEventListener('click', () => {
    if(passwordInput.value === APP_PASSWORD){
        passwordScreen.style.display = 'none';
        termsScreen.style.display = 'flex';
    } else {
        errorMsg.textContent = "Incorrect Password. Please try again.";
        passwordInput.value = "";
    }
});

// Agree Button
agreeBtn.addEventListener('click', () => {
    termsScreen.style.display = 'none';
    mainApp.style.display = 'block';
});

// ---- Existing App JS ----
const imageUpload = document.getElementById('imageUpload');
const preview = document.getElementById('preview');
const predictBtn = document.getElementById('predictBtn');
const nextCandleElem = document.getElementById('nextCandle');
const confidenceElem = document.getElementById('confidence');
const historyList = document.getElementById('historyList');
const modal = document.getElementById('warningModal');
const closeModal = document.getElementById('closeModal');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

const uploadSection = document.getElementById('uploadSection');
const predictionSection = document.getElementById('predictionSection');
const backBtn = document.getElementById('backBtn');

let lastCandleDirection = null;

// Tab Switching
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        tabContents.forEach(tab => tab.classList.remove('active'));
        document.getElementById(btn.dataset.tab).classList.add('active');
    });
});

// Image Upload
imageUpload.addEventListener('change', function(e){
    const file = e.target.files[0];
    if(file){
        const reader = new FileReader();
        reader.onload = function(e){
            preview.src = e.target.result;
            lastCandleDirection = Math.random() > 0.5 ? "UP" : "DOWN";
        }
        reader.readAsDataURL(file);
    }
});

// Predict Button
predictBtn.addEventListener('click', function(){
    if(!preview.src){
        alert("Please upload an image first!");
        return;
    }

    // 50% accuracy
    const shouldBeCorrect = Math.random() > 0.5;
    let prediction;
    let confidence;

    if(shouldBeCorrect){
        prediction = lastCandleDirection;
        confidence = Math.floor(Math.random() * 21) + 70; // 70-90%
    } else {
        prediction = lastCandleDirection === "UP" ? "DOWN" : "UP";
        confidence = Math.floor(Math.random() * 21) + 50; // 50-70%
    }

    // Update prediction section
    nextCandleElem.textContent = prediction === "UP" ? "🔺 UP" : "🔻 DOWN";
    nextCandleElem.style.color = prediction === "UP" ? "#00d084" : "#ff6b6b";

    confidenceElem.textContent = confidence + "%";
    confidenceElem.style.color = confidence >= 85 ? "#00d084" : "#e1b12c";

    // Add to history
    const li = document.createElement('li');
    li.textContent = `Prediction: ${prediction} | Confidence: ${confidence}% | ${shouldBeCorrect ? "✔ Correct" : "✖ Wrong"}`;
    li.style.color = shouldBeCorrect ? "#00d084" : "#ff6b6b";
    historyList.prepend(li);

    // Show warning if confidence < 85%
    if(confidence < 85){
        modal.style.display = "block";
    }

    // Switch sections
    uploadSection.style.display = "none";
    predictionSection.style.display = "block";

    // Simulate next candle
    lastCandleDirection = Math.random() > 0.5 ? "UP" : "DOWN";
});

// Back to upload
backBtn.addEventListener('click', () => {
    predictionSection.style.display = "none";
    uploadSection.style.display = "block";
});

// Modal close
closeModal.onclick = () => modal.style.display = "none";
window.onclick = (event) => {
    if(event.target === modal) modal.style.display = "none";
};