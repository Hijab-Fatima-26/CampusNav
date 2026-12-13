
// Getting the search bar, cards and filter buttons
let searchInput = document.getElementById("searchInput");


//grabs list matching elements: .queryselectorAll
let cards = document.querySelectorAll(".card");
let buttons = document.querySelectorAll(".filter-btn");
let selectedCategory = "All";


// Function to search and filter the cards
function filterCards() {
    //checks regardless of alphabet case handling
    // .includes() used to check T /F
    let searchText = searchInput.value.toLowerCase();
    cards.forEach(function(card) {
        let cardText = card.textContent.toLowerCase();
        let category = card.getAttribute("data-category");

        if (cardText.includes(searchText) &&
            (selectedCategory === "All" || category === selectedCategory)) {

            card.parentElement.style.display = "block";

        } else {

            card.parentElement.style.display = "none";

        }
    });
}


//When user enters
searchInput.addEventListener("keyup", function() {

    filterCards();

});

// When someone clicks a filter button
buttons.forEach(function(button) {
    //executes when user clicks button
    button.addEventListener("click", function() {
        selectedCategory = button.getAttribute("data-category");
        buttons.forEach(function(btn) {
            btn.classList.remove("active");

        });

        button.classList.add("active");

        filterCards();

    });

});
