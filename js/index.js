let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("section1-slideshow-slides");
    let dots = document.getElementsByClassName("dot");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    for (let i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active-dot", "");
    }

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active-dot";

    setTimeout(showSlides, 2000);
}

showSlides();

window.addEventListener("load", function() {
    document.querySelector("#home").scrollIntoView();
});