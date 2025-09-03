import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
    onClick?: () => void
}

export default function A_href({ children, className , onClick}: Props) {
  return (
    <a href="#" className={className} onClick={onClick}> {children} 
    </a>
  )
}