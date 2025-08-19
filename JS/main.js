import { showError } from "./UI";
import { fetchVerse } from "./API";
import { displayVerse } from "./UI";
let form = document.querySelector("#bible-form");
let verseInput = document.querySelector("#verse-input");

form.addEventListener("submit", (e)=> {
    e.preventDefault();
});

    try {
        const inputVerse = verseInput.Value.trim();
        if(!inputVerse){
            showError("Kindly provide a reference")
            return;
        }
        // loadSpinner(true)
        const data = await fetchVerse(inputVerse);
        displayVerse(data)
    } catch (error) {
        console.error(error)
        showError("An unexpected error occurred.");
    }