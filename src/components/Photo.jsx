import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import { HERO_IMAGE } from '../data/sampleData'

export default function Photo({ src, alt, className = '', ...props }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const currentSrc = failedSrc === src ? HERO_IMAGE : src
  const fallbackFailed = src === HERO_IMAGE && failedSrc === HERO_IMAGE

  if (!src || fallbackFailed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-beige text-cocoa/40 ${className}`}>
        <ImageOff size={24} aria-hidden="true" />
      </div>
    )
  }

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      className={className}
      onError={() => setFailedSrc(currentSrc)}
    />
  )
}
