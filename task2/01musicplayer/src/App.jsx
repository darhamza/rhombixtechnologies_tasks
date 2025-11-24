import { useState } from "react";
import Navbar from "./Navbar";
import MusicList from "./MusicList";
import MusicPlayer from "./MusicPlayer";

export default function App() {
  const songs = [
    { title: "Love Story", artist: "Taylor Swift", src: "songs/love-story.mp3" },
    { title: "Shape of You", artist: "Ed Sheeran", src: "songs/shape-of-you.mp3" },
    { title: "Blinding Lights", artist: "The Weeknd", src: "songs/blinding-lights.mp3" },
    { title: "See You Again", artist: "Wiz Khalifa", src: "songs/see-you-again.mp3" }
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-200">
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <MusicList
        filteredSongs={filteredSongs}
        songs={songs}
        setCurrentSongIndex={setCurrentSongIndex}
      />
      <MusicPlayer
        songs={songs}
        currentSongIndex={currentSongIndex}
        setCurrentSongIndex={setCurrentSongIndex}
      />
    </div>
  );
}
