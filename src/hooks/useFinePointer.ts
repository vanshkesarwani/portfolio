"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Returns true only on devices with a fine hover-capable pointer
 * and when the user has not requested reduced motion.
 */
export function useInteractiveTiltEnabled(calmMode = false): boolean {
  const prefersReduced = useReducedMotion();
  const [fineHover, setFineHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFineHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return fineHover && !prefersReduced && !calmMode;
}
