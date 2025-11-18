export default function TimerDisplay({ formatTime, isComplete }) {
  const { hours, minutes, seconds } = formatTime();

  return (
    <div className="relative">
      <div 
        className={`font-mono text-7xl sm:text-8xl md:text-9xl font-bold tracking-tight transition-all duration-300 ${
          isComplete 
            ? 'text-primary-500 animate-pulse' 
            : 'text-gray-900'
        }`}
        aria-live="polite"
        aria-atomic="true"
        role="timer"
      >
        <span>{hours}</span>
        <span className="text-gray-400 mx-1">:</span>
        <span>{minutes}</span>
        <span className="text-gray-400 mx-1">:</span>
        <span>{seconds}</span>
      </div>
      {isComplete && (
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
          <span className="text-primary-600 font-semibold text-lg animate-bounce">
            Time's up! ⏰
          </span>
        </div>
      )}
    </div>
  );
}
