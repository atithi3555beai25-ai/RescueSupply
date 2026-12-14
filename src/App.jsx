
import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Favourites from "./pages/Favourites";
import Login from "./Login";
import Contact from "./pages/Contact";
import NGODashboard from "./pages/NGODashboard";
import ProtectedRoute from "./routes/ProtectedRoute";

import "./App.css";

// Lazy loading pages
const Home = React.lazy(() => import("./pages/Home"));
const Restaurants = React.lazy(() => import("./pages/Restaurants"));
const RestaurantDetails = React.lazy(
    () => import("./pages/RestaurantDetails")
);
const AddDonation = React.lazy(() => import("./pages/AddDonation"));
const NotFound = React.lazy(() => import("./pages/NotFound"));

function App() {
    return (
        <>
            <Navbar />

            <Suspense fallback={<div>Loading...</div>}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/restaurants" element={<Restaurants />} />
                    <Route path="/favorites" element={<Favourites />} />
                    <Route
                        path="/restaurant/:id"
                        element={<RestaurantDetails />}
                    />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/login" element={<Login />} />

                    {/* Donor Only */}
                    <Route
                        path="/add-donation"
                        element={
                            <ProtectedRoute allowedRoles={["donor"]}>
                                <AddDonation />
                            </ProtectedRoute>
                        }
                    />

                    {/* NGO Only */}
                    <Route
                        path="/ngo-dashboard"
                        element={
                            <ProtectedRoute allowedRoles={["ngo"]}>
                                <NGODashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Suspense>

            <Footer />
        </>
    );
}

export default App;


