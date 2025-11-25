import './App.css'
import { useScroll, useTransform, motion, MotionValue } from 'framer-motion'
import { useEffect, useRef } from 'react'

function App() {

  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"]
  });

  const scale: MotionValue<number> = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const rotate: MotionValue<number> = useTransform(scrollYProgress, [0, 1], [0, -5])


  return (
    <>
      <motion.div className="relative h-[200vh]" ref={container}>

        <motion.section style={{ scale, rotate }} className="bg-blue-200 sticky top-0">
          <h1 className="text-3xl">
            Goodbye
          </h1>
        </motion.section>

        <section className="bg-red-200 relative h-screen">
          <h1 className="text-3xl">
            Hello
          </h1>
        </section>
      </motion.div>
    </>
  )
}

export default App
