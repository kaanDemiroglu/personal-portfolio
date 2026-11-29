"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/** Types the text once. The full text is always available to screen readers. */
export function TypedNote({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 45);
    return () => clearInterval(id);
  }, [reduce, text]);

  const shown = reduce ? text : text.slice(0, count);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {shown}
        {!reduce && count < text.length && (
          <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-accent" />
        )}
      </span>
    </>
  );
}
