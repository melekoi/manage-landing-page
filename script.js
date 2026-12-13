
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("active");
});

const testimonialCards = document.querySelectorAll(".testimonial-card");
const testimonialList = document.querySelector(".testimonial-list");

const dotsContainer = document.createElement("div");
dotsContainer.classList.add("slider-dots");

testimonialList.after(dotsContainer);


testimonialCards.forEach(function(card, index) {

    const dot = document.createElement("button");
    dot.classList.add("dot");

    dot.addEventListener("click", function() {
        showTestimonial(index);
    });

    dotsContainer.appendChild(dot);

});


function showTestimonial(index) {

    testimonialCards.forEach(function(card) {
        card.style.display = "none";
    });

    testimonialCards[index].style.display = "block";

    const dots = document.querySelectorAll(".dot");

    dots.forEach(function(dot) {
        dot.classList.remove("active");
    });

    dots[index].classList.add("active");
}


function checkScreenSize() {

    if (window.innerWidth <= 768) {
        showTestimonial(0);
    } else {
        testimonialCards.forEach(function(card) {
            card.style.display = "";
        });
    }

}

window.addEventListener("resize", checkScreenSize);

checkScreenSize();
