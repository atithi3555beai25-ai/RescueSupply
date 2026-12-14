// Simple REST API helper using fetch() and async/await.
// If VITE_API_URL is set in .env (e.g. MockAPI.io or JSON Server), requests go there.
// Otherwise, GET fetches from /donations.json and writes stay synced in localStorage.

const API_URL = import.meta.env.VITE_API_URL?.trim();
const FALLBACK_URL = "/donations.json";

const STORAGE_KEYS = {
    customDonations: "donations",
    overrides: "donationOverrides",
    deletedIds: "deletedDonationIds"
};

const readJson = (key, fallback) => {
    try {
        return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
    } catch {
        return fallback;
    }
};

const normalizeDonation = (item) => ({
    ...item,
    category: item.category || "prepared-meals",
    donationStatus: item.donationStatus || "Available"
});

/**
 * Fetch all donations via REST GET request.
 */
export async function fetchDonations() {
    const endpoint = API_URL || FALLBACK_URL;
    const response = await fetch(endpoint);

    if (!response.ok) {
        throw new Error(`Failed to fetch donations (HTTP ${response.status})`);
    }

    const data = await response.json();
    const remoteItems = Array.isArray(data) ? data.map(normalizeDonation) : [];

    // When using a live external backend, return server data directly
    if (API_URL) {
        return remoteItems;
    }

    // Merge localStorage additions, meal claims, and deletions with /donations.json
    const customDonations = readJson(STORAGE_KEYS.customDonations, []).map(normalizeDonation);
    const overrides = readJson(STORAGE_KEYS.overrides, {});
    const deletedIds = new Set(readJson(STORAGE_KEYS.deletedIds, []).map(String));

    return [...customDonations, ...remoteItems]
        .filter((item) => !deletedIds.has(String(item.id)))
        .map((item) => {
            const override = overrides[String(item.id)];
            return override ? { ...item, ...override } : item;
        });
}

/**
 * Create a new donation via REST POST request.
 */
export async function createDonation(donation) {
    if (API_URL) {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(donation)
        });

        if (!response.ok) {
            throw new Error(`Failed to create donation (HTTP ${response.status})`);
        }

        return normalizeDonation(await response.json());
    }

    const saved = readJson(STORAGE_KEYS.customDonations, []);
    saved.unshift(donation);
    localStorage.setItem(STORAGE_KEYS.customDonations, JSON.stringify(saved));
    return normalizeDonation(donation);
}

/**
 * Update remaining meals & status via REST PATCH request.
 */
export async function updateDonationMeals(id, meals, donationStatus) {
    if (API_URL) {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ meals, donationStatus })
        });

        if (!response.ok) {
            throw new Error(`Failed to update donation (HTTP ${response.status})`);
        }

        return await response.json();
    }

    // Update custom donation if present, plus store override for base JSON donations
    const saved = readJson(STORAGE_KEYS.customDonations, []);
    const updatedCustom = saved.map((item) =>
        String(item.id) === String(id) ? { ...item, meals, donationStatus } : item
    );
    localStorage.setItem(STORAGE_KEYS.customDonations, JSON.stringify(updatedCustom));

    const overrides = readJson(STORAGE_KEYS.overrides, {});
    overrides[String(id)] = { meals, donationStatus };
    localStorage.setItem(STORAGE_KEYS.overrides, JSON.stringify(overrides));
    return { id, meals, donationStatus };
}

/**
 * Delete a donation via REST DELETE request.
 */
export async function removeDonation(id) {
    if (API_URL) {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(`Failed to delete donation (HTTP ${response.status})`);
        }

        return true;
    }

    const saved = readJson(STORAGE_KEYS.customDonations, []);
    const remaining = saved.filter((item) => String(item.id) !== String(id));
    localStorage.setItem(STORAGE_KEYS.customDonations, JSON.stringify(remaining));

    const deletedIds = readJson(STORAGE_KEYS.deletedIds, []);
    if (!deletedIds.includes(String(id))) {
        deletedIds.push(String(id));
        localStorage.setItem(STORAGE_KEYS.deletedIds, JSON.stringify(deletedIds));
    }
    return true;
}
