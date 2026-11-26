import React, { Children, cloneElement, isValidElement, useId } from 'react'
import type { CSSProperties, ReactNode, SVGProps } from 'react'
import './loader.css'

const defaultPath = 'M16.3 4.2 Q18.2 1.7 18 4.8 L17.2 14.9 Q17 17 19.1 17 H27 Q30 17 28.1 19.4 L15.7 35.8 Q13.8 38.3 14 35.2 L14.8 25.1 Q15 23 12.9 23 H5 Q2 23 3.9 20.6 Z'

export type LoaderProps = {
  size?: CSSProperties['width']
  color?: string
  gradient?: readonly [string, string]
  viewBox?: string
  children?: ReactNode
  label?: string
}

export function Loader({ size = 64, color = '#3ecf8e', gradient, viewBox = '0 0 32 40', children, label = 'Loading' }: LoaderProps) {
  const gradientId = useId()
  const shapes = children ?? <path d={defaultPath} />

  return (
    <span className="loader" role="status" aria-label={label} style={{ width: size, color }}>
      <svg viewBox={viewBox} aria-hidden="true">
        {gradient && (
          <defs>
            <linearGradient id={gradientId}>
              <stop offset="0%" stopColor={gradient[0]} />
              <stop offset="100%" stopColor={gradient[1]} />
            </linearGradient>
          </defs>
        )}
        <g className="loader-shapes" stroke={gradient ? `url(#${gradientId})` : 'currentColor'}>
          {Children.map(shapes, (shape) => isValidElement<SVGProps<SVGElement>>(shape) ? cloneElement(shape, { pathLength: 100 }) : shape)}
        </g>
      </svg>
    </span>
  )
}
