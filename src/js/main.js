import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { createAuctionCard } from "./components/auctionCard.js";

renderHeader();
renderFooter();

const auctionListings = document.querySelector("#auction-listings");

if (auctionListings) {
    for (let i = 0; i < 6; i++) {
        const card = createAuctionCard({
            title: "Vintage table lamp"
        });

        auctionListings.append(card);
    }
}