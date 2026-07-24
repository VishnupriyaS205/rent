import { useState } from "react";
import listings from "./data/listings";
import { Routes, Route } from "react-router-dom";
import ListingCard from "./components/ListingCard";
import "./App.css";
import  BrowsePage  from "./pages/BrowsePage";
import { SavedPage } from "./pages/SavedPage";
import { ListingDetailpage } from "./pages/ListingDetailpage";
import InquiryPage from "./pages/InquiryPage";

function App() {
  const [searchText, setSearchText] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [savedIds, setSavedIds] = useState(() => {
    const saved = localStorage.getItem("savedListings");

    return saved ? JSON.parse(saved) : [];
  });

  function toggleSave(id) {
    if (savedIds.includes(id)) {
      setSavedIds(savedIds.filter((savedId) => savedId !== id));
    } else {
      setSavedIds([...savedIds, id]);
    }
  }
  return (
    <main>
      <h1>Rental Scout</h1>

      <Routes>
        <Route
          path="/"
          element={
            <BrowsePage
              listings={listings}
              savedIds={savedIds}
              onToggleSave={toggleSave}
            />
          }
        />

        <Route path="/saved" element={<SavedPage />} />

        <Route path="/listings/:id" element={<ListingDetailpage />} />

        <Route path="/inquiry/:id" element={<InquiryPage />} />
      </Routes>
    </main>
  );
}

export default App;
