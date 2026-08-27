"use client";

import { useEffect, useRef } from "react";

/**
 * One IntersectionObserver for the entire page, shared by every reveal on the
 * site. Elements unobserve themselves the moment they fire, so the observer set
 * shrinks as the reader scrolls rather than growing.
 */

type Callback = () => void;

let observer: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, Callback>();

function getObserver(): IntersectionObserver {
  if (observer) return observer;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        callbacks.get(entry.target)?.();
        callbacks.delete(entry.target);
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
  );

  return observer;
}

export function observeOnce(element: Element, callback: Callback): () => void {
  callbacks.set(element, callback);
  getObserver().observe(element);

  return () => {
    callbacks.delete(element);
    observer?.unobserve(element);
  };
}

/**
 * Adds `is-revealed` once the element first enters the viewport. All the actual
 * animation lives in CSS (see [data-reveal] in globals.css) so nothing here
 * runs per frame.
 */
export function useRevealOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      element.classList.add("is-revealed");
      return;
    }

    element.classList.add("is-armed");

    return observeOnce(element, () => {
      element.classList.add("is-revealed");
      element.classList.remove("is-armed");
    });
  }, []);

  return ref;
}

/**
 * Like useRevealOnce but reports the state to React - for reveals that need to
 * start a counter or a canvas-free animation rather than just a CSS class.
 */
export function useInViewOnce<T extends HTMLElement>(
  onEnter: () => void,
): React.RefObject<T | null> {
  const ref = useRef<T>(null);
  const handler = useRef(onEnter);
  handler.current = onEnter;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      handler.current();
      return;
    }

    return observeOnce(element, () => handler.current());
  }, []);

  return ref;
}
