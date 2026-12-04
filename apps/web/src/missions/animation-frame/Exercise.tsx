import { useRef, useState } from "react";

export default function Exercise() {
  const dragging = useRef(false);
  const origin = useRef({ x: 0, y: 0 });
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [updates, setUpdates] = useState(0);

  return (
    <section aria-labelledby="frame-title">
      <h2 id="frame-title">Drag Preview</h2>
      <p>
        Position:{" "}
        <output aria-label="Position">
          {position.x}, {position.y}
        </output>
      </p>
      <p>
        Updates: <output aria-label="Update count">{updates}</output>
      </p>
      <div
        aria-label="Drag surface"
        role="application"
        style={{
          position: "relative",
          height: 240,
          overflow: "hidden",
          touchAction: "none",
          border: "1px solid currentColor",
          cursor: "grab"
        }}
        onPointerDown={(event) => {
          dragging.current = true;
          origin.current = {
            x: event.clientX - position.x,
            y: event.clientY - position.y
          };
          event.currentTarget.setPointerCapture?.(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!dragging.current) return;
          setPosition({
            x: event.clientX - origin.current.x,
            y: event.clientY - origin.current.y
          });
          setUpdates((count) => count + 1);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            transform: `translate(${position.x}px, ${position.y}px)`,
            padding: 16,
            background: "#d6e7df",
            borderRadius: 8,
            userSelect: "none"
          }}
        >
          Drag me
        </div>
      </div>
    </section>
  );
}
