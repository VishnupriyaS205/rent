import React from "react";
import { Link } from "react-router-dom";

const RecentlyViewed = ({
  listings,
  recentlyViewed,
  onClearRecentlyViewed,
}) => {
  const recentListings = recentlyViewed
    .map((id) => listings.find((listing) => listing.id === id))
    .filter(Boolean);

  if (recentListings.length === 0) {
    return null;
  }

  return (
    <section className="recently-viewed">
      <div className="recently-viewed-header">
        <h2>Recently Viewed</h2>

        <button onClick={onClearRecentlyViewed}>Clear History</button>
      </div>

      <div className="recently-viewed-grid">
        {recentListings.map((listing) => (
          <div className="recent-card" key={listing.id}>
            <img src={listing.image} alt={listing.title} />

            <div className="recent-card-content">
              <h3>{listing.title}</h3>

              <p>${listing.rent}/month</p>

              <Link to={`/listings/${listing.id}`}>View Again</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentlyViewed;
