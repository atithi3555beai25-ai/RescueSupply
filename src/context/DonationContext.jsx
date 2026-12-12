/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useState } from "react";
import initialRestaurants from "../data/Restaurant";

const DonationContext = createContext();

const loadInitialDonations = () => {
    try {
        const savedCustomDonations = JSON.parse(
            localStorage.getItem("donations") || "[]"
        );

        const normalizedDefaults = initialRestaurants.map((item) => ({
            ...item,
            category: item.category || "prepared-meals",
            donationStatus: item.donationStatus || "Available"
        }));

        return [...savedCustomDonations, ...normalizedDefaults];

    } catch (error) {
        console.error("Error loading donations:", error);
        return initialRestaurants;
    }
};

const loadClaims = () => {
    try {
        return JSON.parse(
            localStorage.getItem("ngoClaims") || "[]"
        );
    } catch {
        return [];
    }
};

export const DonationProvider = ({ children }) => {

    const [donations, setDonations] = useState(loadInitialDonations);
    const [claims, setClaims] = useState(loadClaims);

    const [loading] = useState(false);
    const [toast, setToast] = useState(null);

    const showToast = (message, type = "success") => {

        setToast({ message, type });

        setTimeout(() => {
            setToast(null);
        }, 3500);
    };

    // ADD DONATION

    const addDonation = (donationData) => {

        const newDonation = {
            id: Date.now(),
            donationStatus: "Available",
            createdAt: new Date().toISOString(),
            ...donationData,
            meals: Number(donationData.meals) || 0
        };

        setDonations((prev) => [newDonation, ...prev]);

        try {
            const saved = JSON.parse(
                localStorage.getItem("donations") || "[]"
            );

            saved.unshift(newDonation);

            localStorage.setItem(
                "donations",
                JSON.stringify(saved)
            );

        } catch (error) {
            console.error(error);
        }

        showToast("Food donation posted successfully!");

        return newDonation;
    };

    // GET DONATION

    const getDonationById = (id) => {

        return donations.find(
            (item) => String(item.id) === String(id)
        );
    };

    // NGO CLAIM FUNCTIONALITY

    const claimMeals = (id, countToClaim, ngoName) => {

        const target = getDonationById(id);

        if (!target) {
            showToast("Donation not found.", "error");
            return false;
        }

        const count = Number(countToClaim);

        if (!ngoName.trim()) {
            showToast("Please enter NGO name.", "error");
            return false;
        }

        if (!Number.isInteger(count) || count <= 0) {
            showToast("Enter a valid meal quantity.", "error");
            return false;
        }

        const availableMeals = Number(target.meals);

        if (count > availableMeals) {
            showToast(
                `Only ${availableMeals} meals available.`,
                "error"
            );
            return false;
        }

        const newClaim = {
            claimId: Date.now(),
            donationId: target.id,
            donationName: target.name,
            food: target.food,
            ngoName: ngoName.trim(),
            mealsClaimed: count,
            claimDate: new Date().toISOString(),
            status: "Claimed"
        };

        // SAVE CLAIM

        const updatedClaims = [...claims, newClaim];

        setClaims(updatedClaims);

        localStorage.setItem(
            "ngoClaims",
            JSON.stringify(updatedClaims)
        );

        // UPDATE AVAILABLE MEALS

        const remainingMeals = availableMeals - count;

        const updatedDonations = donations.map((item) =>
            String(item.id) === String(id)
                ? {
                    ...item,
                    meals: remainingMeals,
                    donationStatus:
                        remainingMeals === 0
                            ? "Claimed"
                            : "Available"
                }
                : item
        );

        setDonations(updatedDonations);

        // UPDATE CUSTOM DONATIONS

        const savedDonations = JSON.parse(
            localStorage.getItem("donations") || "[]"
        );

        const updatedCustomDonations = savedDonations.map((item) =>
            String(item.id) === String(id)
                ? {
                    ...item,
                    meals: remainingMeals,
                    donationStatus:
                        remainingMeals === 0
                            ? "Claimed"
                            : "Available"
                }
                : item
        );

        localStorage.setItem(
            "donations",
            JSON.stringify(updatedCustomDonations)
        );

        showToast(
            `${count} meals successfully claimed by ${ngoName}!`
        );

        return true;
    };

    // DELETE DONATION

    const deleteDonation = (id) => {

        setDonations((prev) =>
            prev.filter(
                (item) => String(item.id) !== String(id)
            )
        );

        const saved = JSON.parse(
            localStorage.getItem("donations") || "[]"
        );

        const updated = saved.filter(
            (item) => String(item.id) !== String(id)
        );

        localStorage.setItem(
            "donations",
            JSON.stringify(updated)
        );

        showToast("Donation removed.", "info");
    };

    return (

        <DonationContext.Provider
            value={{
                donations,
                claims,
                loading,
                toast,
                showToast,
                addDonation,
                getDonationById,
                claimMeals,
                deleteDonation
            }}
        >

            {children}

            {toast && (
                <div
                    className={`toast-notification toast-${toast.type}`}
                    role="status"
                >
                    <span className="toast-icon">
                        {toast.type === "success"
                            ? "✓"
                            : toast.type === "error"
                                ? "⚠"
                                : "ℹ"}
                    </span>

                    <p className="toast-message">
                        {toast.message}
                    </p>
                </div>
            )}

        </DonationContext.Provider>
    );
};

export const useDonations = () => {

    const context = useContext(DonationContext);

    if (!context) {
        throw new Error(
            "useDonations must be used within DonationProvider"
        );
    }

    return context;
};

export default DonationContext;