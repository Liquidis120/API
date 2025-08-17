const resultContainer = document.querySelector("#result-container");
const loadingSpinner = document.querySelector("#loading-spinner");

export function displayVerse (data) {
    resultContainer.innerHTML = `
        <div class="verse-card">
            <h5 class="fw-bold">${data.reference}</h5>
            <small>${data.text}</small>
        </div>`
}