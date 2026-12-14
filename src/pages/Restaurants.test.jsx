import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DonationProvider } from "../context/DonationContext";
import Restaurants from "./Restaurants";
import { Provider } from "react-redux";
import { store } from "../redux/store";
const renderRestaurants = () =>
    render(
        <Provider store={store}>
            <MemoryRouter>
                <DonationProvider>
                    <Restaurants />
                </DonationProvider>
            </MemoryRouter>
        </Provider>
    );

describe("Restaurants page async REST workflow", () => {
    beforeEach(() => {
        localStorage.clear();
        vi.restoreAllMocks();
    });

    afterEach(() => {
        cleanup();
    });

    it("shows loading state and then renders fetched donations", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: true,
                json: async () => [
                    { id: 1, name: "Green Leaf Restaurant", city: "Chandigarh", meals: 50, food: "Veg Meals" },
                    { id: 2, name: "Punjabi Rasoi", city: "Rajpura", meals: 25, food: "Dal & Roti" }
                ]
            })
        );

        renderRestaurants();

        expect(screen.getByText("Loading available food donations...")).toBeInTheDocument();

        expect(await screen.findByText("Green Leaf Restaurant")).toBeInTheDocument();
        expect(screen.getByText("Punjabi Rasoi")).toBeInTheDocument();

        fireEvent.change(screen.getByPlaceholderText("Search by restaurant, food, or city..."), {
            target: { value: "Rajpura" }
        });

        await waitFor(() => {
            expect(screen.queryByText("Green Leaf Restaurant")).not.toBeInTheDocument();
        });
        expect(screen.getByText("Punjabi Rasoi")).toBeInTheDocument();
    });

    it("shows error state and retries when Try Again is clicked", async () => {
        const fetchMock = vi
            .fn()
            .mockRejectedValueOnce(new Error("Network error"))
            .mockResolvedValueOnce({
                ok: true,
                json: async () => [
                    { id: 1, name: "Food Hub", city: "Chandigarh", meals: 60, food: "Vegetable Biryani" }
                ]
            });

        vi.stubGlobal("fetch", fetchMock);

        renderRestaurants();

        expect(await screen.findByRole("alert")).toHaveTextContent("Network error");

        fireEvent.click(screen.getByRole("button", { name: "Try Again" }));

        expect(await screen.findByText("Food Hub")).toBeInTheDocument();
        expect(fetchMock).toHaveBeenCalledTimes(2);
    });
});
