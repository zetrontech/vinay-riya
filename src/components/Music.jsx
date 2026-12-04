import { useEffect, useRef, useState } from 'react'

export function useMusic(src) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const a = new Audio(src)
    a.loop = true
    a.preload = 'auto'
    a.volume = 0.8
    a.addEventListener('play', () => setPlaying(true))
    a.addEventListener('pause', () => setPlaying(false))
    audio.current = a
    const onHide = () => document.hidden && a.pause()
    document.addEventListener('visibilitychange', onHide)
    return () => { a.pause(); document.removeEventListener('visibilitychange', onHide) }
  }, [src])
  return {
    playing,
    play: () => audio.current?.play().catch(() => {}),
    toggle: () => (audio.current?.paused ? audio.current.play().catch(() => {}) : audio.current?.pause()),
  }
}

export function MusicButton({ music }) {
  return (
    <button className={'music-btn' + (music.playing ? ' on' : '')} onClick={music.toggle} aria-label={music.playing ? 'Pause music' : 'Play music'}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M9 17.5V6.2l10-2.2v11.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="6.6" cy="17.6" r="2.6" />
        <circle cx="16.6" cy="15.4" r="2.6" />
      </svg>
      {!music.playing && <span className="mb-slash" />}
    </button>
  )
}
