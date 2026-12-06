import './SongWaves.css'

export function SongWaves({ playing }: { playing: boolean }) {
  return (
    <ul aria-hidden className={`wave-menu ${playing ? '' : 'paused'}`}>
      <li />
      <li />
      <li />
      <li />
      <li />
      <li />
      <li />
      <li />
      <li />
      <li />
    </ul>
  )
}
