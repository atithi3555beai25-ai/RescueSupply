import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    favorites: JSON.parse(localStorage.getItem("favorites")) || []
};


const favoritesSlice = createSlice({
    name: "favorites",

    initialState,

    reducers: {

        addFavorite: (state, action) => {

            const restaurant = action.payload;

            const alreadyExists = state.favorites.some(
                (item) => item.id === restaurant.id
            );

            if (!alreadyExists) {
                state.favorites.push(restaurant);
            }
        },

        removeFavorite: (state, action) => {

            state.favorites = state.favorites.filter(
                (item) => item.id !== action.payload
            );
        },

        toggleFavorite: (state, action) => {

            const restaurant = action.payload;

            const alreadyExists = state.favorites.some(
                (item) => item.id === restaurant.id
            );

            if (alreadyExists) {
                state.favorites = state.favorites.filter(
                    (item) => item.id !== restaurant.id
                );
            } else {
                state.favorites.push(restaurant);
            }
        },

        clearFavorites: (state) => {
            state.favorites = [];
        }

    }
});

export const {
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites
} = favoritesSlice.actions;

export default favoritesSlice.reducer;