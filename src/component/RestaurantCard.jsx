import React from "react";
import { CDN_URL } from "./constant";

const RestaurantCard = ({ resData }) => {
  const { cloudinaryImageId, name, costForTwo, cuisines, avgRating } =
    resData?.info;

  const { deliveryTime } = resData?.info?.sla;
  return (
    <>
      <div className="res-card">
        <img
          src={`${CDN_URL}${cloudinaryImageId}`}
          alt={name}
          className="res-logo"
        />
        <div className="res-card-content">
          <h3 className="res-name">{name}</h3>
          <p className="res-cuisines">{cuisines?.join(", ")}</p>
          <div className="res-details">
            <span>⭐ {avgRating}</span>
            <span>{costForTwo}</span>
            <span>{deliveryTime}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default RestaurantCard;
