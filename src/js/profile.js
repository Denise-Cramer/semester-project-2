import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { 
    getProfile,
    getProfileListings,
    getProfileBids,
} from "./api/profiles.js";
import { createAuctionCard } from "./components/auctionCard.js";
import { getListing } from "./api/listings.js";

renderHeader();
renderFooter();

const username = localStorage.getItem("username");
const accessToken = localStorage.getItem("accessToken");

async function displayProfile() {
    if (!accessToken || !username) {
        window.location.href = "./login.html";
        return;
    }

    try {
        const profile = await getProfile(username);

        document.querySelector("#profile-username").textContent =
            profile.name;

        document.querySelector("#profile-bio").textContent =
            profile.bio || "No bio added yet.";

        document.querySelector("#profile-credits").textContent =
            profile.credits;

        const avatar = document.querySelector("#profile-avatar");
        const banner = document.querySelector("#profile-banner");

        avatar.addEventListener("error", () => {
            avatar.hidden = true;
        });

        banner.addEventListener("error", () => {
            banner.hidden = true;
        });

        if (profile.avatar?.url) {
            avatar.src = profile.avatar.url;
            avatar.alt = profile.avatar.alt || "Profile avatar";
            avatar.hidden = false;
        }

        if (profile.banner?.url) {
            banner.src = profile.banner.url;
            banner.alt = profile.banner.alt || "Profile banner";
            banner.hidden = false;
        }
    } catch (error) {
        console.error(error);

        document.querySelector("#profile-username").textContent =
            "unable to load profile";
    }
}

async function displayMyListings() {
    const container = document.querySelector("#my-listings");

    try {
        const listings = await getProfileListings(username);

        container.innerHTML = "";

        if (listings.length === 0) {
            container.innerHTML = "<p>You have not created any listings yet.</p>";
            return;
        }

        listings.forEach((listing) => {
            container.append(createAuctionCard(listing));
        });
    } catch (error) {
        console.error(error);
        container.textContent = "Unable to load your listings.";
    }
}

async function displayMyBids() {
    const container = document.querySelector("#my-bids");

    try {
        const bids = await getProfileBids(username);

        container.innerHTML = "";

        if (bids.length === 0) {
            container.innerHTML = "<p>You have not placed any bids yet.</p>";
            return;
        }

        const listingIds = [
            ...new Set(
                bids
                    .filter((bid) => bid.listing?.id)
                    .map((bid) => bid.listing.id)
            ),
        ];

        const listings = await Promise.all(
            listingIds.map((id) => getListing(id))
        );

        listings.forEach((listing) => {
            container.append(createAuctionCard(listing));
        });
    } catch (error) {
        console.error(error);
        container.textContent = "Unable to load your bids.";
    }
}

displayProfile();

if (accessToken && username) {
    displayMyListings();
    displayMyBids();
}