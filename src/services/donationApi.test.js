import { beforeEach, describe, expect, it, vi } from "vitest";
import {
    createDonation,
    fetchDonations,
    removeDonation,
    updateDonationMeals
} from "./donationApi";

describe("donationApi REST service", () => {
    beforeEach(() => {
        localStorage.clear();
        vi.restoreAllMocks();
    });

    it("fetches and normalizes donations from /donations.json", async () => {
        const mockItems = [
            { id: 1, name: "Green Leaf Restaurant", city: "Chandigarh", meals: 50, food: "Veg Meals" }
        ];

        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: true,
                json: async () => mockItems
            })
        );

        const result = await fetchDonations();

        expect(fetch).toHaveBeenCalledWith("/donations.json");
        expect(result).toHaveLength(1);
        expect(result[0].category).toBe("prepared-meals");
        expect(result[0].donationStatus).toBe("Available");
    });

    it("throws an error when the REST response is not ok", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: false,
                status: 500
            })
        );

        await expect(fetchDonations()).rejects.toThrow("Failed to fetch donations (HTTP 500)");
    });

    it("creates, updates, and deletes donations cleanly", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: true,
                json: async () => []
            })
        );

        await createDonation({
            id: 101,
            name: "Punjabi Rasoi",
            city: "Rajpura",
            meals: 20,
            food: "Dal & Roti"
        });

        await updateDonationMeals(101, 0, "Claimed");
        let list = await fetchDonations();
        expect(list).toHaveLength(1);
        expect(list[0].meals).toBe(0);
        expect(list[0].donationStatus).toBe("Claimed");

        await removeDonation(101);
        list = await fetchDonations();
        expect(list).toHaveLength(0);
    });
});
