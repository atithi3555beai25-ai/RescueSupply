import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../redux/favoritesSlice";
import { DEFAULT_RESTAURANT_IMAGE, handleRestaurantImageError } from "../data/Restaurant";

function RestaurantCard({ restaurant }) {

    const dispatch = useDispatch();

    // Get favourites from Redux store
    const favorites = useSelector((state) => state.favorites.favorites);

    // Check whether this restaurant is already a favourite
    const isFavorite = favorites.some(
        (item) => item.id === restaurant.id
    );

    const isClaimed =
        Number(restaurant.meals) <= 0 ||
        restaurant.donationStatus === "Claimed";

    const handleFavorite = () => {
        dispatch(toggleFavorite(restaurant));
    };

    return (
        <div className={`card ${isClaimed ? "card-claimed" : ""}`}>

            <div className="food-icon">
                <img
                    src={restaurant.image || DEFAULT_RESTAURANT_IMAGE}
                    alt={restaurant.food}
                    onError={handleRestaurantImageError}
                />
            </div>

            {/* Favourite Button */}
            <button
                type="button"
                onClick={handleFavorite}
                className="favorite-btn"
                aria-label={isFavorite ? "Remove from favourites" : "Add to favourites"}
            >
                {isFavorite ? "❤️" : "🤍"}
            </button>

            <h3>{restaurant.name}</h3>

            <p>📍 {restaurant.city}</p>

            <p>🍽️ {restaurant.food}</p>

            <h4>
                {isClaimed
                    ? "✓ All meals claimed"
                    : `${restaurant.meals} meals available`}
            </h4>

            <Link
                className="details-btn"
                to={`/restaurant/${restaurant.id}`}
            >
                View Details
            </Link>

        </div>
    );
}

export default React.memo(RestaurantCard);