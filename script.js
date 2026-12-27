
// Product Search Functionality

const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase().trim();

    const sections = document.querySelectorAll(".category-section");

    let totalFound = 0;

    sections.forEach(function (section) {

        const cards = section.querySelectorAll(".product-card");
        let sectionFound = 0;

        cards.forEach(function (card) {

            const productName = card.innerText.toLowerCase();

            if (productName.includes(searchText)) {
                card.style.display = "flex";
                sectionFound++;
                totalFound++;
            } else {
                card.style.display = "none";
            }

        });

        section.style.display =
            sectionFound > 0 ? "block" : "none";

    });

    searchMessage.textContent =
        searchText === ""
            ? ""
            : totalFound + " product(s) found";

});
// Category Filter

function filterProducts(category) {

    const sections = document.querySelectorAll(".category-section");

    sections.forEach(function (section) {

        if (category === "all" || section.id === category) {
            section.style.display = "block";
        } else {
            section.style.display = "none";
        }

    });

    // Clear search when changing category
    searchInput.value = "";
    searchMessage.textContent = "";

    document.querySelectorAll(".product-card").forEach(function (card) {
        card.style.display = "flex";
    });

}