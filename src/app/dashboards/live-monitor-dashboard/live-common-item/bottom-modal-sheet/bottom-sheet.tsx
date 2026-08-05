"use client";

import React, { useRef, useState, useEffect } from "react";
import "./bottom-sheet.css";

interface Props {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function BottomSheet({ open, onClose, children }: Props) {
  const sheetRef = useRef<HTMLDivElement>(null);

  const [translateY, setTranslateY] = useState(100); // % (hidden)
  const [dragging, setDragging] = useState(false);

  let startY = 0;
  let currentY = 0;

  useEffect(() => {
    if (open) {
      setTranslateY(40); // 👈 half open default
    } else {
      setTranslateY(100);
    }
  }, [open]);

  // 👉 drag start
  const onStart = (clientY: number) => {
    setDragging(true);
    startY = clientY;
  };

  // 👉 dragging
  const onMove = (clientY: number) => {
    if (!dragging) return;

    const diff = clientY - startY;
    currentY = translateY + (diff / window.innerHeight) * 100;

    if (currentY < 0) currentY = 0;
    if (currentY > 100) currentY = 100;

    setTranslateY(currentY);
  };

  // 👉 drag end (snap logic)
  const onEnd = () => {
    setDragging(false);

    if (translateY > 75) {
      setTranslateY(100);
      onClose();
    } else if (translateY > 50) {
      setTranslateY(60); // half
    } else {
      setTranslateY(10); // full open
    }
  };

  if (!open) return null;

  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div
        ref={sheetRef}
        className="bottom-sheet"
        style={{
          transform: `translateY(${translateY}%)`,
          transition: dragging ? "none" : "transform 0.3s ease",
        }}
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => onStart(e.clientY)}
        onMouseMove={(e) => onMove(e.clientY)}
        onMouseUp={onEnd}
        onMouseLeave={onEnd}
        onTouchStart={(e) => onStart(e.touches[0].clientY)}
        onTouchMove={(e) => onMove(e.touches[0].clientY)}
        onTouchEnd={onEnd}
      >
        {/* drag handle */}
        <div className="drag-handle" />

        {/* content */}
        <div className="sheet-content">{children}</div>
      </div>
    </div>
  );
}