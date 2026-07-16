const heart = document.getElementById("heart");


// ===============================
// Double Tap Heart
// ===============================

if (heart) {

    let lastTap = 0;

    heart.addEventListener("click", function () {

        const currentTime = new Date().getTime();
        const tapLength = currentTime - lastTap;

        if (tapLength < 500 && tapLength > 0) {

            heart.style.transform = "rotate(-45deg) scale(1.4)";
            heart.style.transition = "0.3s";

            setTimeout(() => {
                window.location.href = "birthday.html";
            }, 500);

        }

        lastTap = currentTime;

    });

}



// ===============================
// Background Music Play / Pause
// ===============================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (music && musicBtn) {

    musicBtn.addEventListener("click", function () {

        if (music.paused) {

            music.play();
            musicBtn.innerHTML = "🔊 Music Playing";

        } else {

            music.pause();
            musicBtn.innerHTML = "🎵 Play Music";

        }

    });

}