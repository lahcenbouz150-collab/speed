const startBtn = document.getElementById("startBtn");
const progressBar = document.getElementById("progressBar");
const downloadSpeedEl = document.getElementById("downloadSpeed");
const uploadSpeedEl = document.getElementById("uploadSpeed");
const pingEl = document.getElementById("ping");

startBtn.addEventListener("click", () => {
    progressBar.style.width = "0%";
    progressBar.textContent = "0%";
    
    // محاكاة القياس
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 10; // زيادة عشوائية لزيادة الواقعية
        if (progress >= 100) progress = 100;
        progressBar.style.width = progress + "%";
        progressBar.textContent = Math.floor(progress) + "%";

        if (progress >= 100) {
            clearInterval(interval);
            // عرض نتائج عشوائية (يمكن لاحقاً ربطها بقياس حقيقي)
            downloadSpeedEl.textContent = (Math.random()*90+10).toFixed(2);
            uploadSpeedEl.textContent = (Math.random()*40+5).toFixed(2);
            pingEl.textContent = Math.floor(Math.random()*100+10);
        }
    }, 300);
});