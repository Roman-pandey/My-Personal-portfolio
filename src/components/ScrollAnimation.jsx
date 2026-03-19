import { useEffect, useRef } from 'react'
import { motion, useAnimation, useInView } from 'framer-motion'

export const ScrollAnimation = ({ children, className, direction = 'up', delay = 0 }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const controls = useAnimation()

  useEffect(() => {
    if (isInView) {
      controls.start('visible')
    }
  }, [isInView, controls])

  // Compute direction variants
  const getVariants = () => {
    switch (direction) {
      case 'left':
        return { hidden: { opacity: 0, x: -75 }, visible: { opacity: 1, x: 0 } }
      case 'right':
        return { hidden: { opacity: 0, x: 75 }, visible: { opacity: 1, x: 0 } }
      case 'down':
        return { hidden: { opacity: 0, y: -75 }, visible: { opacity: 1, y: 0 } }
      case 'up':
      default:
        return { hidden: { opacity: 0, y: 75 }, visible: { opacity: 1, y: 0 } }
    }
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={getVariants()}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
