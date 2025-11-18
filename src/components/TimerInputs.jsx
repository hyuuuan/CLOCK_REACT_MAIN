import { useState, useEffect } from 'react';

export default function TimerInputs({ onTimeChange, disabled }) {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    onTimeChange(hours, minutes, seconds);
  }, [hours, minutes, seconds, onTimeChange]);

  const handleHoursChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setHours(Math.max(0, Math.min(23, value)));
  };

  const handleMinutesChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setMinutes(Math.max(0, Math.min(59, value)));
  };

  const handleSecondsChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setSeconds(Math.max(0, Math.min(59, value)));
  };

  const handleIncrement = (type) => {
    if (disabled) return;
    
    switch (type) {
      case 'hours':
        setHours(prev => Math.min(23, prev + 1));
        break;
      case 'minutes':
        setMinutes(prev => Math.min(59, prev + 1));
        break;
      case 'seconds':
        setSeconds(prev => Math.min(59, prev + 1));
        break;
      default:
        break;
    }
  };

  const handleDecrement = (type) => {
    if (disabled) return;
    
    switch (type) {
      case 'hours':
        setHours(prev => Math.max(0, prev - 1));
        break;
      case 'minutes':
        setMinutes(prev => Math.max(0, prev - 1));
        break;
      case 'seconds':
        setSeconds(prev => Math.max(0, prev - 1));
        break;
      default:
        break;
    }
  };

  const InputGroup = ({ label, value, onChange, onIncrement, onDecrement, max }) => (
    <div className="flex flex-col items-center space-y-2">
      <label className="text-sm font-medium text-gray-600 uppercase tracking-wider">
        {label}
      </label>
      <div className="flex flex-col items-center space-y-1">
        <button
          type="button"
          onClick={onIncrement}
          disabled={disabled || value >= max}
          className="w-12 h-8 flex items-center justify-center rounded-lg bg-white border border-gray-200 hover:border-primary-500 hover:bg-primary-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          aria-label={`Increment ${label}`}
        >
          <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
        <input
          type="number"
          min="0"
          max={max}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className="w-20 h-16 text-center text-3xl font-bold font-mono bg-white border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:outline-none disabled:bg-gray-50 disabled:cursor-not-allowed transition-all duration-200"
          aria-label={label}
        />
        <button
          type="button"
          onClick={onDecrement}
          disabled={disabled || value <= 0}
          className="w-12 h-8 flex items-center justify-center rounded-lg bg-white border border-gray-200 hover:border-primary-500 hover:bg-primary-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          aria-label={`Decrement ${label}`}
        >
          <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex items-center justify-center gap-4 sm:gap-8 px-4">
      <InputGroup
        label="Hours"
        value={hours}
        onChange={handleHoursChange}
        onIncrement={() => handleIncrement('hours')}
        onDecrement={() => handleDecrement('hours')}
        max={23}
      />
      <div className="text-4xl font-bold text-gray-300 mb-6">:</div>
      <InputGroup
        label="Minutes"
        value={minutes}
        onChange={handleMinutesChange}
        onIncrement={() => handleIncrement('minutes')}
        onDecrement={() => handleDecrement('minutes')}
        max={59}
      />
      <div className="text-4xl font-bold text-gray-300 mb-6">:</div>
      <InputGroup
        label="Seconds"
        value={seconds}
        onChange={handleSecondsChange}
        onIncrement={() => handleIncrement('seconds')}
        onDecrement={() => handleDecrement('seconds')}
        max={59}
      />
    </div>
  );
}
