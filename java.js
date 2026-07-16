const menu = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-menu");

menu.onclick = function () {

    nav.classList.toggle("active");

    if(nav.classList.contains("active")){
        menu.innerHTML = "✕";
    }else{
        menu.innerHTML = "☰";
    }

}


const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        item.classList.toggle("active");

    });

});



let images = [

"images/001.jpg",

"images/02.jpg",

"images/03.jpg",

"images/04.jpg",

"images/01.jpg",


];


let currentImage = 0;



function nextImage(){

    currentImage++;


    if(currentImage >= images.length){

        currentImage = 0;

    }


    document.getElementById("slider-image").src = images[currentImage];

}





function prevImage(){

    currentImage--;


    if(currentImage < 0){

        currentImage = images.length - 1;

    }


    document.getElementById("slider-image").src = images[currentImage];

}