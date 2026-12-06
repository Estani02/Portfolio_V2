'use client'

import useIntersection from '@/hooks/useIntersection'

import styles from './Reveal.module.css'

const COLOR_LIST = ['#7f00ff', '#ff00ff', '#0000ff', '#007fff', '#00ffff']

// El color sale del texto (siempre el mismo), así servidor y navegador renderizan igual.
// Antes se usaba Math.random() y React marcaba un error de hidratación.
function colorFor(text: string) {
  let hash = 0

  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) | 0

  return COLOR_LIST[Math.abs(hash) % COLOR_LIST.length]
}

function Reveal({ content }: { content: string }) {
  const { elementRef, isIntersecting } = useIntersection(0.5, true)

  return (
    <span ref={elementRef} className={`${styles.reveal} ${isIntersecting ? styles.loaded : ''}`}>
      <span
        aria-hidden="true"
        className={styles.cover}
        style={{ backgroundColor: colorFor(content) }}
      />
      <span className={`${styles.text} dark:text-white`}>{content}</span>
    </span>
  )
}

export default Reveal
