import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { getProfile, updateProfile } from "./api/profiles.js";

renderHeader ();
renderFooter ();

const username = localStorage.getItem("username");
const accessToken = localStorage.getItem("accessToken");

const editProfileForm = document.querySelector("#edit-profile-form");
const editProfileMessage = document.querySelector("#edit-profile-message");
const submitButton = editProfileForm.querySelector('button[type="submit"]');

async function loadProfile() {
    if (!accessToken || !username) {
        window.location.href = "./login.html";
        return;
    }

    try {
        const profile = await getProfile(username);

        document.querySelector("#avatar").value = profile.avatar?.url || "";
        document.querySelector("#banner").value = profile.banner?.url || "";
        document.querySelector("#bio").value = profile.bio || "";

        submitButton.disabled = false;
    } catch (error) {
        console.error(error);
        editProfileMessage.className = "alert alert-danger";
        editProfileMessage.textContent = "Unable to load your profile.";
    }
}

loadProfile();

editProfileForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const avatar = document.querySelector("#avatar").value.trim();
    const banner = document.querySelector("#banner").value.trim();
    const bio = document.querySelector("#bio").value.trim();

    const profileData = {
        bio: bio,
    };

    if (avatar) {
        profileData.avatar = {
            url: avatar,
            alt: "Profile avatar",
        };
    }

    if (banner) {
        profileData.banner = {
            url: banner,
            alt: "Profile banner",
        };
    }

    editProfileMessage.textContent = "";
    editProfileMessage.className = "";

    submitButton.disabled = true;
    submitButton.textContent = "Saving...";

    try {
        await updateProfile(username, profileData);

        window.location.href = "./profile.html";
    } catch (error) {
        console.error(error);
        editProfileMessage.className = "alert alert-danger";
        editProfileMessage.textContent = error.message;
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Save changes.";
    }
});