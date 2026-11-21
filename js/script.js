const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

}

/* ==============================
   FAQ SEARCH
================================ */

const faqSearch = document.getElementById("faq-search");

if (faqSearch) {

    const faqItems = document.querySelectorAll(".faq-item");
    const faqGroups = document.querySelectorAll(".faq-group");
    const noResults = document.getElementById("no-results");

    faqSearch.addEventListener("input", function () {

        const searchTerm = faqSearch.value.toLowerCase().trim();

        let matches = 0;

        faqItems.forEach(function (item) {

            const content = item.textContent.toLowerCase();

            const isMatch = content.includes(searchTerm);

            item.hidden = !isMatch;

            if (isMatch) {
                matches++;
            }

        });

        faqGroups.forEach(function (group) {

            const visibleItems = group.querySelectorAll(
                ".faq-item:not([hidden])"
            );

            group.hidden = visibleItems.length === 0;

        });

        noResults.hidden = matches !== 0;

    });

}