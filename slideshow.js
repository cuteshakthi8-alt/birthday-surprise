// ===============================
// Photo Slideshow
// ===============================

const slides = document.querySelectorAll(".photo-card");

let currentSlide = 0;

function showSlide(index) {

    slides.forEach((slide) => {
        slide.style.display = "none";
    });

    slides[index].style.display = "block";

}

if (slides.length > 0) {

    showSlide(currentSlide);

    setInterval(() => {

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);

    }, 3000);

}