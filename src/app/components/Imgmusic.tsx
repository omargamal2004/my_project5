import React from 'react'

type Props = {
  src: string
  alt: string
  className?: string
  children?: React.ReactNode
}

export default function Imgmusic({ src, alt, className, children }: Props) {
  return (
    <div className={className}>
      <img src={src} alt={alt} />
      {children}
    </div>
  )
}
