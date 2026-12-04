"use client";

import { useEffect, useRef, useState, type AnimationEvent } from "react";
import styles from "./ContactCharacter.module.css";

/**
 * "waiting": not yet reached (hidden only when motion is allowed and JS runs)
 * "walking": the one-off walk-in is playing
 * "standing": final pose, bubble shown
 */
type Pose = "waiting" | "walking" | "standing";

type Props = {
  /** Speech bubble line, from the content module. */
  bubble: string;
};

/**
 * Behrad's character walks in once when the Contact section scrolls into
 * view, stops on the standing frame and shows the speech bubble. With
 * reduced motion (or no IntersectionObserver) he is simply standing.
 */
export function ContactCharacter({ bubble }: Props) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState<Pose>("waiting");

  useEffect(() => {
    const scene = sceneRef.current;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!scene || reduceMotion || !("IntersectionObserver" in window)) {
      setPose("standing");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setPose("walking");
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  function handleWalkEnd(event: AnimationEvent<HTMLDivElement>) {
    // Only the walker's own (translate) animation marks the end of the walk;
    // the sprite's frame cycle bubbles up from the child and is ignored.
    if (event.target === event.currentTarget) setPose("standing");
  }

  return (
    <div ref={sceneRef} className={styles.scene} data-pose={pose}>
      <div
        className={styles.walker}
        data-testid="contact-character"
        data-pose={pose}
        aria-hidden="true"
        onAnimationEnd={handleWalkEnd}
      >
        <div className={styles.sprite} />
      </div>
      <p className={styles.bubble}>{bubble}</p>
    </div>
  );
}
