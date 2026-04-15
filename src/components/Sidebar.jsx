import { useState } from "react";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  const [active, setActive] = useState("dashboard");

  const item = (name) => (
    <button
      onClick={() => setActive(name)}
      className={`${styles.item} ${
        active === name ? styles.active : ""
      }`}
    >
      {name}
    </button>
  );

  return (
    <div className={styles.sidebar}>
      <h1 className={styles.title}>🔥 Wildfire</h1>

      <nav className={styles.nav}>
        {item("dashboard")}
        {item("active fires")}
        {item("analytics")}
      </nav>

      <div className={styles.footer}>Data: NASA EONET</div>
    </div>
  );
}