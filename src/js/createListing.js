import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { createListing } from "./api/listings.js";

renderHeader();
renderFooter();

const username = localStorage.getItem("username");
const accessToken = localStorage.getItem("accessToken");

if (!accessToken || !username) {
    window.location.href = "./login.html";
}

const imageFields = document.querySelector("#image-fields");
const addImageButton = document.querySelector("#add-image-button");

let imageCount = 1;

addImageButton.addEventListener("click", () => {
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

    imageFields.append(imageField);
});

const createListingForm = document.querySelector("#create-listing-form");
const createListingMessage = document.querySelector("#create-listing-message");
const submitButton = createListingForm.querySelector("#create-listing-button");

createListingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!accessToken || !username) {
        return;
    }

    const title = document.querySelector("#title").value.trim();
    const description = document.querySelector("#description").value.trim();
    const deadline = document.querySelector("#deadline").value;

    const endDate = new Date(deadline);

    if (isNaN(endDate.getTime()) || endDate.getTime() <= Date.now()) {
        createListingMessage.className = "alert alert-danger";
        createListingMessage.textContent = "Please select a future auction deadline.";
        return;
    }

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
        endsAt: endDate.toISOString(),
        media: media,
    };

    createListingMessage.textContent = "";
    createListingMessage.className = "";

    submitButton.disabled = true;
    submitButton.textContent = "Creating...";

    try {

        const listing = await createListing(listingData);

        window.location.href = `./listing.html?id=${encodeURIComponent(listing.id)}`;
    } catch (error) {
        console.error(error);

        createListingMessage.className = "alert alert-danger";
        createListingMessage.textContent = error.message;
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Create listing.";
    }
});