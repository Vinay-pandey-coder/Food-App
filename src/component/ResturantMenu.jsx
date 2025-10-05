import React, { useEffect, useState } from "react";
import { MENU_API } from "./constant";
import { useParams } from "react-router-dom";
import { CDN_URL } from "./constant";
import Shimmer from "./Shimmer";

const ResturantMenu = () => {
  const [resInfo, setResInfo] = useState(null);
  const { id } = useParams();

  const fetchMenu = async () => {
    const data = await fetch(MENU_API + id);
    const json = await data.json();

    setResInfo(json.data.cards);
  };
  console.log(resInfo);

  useEffect(() => {
    fetchMenu();
  }, [id]);

  if (resInfo === null) return <Shimmer/>;

  const {
    name,
    cuisines,
    costForTwo,
    costForTwoMessage,
    cloudinaryImageId,
    avgRating,
  } = resInfo[2]?.card?.card?.info;

  const { deliveryTime } = resInfo[2]?.card?.card?.info?.sla;

  const groupedCard = resInfo.find((c) => {
    return c?.groupedCard;
  });

  //  console.log("grouped card---",groupedCard)
  const { itemCards } = groupedCard?.groupedCard?.cardGroupMap?.REGULAR
    ?.cards[2]?.card?.card.itemCards
    ? groupedCard?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card
    : groupedCard?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card;

  // console.log(itemCards);

  return (
    <>
      <div className="flex flex-col items-center w-full px-4 py-6 bg-gray-50 text-gray-800">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row items-center justify-between w-full max-w-5xl bg-white shadow-lg rounded-2xl p-6 mb-8">
          {/* Left - Restaurant Image */}
          <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
            <img
              src={CDN_URL + cloudinaryImageId}
              alt="restaurant info"
              className="w-40 h-40 object-cover rounded-xl"
            />
          </div>

          {/* Right - Restaurant Info */}
          <div className="flex flex-col w-full">
            <div className="mb-4">
              <h1 className="text-2xl font-bold text-gray-900">{name}</h1>
              <h3 className="text-gray-600">{cuisines.join(", ")}</h3>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center">
                <span
                  className="material-icons text-yellow-500 mr-2"
                  style={{ fontSize: "18px" }}
                >
                  star
                </span>
                <span className="font-semibold">{avgRating}</span>
              </div>

              <div className="flex items-center">
                <span
                  className="material-icons text-green-500 mr-2"
                  style={{ fontSize: "18px" }}
                >
                  schedule
                </span>
                <span>{deliveryTime} MINS</span>
              </div>

              <div className="flex items-center">
                <h3 className="font-medium text-gray-700">
                  {costForTwoMessage}
                </h3>
              </div>
            </div>
          </div>
        </header>

        {/* Menu Section */}
        <div className="w-full max-w-5xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Menu</h2>
            <h3 className="text-gray-600 text-sm">{itemCards.length} items</h3>
          </div>

          {/* Menu Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {itemCards.map((item) => (
              <div
                key={item.card.info.id}
                className="flex flex-col justify-between bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 p-4"
              >
                <div>
                  <h2 className="text-lg font-semibold mb-1">
                    {item.card.info.name}
                  </h2>
                  <h3 className="text-green-600 font-medium mb-2">
                    ₹
                    {item.card.info.price / 100 ||
                      item.card.info.defaultPrice / 100}
                  </h3>
                  <h4 className="text-gray-500 text-sm line-clamp-3">
                    {item.card.info.description}
                  </h4>
                </div>

                {item.card.info.imageId && (
                  <div className="mt-4">
                    <img
                      src={CDN_URL + item.card.info.imageId}
                      alt="Menu Info"
                      className="w-full h-40 object-cover rounded-xl"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ResturantMenu;
