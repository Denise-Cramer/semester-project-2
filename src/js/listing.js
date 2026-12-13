import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { getListing, placeBid } from "./api/listings.js";

renderHeader();
renderFooter();

const params = new URLSearchParams(window.location.search);
const listingId = params.get("id");
const username = localStorage.getItem("username");
const accessToken = localStorage.getItem("accessToken");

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

        // Calculate and display the highest bid

        const bids = listing.bids || [];

        const highestBid = bids.length > 0
            ? Math.max(...bids.map(bid => bid.amount))
            : 0;

        document.querySelector("#listing-bid").textContent =
            `${highestBid} credits`;

        // Display auction deadline

        const endDate = new Date(listing.endsAt);

        const formattedDate = endDate.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        const formattedTime = endDate.toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        });

        document.querySelector("#listing-deadline").textContent =
            `${formattedDate}, ${formattedTime}`;

        // Display auction status

        const statusTag = document.querySelector("#listing-status");
        const timeRemaining = endDate.getTime() - Date.now();
        const oneDay = 24 * 60 * 60 * 1000;

        if (timeRemaining <= 0) {
            statusTag.textContent = "Closed";
            statusTag.classList.add("status-closed");

        } else if (timeRemaining <= oneDay) {
            statusTag.textContent = "Ending soon";
            statusTag.classList.add("status-ending-soon");

        } else {
            statusTag.textContent = "Active";
            statusTag.classList.add("status-active");
        }

        // Display listing actions

        const listingActions = document.querySelector("#listing-actions");

        const isLoggedIn = Boolean(accessToken && username);
        const isOwner = isLoggedIn && listing.seller?.name === username;
        const isClosed = timeRemaining <= 0;

        if (isOwner) {
            listingActions.innerHTML = `
                <a href="./edit-listing.html?id=${encodeURIComponent(listingId)}"
                    class="btn btn-primary w-100">
                    Edit listing.
                </a>
            `;

        } else if (isClosed) {
            listingActions.innerHTML = `
                <p class="text-center mb-0">
                    This auction has ended.
                </p>
            `;

        } else if (!isLoggedIn) {
            listingActions.innerHTML = `
                <a href="./login.html" class="btn btn-primary w-100">
                    Log in to place a bid.
                </a>
            `;

        } else {
            listingActions.innerHTML = `
                <form id="bid-form">
                    <div class="mb-3">
                        <label for="bid-amount" class="form-label">
                            Your bid (credits)
                        </label>

                        <input
                            type="number"
                            class="form-control"
                            id="bid-amount"
                            name="amount"
                            min="${highestBid + 1}"
                            step="1"
                            placeholder="Enter your bid."
                            required
                        />
                    </div>

                    <div id="bid-message" role="status" aria-live="polite"></div>

                    <button type="submit" class="btn btn-primary w-100">
                        Place bid.
                    </button>
                </form>
            `;

            const bidForm = document.querySelector("#bid-form");
            const bidMessage = document.querySelector("#bid-message");
            const bidButton = bidForm.querySelector('button[type="submit"]');

            bidForm.addEventListener("submit", async (event) => {
                event.preventDefault();

                const amount = Number(
                    document.querySelector("#bid-amount").value
                );

                if (!Number.isInteger(amount) || amount <= highestBid) {
                    bidMessage.className = "alert alert-danger";
                    bidMessage.textContent = "Your bid must be higher than the current bid.";
                    return;
                }

                bidMessage.textContent = "";
                bidMessage.className = "";

                bidButton.disabled = true;
                bidButton.textContent = "Placing bid...";

                try {
                    await placeBid(listingId, amount);

                    window.location.reload();
                } catch (error) {
                    console.error(error);
                    bidMessage.className = "alert alert-danger";
                    bidMessage.textContent = error.message;

                } finally {
                    bidButton.disabled = false;
                    bidButton.textContent = "Place bid.";
                }
            });
        }

        // Display bid history
        
        const bidHistory = document.querySelector("#bid-history");

        bidHistory.innerHTML = "";

        if (bids.length === 0) {
            bidHistory.textContent = "No bids yet.";
        } else {
            const sortedBids = [...bids].sort((a, b) => b.amount - a.amount);

            sortedBids.forEach(bid => {
                const row = document.createElement("div");
                row.className = "d-flex justify-content-between py-2";

                const bidder = document.createElement("span");
                bidder.textContent = bid.bidder?.name || "Unknown bidder";

                const amount = document.createElement("span");
                amount.textContent = `${bid.amount} credits`;

                row.append(bidder, amount);
                bidHistory.append(row);
            });
        }

        //Display listing image gallery

        const listingImage = document.querySelector("#listing-image");
        const thumbnails = document.querySelector("#listing-thumbnails");


        const media = (listing.media || []).filter(image => image.url);

        function showImage(image) {
            listingImage.src = image.url;
            listingImage.alt = image.alt || listing.title;
            listingImage.hidden = false;
        }

        listingImage.addEventListener("error", () => {
            listingImage.hidden = true;
        });

        if (media.length > 0) {
            showImage(media[0]);
        }
        
        if (media.length > 1) {
            media.forEach((image, index) => {
                const button = document.createElement("button");

                button.type = "button";
                button.className = "btn p-0 border rounded overflow-hidden";
                button.setAttribute("aria-label", `View image ${index + 1}`);

                const thumbnail = document.createElement("img");

                thumbnail.src = image.url;
                thumbnail.alt = image.alt || listing.title;
                thumbnail.width = 80;
                thumbnail.height = 60;
                thumbnail.className = "object-fit-cover";

                button.addEventListener("click", () => {
                    showImage(image);
                });

                thumbnail.addEventListener("error", () => {
                    button.remove();
                });

                button.append(thumbnail);
                thumbnails.append(button);

            });
        }

    } catch (error) {
        console.error(error);

        document.querySelector("main").innerHTML = `
            <div class="container py-5 text-center">
                <h1 class="h2">Unable to load auction</h1>
                <p>Please try again later.</p>
                <a href="./index.html" class="btn btn-primary">
                    Back to listings
                </a>
            </div>
        `;
    }
}

displayListing();