import React, {useEffect, useRef, useState} from 'react';
import styles from './styles.module.css';

export default function AudioPlayer({src}) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const synthRef = useRef(null);
  const [domText, setDomText] = useState('');


  useEffect(() => {
    // Only run in the browser
    try {
      synthRef.current = typeof window !== 'undefined' ? window.speechSynthesis : null;
      const md = document.querySelector('.markdown');
      if (md) {
        const text = md.innerText || md.textContent || '';
        setDomText(text);
      }

      // Verify that audio src exists; prefer mp3 over wav if both present
      (async () => {
        if (!src) return;
        // Try HEAD for src
        try {
          const resp = await fetch(src, { method: 'HEAD' });
          if (resp.ok) {
            return; // src exists
          }
        } catch (e) {
          // fall through
        }
        // Attempt fallback: if src endswith .mp3 but alt wav exists, fallback
        const alt = src.replace(/\.mp3$/i, '.wav');
        if (alt !== src) {
          try {
            const r2 = await fetch(alt, { method: 'HEAD' });
            if (r2.ok && audioRef.current) {
              audioRef.current.src = alt;
            }
          } catch (e) { /* ignore */ }
        }
      })();
    } catch (e) {
      // ignore
    }
  }, [src]);

  useEffect(() => {
    return () => {
      // cleanup
      if (synthRef.current && synthRef.current.speaking) {
        synthRef.current.cancel();
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = async () => {
    if (src) {
      // Use HTML5 audio
      const audio = audioRef.current;
      if (!audio) return;
      if (audio.paused) {
        await audio.play();
        setPlaying(true);
      } else {
        audio.pause();
        setPlaying(false);
      }
      return;
    }

    // No source — use SpeechSynthesis fallback
    if (!synthRef.current) return;
    if (synthRef.current.speaking) {
      synthRef.current.cancel();
      setPlaying(false);
      return;
    }
    const text = domText;
    if (!text) return;
    const ut = new SpeechSynthesisUtterance(text);
    // Voice selection: pick the default or 'en-US' variant
    const voices = synthRef.current.getVoices ? synthRef.current.getVoices() : [];
    const voice = voices.find(v => v.lang.startsWith('en')) || voices[0];
    if (voice) ut.voice = voice;
    ut.onend = () => setPlaying(false);
    synthRef.current.speak(ut);
    setPlaying(true);
  };

  const handleError = () => {
    if (!src) return;
    // If src endswith .mp3 try .wav fallback
    if (src.endsWith('.mp3')) {
      const alt = src.replace(/\.mp3$/i, '.wav');
      if (audioRef.current) audioRef.current.src = alt;
    }
  };

  return (
    <div className={styles.audioPlayer}>
      <div className={styles.controls}>
        <button onClick={togglePlay} className={styles.btn} aria-label="Play chapter audio">
          {playing ? 'Pause' : 'Listen'}
        </button>
        {src && (
          <a href={src} download className={styles.download} aria-label="Download chapter audio">
            Download
          </a>
        )}
      </div>
      {src && (
        <audio ref={audioRef} src={src} onEnded={() => setPlaying(false)} onError={handleError} hidden />
      )}
    </div>
  );
}
