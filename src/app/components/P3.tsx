import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
    onClick?: () => void
}

export default function P3({ children, className , onClick}: Props) {
  return (
    <p className={className} onClick={onClick}>{children}</p>
  )
}