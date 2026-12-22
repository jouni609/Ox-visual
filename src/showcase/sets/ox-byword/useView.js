import { useEffect, useState } from 'react'

const read = () => ({ w: document.documentElement.clientWidth, h: window.innerHeight })

export function useView() {
  const [view, setView] = useState(read)
  useEffect(() => {
    let wait
    const on = () => {
      clearTimeout(wait)
      wait = setTimeout(() => setView((v) => { const n = read(); return n.w === v.w && n.h === v.h ? v : n }), 120)
    }
    window.addEventListener('resize', on)
    return () => { clearTimeout(wait); window.removeEventListener('resize', on) }
  }, [])
  return { ...view, tall: view.w / view.h < 0.85 }
}
