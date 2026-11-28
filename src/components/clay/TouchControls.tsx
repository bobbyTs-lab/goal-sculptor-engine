import { useRef, useState } from "react";
import type { ClayInput } from "@/game/clay/input";

const RADIUS = 56;

/** Floating thumbstick (left) + Jump / Squish buttons (right). Dragging anywhere else orbits the camera. */
export function TouchControls({ input }: { input: ClayInput }) {
  const [stick, setStick] = useState<{ ox: number; oy: number; x: number; y: number } | null>(null);
  const idRef = useRef<number | null>(null);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (idRef.current !== null) return;
    idRef.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    setStick({ ox: e.clientX, oy: e.clientY, x: e.clientX, y: e.clientY });
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== idRef.current || !stick) return;
    let dx = e.clientX - stick.ox, dy = e.clientY - stick.oy;
    const len = Math.hypot(dx, dy);
    if (len > RADIUS) {
      dx = (dx / len) * RADIUS;
      dy = (dy / len) * RADIUS;
    }
    setStick({ ...stick, x: stick.ox + dx, y: stick.oy + dy });
    input.setTouchMove(dx / RADIUS, -dy / RADIUS);
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== idRef.current) return;
    idRef.current = null;
    setStick(null);
    input.setTouchMove(0, 0);
  };

  const button = (action: "jump" | "crouch", label: string, className: string, style: React.CSSProperties) => (
    <button
      type="button"
      aria-label={label}
      style={style}
      className={`pointer-events-auto absolute flex items-center justify-center rounded-full border border-white/25 bg-black/35 text-sm font-semibold text-white/90 shadow-lg backdrop-blur-sm active:scale-95 active:bg-[#e09a24]/50 ${className}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        input.touchDown(action);
      }}
      onPointerUp={() => input.touchUp(action)}
      onPointerCancel={() => input.touchUp(action)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {label}
    </button>
  );

  return (
    <div className="pointer-events-none absolute inset-0 select-none" style={{ touchAction: "none" }}>
      <div
        className="pointer-events-auto absolute bottom-0 left-0 h-[55%] w-[45%]"
        style={{ touchAction: "none" }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      />
      {stick && (
        <>
          <div
            className="absolute h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-white/10"
            style={{ left: stick.ox, top: stick.oy }}
          />
          <div
            className="absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60 shadow"
            style={{ left: stick.x, top: stick.y }}
          />
        </>
      )}
      {!stick && (
        <div
          className="absolute h-24 w-24 rounded-full border border-dashed border-white/20"
          style={{ bottom: "calc(2.5rem + env(safe-area-inset-bottom, 0px))", left: "calc(2.5rem + env(safe-area-inset-left, 0px))" }}
          aria-hidden
        />
      )}
      {button("jump", "Jump", "h-20 w-20", {
        bottom: "calc(2.5rem + env(safe-area-inset-bottom, 0px))",
        right: "calc(1.5rem + env(safe-area-inset-right, 0px))",
      })}
      {button("crouch", "Squish", "h-14 w-14 text-xs", {
        bottom: "calc(8rem + env(safe-area-inset-bottom, 0px))",
        right: "calc(6rem + env(safe-area-inset-right, 0px))",
      })}
    </div>
  );
}
