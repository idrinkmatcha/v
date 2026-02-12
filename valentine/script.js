const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");
const counter = document.getElementById("counter");

// ===============================
// ⏳ HITUNG HARI SEJAK JADIAN
// GANTI tanggal di bawah
// Format: YYYY-MM-DD
// ===============================
const startDate = new Date("2024-010-15");

function updateCounter() {
    const now = new Date();
    const diffTime = now - startDate;
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    counter.innerHTML = `Sudah ${days} hari yang telah kita lewati bersama`;
}

updateCounter();

// Tombol NO kabur
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});
const musicBtn = document.getElementById("playMusicBtn");
const music = document.getElementById("bgMusic");

musicBtn.addEventListener("click", (e) => {
    e.preventDefault(); // mencegah action default
    music.play();        // mulai musik
    musicBtn.style.display = "none"; // sembunyikan tombol setelah klik
});
// Klik YES
yesBtn.addEventListener("click", () => {
    message.innerHTML = "<div class='success'>YAYYY, I Love You More Every Day ❤️ Thanks, Paim for staying with me, and I’m sorry if I’ve ever hurt you</div>";
    startHearts();
});

// Animasi hati
function startHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300);
}