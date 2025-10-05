import React, { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";

const Body = () => {
  const [listOfRestaurant, setListOfRestaurant] = useState([]);
  const [filterrdRestaurant, setFilterrdRestaurant] = useState([]);
  const [searchText, setSearchText] = useState("");

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.624480699999999&page_type=DESKTOP_WEB_LISTING"
    );
    const json = await data.json();
    const cards = json?.data?.cards;
    const restCard = cards.find((c) => {
      return c?.card?.card?.gridElements?.infoWithStyle?.restaurants;
    });

    setListOfRestaurant(
      restCard?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
    setFilterrdRestaurant(
      restCard?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  };

  useEffect(() => {
    fetchData();
  }, []);
  return filterrdRestaurant.length === 0 ? (
    <Shimmer />
  ) : (
    <>
      <div className="body-container px-6 py-4 min-h-screen">
        {/* Filter Section */}
        <div className="filter flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          {/* Search Bar */}
          <div className="search flex items-center gap-2 w-full md:w-auto">
            <input
              type="text"
              onChange={(e) => {
                setSearchText(e.target.value);
              }}
              placeholder="Search restaurants..."
              className="searchBox w-full md:w-72 px-4 py-2  rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <button
              className="btn1 bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition"
              onClick={() => {
                const filtered = listOfRestaurant.filter((res) =>
                  res.info.name.toLowerCase().includes(searchText.toLowerCase())
                );
                setFilterrdRestaurant(filtered);
              }}
            >
              Search
            </button>
          </div>

          {/* Top Rated Filter Button */}
          <button
            className="btn2 bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition"
            onClick={() => {
              const Filter = listOfRestaurant.filter(
                (res) => res.info.avgRating > 4
              );
              setFilterrdRestaurant(Filter);
            }}
          >
            Top Rated Restaurants
          </button>
        </div>

        {/* Restaurant Cards Container */}
        <div className="res-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filterrdRestaurant.map((restaurants) => (
            <Link
              key={restaurants.info.id}
              to={`/restaurants/${restaurants.info.id}`}
              className="block hover:scale-105 transition-transform"
            >
              <RestaurantCard resData={restaurants} />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Body;
