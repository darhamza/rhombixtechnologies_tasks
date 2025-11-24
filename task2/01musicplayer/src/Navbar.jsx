export default function Navbar({ searchQuery, setSearchQuery }) {
  return (
    <nav className="flex items-center justify-between bg-gray-900 text-white px-6 py-3">
      <h2 className="text-xl font-bold">Music Player</h2>
      <input
        type="text"
        placeholder="Search songs..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="px-3 py-2 rounded-md text-black outline-none w-52"
      />
    </nav>
  );
}
