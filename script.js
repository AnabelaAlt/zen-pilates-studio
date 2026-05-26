 const images = [
    "assets/images/Pilates1.jpg",
    "assets/images/Pilates2.jpg",
    "assets/images/Pilates3.jpg"
];

let currentImage = 0;

const sliderImage = document.getElementById("slider-image");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

nextBtn.addEventListener("click", () => {

    currentImage++;

    if(currentImage >= images.length){
        currentImage = 0;
    }

    sliderImage.src = images[currentImage];

});

prevBtn.addEventListener("click", () => {

    currentImage--;

    if(currentImage < 0){
        currentImage = images.length - 1;
    }

    sliderImage.src = images[currentImage];

});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});