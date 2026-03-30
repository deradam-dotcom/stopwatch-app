import { act, renderHook } from '@testing-library/react';

import { useStopwatch } from '@/hooks/useStopwatch';

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe('useStopwatch', () => {
  it('should initialize with idle state and zero elapsed time', () => {
    const { result } = renderHook(() => useStopwatch());

    expect(result.current.status).toBe('idle');
    expect(result.current.elapsedTime).toBe(0);
    expect(result.current.laps).toEqual([]);
  });

  it('should start the stopwatch and increase elapsed time', () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => {
      result.current.start();
    });

    expect(result.current.status).toBe('running');

    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.elapsedTime).toBeGreaterThan(0);
  });

  it('should pause the stopwatch and stop elapsed time from increasing', () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => {
      result.current.start();
    });

    act(() => {
      jest.advanceTimersByTime(100);
    });

    act(() => {
      result.current.pause();
    });

    expect(result.current.status).toBe('paused');
    const pausedTime = result.current.elapsedTime;

    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(result.current.elapsedTime).toBe(pausedTime);
  });

  it('should resume from paused time after pause and start', () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => {
      result.current.start();
    });

    act(() => {
      jest.advanceTimersByTime(100);
    });

    act(() => {
      result.current.pause();
    });

    const pausedTime = result.current.elapsedTime;

    act(() => {
      result.current.start();
    });

    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.elapsedTime).toBeGreaterThan(pausedTime);
    expect(result.current.status).toBe('running');
  });

  it('should reset the stopwatch to zero and stop it', () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => {
      result.current.start();
    });

    act(() => {
      jest.advanceTimersByTime(500);
    });

    act(() => {
      result.current.reset();
    });

    expect(result.current.elapsedTime).toBe(0);
    expect(result.current.status).toBe('idle');
    expect(result.current.laps).toEqual([]);
  });

  it('should not cause issues when pressing start multiple times', () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => {
      result.current.start();
    });

    act(() => {
      jest.advanceTimersByTime(50);
    });

    const timeAfterFirstStart = result.current.elapsedTime;

    act(() => {
      result.current.start();
      result.current.start();
      result.current.start();
    });

    act(() => {
      jest.advanceTimersByTime(50);
    });

    expect(result.current.status).toBe('running');
    expect(result.current.elapsedTime).toBeGreaterThan(timeAfterFirstStart);
  });

  it('should not pause when not running', () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => {
      result.current.pause();
    });

    expect(result.current.status).toBe('idle');
  });

  it('should record a lap while running', () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => {
      result.current.start();
    });

    act(() => {
      jest.advanceTimersByTime(100);
    });

    act(() => {
      result.current.lap();
    });

    expect(result.current.laps).toHaveLength(1);
    expect(result.current.laps[0].id).toBe(1);
    expect(result.current.laps[0].time).toBeGreaterThan(0);
  });

  it('should not record a lap when not running', () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => {
      result.current.lap();
    });

    expect(result.current.laps).toHaveLength(0);
  });

  it('should clear laps without affecting stopwatch state', () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => {
      result.current.start();
    });

    act(() => {
      jest.advanceTimersByTime(100);
    });

    act(() => {
      result.current.lap();
    });

    act(() => {
      result.current.pause();
    });

    const elapsed = result.current.elapsedTime;

    act(() => {
      result.current.clearLaps();
    });

    expect(result.current.laps).toEqual([]);
    expect(result.current.elapsedTime).toBe(elapsed);
    expect(result.current.status).toBe('paused');
  });

  it('should reset laps when resetting stopwatch', () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => {
      result.current.start();
    });

    act(() => {
      jest.advanceTimersByTime(100);
    });

    act(() => {
      result.current.lap();
    });

    act(() => {
      result.current.reset();
    });

    expect(result.current.laps).toEqual([]);
  });
});
