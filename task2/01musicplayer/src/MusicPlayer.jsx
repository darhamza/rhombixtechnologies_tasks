import { useRef, useEffect } from "react";

export default function MusicPlayer({ songs, currentSongIndex, setCurrentSongIndex }) {
  const audioRef = useRef(null);
  const currentSong = songs[currentSongIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load(); // new src load
      audioRef.current.play(); // auto-play after load
    }
  }, [currentSongIndex]);

  // Next / Previous functions
  const prevSong = () => {
    setCurrentSongIndex(prev => prev === 0 ? songs.length - 1 : prev - 1);
  };

  const nextSong = () => {
    setCurrentSongIndex(prev => prev === songs.length - 1 ? 0 : prev + 1);
  };

  // Auto next on song end (song khatam ho gaya) to nextSong() call ho jaye auto play next song.
  const handleEnded = () => {
    nextSong();
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 shadow-2xl">
      <audio ref={audioRef} onEnded={handleEnded}>
        <source src={currentSong.src} type="audio/mp3" />
      </audio>

      <div className="flex items-center justify-between">
        {/* Current Song Info */}
        <div>
          <h4 className="text-lg font-semibold">{currentSong.title}</h4>
          <p className="text-sm text-gray-300">{currentSong.artist}</p>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-6 text-2xl">
          <button className="hover:text-gray-400 transition" onClick={prevSong}>⏮️</button>
          <button
            className="hover:text-gray-400 transition"
            onClick={() =>
              audioRef.current.paused
                ? audioRef.current.play()
                : audioRef.current.pause()
            }
          >
            ⏯️
          </button>
          <button className="hover:text-gray-400 transition" onClick={nextSong}>⏭️</button>
        </div>

        {/* Volume Slider */}
        <div className="flex items-center space-x-2">
          <span>🔉</span>
          <input
            type="range"
            min="0"
            max="1" //HTML audio volume range 0.0 se 1.0 tak hoti hai (100% volume)
            step="0.1"
            className="w-32"
            onChange={(e) => (audioRef.current.volume = e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
