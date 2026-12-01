import React from 'react'

interface CraftCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  hoverable?: boolean
}

export const CraftCard: React.FC<CraftCardProps> = ({
  children,
  className = '',
  hoverable = true,
  ...props
}) => {
  return (
    <div
      className={`relative rounded-xl border border-white/[0.08] bg-[#11141c] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ${
        hoverable
          ? 'transition-colors duration-150 hover:bg-[#151922] hover:border-white/[0.14]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
