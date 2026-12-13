import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { getListing, updateListing, deleteListing } from "./api/listings.js";

renderHeader();
renderFooter();

const username = localStorage.getItem("username");
const accessToken = localStorage.getItem("accessToken");

const params = new URLSearchParams(window.location.search);
const listingId = params.get("id");

const editListingForm = document.querySelector("#edit-listing-form");
const editListingMessage = document.querySelector("#edit-listing-message");
const submitButton = document.querySelector("#edit-listing-button");
const deleteButton = document.querySelector("#delete-listing-button");
const imageFields = document.querySelector("#image-fields");
const addImageButton = document.querySelector("#add-image-button");

let imageCount = 1;

function addImageField(url = "") {
    imageCount++;

    const imageField = document.createElement("div");
    imageField.className = "mb-3";

    imageField.innerHTML = `
        <label for="image-${imageCount}" class="form-label">
            Image URL ${imageCount}
        </label>
        <input
            type="url"
            class="form-control listing-image-url"
            id="image-${imageCount}"
            name="image"
            placeholder="https://example.com/image.jpg"
        />
    `;

    imageField.querySelector("input").value = url;

    imageFields.append(imageField);
}

addImageButton.addEventListener("click", () => {
    addImageField();
});

async function loadListing() {
    if (!accessToken || !username) {
        window.location.href ="./login.html";
        return;
    }

    try {
        if (!listingId) {
            throw new Error("No listing selected.");
        }

        const listing = await getListing(listingId);

        if (listing.seller?.name !== username) {
            throw new Error("You can only edit your own listings,");
        }

        document.querySelector("#title").value = listing.title;
        document.querySelector("#description").value = listing.description || "";

        const deadline = new Date(listing.endsAt);
        deadline.setMinutes(deadline.getMinutes() - deadline.getTimezoneOffset());

        document.querySelector("#deadline").value = deadline.toISOString().slice(0, 16);

        const media = listing.media || [];

        document.querySelector("#image-1").value = media?.[0]?.url || "";

        media.slice(1).forEach((image) => {
            addImageField(image.url);
        });

        submitButton.disabled = false;
        deleteButton.disabled = false;

    } catch (error) {
        console.error(error);
        editListingMessage.className = "alert alert-danger";
        editListingMessage.textContent = error.message;
    }
}

loadListing();

editListingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (submitButton.disabled) {
        return;
    }

    const title = document.querySelector("#title").value.trim();
    const description = document.querySelector("#description").value.trim();

    const media = Array.from(
        document.querySelectorAll(".listing-image-url")
    )

    .map((input) => input.value.trim())
    .filter((url) => url !== "")
    .map((url) => ({
        url: url,
        alt: title.slice(0, 120),
    }));

    const listingData = {
        title: title,
        description: description,
        media: media,
    };

    editListingMessage.textContent = "";
    editListingMessage.className = "";

    submitButton.disabled = true;
    deleteButton.disabled = true;
    submitButton.textContent = "Saving...";

    try {
        await updateListing(listingId, listingData);

        window.location.href = `./listing.html?id=${encodeURIComponent(listingId)}`;
    } catch (error) {
        console.error(error);
        editListingMessage.className = "alert alert-danger";
        editListingMessage.textContent = error.message;

    } finally {
        submitButton.disabled = false;
        deleteButton.disabled = false;
        submitButton.textContent = "Save changes.";
    }
});

deleteButton.addEventListener("click", async () => {
    if (deleteButton.disabled) {
        return;
    }

    const confirmed = window.confirm(
        "Are you sure you want to delete this listing? This action cannot be undone."
    );

    if (!confirmed) {
        return;
    }

    editListingMessage.textContent = "";
    editListingMessage.className = "";

    submitButton.disabled = true;
    deleteButton.disabled = true;
    deleteButton.textContent = "Deleting...";

    try {
        await deleteListing(listingId);

        window.location.href = "./profile.html";

    } catch (error) {
        console.error(error);
        editListingMessage.className = "alert alert-danger";
        editListingMessage.textContent = error.message;

        submitButton.disabled = false;
        deleteButton.disabled = false;
        deleteButton.textContent = "Delete listing.";
    }
});