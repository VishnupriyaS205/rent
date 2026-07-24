import ListingCard from "../components/ListingCard";

export function BrowsePage({ listings, savedIds, onToggleSave }) {
  return (
    <section>
      <h2>Browse Rentals</h2>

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
