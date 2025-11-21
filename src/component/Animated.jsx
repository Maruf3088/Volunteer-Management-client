import React from 'react'
import { motion } from 'framer-motion'

export const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export const subtle = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.45 } },
}

const Animated = ({ children, className = '', variants = fadeUp, style = {}, ...props }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={variants}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Animated
