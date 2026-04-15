import { useEffect, useState } from "react";
import { fetchWildfires } from "../services/eonet";

export default function useWildfires() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchWildfires().then(setEvents);
  }, []);

  return events;
}