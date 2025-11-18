import { useState, useCallback } from 'react';
import { useTimer } from './hooks/useTimer';
import TimerInputs from './components/TimerInputs';
import TimerDisplay from './components/TimerDisplay';
import TimerControls from './components/TimerControls';
import ProgressRing from './components/ProgressRing';

function App() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const {
    isRunning,
    isPaused,
    start,
    pause,
    resume,
    reset,
    formatTime,
    getProgress,
    isComplete,
  } = useTimer(hours, minutes, seconds);

  const handleTimeChange = useCallback((h, m, s) => {
    setHours(h);
    setMinutes(m);
    setSeconds(s);
  }, []);

  const hasTime = hours > 0 || minutes > 0 || seconds > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-gray-50 flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-2">
            Timer App
          </h1>
          <p className="text-gray-600 text-lg">Set your countdown and stay focused</p>
        </div>

        {/* Main Timer Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 md:p-12 space-y-8 sm:space-y-10">
          {/* Timer Inputs */}
          {!isRunning && !isPaused && (
            <div className="animate-fadeIn">
              <TimerInputs 
                onTimeChange={handleTimeChange} 
                disabled={isRunning} 
              />
            </div>
          )}

          {/* Progress Ring with Display */}
          <div className="flex justify-center items-center">
            <div className="relative">
              <ProgressRing progress={getProgress()} size={320} />
              <div className="absolute inset-0 flex items-center justify-center">
                <TimerDisplay formatTime={formatTime} isComplete={isComplete} />
              </div>
            </div>
          </div>

          {/* Timer Controls */}
          <TimerControls
            isRunning={isRunning}
            isPaused={isPaused}
            onStart={start}
            onPause={pause}
            onResume={resume}
            onReset={reset}
            disabled={!hasTime}
          />

          {/* Helper Text */}
          {!isRunning && !isPaused && !hasTime && (
            <p className="text-center text-gray-500 text-sm animate-pulse">
              Set a time above to get started
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Built with React • Accurate countdown with tab sync</p>
        </div>
      </div>
    </div>
  );
}

export default App;
