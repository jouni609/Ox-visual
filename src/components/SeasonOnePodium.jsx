import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { PODIUM_CATEGORIES, PODIUM_DATA } from './season1Data.js'
import { PodiumOxArt } from './SeasonOneOxen.jsx'
import './seasononepodium.css'

export default function SeasonOnePodium({ activeSetId, onJumpLive }) {
  const prefersReducedMotion = useReducedMotion()
  const [category, setCategory] = useState('galleries')
  const [selectedRank, setSelectedRank] = useState(1)
  const [hoveredRank, setHoveredRank] = useState(null)
  const [noddingRank, setNoddingRank] = useState(null)
  const [liveStatus, setLiveStatus] = useState('')
  const nodTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (nodTimerRef.current) window.clearTimeout(nodTimerRef.current)
    }
  }, [])

  const items = PODIUM_DATA[category] || PODIUM_DATA.galleries
  const ordered = useMemo(() => [items[1], items[0], items[2]], [items])
  const selectedItem = items[selectedRank - 1] || items[0]
  const spotlightRank = hoveredRank || selectedRank
  const isShame = category === 'shame'

  const selectOx = useCallback(
    (rank) => {
      setSelectedRank(rank)
      const target = items[rank - 1]
      if (target) {
        setLiveStatus(`${target.place}: ${target.name} by ${target.model}.`)
      }
      if (!prefersReducedMotion) {
        if (nodTimerRef.current) window.clearTimeout(nodTimerRef.current)
        setNoddingRank(rank)
        nodTimerRef.current = window.setTimeout(() => {
          setNoddingRank(null)
          nodTimerRef.current = null
        }, 560)
      }
    },
    [items, prefersReducedMotion],
  )

  const handleTabKeyDown = useCallback((e, idx) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    const dir = e.key === 'ArrowRight' ? 1 : -1
    const next = PODIUM_CATEGORIES[(idx + dir + PODIUM_CATEGORIES.length) % PODIUM_CATEGORIES.length]
    setCategory(next.id)
    setSelectedRank(1)
    setHoveredRank(null)
    const btn = document.getElementById(`s1-cat-${next.id}`)
    if (btn) btn.focus()
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return
      if (e.key === '1' || e.key === '2' || e.key === '3') {
        selectOx(Number(e.key))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectOx])

  const spotlightAngle = spotlightRank === 2 ? '-15deg' : spotlightRank === 3 ? '15deg' : '0deg'

  return (
    <div className="s1-embedded">
      <div className="s1-sr-only" aria-live="polite">
        {liveStatus}
      </div>

      <div className="s1-subbar">
        <div className="s1-tabs" role="tablist" aria-label="Season 1 podium category">
          {PODIUM_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.id}
              id={`s1-cat-${cat.id}`}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              aria-controls="s1-stage-panel"
              tabIndex={category === cat.id ? 0 : -1}
              className={category === cat.id ? 'is-on' : ''}
              onClick={() => {
                setCategory(cat.id)
                setSelectedRank(1)
                setHoveredRank(null)
                setLiveStatus(`Viewing Season 1 ${cat.label}.`)
              }}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <span className="s1-hint">Click an ox or press 1–3</span>
      </div>

      <div id="s1-stage-panel" role="tabpanel" aria-labelledby={`s1-cat-${category}`}>
        <section
          className={`s1-stage${isShame ? ' is-shame' : ''}`}
          style={{ '--spot-angle': spotlightAngle, '--spot-color': selectedItem.glow }}
          aria-label="Season 1 podium stage"
        >
          <div className="s1-spotlight" aria-hidden="true" />

          <div className="s1-podium-row">
            {ordered.map((item) => {
              const isSelected = selectedRank === item.rank
              const isViewing = item.liveTarget?.setId === activeSetId
              const isNodding = noddingRank === item.rank
              const pedestalHeight = isShame
                ? item.rank === 1
                  ? 56
                  : item.rank === 2
                    ? 74
                    : 92
                : item.rank === 1
                  ? 106
                  : item.rank === 2
                    ? 82
                    : 64
              const toneClass = isShame
                ? 'is-shame-block'
                : item.rank === 1
                  ? 'is-gold'
                  : item.rank === 2
                    ? 'is-silver'
                    : 'is-bronze'

              return (
                <div
                  key={`${category}-${item.id}`}
                  className={`s1-slot${isSelected ? ' is-selected' : ''}`}
                >
                  <button
                    type="button"
                    className="s1-ox-btn"
                    onClick={() => selectOx(item.rank)}
                    onMouseEnter={() => setHoveredRank(item.rank)}
                    onMouseLeave={() => setHoveredRank(null)}
                    aria-pressed={isSelected}
                    aria-label={`${item.place}: ${item.name} by ${item.model}`}
                  >
                    <motion.div
                      className="s1-ox-figure"
                      animate={
                        isSelected && !prefersReducedMotion
                          ? { y: -4, scale: 1.02 }
                          : { y: 0, scale: 1 }
                      }
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <PodiumOxArt id={item.id} nod={isNodding && !prefersReducedMotion} />
                    </motion.div>

                    <motion.div
                      className={`s1-pedestal ${toneClass}`}
                      animate={{ height: pedestalHeight }}
                      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                      style={{ '--accent': item.accent }}
                    >
                      <span className="s1-place">
                        {item.place}
                        {isViewing ? ' · LIVE' : ''}
                      </span>
                      <span className="s1-pedestal-name">{item.name}</span>
                    </motion.div>
                  </button>
                </div>
              )
            })}
          </div>
        </section>

        <section className="s1-note" style={{ '--accent': selectedItem.accent }}>
          <div className="s1-note-copy">
            <span className="s1-note-meta">
              {selectedItem.place} · {selectedItem.model} · {selectedItem.meta}
            </span>
            <h3>{selectedItem.name}</h3>
            <p>{selectedItem.verdict}</p>
          </div>

          <div className="s1-note-aside">
            {selectedItem.designs ? (
              <div className="s1-chips">
                {selectedItem.designs.map((d) => (
                  <button
                    key={d.num}
                    type="button"
                    className="s1-chip is-live"
                    onClick={() => onJumpLive(selectedItem.liveTarget.setId, d.liveId)}
                    title={`Open ${d.name}`}
                  >
                    <i style={{ background: d.chip }} />
                    <span>{d.name}</span>
                  </button>
                ))}
              </div>
            ) : (
              <span className="s1-medium">{selectedItem.medium}</span>
            )}

            <button
              type="button"
              className="s1-live-link"
              onClick={() =>
                onJumpLive(selectedItem.liveTarget.setId, selectedItem.liveTarget.designId)
              }
            >
              {selectedItem.ctaLabel}
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
