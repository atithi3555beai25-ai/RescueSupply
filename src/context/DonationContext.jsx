/* eslint-disable react-refresh/only-export-components */

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import {
    createDonation,
    fetchDonations,
    removeDonation,
    updateDonationMeals
} from "../services/donationApi";

const DonationContext = createContext();

const loadClaims = () => {
    try {
        return JSON.parse(localStorage.getItem("ngoClaims") || "[]");
    } catch {
        return [];
    }
};

export const DonationProvider = ({ children }) => {
    const [donations, setDonations] = useState([]);
    const [claims, setClaims] = useState(loadClaims);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [toast, setToast] = useState(null);
    const toastTimerRef = useRef(null);

    const showToast = useCallback((message, type = "success") => {
        if (toastTimerRef.current) {
            clearTimeout(toastTimerRef.current);
        }

        setToast({ message, type });

        toastTimerRef.current = setTimeout(() => {
            setToast(null);
        }, 3500);
    }, []);

    // Called by the "Try Again" button
    const retryFetch = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await fetchDonations();
            setDonations(data);
        } catch (err) {
            console.error("Error fetching donations:", err);
            setError(err.message || "Unable to load food donations. Please try again.");
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch donations from REST API on initial mount
    useEffect(() => {
        let isMounted = true;

        fetchDonations()
            .then((data) => {
                if (isMounted) {
                    setDonations(data);
                    setError(null);
                }
            })
            .catch((err) => {
                console.error("Error fetching donations:", err);
                if (isMounted) {
                    setError(err.message || "Unable to load food donations. Please try again.");
                }
            })
            .finally(() => {
                if (isMounted) {
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false;
            if (toastTimerRef.current) {
                clearTimeout(toastTimerRef.current);
            }
        };
    }, []);

    // ADD DONATION (REST POST)
    const addDonation = useCallback(async (donationData) => {
        const payload = {
            id: Date.now(),
            donationStatus: "Available",
            createdAt: new Date().toISOString(),
            ...donationData,
            meals: Number(donationData.meals) || 0
        };

        try {
            const created = await createDonation(payload);
            setDonations((prev) => [created, ...prev]);
            showToast("Food donation posted successfully!");
            return created;
        } catch (err) {
            console.error("Error adding donation:", err);
            showToast("Failed to post donation. Please try again.", "error");
            return null;
        }
    }, [showToast]);

    // GET DONATION BY ID
    const getDonationById = useCallback(
        (id) => donations.find((item) => String(item.id) === String(id)),
        [donations]
    );

    // NGO CLAIM FUNCTIONALITY (REST PATCH)
    const claimMeals = useCallback(async (id, countToClaim, ngoName) => {
        const target = donations.find((item) => String(item.id) === String(id));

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
            showToast(`Only ${availableMeals} meals available.`, "error");
            return false;
        }

        const remainingMeals = availableMeals - count;
        const nextStatus = remainingMeals === 0 ? "Claimed" : "Available";

        try {
            await updateDonationMeals(id, remainingMeals, nextStatus);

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

            const updatedClaims = [...claims, newClaim];
            setClaims(updatedClaims);
            localStorage.setItem("ngoClaims", JSON.stringify(updatedClaims));

            setDonations((prev) =>
                prev.map((item) =>
                    String(item.id) === String(id)
                        ? { ...item, meals: remainingMeals, donationStatus: nextStatus }
                        : item
                )
            );

            showToast(`${count} meals successfully claimed by ${ngoName.trim()}!`);
            return true;
        } catch (err) {
            console.error("Error claiming meals:", err);
            showToast("Failed to claim meals. Please try again.", "error");
            return false;
        }
    }, [donations, claims, showToast]);

    // DELETE DONATION (REST DELETE)
    const deleteDonation = useCallback(async (id) => {
        try {
            await removeDonation(id);
            setDonations((prev) => prev.filter((item) => String(item.id) !== String(id)));
            showToast("Donation removed.", "info");
            return true;
        } catch (err) {
            console.error("Error deleting donation:", err);
            showToast("Failed to remove donation. Please try again.", "error");
            return false;
        }
    }, [showToast]);

    return (
        <DonationContext.Provider
            value={{
                donations,
                claims,
                loading,
                error,
                retryFetch,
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
                <div className={`toast-notification toast-${toast.type}`} role="status">
                    <span className="toast-icon">
                        {toast.type === "success" ? "✓" : toast.type === "error" ? "⚠" : "ℹ"}
                    </span>
                    <p className="toast-message">{toast.message}</p>
                </div>
            )}
        </DonationContext.Provider>
    );
};

export const useDonations = () => {
    const context = useContext(DonationContext);

    if (!context) {
        throw new Error("useDonations must be used within DonationProvider");
    }

    return context;
};

export default DonationContext;
