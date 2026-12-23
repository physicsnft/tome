import { useEffect, useRef, useState } from 'react';
import { progress } from './progress.ts';

type Param = { name: string; min: number; max: number; value?: number; default?: number; step?: number };
type Values = Record<string, number>;

export function restoreSliders(params: Param[], saved?: Values) {
  return Object.fromEntries(params.map(p => {
    const value = saved?.[p.name];
    const fallback = p.value ?? p.default ?? p.min;
    if (typeof value !== 'number' || !Number.isFinite(value) || value < p.min || value > p.max) return [p.name, fallback];
    // An updated course may use a different step for the same parameter.
    const steps = p.step ? (value - p.min) / p.step : 0;
    return [p.name, Math.abs(steps - Math.round(steps)) < 1e-7 ? value : fallback];
  })) as Values;
}

export function useSliders(courseId: string, widgetId: string, params: Param[]) {
  // Keep controls independent of graded responses and listening-group attempts.
  const key = widgetId + '#sliders';
  const [values, setValues] = useState(() => restoreSliders(params, progress.get(courseId, key)?.data as Values | undefined));
  const pending = useRef<Values | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const revision = progress.revision(courseId, widgetId);

  function flush() {
    window.clearTimeout(timer.current);
    const data = pending.current;
    pending.current = null;
    if (data && progress.revision(courseId, widgetId) === revision) {
      progress.set(courseId, key, { complete: false, data });
    }
  }

  // Coalesce rapid drag events, but save even when navigating or reloading mid-drag.
  useEffect(() => {
    window.addEventListener('pagehide', flush);
    return () => { window.removeEventListener('pagehide', flush); flush(); };
  }, [courseId, widgetId, revision]);

  function change(patch: Values) {
    pending.current = { ...(pending.current ?? values), ...patch };
    setValues(pending.current);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(flush, 180);
  }

  return { values, set: (name: string, value: number) => change({ [name]: value }),
    setPair: (a: string, x: number, b: string, y: number) => change({ [a]: x, [b]: y }) };
}
