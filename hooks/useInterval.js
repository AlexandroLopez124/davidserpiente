import { useEffect, useRef } from 'react';

/**
 * Hook sencillo para setInterval que limpia automáticamente.
 * delay = null => detenido
 */
export default function useInterval(callback, delay) {
  const savedCallback = useRef();

  // guarda la última callback
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // crea el intervalo
  useEffect(() => {
    if (delay === null) return;
    const tick = () => savedCallback.current();
    const id = setInterval(tick, delay);
    return () => clearInterval(id);
  }, [delay]);
}
