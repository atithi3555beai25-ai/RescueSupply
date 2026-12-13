import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import RestaurantCard from "./RestaurantCard";

describe("RestaurantCard", () => {
    afterEach(() => {
        cleanup();
    });

    it("displays available meals and details link", () => {
        const restaurant = {
            id: 1,
            name: "Green Leaf Restaurant",
            city: "Chandigarh",
            food: "Fresh Vegetarian Meals",
            meals: 25,
            donationStatus: "Available",
            image: "https://example.com/food.jpg"
        };

        render(
            <MemoryRouter>
                <RestaurantCard restaurant={restaurant} />
            </MemoryRouter>
        );

        expect(screen.getByText("Green Leaf Restaurant")).toBeInTheDocument();
        expect(screen.getByText("25 meals available")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "View Details" })).toHaveAttribute("href", "/restaurant/1");
    });

    it("displays claimed state when meals reach 0", () => {
        const restaurant = {
            id: 2,
            name: "Punjabi Rasoi",
            city: "Rajpura",
            food: "Dal and Roti",
            meals: 0,
            donationStatus: "Claimed",
            image: "https://example.com/food.jpg"
        };

        render(
            <MemoryRouter>
                <RestaurantCard restaurant={restaurant} />
            </MemoryRouter>
        );

        expect(screen.getByText("✓ All meals claimed")).toBeInTheDocument();
    });
});
