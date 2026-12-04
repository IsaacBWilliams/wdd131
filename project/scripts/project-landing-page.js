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

// The Form and pug count
const reviewForm = document.querySelector(".wf1");
const thankYouMessage = document.querySelector("#thank-you-message");

let numPugs = Number(window.localStorage.getItem("numPugs-ls")) || 0;
let peopleList = JSON.parse(window.localStorage.getItem("peopleList-ls")) || [];
const pugCountText = document.querySelector("#pug-amount-text");
const numPugsDropDown = document.querySelector("#proAmount");
const pugPeopleText = document.querySelector("#pug-people-text");


if (reviewForm && thankYouMessage && pugCountText && pugPeopleText){
    reviewForm.addEventListener("submit", function(event) {
        event.preventDefault();
        
        reviewForm.hidden = true;
        thankYouMessage.hidden = false;
        
        numPugs += Number(numPugsDropDown.value);
        const selectedCheckboxes = document.querySelectorAll('input[name="pugFor"]:checked');
        const selectedPeople = Array.from(selectedCheckboxes).map((checkbox) => checkbox.value);
        peopleList.push(...selectedPeople);
        localStorage.setItem("numPugs-ls", numPugs);
        localStorage.setItem("peopleList-ls", JSON.stringify(peopleList));

        displayPugCount();
    });


    function displayPugCount(){
        
            // if no pugs have been bought give this message
            if(!numPugs){
                pugCountText.innerHTML = `<b>You havn't bought a pug yet. :(</b>`;
            }
            // if 1 pug has been bought give this message
            else if(numPugs === 1){
                pugCountText.innerHTML = `<b>You bought ${numPugs} pug!</b>`;
            }
            // if more than 1 pug has been bought give this message
            else{
                pugCountText.innerHTML = `<b>You bought ${numPugs} pugs!</b>`;
            }

            // The People
            if (!numPugs) {
                pugPeopleText.textContent = ``;
            }
            else if (peopleList.length === 0 && numPugs === 1){
                pugPeopleText.textContent = `We are not sure who you bought the pug for?`;

            }
            else if (peopleList.length === 0 && numPugs > 1){
                pugPeopleText.textContent = `We are not sure who you bought the pugs for?`;

            }
            else{
                pugPeopleText.textContent = `You have bought a pug for: ${peopleList.join(", ")}!`;
            }
    }

    displayPugCount();
}


