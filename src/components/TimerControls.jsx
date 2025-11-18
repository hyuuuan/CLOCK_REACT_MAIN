export default function TimerControls({ isRunning, isPaused, onStart, onPause, onResume, onReset, disabled }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      {!isRunning && !isPaused && (
        <button
          onClick={onStart}
          disabled={disabled}
          className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-primary-300 focus:ring-offset-2"
          aria-label="Start timer"
        >
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span className="text-lg">Start</span>
          </div>
        </button>
      )}

      {isRunning && (
        <button
          onClick={onPause}
          className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-300 focus:ring-offset-2"
          aria-label="Pause timer"
        >
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
            <span className="text-lg">Pause</span>
          </div>
        </button>
      )}

      {isPaused && (
        <button
          onClick={onResume}
          className="px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-green-300 focus:ring-offset-2"
          aria-label="Resume timer"
        >
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span className="text-lg">Resume</span>
          </div>
        </button>
      )}

      <button
        onClick={onReset}
        className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 shadow-md hover:shadow-lg hover:border-gray-300 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-gray-300 focus:ring-offset-2"
        aria-label="Reset timer"
      >
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="text-lg">Reset</span>
        </div>
      </button>
    </div>
  );
}
