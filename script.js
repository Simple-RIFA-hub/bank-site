const openMenuButton = document.getElementById("open-btn");
const mobileMenu = document.getElementById("mobile-menu");
const faSolid = document.querySelector(".fa-solid");
const links = document.querySelectorAll("#hlinks a");

openMenuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");

    faSolid.classList.toggle("fa-bars");
    faSolid.classList.toggle("fa-xmark");
});
links.forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        faSolid.classList.add("fa-bars");
        faSolid.classList.remove("fa-xmark");
    });
});


//testimonials
const userPics = document.querySelectorAll(".user-pic");
const userTexts = document.querySelectorAll(".user-text");

function showReview(event) {
    for (let userPic of userPics) {
        userPic.classList.remove("active-pic");
    }

    for (let userText of userTexts) {
        userText.classList.remove("active-text");
    }
    let i = Array.from(userPics).indexOf(event.target)
    userPics[i].classList.add("active-pic")
    userTexts[i].classList.add("active-text")
}

const toggleBtn = document.getElementById("toggleBtn");
const card1Front = document.getElementById("card_1-front");
const card1Back = document.getElementById("card_1-back");

const card2Front = document.getElementById("card_2-front");
const card2Back = document.getElementById("card_2-back");

const card3Front = document.getElementById("card_3-front");
const card3Back = document.getElementById("card_3-back");

toggleBtn.addEventListener("change",()=>{
    card1Front.classList.toggle("-rotate-y-180");
    card1Back.classList.toggle("rotate-y-180");

    card2Front.classList.toggle("-rotate-y-180");
    card2Back.classList.toggle("rotate-y-180");

    card3Front.classList.toggle("-rotate-y-180");
    card3Back.classList.toggle("rotate-y-180");
})