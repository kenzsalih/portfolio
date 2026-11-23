"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 65;
const DELETE_MS = 32;
const HOLD_MS = 1900;
const GAP_MS = 380;

/**
 * Types each role, holds it, deletes it, then moves to the next — looping.
 * Purely visual: the parent heading carries the full text for screen readers.
 */
export function TypedRole({ roles, reducedMotion }: { roles: readonly string[]; reducedMotion: boolean }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const role = roles[roleIndex];
    let delay: number;
    let next: () => void;

    if (!deleting && length < role.length) {
      delay = length === 0 ? GAP_MS : TYPE_MS;
      next = () => setLength(length + 1);
    } else if (!deleting) {
      delay = HOLD_MS;
      next = () => setDeleting(true);
    } else if (length > 0) {
      delay = DELETE_MS;
      next = () => setLength(length - 1);
    } else {
      delay = 0;
      next = () => { setDeleting(false); setRoleIndex((roleIndex + 1) % roles.length); };
    }

    const timer = window.setTimeout(next, delay);
    return () => window.clearTimeout(timer);
  }, [roles, roleIndex, length, deleting, reducedMotion]);

  const text = reducedMotion ? roles[0] : roles[roleIndex].slice(0, length);

  // Keep the caret glued to the last word so it never wraps onto a line by itself.
  const split = text.lastIndexOf(" ") + 1;

  return (
    <span aria-hidden="true">
      {text.slice(0, split)}
      <span className="whitespace-nowrap">{text.slice(split)}{reducedMotion ? null : <span className="typed-caret" />}</span>
    </span>
  );
}
