import React from "react";
import { Link } from "react-router-dom";

const ListingCard = ({ listing, savedIds, onToggleSave }) => {
  const isSaved = savedIds.includes(listing.id);
  return (
    <div className="listing-card">
      <img src={listing.image} alt={listing.title} />
      <h3>{listing.title}</h3>
      <p>${listing.rent}/month</p>
      <button onClick={() => onToggleSave(listing.id)}>
        {isSaved ? "Saved ✓" : "Save"}
      </button>
      <Link to={`/listings/${listing.id}`}>View Details</Link>
    </div>
  );
};

export default ListingCard;
