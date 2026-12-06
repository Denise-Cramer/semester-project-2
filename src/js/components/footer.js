export function renderFooter () {
    const footer = document.querySelector("footer");

    if (!footer) return;

    footer.classList.add("bg-dark", "text-white", "py-4");

    footer.innerHTML = `
    <div class="container-fluid footer-container">

        <div class="d-flex flex-column flex-md-row
                align-items-center justify-content-between gap-3">

            <a href="./index.html">
                <img
                    src="./assets/images/logo-white.svg"
                    alt="Bajme homepage"
                    class="footer-logo"
                >
            </a>

            <nav aria-label="Footer navigation">
                <a class="text-white text-decoration-none" href="./index.html#auctions">
                    Explore
                </a>
            </nav>

        </div>

        <hr>

        <p class="text-center small mb-0">
            &copy; ${new Date().getFullYear()} Bajme. All rights reserved.
        </p>

    </div>
    `;
}