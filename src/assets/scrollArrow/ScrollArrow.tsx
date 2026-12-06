import s from './ScrollArrow.module.css'

function ScrollArrow({ label }: { label: string }) {
  return (
    <div className={s.container}>
      <a aria-label={label} className={s.link} href="#about">
        <div className={s.chevron} />
        <div className={s.chevron} />
        <div className={s.chevron} />
      </a>
    </div>
  )
}

export default ScrollArrow
