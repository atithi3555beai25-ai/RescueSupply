const restaurants = [
    {
        id:1,
        name:"Green Leaf Restaurant",
        city:"Chandigarh",
        meals:50,
        food: "Fresh Vegetarian Meals",
        description: "Fresh and hygienically prepared vegetarian meals available for donation.",
        address:"Sector 17, Chandigarh",
        lat:30.7415,
        lng:76.7681,
        image:"https://tse2.mm.bing.net/th/id/OIP.c28NGgNjdGXV4XX2b8zMhQHaEK?r=0&pid=Api&P=0&h=180"
    },

    {
        id: 2,
        name: "Punjabi Rasoi",
        city: "Rajpura",
        meals: 25,
        food: "Dal, Rice and Roti",
        description: "Fresh surplus Punjabi food available for people in need.",
        address: "Main Market, Rajpura",
        lat: 30.4830,
        lng: 76.5950,
        image:"https://tse3.mm.bing.net/th/id/OIP.NXSLmds6Qa1uR4vZppPfKQHaES?r=0&pid=Api&P=0&h=180"
    },

    {
        id: 3,
        name: "Food Corner",
        city: "Patiala",
        meals: 30,
        food: "Rice, Vegetables and Roti",
        description: "Surplus meals prepared fresh and ready for donation.",
        address: "Model Town, Patiala",
        lat: 30.3398,
        lng: 76.3869,
        image:"https://tse4.mm.bing.net/th/id/OIP.2wzuCwjdGRcoAQAEkw_uNwHaEI?r=0&pid=Api&P=0&h=180"
    },

    {
        id: 4,
        name: "Daawat Vegetarian Restaurant",
        city: "Rajpura",
        meals: 40,
        food: "Dal, Roti and Vegetables",
        description: "Vegetarian meals available for food donation.",
        address: "Gurdwara Singh Sabha Road, Rajpura",
        lat: 30.4840,
        lng: 76.5930,
        image:"https://tse3.mm.bing.net/th/id/OIP.VjXgkBjiyl80CXeEWXumnQHaFj?r=0&pid=Api&P=0&h=180"
    },

    {
        id: 5,
        name: "Midway Dhaba",
        city: "Rajpura",
        meals: 35,
        food: "Punjabi Thali",
        description: "Fresh Punjabi meals available for donation.",
        address: "Ambala GT Road, Rajpura",
        lat: 30.4950,
        lng: 76.5850,
        image:"https://tse1.mm.bing.net/th/id/OIP.qQO_XK83GlWhLs6BkdnH-AHaHW?r=0&pid=Api&P=0&h=180"
    },

    {
        id: 6,
        name: "Mayur Restaurant",
        city: "Rajpura",
        meals: 20,
        food: "Rice, Dal and Roti",
        description: "Surplus food prepared for community support.",
        address: "GT Road, Rajpura",
        lat: 30.4860,
        lng: 76.5910,
        image:"https://tse2.mm.bing.net/th/id/OIP.ZFm0gxvgeK2EpFluIBGHUQHaF7?r=0&pid=Api&P=0&h=180"
    },

    {
        id: 7,
        name: "Punjabi Tadka",
        city: "Rajpura",
        meals: 45,
        food: "Dal, Paneer and Roti",
        description: "Fresh Indian food available for donation.",
        address: "Patiala Road, Rajpura",
        lat: 30.4770,
        lng: 76.6010,
        image:"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Punjabi_Thali.JPG/960px-Punjabi_Thali.JPG"
    },

    {
        id: 8,
        name: "Five Rivers Food Court",
        city: "Rajpura",
        meals: 28,
        food: "Rice, Vegetables and Roti",
        description: "Fresh surplus meals available for the community.",
        address: "Chandigarh Road, Rajpura",
        lat: 30.4900,
        lng: 76.6100,
        image:"https://tse2.mm.bing.net/th/id/OIP.05kBzmlMbnKpYRaCMMuU3gHaEM?r=0&pid=Api&P=0&h=180"
    },

    {
        id: 9,
        name: "Food Hub",
        city: "Chandigarh",
        meals: 60,
        food: "Vegetable Biryani and Raita",
        description: "Freshly prepared meals available for donation.",
        address: "Sector 22, Chandigarh",
        lat: 30.7330,
        lng: 76.7790,
        image:"https://tse3.mm.bing.net/th/id/OIP.j2oWP2mIz7nDzST8vS_oUgHaFj?r=0&pid=Api&P=0&h=180"
    },

    {
        id: 10,
        name: "Royal Kitchen",
        city: "Patiala",
        meals: 32,
        food: "Dal Makhani, Rice and Roti",
        description: "Surplus meals available for people in need.",
        address: "Leela Bhawan, Patiala",
        lat: 30.3370,
        lng: 76.3970,
        image:"https://tse4.mm.bing.net/th/id/OIP.J0bEsVp-xUQ8WXKYOeEukAHaE7?r=0&pid=Api&P=0&h=180"
    }
];

export const DEFAULT_RESTAURANT_IMAGE =
    "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80";

/**
 * Swap broken restaurant image URLs once to the default fallback image.
 */
export function handleRestaurantImageError(event) {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied) {
        return;
    }
    img.dataset.fallbackApplied = "true";
    img.src = DEFAULT_RESTAURANT_IMAGE;
}

export default restaurants;