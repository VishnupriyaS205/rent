import React from "react";

function ClearSavedButton({ onClear }) {
  function handleClear() {
    const confirmed = window.confirm(
      "Are you sure you want to remove all saved listings?",
    );

    if (confirmed) {
      onClear();
    }
  }

  return <button onClick={handleClear}>Clear Saved Listings</button>;
}

export default ClearSavedButton;
