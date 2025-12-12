let slideIndex = 1;
showSlide(slideIndex);

// next/prev
function changeSlide(n) {
    showSlide(slideIndex += n);
}

// dot click
function currentSlide(n) {
    showSlide(slideIndex = n);
}

function showSlide(n) {
    let slides = document.querySelectorAll(".slide");
    let dots = document.querySelectorAll(".dots span");

    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;

    slides.forEach(slide => slide.style.display = "none");
    dots.forEach(dot => dot.classList.remove("active"));

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].classList.add("active");
}

// Auto-slide every 5 seconds
setInterval(() => {
    changeSlide(1);
}, 5000);