import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type PointerEvent,
  type ReactNode
} from 'react'
import { cn } from '@/lib/utils'

type ShinyTextProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  children: ReactNode
  color?: string
  shineColor?: string
  speed?: number
  delay?: number
  shineWidth?: number
  trigger?: 'loop' | 'hover' | 'view'
  disabled?: boolean
}

function ShinyText({
  children,
  color = 'currentColor',
  shineColor = 'var(--muted)',
  speed = 2,
  delay = 0,
  shineWidth = 40,
  trigger = 'loop',
  disabled = false,
  className,
  style,
  ...props
}: ShinyTextProps) {
  const [inView, setInView] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [node, setNode] = useState<HTMLSpanElement | null>(null)
  const animationRef = useRef<Animation | null>(null)
  const { onPointerEnter, ...spanProps } = props

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(
    () => () => {
      animationRef.current?.cancel()
    },
    []
  )

  useEffect(() => {
    if (!node || trigger !== 'view') return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.1 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [node, trigger])

  const playSweep = useCallback(
    (iterations: number) => {
      animationRef.current?.cancel()
      if (!node) return

      animationRef.current = node.animate(
        [{ backgroundPosition: '150% 0, 0 0' }, { backgroundPosition: '-50% 0, 0 0' }],
        {
          duration: Math.max(0.1, speed) * 1000,
          delay: Math.max(0, delay) * 1000,
          easing: 'linear',
          iterations,
          fill: 'forwards'
        }
      )
    },
    [node, speed, delay]
  )

  const active = !disabled && !reduceMotion && (trigger === 'loop' || (trigger === 'view' && inView))
  const shouldPlay = !disabled && !reduceMotion && (trigger === 'loop' || (trigger === 'view' && inView))

  useEffect(() => {
    animationRef.current?.cancel()
    animationRef.current = null
    if (!shouldPlay) return

    playSweep(trigger === 'loop' ? Infinity : 1)
    return () => {
      animationRef.current?.cancel()
      animationRef.current = null
    }
  }, [playSweep, shouldPlay, trigger])

  const vars = {
    '--shiny-text-color': color,
    '--shiny-text-shine-color': shineColor,
    '--shiny-text-width': `${Math.max(2, Math.min(shineWidth, 200))}%`
  } as CSSProperties

  const handlePointerEnter = (event: PointerEvent<HTMLSpanElement>) => {
    if (trigger === 'hover' && !disabled && !reduceMotion && event.pointerType !== 'touch') playSweep(1)
    onPointerEnter?.(event)
  }

  return (
    <span
      {...spanProps}
      ref={setNode}
      data-slot='shiny-text'
      data-trigger={trigger}
      data-active={active || undefined}
      data-disabled={disabled || undefined}
      className={cn(
        'inline-block text-transparent [background-image:linear-gradient(110deg,transparent_0%,transparent_calc(50%_-_var(--shiny-text-width)),var(--shiny-text-shine-color)_50%,transparent_calc(50%_+_var(--shiny-text-width)),transparent_100%),linear-gradient(var(--shiny-text-color),var(--shiny-text-color))] [background-repeat:no-repeat] [background-size:250%_100%,100%_100%] [background-position:150%_0,0_0] bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] motion-reduce:[-webkit-text-fill-color:currentColor]',
        className
      )}
      onPointerEnter={handlePointerEnter}
      style={{ color, ...vars, ...style }}
    >
      {children}
    </span>
  )
}

export { ShinyText }
export type { ShinyTextProps }
