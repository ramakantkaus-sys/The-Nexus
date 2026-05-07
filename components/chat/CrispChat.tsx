"use client"
import { useEffect } from 'react'

// Get your Website ID from Crisp dashboard → Settings → Website Settings
const CRISP_WEBSITE_ID = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID

declare global {
  interface Window {
    $crisp: any[]
    CRISP_WEBSITE_ID: string
  }
}

export function CrispChat() {
  useEffect(() => {
    if (!CRISP_WEBSITE_ID) return

    window.$crisp = []
    window.CRISP_WEBSITE_ID = CRISP_WEBSITE_ID

    const script = document.createElement('script')
    script.src = 'https://client.crisp.chat/l.js'
    script.async = true
    document.head.appendChild(script)

    // Apply dark theme styling once loaded
    script.onload = () => {
      if (window.$crisp) {
        window.$crisp.push(['config', 'color:theme', ['cyan']])
        window.$crisp.push(['config', 'position:reverse', [true]])
      }
    }

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  return null
}
