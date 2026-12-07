import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { createAuctionCard } from "./components/auctionCard.js";
import { getListings, searchListings } from "./api/listings.js";

renderHeader();
renderFooter();

const auctionListings = document.querySelector("#auction-listings");

async function displayListings(query ="", filter = "latest") {
    if (!auctionListings) return;

    try {
        const listings = query
            ? await searchListings(query, filter)
            : await getListings(filter);

        auctionListings.innerHTML = "";
        if (listings.length === 0) {
            auctionListings.textContent = "No auctions found.";
            return;
        }

        listings.forEach(listing => {
            const card = createAuctionCard(listing);

            auctionListings.append(card);
        });

    } catch (error) {
        console.error(error);

        auctionListings.textContent = 
            "Unable to load auctions. Please try again later.";

    }
}

displayListings();

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const filterSelect = document.querySelector("#filter-select");

if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const query = searchInput.value.trim();
        const filter = filterSelect.value || "latest";

        displayListings(query, filter);
    });
}

if (filterSelect && searchInput) {
    filterSelect.addEventListener("change", () => {
        const query = searchInput.value.trim();
        const filter = filterSelect.value;

        displayListings(query, filter);
    });
}