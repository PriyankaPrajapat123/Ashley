"use client";
import React, { useEffect, useState } from "react";
import styles from "./animation.module.css";

const Cursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [cursorText, setCursorText] = useState("");

  useEffect(() => {
    const moveHandler = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const overHandler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.dataset.cursor) {
        setHovering(true);
        setCursorText(target.dataset.cursor);
      }
    };

    const outHandler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.dataset.cursor) {
        setHovering(false);
        setCursorText("");
      }
    };

    document.addEventListener("mousemove", moveHandler);
    document.addEventListener("mouseover", overHandler);
    document.addEventListener("mouseout", outHandler);

    return () => {
      document.removeEventListener("mousemove", moveHandler);
      document.removeEventListener("mouseover", overHandler);
      document.removeEventListener("mouseout", outHandler);
    };
  }, []);

  return (
    <div
      className={`${styles.cursor} ${hovering ? styles.cursorLarge : styles.cursorSmall}`}
      style={{ top: `${position.y}px`, left: `${position.x}px` }}
    >
      {cursorText}
    </div>
  );
};

export default Cursor;
