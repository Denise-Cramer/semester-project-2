import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { getProfile } from "./api/profiles.js";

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

displayProfile();