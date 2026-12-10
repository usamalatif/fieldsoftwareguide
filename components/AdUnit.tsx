'use client'

import { useEffect } from 'react'
import { site } from '@/lib/site'

/**
 * CLS-safe AdSense slot. Reserves fixed dimensions BEFORE the ad loads.
 * Pre-approval (site.adsenseClient == null) renders nothing.
 */
type Format = 'leaderboard' | 'rectangle' | 'mpu'

const dims: Record<Format, { w: number; h: number; label: string }> = {
  leaderboard: { w: 728, h: 90, label: '728 × 90' },
  rectangle: { w: 336, h: 280, label: '336 × 280' },
  mpu: { w: 300, h: 250, label: '300 × 250' },
}

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

export function AdUnit({
  slot,
  format = 'leaderboard',
  note = '',
  className = '',
}: {
  slot: string
  format?: Format
  note?: string
  className?: string
}) {
  const client = site.adsenseClient
  const { w, h } = dims[format]
  const placeholder = /^0+\d?$/.test(slot)

  useEffect(() => {
    if (!client || placeholder) return
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      /* not ready, safe to ignore */
    }
  }, [client, placeholder])

  // Pre-approval, or a placeholder slot such as 0000000001: render nothing, so no empty
  // boxes or invalid ad requests ship.
  if (!client || placeholder) return null

  return (
    <div className={`mx-auto my-9 ${className}`} style={{ maxWidth: '100%', width: w }}>
      <div
        style={{ height: h }}
        className="flex w-full max-w-full flex-col items-center justify-center overflow-hidden rounded-[10px]"
      >
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%', height: h }}
          data-ad-client={client}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  )
}
