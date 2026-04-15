import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css";

import { useEffect, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { fetchWildfires } from "../services/eonet";
import styles from "./Map.module.css";

// Fix Leaflet icons
delete L.Icon.Default.prototype._getIconUrl;

function getFireIcon(title) {
  const isBig = title.toLowerCase().includes("wildfire");

  return new L.Icon({
    iconUrl: isBig
      ? "https://cdn-icons-png.flaticon.com/512/785/785116.png" // big fire
      : "https://cdn-icons-png.flaticon.com/512/482/482631.png", // small fire
    iconSize: isBig ? [35, 35] : [25, 25],
    iconAnchor: [15, 30],
  });
}

// 🔥 Move map when search changes
function ChangeView({ center }) {
  const map = useMap();

  useEffect(() => {
    if (center?.lat) {
      map.setView([center.lat, center.lon], 6);
    }
  }, [center]);

  return null;
}

function Map({ search }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  // Fetch data
  useEffect(() => {
    fetchWildfires().then((data) => {
      setEvents(data || []);
      setLoading(false);
    });
  }, []);

  return (
    <div className={styles.container}>
      
      <MapContainer
        center={[20, 0]}
        zoom={2}
        className={styles.map}
      >
        {/* 🔥 Move map on search */}
        <ChangeView center={search} />

        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 🔥 CLUSTERING */}
        <MarkerClusterGroup>
          {events.map((event) => {
            if (!event.geometry?.length) return null;

            const geo = event.geometry[0];
            const [lng, lat] = geo.coordinates || [];

            if (!lat || !lng) return null;

            return (
              <Marker
                key={event.id}
                position={[lat, lng]}
                eventHandlers={{
                  click: () => setSelected(event),
                }}
                icon={getFireIcon(event.title)}
              >
                <Popup>
                  <strong>{event.title}</strong>
                  <br />
                  {new Date(geo.date).toLocaleString()}
                </Popup>
              </Marker>
            );
          })}
        </MarkerClusterGroup>
      </MapContainer>

      {/* 📊 Info Panel */}
      <div className={styles.panel}>
        <h3>Live Wildfires</h3>
        <p>🔥 {events.length} Active</p>
        <p>
          Location:{" "}
          {search?.lat
            ? `${search.lat.toFixed(2)}, ${search.lon.toFixed(2)}`
            : "Global"}
        </p>
      </div>

      {/* 🔄 Loader */}
      {loading && <div className={styles.loader}></div>}

      {/* 📍 Selected Info */}
      {selected && (
        <div className={styles.detail}>
          <h4>{selected.title}</h4>
          <p>{new Date(selected.geometry[0].date).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
}

export default Map;