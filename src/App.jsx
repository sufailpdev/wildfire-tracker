import { useState } from "react";
import Layout from "./components/Layout";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Map from "./components/Map";

function App() {
  const [search, setSearch] = useState("");

  return (
    <Layout>
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Topbar onSearch={setSearch} />
        <Map search={search} />
      </div>
    </Layout>
  );
}

export default App;