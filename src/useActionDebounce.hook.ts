import { useCallback, useRef } from "react";

export const useActionDebounce = () => {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const handleChange = useCallback((cb: () => void, time: number) => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      cb();
    }, time);
  }, []);
  return {
    handleDebounce: handleChange,
  };
};
