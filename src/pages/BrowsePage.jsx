export function BrowsePage({
  listings,
  savedIds,
  onToggleSave,
  recentlyViewed,
  searchText,
  setSearchText,
  typeFilter,
  setTypeFilter,
  maxRent,
  setMaxRent,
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

        <select value={maxRent} onChange={(e) => setMaxRent(e.target.value)}>
          <option value="all">Any Price</option>
          <option value="10000">Under ₹10,000</option>
          <option value="20000">Under ₹20,000</option>
          <option value="30000">Under ₹30,000</option>
        </select>
      </div>

      <p>Showing {listings.length} listings</p>

      <RecentlyViewed listings={listings} recentlyViewed={recentlyViewed} />

      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          savedIds={savedIds}
          onToggleSave={onToggleSave}
        />
      ))}
    </section>
  );
}
