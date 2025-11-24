export default function MusicList({ filteredSongs, songs, setCurrentSongIndex }) {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">Playlist</h3>
      {filteredSongs.length === 0 ? (
        <p className="text-gray-500">No songs found 😔</p>
      ) : (
        <ul className="space-y-3">
          {filteredSongs.map((song) => {
            const index = songs.indexOf(song);
            return (
              <li
                key={index}
                className="bg-white rounded-xl shadow p-4 flex justify-between items-center hover:bg-gray-50 transition"
              >
                <div>
                  <h4 className="text-lg font-medium text-gray-800">{song.title}</h4>
                  <p className="text-sm text-gray-500">{song.artist}</p>
                </div>
                <button
                  className="text-blue-600 hover:text-blue-800 font-semibold"
                  onClick={() => setCurrentSongIndex(index)}
                >
                  ▶️ Play
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
