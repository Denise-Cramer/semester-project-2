import { API_LISTINGS } from "./constants.js";

export async function getListings() {
    const response = await fetch(
        `${API_LISTINGS}?_bids=true&_active=true&sort=created&sortOrder=desc&limit=6`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch auction listings");
    }

    const result = await response.json();

    return result.data;
}