import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { SETS } from './sets/index.js'
import { SEASON1_SETS } from './season1/index.js'

const STORAGE_KEY = 'ox-showcase-v2'
const ALL_SETS = [...SETS, ...SEASON1_SETS]

const ShowcaseContext = createContext(null)

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

export function ShowcaseProvider({ children }) {
  const saved = useMemo(loadSaved, [])

  const [hidden, setHidden] = useState(() => {
    const valid = Array.isArray(saved.hidden)
      ? saved.hidden.filter((id) => SETS.some((s) => s.id === id))
      : []
    if (valid.length >= SETS.length) return []
    return valid
  })

  const [defaultSetId, setDefaultSetId] = useState(() => {
    const candidates = SETS.filter((s) => !saved.hidden?.includes(s.id))
    if (saved.default && candidates.some((s) => s.id === saved.default)) return saved.default
    return (candidates[0] || SETS[0]).id
  })

  const visibleSets = useMemo(() => SETS.filter((s) => !hidden.includes(s.id)), [hidden])

  const [setId, setSetIdState] = useState(() => {
    if (saved.set && !saved.hidden?.includes(saved.set) && SETS.some((s) => s.id === saved.set)) {
      return saved.set
    }
    return defaultSetId
  })

  const [lastDesign, setLastDesign] = useState(() =>
    saved.last && typeof saved.last === 'object' ? saved.last : {},
  )

  const isSeason1 = useMemo(
    () => SEASON1_SETS.some((s) => s.id === setId) && !SETS.some((s) => s.id === setId),
    [setId],
  )

  const activeSet = useMemo(() => {
    if (isSeason1) return SEASON1_SETS.find((s) => s.id === setId) || visibleSets[0]
    return visibleSets.find((s) => s.id === setId) || visibleSets[0]
  }, [isSeason1, visibleSets, setId])

  const activeSetId = activeSet?.id

  const designId = useMemo(() => {
    if (!activeSet) return undefined
    const remembered = lastDesign[activeSetId]
    if (remembered && activeSet.designs.some((d) => d.id === remembered)) return remembered
    return activeSet.designs[0].id
  }, [activeSet, activeSetId, lastDesign])

  useEffect(() => {
    try {
      const persistedSet = SETS.some((s) => s.id === setId) ? setId : defaultSetId
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ set: persistedSet, last: lastDesign, hidden, default: defaultSetId }),
      )
    } catch {
      /* storage unavailable */
    }
  }, [setId, lastDesign, hidden, defaultSetId])

  const setSet = useCallback(
    (nextId) => {
      if (visibleSets.some((s) => s.id === nextId) || SEASON1_SETS.some((s) => s.id === nextId)) {
        setSetIdState(nextId)
      }
    },
    [visibleSets],
  )

  const setDesign = useCallback(
    (nextDesignId) => {
      if (!activeSet?.designs.some((d) => d.id === nextDesignId)) return
      setLastDesign((prev) => ({ ...prev, [activeSetId]: nextDesignId }))
    },
    [activeSet, activeSetId],
  )

  const cyclePool = useMemo(() => (isSeason1 ? SEASON1_SETS : visibleSets), [isSeason1, visibleSets])

  const cycleSet = useCallback(
    (dir) => {
      if (cyclePool.length < 2) return
      const i = cyclePool.findIndex((s) => s.id === activeSetId)
      setSet(cyclePool[(i + dir + cyclePool.length) % cyclePool.length].id)
    },
    [cyclePool, activeSetId, setSet],
  )

  const toggleSetVisible = useCallback(
    (targetId) => {
      if (hidden.includes(targetId)) {
        setHidden(hidden.filter((id) => id !== targetId))
        return
      }
      if (targetId === setId) return
      if (SETS.length - hidden.length <= 1) return
      if (targetId === defaultSetId) {
        const remaining = SETS.filter((s) => s.id !== targetId && !hidden.includes(s.id))
        setDefaultSetId(remaining[0]?.id || SETS[0].id)
      }
      setHidden([...hidden, targetId])
    },
    [hidden, setId, defaultSetId],
  )

  const makeDefaultSet = useCallback((targetId) => {
    if (SETS.some((s) => s.id === targetId)) setDefaultSetId(targetId)
  }, [])

  const jumpToDesign = useCallback((targetSetId, targetDesignId) => {
    const targetSet = ALL_SETS.find((s) => s.id === targetSetId)
    if (!targetSet) return
    if (SETS.some((s) => s.id === targetSetId)) {
      setHidden((prev) => (prev.includes(targetSetId) ? prev.filter((id) => id !== targetSetId) : prev))
    }
    setSetIdState(targetSetId)
    if (targetDesignId && targetSet.designs.some((d) => d.id === targetDesignId)) {
      setLastDesign((prev) => ({ ...prev, [targetSetId]: targetDesignId }))
    }
  }, [])

  const value = useMemo(
    () => ({
      sets: SETS,
      season1Sets: SEASON1_SETS,
      visibleSets: cyclePool,
      activeSet,
      setId: activeSetId,
      isSeason1,
      designId,
      setSet,
      setDesign,
      cycleSet,
      hidden,
      toggleSetVisible,
      defaultSetId,
      makeDefaultSet,
      jumpToDesign,
    }),
    [
      cyclePool,
      activeSet,
      activeSetId,
      isSeason1,
      designId,
      setSet,
      setDesign,
      cycleSet,
      hidden,
      toggleSetVisible,
      defaultSetId,
      makeDefaultSet,
      jumpToDesign,
    ],
  )

  return <ShowcaseContext.Provider value={value}>{children}</ShowcaseContext.Provider>
}

export function useShowcase() {
  const ctx = useContext(ShowcaseContext)
  if (!ctx) throw new Error('useShowcase must be used within ShowcaseProvider')
  return ctx
}
