export function createAuctionCard(listing) {
    const column = document.createElement("div");

    column.className = "col-12 col-md-6 col-lg-4";

    column.innerHTML = `
        <article class="card auction-card h-100">

            <div class="auction-image bg-light"></div>

            <div class="card-body d-flex flex-column">

                <div class="d-flex justify-content-between align-items-start gap-2 mb-3">

                    <h3 class="listing-title"></h3>

                    <span class="status-tag status-active">
                    Active
                    </span>

                </div>

                <div class="d-flex justify-content-between mb-3">

                    <div>
                        <p class="small mb-1">Current bid</p>
                        <p class="fw-semibold mb-0">250 credits</p>
                    </div>

                    <div class="text-end">
                        <p class="small mb-1">Auction ends:</p>
                        <p class="small mb-0">13 december 2026</p>
                        <p class="small mb-0">23:59</p>
                    </div>

                </div>

                <a class="btn btn-secondary w-100 mt-auto"
                    href="./listing.html">
                    View listing
                </a>

            </div>

        </article>

    `;

    column.querySelector(".listing-title").textContent = listing.title;

    return column;
}