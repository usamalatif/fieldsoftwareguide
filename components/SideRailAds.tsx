'use client'

import { useEffect, useState } from 'react'
import { site } from '@/lib/site'

/**
 * Left and right side rail ads (160 x 600 skyscraper), fixed beside the content.
 * Shown only on wide screens where the gutters next to the 1100px content column
 * have room for a 160px unit. Below that width nothing renders, so mobile, tablet
 * and laptop layouts stay unchanged.
 * Renders nothing until site.adsenseClient and both rail slot IDs are set.
 */
const MIN_WIDTH = 1520
const W = 160
const H = 600

function Rail({ side, slot, client }: { side: 'left' | 'right'; slot: string; client: string }) {
  useEffect(() => {
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      /* script not ready, safe to ignore */
    }
  }, [])

  const pos = side === 'left' ? { right: 'calc(50% + 570px)' } : { left: 'calc(50% + 570px)' }

  return (
    <aside
      aria-label="Advertisement"
      className="fixed top-[96px] z-20"
      style={{ ...pos, width: W }}
    >
      <p className="mb-1 text-center text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
        Advertisement
      </p>
      <ins
        className="adsbygoogle"
        style={{ display: 'inline-block', width: W, height: H }}
        data-ad-client={client}
        data-ad-slot={slot}
      />
    </aside>
  )
}

export function SideRailAds() {
  const client = site.adsenseClient
  const { leftRail, rightRail } = site.adSlots
  const [wide, setWide] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${MIN_WIDTH}px)`)
    const update = () => setWide(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  if (!client || !leftRail || !rightRail || !wide) return null

  return (
    <>
      <Rail side="left" slot={leftRail} client={client} />
      <Rail side="right" slot={rightRail} client={client} />
    </>
  )
}
