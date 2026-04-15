export default function InfoPanel({ selected }) {
  if (!selected) return null;

  return (
    <div style={{
      position: "absolute",
      left: 20,
      bottom: 20,
      background: "#111",
      padding: 15,
      borderRadius: 10
    }}>
      <h3>{selected.title}</h3>
      <p>{new Date(selected.date).toLocaleString()}</p>
    </div>
  );
}