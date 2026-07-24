import ClearSavedButton from "../components/ClearSavedButton";

export function SavedPage({ listings, savedIds, onToggleSave, onClearSaved }) {
  const savedListings = listings.filter((listing) =>
    savedIds.includes(listing.id),
  );

  return (
    <section>
      <h2>Saved Listings</h2>

      <ClearSavedButton onClear={onClearSaved} />

      {savedListings.map((listing) => (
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
