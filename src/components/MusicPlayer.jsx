import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, ChevronDown, ChevronUp } from 'lucide-react';

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleFirstClick = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {});
      }
      document.removeEventListener('click', handleFirstClick);
    };
    document.addEventListener('click', handleFirstClick);
    return () => document.removeEventListener('click', handleFirstClick);
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !audioRef.current.muted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const pct = (audioRef.current.currentTime / audioRef.current.duration) * 100;
    setProgress(pct);
  };

  const handleProgressClick = (e) => {
    if (!audioRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    audioRef.current.currentTime = pct * audioRef.current.duration;
  };

  return (
    <>
      {/* Toggle button: on top of player when show, at bottom when hide */}
      <button
        className={`music-toggle-btn ${isVisible ? 'music-toggle-show' : 'music-toggle-hide'}`}
        onClick={() => setIsVisible(!isVisible)}
        title={isVisible ? 'Sembunyikan Player' : 'Tampilkan Player'}
      >
        {isVisible ? <ChevronDown size={20} /> : <ChevronUp size={20} />}
      </button>

      {/* Player always in DOM, just slides up/down via CSS */}
      <div className={`music-player ${isVisible ? 'music-player-show' : 'music-player-hide'}`}>
        <audio
          ref={audioRef}
          src="/assets/music/billie-jeans.mp3"
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => {
            setIsPlaying(false);
            setProgress(0);
            if (audioRef.current) audioRef.current.currentTime = 0;
          }}
          loop
        />

        <div className="music-player-inner">
          {/* Left: Song info */}
          <div className="music-info">
            <div className="music-thumb">
              <img
                src="/assets/music/Billie_Jean_Single.jpg"
                alt="Billie Jean"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <span className="music-thumb-placeholder">
                <img src="/assets/Billie_Jean_Single.jpg" alt="" />
              </span>
            </div>
            <div>
              <div className="music-title">Billie Jean</div>
              <div className="music-artist">Michael Jackson</div>
            </div>
          </div>

          <div className="music-controls">
            <button className="music-play-btn" onClick={togglePlay}>
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <div className="music-progress" onClick={handleProgressClick}>
              <div className="music-progress-bg">
                <div
                  className="music-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right: Volume */}
          <button className="music-vol-btn" onClick={toggleMute}>
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>
      </div>
    </>
  );
};

export default MusicPlayer;