export function renderHeader() {
    const header = document.querySelector("header");

    if (!header) return;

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

                    </ul>
                </div>

            </div>
        </nav>
    `;
}