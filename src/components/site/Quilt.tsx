import React from 'react'

/**
 * A patchwork of simple shapes, one tile per family, teacher and neighbor.
 * It is decoration only, so assistive technology skips it.
 */
const TILE = 60
const TEAL = '#2a6682'
const SKY = '#cfe3ec'
const ORANGE = '#f58629'
const YELLOW = '#f5c045'
const WHITE = '#ffffff'

type Draw = (a: string, b: string, c: string) => React.ReactNode

const patterns: readonly Draw[] = [
  // Quarter circles that meet across tiles.
  (a, b) => (
    <>
      <rect width={TILE} height={TILE} fill={a} />
      <path d={`M0 0H${TILE}A${TILE} ${TILE} 0 0 1 0 ${TILE}Z`} fill={b} />
    </>
  ),
  // Half-square triangle.
  (a, b) => (
    <>
      <rect width={TILE} height={TILE} fill={a} />
      <path d={`M0 ${TILE}L${TILE} 0V${TILE}Z`} fill={b} />
    </>
  ),
  // Four petals.
  (a, b, c) => (
    <>
      <rect width={TILE} height={TILE} fill={a} />
      <path d="M30 30Q30 0 60 0Q60 30 30 30Q30 60 0 60Q0 30 30 30Z" fill={b} />
      <path d="M30 30Q0 30 0 0Q30 0 30 30Q60 30 60 60Q30 60 30 30Z" fill={c} />
    </>
  ),
  // Sun.
  (a, b, c) => (
    <>
      <rect width={TILE} height={TILE} fill={a} />
      <circle cx="30" cy="30" r="22" fill={b} />
      <circle cx="30" cy="30" r="10" fill={c} />
    </>
  ),
  // Stacked blocks.
  (a, b, c) => (
    <>
      <rect width={TILE} height={TILE} fill={a} />
      <rect y="30" width="30" height="30" fill={b} />
      <rect x="30" width="30" height="30" fill={c} />
    </>
  ),
]

const palettes: readonly (readonly [string, string, string])[] = [
  [SKY, TEAL, YELLOW],
  [YELLOW, ORANGE, WHITE],
  [TEAL, YELLOW, SKY],
  [WHITE, SKY, TEAL],
  [ORANGE, YELLOW, TEAL],
  [SKY, WHITE, ORANGE],
]

export default function Quilt({
  columns,
  rows,
  className = '',
}: {
  columns: number
  rows: number
  className?: string
}) {
  const tiles = Array.from({ length: columns * rows }, (_, index) => {
    const x = index % columns
    const y = Math.floor(index / columns)
    const draw = patterns[(x * 2 + y * 3 + x * y) % patterns.length]
    const [a, b, c] = palettes[(x + y * 2 + ((x * y) % 3)) % palettes.length]
    const turn = ((x + y * 3) % 4) * 90
    return (
      <g
        key={`${x}-${y}`}
        transform={`translate(${x * TILE} ${y * TILE}) rotate(${turn} ${TILE / 2} ${TILE / 2})`}
      >
        {draw(a, b, c)}
      </g>
    )
  })

  return (
    <svg
      viewBox={`0 0 ${columns * TILE} ${rows * TILE}`}
      className={`block h-auto w-full ${className}`}
      aria-hidden="true"
      focusable="false"
      shapeRendering="geometricPrecision"
    >
      {tiles}
    </svg>
  )
}
