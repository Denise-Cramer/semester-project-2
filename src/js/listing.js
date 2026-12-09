import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { getListing } from "./api/listings.js";

renderHeader();
renderFooter();

const params = new URLSearchParams(window.location.search);
const listingId = params.get("id");

console.log("listing iD:", listingId);

async function displayListing() {
    try {
        if (!listingId) {
            throw new Error("No listing ID provider");
        }

        const listing = await getListing(listingId);

        document.querySelector("#listing-title").textContent =
            listing.title;

        document.querySelector("#listing-description").textContent =
            listing.description || "No description available.";

        document.querySelector("#listing-seller").textContent =
            listing.seller?.name || "Unknown seller";

        const listingImage = document.querySelector("#listing-image");
        const media = listing.media?.[0];

        if (media?.url) {
            listingImage.src = media.url;
            listingImage.alt = media.alt || listing.title;
            listingImage.hidden = false;

            listingImage.addEventListener("error", () => {
                listingImage.hidden = true;
            });
        }

    } catch (error) {
        console.error(error);
    }
}

displayListing();