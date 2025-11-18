import { useState, useEffect, useRef, useCallback } from 'react';

export const useTimer = (initialHours = 0, initialMinutes = 0, initialSeconds = 0) => {
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [initialDuration, setInitialDuration] = useState(0);
  
  const intervalRef = useRef(null);
  const targetTimeRef = useRef(null);

  // Calculate total milliseconds from hours, minutes, seconds
  const calculateMilliseconds = useCallback((hours, minutes, seconds) => {
    return (hours * 3600 + minutes * 60 + seconds) * 1000;
  }, []);

  // Initialize timer with input values
  useEffect(() => {
    const duration = calculateMilliseconds(initialHours, initialMinutes, initialSeconds);
    setInitialDuration(duration);
    setTimeRemaining(duration);
  }, [initialHours, initialMinutes, initialSeconds, calculateMilliseconds]);

  // Start the timer
  const start = useCallback(() => {
    if (timeRemaining <= 0) return;
    
    targetTimeRef.current = Date.now() + timeRemaining;
    setIsRunning(true);
    setIsPaused(false);
  }, [timeRemaining]);

  // Pause the timer
  const pause = useCallback(() => {
    setIsRunning(false);
    setIsPaused(true);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Resume the timer
  const resume = useCallback(() => {
    if (timeRemaining <= 0) return;
    
    targetTimeRef.current = Date.now() + timeRemaining;
    setIsRunning(true);
    setIsPaused(false);
  }, [timeRemaining]);

  // Reset the timer
  const reset = useCallback(() => {
    setIsRunning(false);
    setIsPaused(false);
    setTimeRemaining(initialDuration);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [initialDuration]);

  // Main timer effect
  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Update every 50ms for smooth display
    intervalRef.current = setInterval(() => {
      const remaining = Math.max(0, targetTimeRef.current - Date.now());
      setTimeRemaining(remaining);

      if (remaining === 0) {
        setIsRunning(false);
        setIsPaused(false);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        // Play completion sound/notification
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('Timer Complete!', {
            body: 'Your countdown timer has finished.',
            icon: '⏰',
          });
        }
      }
    }, 50);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);

  // Handle tab visibility changes to keep timer synced
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && isRunning && targetTimeRef.current) {
        const remaining = Math.max(0, targetTimeRef.current - Date.now());
        setTimeRemaining(remaining);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isRunning]);

  // Format time for display
  const formatTime = useCallback(() => {
    const totalSeconds = Math.ceil(timeRemaining / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
  }, [timeRemaining]);

  // Calculate progress percentage
  const getProgress = useCallback(() => {
    if (initialDuration === 0) return 0;
    return ((initialDuration - timeRemaining) / initialDuration) * 100;
  }, [timeRemaining, initialDuration]);

  return {
    timeRemaining,
    isRunning,
    isPaused,
    start,
    pause,
    resume,
    reset,
    formatTime,
    getProgress,
    isComplete: timeRemaining === 0 && initialDuration > 0,
  };
};
