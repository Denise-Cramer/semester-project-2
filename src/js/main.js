import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { createAuctionCard } from "./components/auctionCard.js";
import { getListings } from "./api/listings.js";

renderHeader();
renderFooter();

const auctionListings = document.querySelector("#auction-listings");

async function displayListings() {
    if (!auctionListings) return;

    try {
        const listings = await getListings();

        auctionListings.innerHTML = "";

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