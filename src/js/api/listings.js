import { API_LISTINGS } from "./constants.js";
import { getAuthHeaders } from "./auth.js";

export async function getListings(filter = "latest") {
    let params = "_bids=true&_active=true&limit=6";

    if (filter === "ending-soon") {
        params += "&sort=endsAt&sortOrder=asc";
    } else if (filter === "active") {
        params = "_bids=true&_active=true&limit=100";
    } else {
        params += "&sort=created&sortOrder=desc";
    }

    const response = await fetch(
        `${API_LISTINGS}?${params}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch auction listings");
    }

    const result = await response.json();

    return result.data;
}

export async function searchListings(query, filter = "latest") {
    let params = `_bids=true&_active=true&q=${encodeURIComponent(query)}`;

    if (filter === "ending-soon") {
        params += "&sort=endsAt&sortOrder=asc";
    } else {
        params += "&sort=created&sortOrder=desc";
    }

    const response = await fetch(
        `${API_LISTINGS}/search?${params}`
    );

    if (!response.ok) {
        throw new Error("Failed to look for auction listings");
    }

    const result = await response.json();

    let listings = result.data;

    if (filter === "active" || filter === "ending-soon") {
        listings = listings.filter(listing =>
            new Date(listing.endsAt).getTime() > Date.now()
        );
    }

    if (filter === "ending-soon") {
        listings.sort((a, b) =>
            new Date(a.endsAt) - new Date(b.endsAt)
        );
    } else if (filter === "latest") {
        listings.sort((a, b) =>
            new Date(b.created) - new Date(a.created)
        );
    }

    return listings;
}

export async function getListing(id) {
    const response = await fetch(
        `${API_LISTINGS}/${encodeURIComponent(id)}?_seller=true&_bids=true`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch auction details");
    }

    const result = await response.json();

    return result.data;
}

export async function createListing(listingData) {
    const response = await fetch(API_LISTINGS, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(listingData),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.errors?.[0]?.message || "Failed to create listing"
        );
    }

    return result.data;
}

export async function updateListing(id, listingData) {
    const response = await fetch(
        `${API_LISTINGS}/${encodeURIComponent(id)}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify(listingData),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.errors?.[0]?.message || "Failed to update listing"
        );
    }

    return result.data;
}

export async function deleteListing(id) {
    const response = await fetch(
        `${API_LISTINGS}/${encodeURIComponent(id)}`,
        {
            method: "DELETE",
            headers: getAuthHeaders(),
        }
    );

    if (!response.ok) {
        const result = await response.json();

        throw new Error(
            result.errors?.[0]?.message || "Failed to delete listing"
        );
    }
}

export async function placeBid(id, amount) {
    const response = await fetch(
        `${API_LISTINGS}/${encodeURIComponent(id)}/bids`,
        {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify({ amount: amount }),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.errors?.[0]?.message || "Failed to place bid"
        );
    }

    return result.data;
}