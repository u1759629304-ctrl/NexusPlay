import * as React from "react"
import { motion, HTMLMotionProps } from "motion/react"
import { cn } from "@/lib/utils"

const PageTransition = React.forwardRef<HTMLDivElement, HTMLMotionProps<"div">>(
  ({ className, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={cn("w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12", className)}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
PageTransition.displayName = "PageTransition"

export { PageTransition }
