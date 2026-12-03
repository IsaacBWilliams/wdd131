// Get the date and last modified
document.getElementById("lastModified").textContent = document.lastModified;

const currentYear = new Date().getFullYear();
document.getElementById("currentyear").textContent = currentYear;

// The Hamburger Button Nav
const hamButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

hamButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
    hamButton.classList.toggle("open");
})

// The Form
const reviewForm = document.querySelector(".wf1");
const thankYouMessage = document.querySelector("#thank-you-message");

if (reviewForm && thankYouMessage){
    reviewForm.addEventListener("submit", function(event) {
        event.preventDefault();
    
        reviewForm.hidden = true;
        thankYouMessage.hidden = false;
    });
}