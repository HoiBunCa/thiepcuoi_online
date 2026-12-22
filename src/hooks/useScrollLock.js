import { useEffect } from "react";
import { setScrollLocked } from "../utils/smoothScroll";

export default function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    setScrollLocked(true);
    return () => setScrollLocked(false);
  }, [active]);
}
