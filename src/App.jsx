import React, { useEffect, useRef } from 'react'
import Stopwatch from './Stopwatch'
function App() {

  const timeRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    const tick = () => {
      if (!timeRef.current) return;
      const now = new Date();
      // Format as you like. toLocaleTimeString is simple and localized.
      timeRef.current.textContent = now.toLocaleTimeString();

    };
    tick();

    // run every second 
    intervalRef.current = window.setInterval(tick, 1000);

    // clean up
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Clock Application</h1>

      <div className="p-6 rounded-xl shadow-lg bg-white border border-gray-200">
        <h3 className="text-sm font-semibold mb-2 text-gray-600 tracking-wide">Clock</h3>

        <div className="font-mono text-4xl font-bold text-gray-900">
          <span ref={timeRef} aria-live="off">--:--:--</span>
        </div>
      </div>

      
      <Stopwatch />
      
    </div>

  )
}

export default App