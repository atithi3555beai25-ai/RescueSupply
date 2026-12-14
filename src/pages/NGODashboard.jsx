import { useState } from "react";
import { Link } from "react-router-dom";
import { useDonations } from "../context/DonationContext";

function NGODashboard() {

    const { donations, claims, loading, error, retryFetch } = useDonations();

    const [ngoName, setNgoName] = useState(
        localStorage.getItem("ngoName") || ""
    );

    const [submitted, setSubmitted] = useState(
        Boolean(localStorage.getItem("ngoName"))
    );

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!ngoName.trim()) {
            return;
        }

        localStorage.setItem("ngoName", ngoName.trim());

        setNgoName(ngoName.trim());
        setSubmitted(true);
    };

    const myClaims = claims.filter(
        (claim) =>
            claim.ngoName.toLowerCase() ===
            ngoName.trim().toLowerCase()
    );

    const totalMeals = myClaims.reduce(
        (total, claim) => total + claim.mealsClaimed,
        0
    );

    const availableDonations = donations.filter(
        (donation) =>
            Number(donation.meals) > 0 &&
            donation.donationStatus !== "Claimed"
    );

    if (!submitted) {

        return (

            <main className="ngo-page">

                <div className="ngo-register-card">

                    <h1>NGO Dashboard</h1>

                    <p>
                        Enter your organisation name to access
                        your food donation dashboard.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <label>Organisation Name</label>

                        <input
                            type="text"
                            placeholder="Enter NGO name"
                            value={ngoName}
                            onChange={(e) =>
                                setNgoName(e.target.value)
                            }
                            required
                        />

                        <button type="submit">
                            Continue to Dashboard
                        </button>

                    </form>

                </div>

            </main>

        );
    }

    return (

        <main className="ngo-page">

            <div className="ngo-container">

                {/* HEADER */}

                <div className="ngo-header">

                    <div>
                        <h1>Welcome, {ngoName}!</h1>

                        <p>
                            Manage your food collection activities.
                        </p>
                    </div>

                    <button
                        className="ngo-switch-btn"
                        onClick={() => {
                            localStorage.removeItem("ngoName");
                            setNgoName("");
                            setSubmitted(false);
                        }}
                    >
                        Switch Organisation
                    </button>

                </div>


                {/* STATISTICS */}

                <div className="ngo-stats">

                    <div className="ngo-stat-card">

                        <span>📦</span>

                        <h2>{myClaims.length}</h2>

                        <p>Total Claims</p>

                    </div>

                    <div className="ngo-stat-card">

                        <span>🍱</span>

                        <h2>{totalMeals}</h2>

                        <p>Total Meals Claimed</p>

                    </div>

                    <div className="ngo-stat-card">

                        <span>🥗</span>

                        <h2>{availableDonations.length}</h2>

                        <p>Available Donations</p>

                    </div>

                </div>


                {/* AVAILABLE DONATIONS */}

                <section className="ngo-section">

                    <div className="ngo-section-header">

                        <h2>Available Food Donations</h2>

                        <Link to="/restaurants">
                            Explore All →
                        </Link>

                    </div>

                    <div className="ngo-donation-grid">

                        {loading ? (

                            <p>Loading available donations...</p>

                        ) : error ? (

                            <div className="error-state-box" role="alert">
                                <p>⚠️ {error}</p>
                                <button type="button" className="retry-btn" onClick={retryFetch}>
                                    Try Again
                                </button>
                            </div>

                        ) : availableDonations.length === 0 ? (

                            <p>No available donations currently.</p>

                        ) : (

                            availableDonations.map((donation) => (

                                <div
                                    className="ngo-donation-card"
                                    key={donation.id}
                                >

                                    <h3>{donation.name}</h3>

                                    <p>🍽️ {donation.food}</p>

                                    <p>📍 {donation.city}</p>

                                    <p>
                                        🍱 {donation.meals} meals available
                                    </p>

                                    <Link
                                        to={`/restaurant/${donation.id}`}
                                    >
                                        View Donation →
                                    </Link>

                                </div>

                            ))

                        )}

                    </div>

                </section>


                {/* CLAIM HISTORY */}

                <section className="ngo-section">

                    <h2>My Claim History</h2>

                    {myClaims.length === 0 ? (

                        <div className="ngo-empty">

                            <h3>No Claims Yet</h3>

                            <p>
                                Explore available food donations
                                and start claiming meals.
                            </p>

                            <Link to="/restaurants">
                                Explore Donations
                            </Link>

                        </div>

                    ) : (

                        <div className="ngo-table-wrapper">

                            <table className="ngo-table">

                                <thead>

                                    <tr>
                                        <th>Donation</th>
                                        <th>Food</th>
                                        <th>Meals</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {myClaims.map((claim) => (

                                        <tr key={claim.claimId}>

                                            <td>{claim.donationName}</td>

                                            <td>{claim.food}</td>

                                            <td>{claim.mealsClaimed}</td>

                                            <td>
                                                {new Date(
                                                    claim.claimDate
                                                ).toLocaleDateString()}
                                            </td>

                                            <td>
                                                <span className="ngo-status">
                                                    {claim.status}
                                                </span>
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </section>

            </div>

        </main>

    );
}

export default NGODashboard;