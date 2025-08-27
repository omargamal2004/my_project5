import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
}

export default function Strong({ children, className}: Props) {
  return (
    <strong className={className}>{children}</strong>
  )
}