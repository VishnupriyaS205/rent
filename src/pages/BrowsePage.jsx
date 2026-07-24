import ListingCard from "../components/ListingCard";
import RecentlyViewed from "../components/RecentlyViewed";

export function BrowsePage({
  listings,
  savedIds,
  onToggleSave,
  searchText,
  setSearchText,
  typeFilter,
  setTypeFilter,
  recentlyViewed,
  onClearRecentlyViewed,
}) {
  return (
    <section>
      <h2>Browse Rentals</h2>

      <div className="filter-section">
        <input
          type="text"
          placeholder="Search by title or location"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">All Types</option>

          <option value="Apartment">Apartment</option>

          <option value="House">House</option>

          <option value="Villa">Villa</option>
        </select>
      </div>

      <RecentlyViewed
        listings={listings}
        recentlyViewed={recentlyViewed}
        onClearRecentlyViewed={onClearRecentlyViewed}
      />

      <div className="listings-grid">
        {listings.length > 0 ? (
          listings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              savedIds={savedIds}
              onToggleSave={onToggleSave}
            />
          ))
        ) : (
          <p>No listings found.</p>
        )}
      </div>
    </section>
  );
}
