import { API_AUCTION } from "./constants.js";
import { getAuthHeaders } from "./auth.js";

export async function getProfile(username) {
    const response = await fetch(
        `${API_AUCTION}/profiles/${encodeURIComponent(username)}`,
        {
            headers: getAuthHeaders(),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.errors?.[0]?.message || "Failed to fetch profile"
        );
    }

    return result.data;

}

export async function getProfileListings(username) {
    const response = await fetch(
        `${API_AUCTION}/profiles/${encodeURIComponent(username)}/listings?_bids=true`,
        {
            headers: getAuthHeaders(),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.errors?.[0]?.message || "Failed to fetch profile listings"
        );
    }

    return result.data;
}

export async function getProfileBids(username) {
    const response = await fetch(
        `${API_AUCTION}/profiles/${encodeURIComponent(username)}/bids?_listings=true`,
        {
            headers: getAuthHeaders(),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.errors?.[0]?.message || "Failed to fetch profile bids"
        );
    }

    return result.data;
}

export async function updateProfile(username, profileData) {
    const response = await fetch(
        `${API_AUCTION}/profiles/${encodeURIComponent(username)}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify(profileData),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.errors?.[0]?.message || "Failed to update profile"
        );
    }

    return result.data;
}