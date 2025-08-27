import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
}

export default function A_href({ children, className}: Props) {
  return (
    <a href="#" className={className}>
        {children}
    </a>
  )
}