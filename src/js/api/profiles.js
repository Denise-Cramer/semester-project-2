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