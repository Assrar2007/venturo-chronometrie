"use strict";

/*=========================================================
  VENTURO CHRONOMÉTRIE
  SEARCH.JS
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initSearch();

});

/*=========================================================
 INITIALIZE SEARCH
=========================================================*/

function initSearch() {

    const searchInput = document.getElementById("searchInput");

    const cards = document.querySelectorAll(".product-card");

    if (!searchInput || cards.length === 0) return;

    createNoResultMessage();

    searchInput.addEventListener("input", () => {

        performSearch(searchInput.value.trim().toLowerCase());

    });

    searchInput.addEventListener("focus", () => {

        searchInput.parentElement.classList.add("focused");

    });

    searchInput.addEventListener("blur", () => {

        searchInput.parentElement.classList.remove("focused");

    });

}

/*=========================================================
 SEARCH FUNCTION
=========================================================*/

function performSearch(keyword) {

    const cards = document.querySelectorAll(".product-card");

    const noResult = document.getElementById("no-result");

    let visibleCount = 0;

    cards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if (text.includes(keyword)) {

            card.style.display = "";

            card.classList.add("search-match");

            visibleCount++;

        }

        else {

            card.style.display = "none";

            card.classList.remove("search-match");

        }

    });

    if (keyword === "") {

        cards.forEach(card => {

            card.style.display = "";

        });

        noResult.style.display = "none";

        return;

    }

    if (visibleCount === 0) {

        noResult.style.display = "block";

    }

    else {

        noResult.style.display = "none";

    }

}

/*=========================================================
 NO RESULT
=========================================================*/

function createNoResultMessage() {

    if (document.getElementById("no-result")) return;

    const section = document.querySelector(".products-section");

    const message = document.createElement("div");

    message.id = "no-result";

    message.innerHTML = `
        <i class="fa-solid fa-magnifying-glass"></i>
        <h3>No Watches Found</h3>
        <p>Try searching another collection.</p>
    `;

    message.style.display = "none";

    message.style.textAlign = "center";

    message.style.padding = "40px";

    section.appendChild(message);

}

/*=========================================================
 SEARCH HISTORY
=========================================================*/

const MAX_HISTORY = 5;

function saveSearch(keyword) {

    if (!keyword) return;

    let history = JSON.parse(localStorage.getItem("searchHistory")) || [];

    history = history.filter(item => item !== keyword);

    history.unshift(keyword);

    if (history.length > MAX_HISTORY) {

        history.pop();

    }

    localStorage.setItem(

        "searchHistory",

        JSON.stringify(history)

    );

}

/*=========================================================
 ENTER KEY
=========================================================*/

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keydown", e => {

        if (e.key === "Enter") {

            saveSearch(searchInput.value.trim());

        }

    });

}

/*=========================================================
 SEARCH SUGGESTIONS
=========================================================*/

const watchNames = [

    "Day-Date",

    "Sky-Dweller",

    "Sea-Dweller"

];

function getSuggestions(text) {

    return watchNames.filter(item =>

        item.toLowerCase().includes(text.toLowerCase())

    );

}

/*=========================================================
 SHOW SUGGESTIONS
=========================================================*/

function createSuggestionBox() {

    if (document.getElementById("searchSuggestions")) return;

    const box = document.createElement("div");

    box.id = "searchSuggestions";

    box.className = "search-suggestions";

    document.querySelector(".search-box").appendChild(box);

}

createSuggestionBox();

searchInput?.addEventListener("input", () => {

    const keyword = searchInput.value.trim();

    const box = document.getElementById("searchSuggestions");

    box.innerHTML = "";

    if (keyword.length === 0) {

        box.style.display = "none";

        return;

    }

    const list = getSuggestions(keyword);

    if (list.length === 0) {

        box.style.display = "none";

        return;

    }

    list.forEach(item => {

        const div = document.createElement("div");

        div.className = "suggestion-item";

        div.innerText = item;

        div.onclick = () => {

            searchInput.value = item;

            performSearch(item.toLowerCase());

            box.style.display = "none";

        };

        box.appendChild(div);

    });

    box.style.display = "block";

});

/*=========================================================
 ESC KEY
=========================================================*/

document.addEventListener("keydown", e => {

    if (e.key === "Escape") {

        searchInput.value = "";

        performSearch("");

        document.getElementById("searchSuggestions").style.display = "none";

    }

});

console.log("✅ Search Module Loaded");