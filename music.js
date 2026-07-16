// ===============================
// Background Music
// ===============================

const bgMusic = document.getElementById("bgMusic");

if (bgMusic) {

    bgMusic.volume = 0.5;

    // Try to autoplay
    bgMusic.play().catch(() => {

        // Browser blocks autoplay until user interacts
        document.addEventListener(
            "click",
            () => {
                bgMusic.play();
            },
            { once: true }
        );

    });

}