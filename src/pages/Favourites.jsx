import { useSelector } from "react-redux";
import RestaurantCard from "../components/RestaurantCard";

function Favourites() {

    // Get favourites from Redux store
    const favorites = useSelector(
        (state) => state.favorites.favorites
    );

    return (
        <main className="page">

            <h1>My Favourite Donations ❤️</h1>

            <p className="subtitle">
                Your saved food donations, all in one place.
            </p>

            {favorites.length === 0 ? (

                <div className="no-results-box">
                    <h3>No favourites yet! 🤍</h3>
                    <p>
                        Explore available donations and click the heart
                        icon to save your favourites.
                    </p>
                </div>

            ) : (

                <div className="restaurant-grid">

                    {favorites.map((restaurant) => (
                        <RestaurantCard
                            key={restaurant.id}
                            restaurant={restaurant}
                        />
                    ))}

                </div>

            )}

        </main>
    );
}

export default Favourites;