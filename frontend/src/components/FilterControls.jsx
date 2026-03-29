export default function FilterControls({ filter, setFilter }) {
  return (
    <input
      type="text"
      placeholder="Filter tasks"
      className="border p-2 rounded mb-4 w-full"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
    />
  );
}
