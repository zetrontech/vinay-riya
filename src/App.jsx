import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { couple, ceremony, events, gallery, reception, venue, closing, RECEPTION_ONLY } from './data'
import Reveal from './components/Reveal'
import Panel from './components/Panel'
import DateRow from './components/DateRow'
import ScratchDate from './components/ScratchDate'
import Countdown from './components/Countdown'
import Calendar from './components/Calendar'
import Credit from './components/Credit'
import { MusicButton, useMusic } from './components/Music'
import AutoScroll from './components/AutoScroll'

function Opening({ onOpen }) {
  return (
    <motion.div
      className="opening"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
    >
      <motion.div
        className="opening-card"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="oc-flower tl" aria-hidden="true" />
        <span className="oc-flower br" aria-hidden="true" />
        <div className="oc-heart" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22"><path fill="#fff" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" /></svg>
        </div>
        <p className="oc-names">
          <span>{couple.groom}</span>
          <i>&amp;</i>
          <span>{couple.bride}</span>
          <em className="alt-name">({couple.brideAlt})</em>
        </p>
        <div className="oc-rule" aria-hidden="true"><span>♛</span></div>
        <p className="oc-sub">Cordially invite you</p>
        <p className="oc-small">to celebrate our wedding with our family</p>
        <button className="oc-open" onClick={onOpen}>Open</button>
      </motion.div>
    </motion.div>
  )
}

function Hero() {
  return (
    <header className="hero">
      <div className="hero-top">
        <span className="h-bells" aria-hidden="true" />
        <span className="h-flower1" aria-hidden="true" />
        <div className="h-arch">
          <span className="h-arch-frame" aria-hidden="true" />
          <motion.span
            className="h-ganesha"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          />
          <motion.h1
            className="h-names"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span>{couple.groom}</span>
            <i>&amp;</i>
            <span>{couple.bride}</span>
            <em className="alt-name">({couple.brideAlt})</em>
          </motion.h1>
        </div>
      </div>
      <div className="hero-scene" aria-hidden="true">
        <span className="s-castle" />
        <span className="s-sandstone" />
        <span className="s-flower l" />
        <span className="s-flower r" />
        <span className="s-fence" />
      </div>
    </header>
  )
}

export default function App() {
  const [opened, setOpened] = useState(false)
  const music = useMusic('/media/song.mp3')

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
  }, [opened])

  const open = () => {
    setOpened(true)
    music.play()
    window.scrollTo(0, 0)
  }

  return (
    <>
      <AnimatePresence>{!opened && <Opening key="open" onOpen={open} />}</AnimatePresence>

      <main className="card">
        <div className="paper" aria-hidden="true" />
        <Hero />

        {/* Ceremony info + couple + events */}
        <Panel side="left">
          <Reveal>
            <h2 className="sec-title">{ceremony.title}</h2>
            <div className="invite-lines">
              {ceremony.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </Reveal>
          <Reveal className="couple">
            <h3>{couple.groom}</h3>
            <small>Groom</small>
            <div className="amp">&amp;</div>
            <h3>{couple.bride}</h3>
            <p className="alt-name">({couple.brideAlt})</p>
            <small>Bride</small>
          </Reveal>
          {!RECEPTION_ONLY && events.map((e) => (
            <Reveal className="event" key={e.name}>
              <p className="ev-name">{e.name}</p>
              <p className="ev-time">At {e.time}</p>
              {e.place && <p className="ev-place">{e.place}</p>}
              <DateRow {...e} />
            </Reveal>
          ))}
          <Reveal>
            <img className="gold-line" src="/images/gold-line.webp" alt="" />
          </Reveal>
          <Reveal>
            <h2 className="sec-title gallery-title">Photo Gallery</h2>
          </Reveal>
          <div className="gallery">
            {gallery.map((src, i) => (
              <Reveal key={src}>
                <img src={src} alt={`${couple.groom} and ${couple.bride} ${i + 1}`} loading="lazy" />
              </Reveal>
            ))}
          </div>
        </Panel>

        {/* Reception info, scratch date, countdown, calendar, venue */}
        <Panel side="right">
          <Reveal>
            <h2 className="sec-title">Reception Info</h2>
            <p className="rc-lead">The reception will take place at:</p>
            <p className="rc-time">{reception.time}</p>
          </Reveal>
          <Reveal>
            <ScratchDate {...reception} />
          </Reveal>
          <Reveal>
            <Countdown />
          </Reveal>
          <Reveal>
            <Calendar />
          </Reveal>
          <Reveal className="venue">
            <h2 className="sec-title small">{venue.title}</h2>
            <p className="venue-line">{venue.line}</p>
            <div className="map-wrap">
              <iframe
                title="Venue map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(venue.mapQuery)}&ll=${venue.lat},${venue.lng}&z=16&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a className="map-open" href={venue.mapsUrl} target="_blank" rel="noreferrer">
                Open in Maps
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" /></svg>
              </a>
            </div>
            <a className="directions" href={venue.directionsUrl} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M3 11l18-8-8 18-2-8-8-2z" /></svg>
              Get directions
            </a>
          </Reveal>
        </Panel>

        <footer className="closing">
          <Reveal>
            <img className="gold-line" src="/images/gold-line.webp" alt="" />
            <p className="closing-text">{closing}</p>
          </Reveal>
          <div className="closing-scene" aria-hidden="true" />
          <div className="credit-strip"><Credit /></div>
        </footer>
      </main>

      {opened && <MusicButton music={music} />}
      {opened && <AutoScroll />}
    </>
  )
}
