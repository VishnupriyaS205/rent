import ListingCard from "../components/ListingCard";
import RecentlyViewed from "../components/RecentlyViewed";

export function BrowsePage({
  listings,
  savedIds,
  onToggleSave,
  recentlyViewed,
}) {
  return (
    <section>
      <h2>Browse Rentals</h2>

      {/* Recently Viewed Listings */}
      <RecentlyViewed listings={listings} recentlyViewed={recentlyViewed} />

      {/* All Listings */}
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
