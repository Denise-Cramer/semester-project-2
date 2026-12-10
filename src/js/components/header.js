import { getProfile } from "../api/profiles.js";

export function renderHeader() {
    const header = document.querySelector("header");

    if (!header) return;

    const accessToken = localStorage.getItem("accessToken");
    const username = localStorage.getItem("username");

    const isLoggedIn = Boolean(accessToken && username);

    const authNavigation = isLoggedIn
        ?`
            <li class="nav-item">
                <span class="status-tag status-active" id="user-credits">
                    Loading credits...
                </span>
            </li>

            <li class="nav-item">
                <a class="nav-link" href="./profile.html">
                    My profile
                </a>
            </li>

            <li class="nav-item">
                <a class="btn btn-primary px-4" href="./create-listing.html">
                    Create listing
                </a>
            </li>

                <li class="nav-item">
                    <button class="btn btn-outline-primary" id="logout-button">
                        Log out
                    </button>
                </li>
            `
            : `
                <li class="nav-item">
                    <a class="nav-link" href="./login.html">
                        Login
                    </a>
                </li>
                
                <li class="nav-item">
                    <a class="btn btn-primary px-4" href="./register.html">
                        Register
                    </a>
                </li>
            `;

    header.innerHTML = `
        <nav class="navbar navbar-expand-md bg-body border-bottom">
            <div class="container-fluid px-3 px-lg-5">

                <a class="navbar-brand" href="./index.html">
                    <img
                        src="./assets/images/logo-purple.svg"
                        alt="Bajme homepage"
                        class="header-logo"
                    >
                </a>

                <button
                    class="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavigation"
                    aria-controls="mainNavigation"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="mainNavigation">
                    <ul class="navbar-nav ms-auto align-items-md-center gap-md-3">

                        <li class="nav-item">
                            <a class="nav-link" href="./index.html#auctions">
                                Explore
                            </a>
                        </li>

                        ${authNavigation}

                    </ul>
                </div>

            </div>
        </nav>
    `;

    if (isLoggedIn) {
        const logoutButton = document.querySelector("#logout-button");
        const creditsElement = document.querySelector("#user-credits");

        getProfile(username)
            .then(profile => {
                creditsElement.textContent = `${profile.credits} credits`;
            })
            .catch(error => {
                console.error(error);
                creditsElement.textContent = "Credits unavailable";
            });

        logoutButton.addEventListener("click", () => {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("username");

            window.location.href = "./index.html";
        });
    }
}