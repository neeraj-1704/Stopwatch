import React, { useEffect, useRef, useState } from 'react';

function Stopwatch() {
    const [count, setCount] = useState(0);
    const timeRef = useRef(null);
    const [lap, setLap] = useState([]);

    const startOrResume = () => {
        if (timeRef.current) return; // prevent multiple intervals
        timeRef.current = setInterval(() => {
            setCount(prev => prev + 1);
        }, 1000);
    };

    const stop = () => {
        if (timeRef.current) {
            clearInterval(timeRef.current);
            timeRef.current = null;
        }
    };

    const laptime = () => {
        if (timeRef.current) {
            setLap(prev => [...prev, count]);
        }
    };

    const reset = () => {
        if (timeRef.current) stop();
        setCount(0);
        setLap([]);
    };

    useEffect(() => {
        return () => {
            if (timeRef.current !== null) {
                clearInterval(timeRef.current);
                timeRef.current = null;
            }
        };
    }, []);

    const formatTime = (secs) => {
        const mm = String(Math.floor(secs / 60)).padStart(2, "0");
        const ss = String(secs % 60).padStart(2, "0");
        return `${mm}:${ss}`;
    };

    const isRunning = !!timeRef.current;

    return (
        <div className="max-w-md mx-auto p-6 bg-gray-100 rounded-xl shadow-md text-center">
            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Stopwatch</h1>

            {/* Timer Display */}
            <h1 className="text-5xl font-mono text-indigo-600 mb-6">{formatTime(count)}</h1>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mb-6">
                <button
                    onClick={startOrResume}
                    disabled={isRunning}
                    className={`px-4 py-2 rounded-md text-white font-semibold transition-colors
                    ${isRunning ? "bg-indigo-300 cursor-not-allowed" : "bg-indigo-500 hover:bg-indigo-600"}`}
                >
                    {count === 0 ? "Start" : "Resume"}
                </button>


                <button
                    onClick={stop}
                    disabled={!isRunning}
                    className={`px-4 py-2 rounded-md text-white font-semibold transition-colors
                    ${!isRunning ? "bg-red-300 cursor-not-allowed" : "bg-red-500 hover:bg-red-600"}`}
                >Stop
                </button>

                <button
                    onClick={laptime}
                    disabled={!isRunning}
                    className={`px-4 py-2 rounded-md text-white font-semibold transition-colors
                     ${!isRunning ? "bg-yellow-300 cursor-not-allowed" : "bg-yellow-500 hover:bg-yellow-600"}`}
                >Lap</button>


                <button
                    onClick={reset}
                    className="px-4 py-2 rounded-md bg-gray-500 text-white font-semibold hover:bg-gray-600 transition-colors"
                >Reset</button>
            </div>

            {lap.length > 0 && (
                <div>
                    <h3>Laps ({lap.length})</h3>
                    <ol>
                        {lap.map((value, index) => (
                            <li key={index}>
                                {index + 1}. {formatTime(value)}
                            </li>
                        ))}
                    </ol>
                </div>
            )}
        </div>
    );
}

export default Stopwatch;
