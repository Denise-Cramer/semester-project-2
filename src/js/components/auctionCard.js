export function createAuctionCard(listing) {
    const column = document.createElement("div");

    column.className = "col-12 col-md-6 col-lg-4";

    column.innerHTML = `
        <article class="card auction-card h-100">

            <div class="auction-image bg-light"></div>

            <div class="card-body d-flex flex-column">

                <div class="d-flex justify-content-between align-items-start gap-2 mb-3">

                    <h3 class="listing-title"></h3>

                    <span class="status-tag"></span>

                </div>

                <div class="d-flex justify-content-between mb-3">

                    <div>
                        <p class="small mb-1">Current bid</p>
                        <p class="current-bid fw-semibold mb-0"></p>
                    </div>

                    <div class="text-end">
                        <p class="small mb-1">Auction ends:</p>
                        <p class="auction-date small mb-0"></p>
                        <p class="auction-time small mb-0"></p>
                    </div>

                </div>

                <a class="btn btn-secondary w-100 mt-auto listing-link"
                    href="./listing.html">
                    View listing
                </a>

            </div>

        </article>

    `;

    column.querySelector(".listing-title").textContent = listing.title;
    column.querySelector(".listing-link").href =
        `./listing.html?id=${encodeURIComponent(listing.id)}`;

    const bids = listing.bids || [];

    const highestBid = bids.length > 0
    ? Math.max(...bids.map(bid => bid.amount))
    : 0;

    column.querySelector(".current-bid").textContent =
    `${highestBid} credits`;

    const endDate = new Date(listing.endsAt);
    const statusTag = column.querySelector(".status-tag");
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

    column.querySelector(".auction-date").textContent =
        endDate.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    column.querySelector(".auction-time").textContent =
        endDate.toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        });

    const imageContainer = column.querySelector(".auction-image");
    const media = listing.media?.[0];

    if (media?.url) {
        const image = document.createElement("img");

        image.src = media.url;
        image.alt = media.alt || listing.title;
        image.loading = "lazy";

        image.addEventListener("error", () => {
            image.remove();
        });

        imageContainer.append(image);
    }

    return column;
}