import React from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import "./App.css";

const Home = React.lazy(() => import("./pages/Home"));
const Restaurants = React.lazy(() => import("./pages/Restaurants"));
const RestaurantDetails = React.lazy(() => import("./pages/RestaurantDetails"));
const AddDonation = React.lazy(() => import("./pages/AddDonation"));
const NotFound = React.lazy(() => import("./pages/NotFound"));

function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />

                <Route
                    path="/restaurants"
                    element={<Restaurants />}
                />

                <Route
                    path="/restaurant/:id"
                    element={<RestaurantDetails />}
                />

                <Route
                    path="/add-donation"
                    element={<AddDonation />}
                />

                <Route
                    path="*"
                    element={<NotFound />}
                />
            </Route>
        </Routes>
    );
}

export default App;