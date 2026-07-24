import { useState, useEffect } from "react";
import listings from "./data/listings";
import { Routes, Route, Link } from "react-router-dom";

import "./App.css";

import BrowsePage from "./pages/BrowsePage";
import { SavedPage } from "./pages/SavedPage";
import { ListingDetailpage } from "./pages/ListingDetailpage";
import InquiryPage from "./pages/InquiryPage";

function App() {
  const [searchText, setSearchText] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  // New feature: maximum rent filter
  const [maxRent, setMaxRent] = useState("all");

  // Saved listings
  const [savedIds, setSavedIds] = useState(() => {
    const saved = localStorage.getItem("savedListings");

    return saved ? JSON.parse(saved) : [];
  });

  // Recently viewed listings
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const recent = localStorage.getItem("recentlyViewed");

    return recent ? JSON.parse(recent) : [];
  });

  // Save saved listings to localStorage
  useEffect(() => {
    localStorage.setItem("savedListings", JSON.stringify(savedIds));
  }, [savedIds]);

  // Save recently viewed listings to localStorage
  useEffect(() => {
    localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  // Save or remove listing
  function toggleSave(id) {
    setSavedIds((currentSavedIds) => {
      if (currentSavedIds.includes(id)) {
        return currentSavedIds.filter((savedId) => savedId !== id);
      }

      return [...currentSavedIds, id];
    });
  }

  function clearSavedListings() {
    setSavedIds([]);
  }
  // Clear all recently viewed listings
  function clearRecentlyViewed() {
    setRecentlyViewed([]);
  }

  // Track recently viewed listings
  function addToRecentlyViewed(id) {
    setRecentlyViewed((currentRecentlyViewed) => {
      const updatedList = [
        id,
        ...currentRecentlyViewed.filter((viewedId) => viewedId !== id),
      ];

      return updatedList.slice(0, 5);
    });
  }

  // Filter listings
  const filteredListings = listings.filter((listing) => {
    const matchesSearch =
      listing.title.toLowerCase().includes(searchText.toLowerCase()) ||
      listing.location.toLowerCase().includes(searchText.toLowerCase());

    const matchesType = typeFilter === "all" || listing.type === typeFilter;

    const matchesRent = maxRent === "all" || listing.rent <= Number(maxRent);

    return matchesSearch && matchesType && matchesRent;
  });

  return (
    <main>
      <header>
        <h1>Rental Scout</h1>

        <nav>
          <Link to="/">Browse</Link>

          <Link to="/saved">Saved ({savedIds.length})</Link>
        </nav>
      </header>

      <Routes>
        {/* Browse Page */}

        <Route
          path="/"
          element={
            <BrowsePage
              listings={filteredListings}
              savedIds={savedIds}
              onToggleSave={toggleSave}
              searchText={searchText}
              setSearchText={setSearchText}
              typeFilter={typeFilter}
              setTypeFilter={setTypeFilter}
              recentlyViewed={recentlyViewed}
              onClearRecentlyViewed={clearRecentlyViewed}
            />
          }
        />
        {/* Saved Page */}
        <Route
          path="/saved"
          element={
            <SavedPage
              listings={listings}
              savedIds={savedIds}
              onToggleSave={toggleSave}
              onClearSaved={clearSavedListings}
            />
          }
        />

        {/* Listing Detail Page */}
        <Route
          path="/listings/:id"
          element={
            <ListingDetailpage
              listings={listings}
              savedIds={savedIds}
              onToggleSave={toggleSave}
              onView={addToRecentlyViewed}
            />
          }
        />

        {/* Inquiry Page */}
        <Route
          path="/inquiry/:id"
          element={<InquiryPage listings={listings} />}
        />
      </Routes>
    </main>
  );
}

export default App;
