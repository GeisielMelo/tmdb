const RADIUS = 40
const LENGTH = 2 * Math.PI * RADIUS

export function Score({ vote }: { vote: number }) {
  const percent = Math.round(vote * 10)
  const circle = { cx: 50, cy: 50, r: RADIUS, fill: 'none', strokeWidth: 8 }

  return (
    <svg viewBox='0 0 100 100' role='img' aria-label={`Score: ${percent}%`} className='h-[50px] w-[50px]'>
      <circle {...circle} stroke='lightgray' />
      <circle
        {...circle}
        className='animate-score'
        stroke='green'
        strokeDasharray={LENGTH}
        strokeDashoffset={LENGTH * (1 - percent / 100)}
        transform='rotate(-90 50 50)'
      />
      <text x='50' y='50' fill='white' fontSize='24' textAnchor='middle' dominantBaseline='central'>
        {percent}%
      </text>
    </svg>
  )
}
