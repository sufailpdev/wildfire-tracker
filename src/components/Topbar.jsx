import styles from "./Topbar.module.css";
import { getCoordinates } from "../services/geocode";

export default function Topbar({ onSearch }) {
  return (
    <div className={styles.topbar}>
      <h2 className={styles.title}>Global Wildfire Tracker</h2>

      <input
        type="text"
        placeholder="Search location (e.g. India, USA)..."
        className={styles.input}

        onKeyDown={async (e) => {
          if (e.key === "Enter") {
            const value = e.target.value.trim();

            if (!value) return;

            try {
              const coords = await getCoordinates(value);

              if (coords) {
                onSearch(coords); // send lat/lon to Map
              } else {
                alert("Location not found");
              }
            } catch (err) {
              console.error(err);
              alert("Error fetching location");
            }
          }
        }}
      />
    </div>
  );
}