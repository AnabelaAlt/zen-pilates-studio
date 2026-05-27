const images = [
    "assets/images/pilates1.jpg",
    "assets/images/pilates2.jpg",
    "assets/images/pilates3.jpg"
];

let currentImage = 0;

const sliderImage = document.getElementById("slider-image");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

function updateSlider(){
    sliderImage.src = images[currentImage];
}

nextBtn.addEventListener("click", function(){

    currentImage++;

    if(currentImage >= images.length){
        currentImage = 0;
    }

    updateSlider();

});

prevBtn.addEventListener("click", function(){

    currentImage--;

    if(currentImage < 0){
        currentImage = images.length - 1;
    }

    updateSlider();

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