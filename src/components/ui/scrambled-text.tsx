import { useEffect, useMemo, useRef, useState, type HTMLAttributes, type PointerEvent } from 'react'
import { cn } from '@/lib/utils'

type ScrambledTextProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  children: string
  radius?: number
  duration?: number
  scrambleChars?: string
  intro?: boolean
}

const DEFAULT_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>-_\\/[]{}—=+*^?#'

function ScrambledText({
  children,
  radius = 100,
  duration = 1.2,
  scrambleChars = DEFAULT_GLYPHS,
  intro = true,
  className,
  ...props
}: ScrambledTextProps) {
  const { onPointerMove, onPointerLeave, ...spanProps } = props
  const characters = useMemo(() => Array.from(children), [children])
  const glyphs = useMemo(() => Array.from(scrambleChars), [scrambleChars])
  const [visible, setVisible] = useState(characters)
  const glyphRefs = useRef<Array<HTMLSpanElement | null>>([])
  const timerRefs = useRef<Array<ReturnType<typeof setTimeout> | undefined>>([])
  const introTimers = useRef<Array<ReturnType<typeof setTimeout>>>([])
  const reduceMotion = useRef(false)
  const safeRadius = Math.max(1, radius)
  const safeDuration = Math.max(0.08, duration)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduceMotion.current = media.matches
    const update = () => {
      reduceMotion.current = media.matches
      if (media.matches) setVisible(characters)
    }
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [characters])

  useEffect(() => {
    setVisible(characters)
    timerRefs.current.forEach((timer) => timer && clearTimeout(timer))
    introTimers.current.forEach(clearTimeout)
    introTimers.current = []
    if (!intro || reduceMotion.current || characters.length === 0) return

    const randomGlyph = (character: string) =>
      character === ' ' || glyphs.length === 0 ? character : glyphs[Math.floor(Math.random() * glyphs.length)]
    setVisible(characters.map(randomGlyph))
    const interval = Math.max(12, (safeDuration * 1000) / characters.length)
    characters.forEach((character, index) => {
      introTimers.current.push(
        setTimeout(
          () => {
            setVisible((current) => current.map((item, itemIndex) => (itemIndex === index ? character : item)))
          },
          interval * (index + 1)
        )
      )
    })

    return () => introTimers.current.forEach(clearTimeout)
  }, [characters, glyphs, intro, safeDuration])

  useEffect(
    () => () => {
      timerRefs.current.forEach((timer) => timer && clearTimeout(timer))
      introTimers.current.forEach(clearTimeout)
    },
    []
  )

  const handlePointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduceMotion.current || event.pointerType === 'touch') return
    const { clientX, clientY } = event

    glyphRefs.current.forEach((glyph, index) => {
      const character = characters[index]
      if (!glyph || character === ' ' || glyphs.length === 0) return
      const rect = glyph.getBoundingClientRect()
      const distance = Math.hypot(clientX - (rect.left + rect.width / 2), clientY - (rect.top + rect.height / 2))
      if (distance >= safeRadius) return

      if (timerRefs.current[index]) clearTimeout(timerRefs.current[index])
      const randomGlyph = glyphs[Math.floor(Math.random() * glyphs.length)]
      setVisible((current) => current.map((item, itemIndex) => (itemIndex === index ? randomGlyph : item)))
      const falloff = 1 - (distance / safeRadius) ** 2
      timerRefs.current[index] = setTimeout(
        () => setVisible((current) => current.map((item, itemIndex) => (itemIndex === index ? character : item))),
        Math.max(80, safeDuration * 1000 * falloff)
      )
    })
  }

  const handlePointerLeave = () => {
    timerRefs.current.forEach((timer, index) => {
      if (timer) clearTimeout(timer)
      timerRefs.current[index] = undefined
    })
    setVisible(characters)
  }

  return (
    <span
      {...spanProps}
      data-slot='scrambled-text'
      className={cn('inline-block whitespace-pre-wrap', className)}
      onPointerMove={(event) => {
        handlePointerMove(event)
        onPointerMove?.(event)
      }}
      onPointerLeave={(event) => {
        handlePointerLeave()
        onPointerLeave?.(event)
      }}
    >
      <span className='sr-only'>{children}</span>
      <span aria-hidden='true'>
        {visible.map((character, index) => (
          <span
            key={`${index}-${characters[index]}`}
            ref={(element) => {
              glyphRefs.current[index] = element
            }}
            className='inline-block transition-[transform,opacity] duration-[120ms] ease-out motion-reduce:transition-none'
          >
            {character}
          </span>
        ))}
      </span>
    </span>
  )
}

export { ScrambledText }
export type { ScrambledTextProps }
