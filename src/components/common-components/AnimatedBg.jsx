import { useEffect, useRef } from "react";

const COLORS = {
  teal: "#007682",
  purple: "#604185",
  sky: "#59B4C7",
  lime: "#CEDD88",
};

function generateBlobs() {
  return [
    { cx: 20, cy: 25, rx: 28, ry: 22, color: COLORS.teal, opacity: 0.23, dur: 18 },
    { cx: 78, cy: 20, rx: 24, ry: 30, color: COLORS.purple, opacity: 0.21, dur: 22 },
    { cx: 60, cy: 72, rx: 32, ry: 20, color: COLORS.sky, opacity: 0.23, dur: 15 },
    { cx: 15, cy: 75, rx: 20, ry: 26, color: COLORS.lime, opacity: 0.20, dur: 20 },
    { cx: 88, cy: 60, rx: 18, ry: 22, color: COLORS.teal, opacity: 0.19, dur: 25 },
    { cx: 45, cy: 12, rx: 22, ry: 16, color: COLORS.sky, opacity: 0.18, dur: 17 },
  ];
}

function generateGridLines() {
  const lines = [];
  for (let i = 1; i < 8; i++) {
    lines.push({ type: "v", pos: i * 12.5 });
    lines.push({ type: "h", pos: i * 12.5 });
  }
  return lines;
}

const blobs = generateBlobs();
const gridLines = generateGridLines();

export default function AnimatedBackground({
  children,
  minHeight = "420px",
  style = {},
  className = "",
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const hexToRgb = (hex) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return { r, g, b };
    };

    const draw = (timestamp) => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      timeRef.current = timestamp * 0.001;
      const t = timeRef.current;

      ctx.clearRect(0, 0, w, h);

      // Grid
      ctx.save();
      ctx.strokeStyle = "rgba(96, 65, 133, 0.07)";
      ctx.lineWidth = 0.5;
      gridLines.forEach(({ type, pos }) => {
        ctx.beginPath();
        if (type === "v") {
          ctx.moveTo((pos / 100) * w, 0);
          ctx.lineTo((pos / 100) * w, h);
        } else {
          ctx.moveTo(0, (pos / 100) * h);
          ctx.lineTo(w, (pos / 100) * h);
        }
        ctx.stroke();
      });
      ctx.restore();

      // Animated blobs
      blobs.forEach((blob, i) => {
        const bx = (blob.cx / 100) * w + Math.sin(t / blob.dur + i * 1.3) * w * 0.04;
        const by = (blob.cy / 100) * h + Math.cos(t / blob.dur + i * 0.9) * h * 0.04;
        const rx = (blob.rx / 100) * w * (1 + Math.sin(t / (blob.dur * 0.7) + i) * 0.12);
        const ry = (blob.ry / 100) * h * (1 + Math.cos(t / (blob.dur * 0.8) + i) * 0.10);

        const { r, g, b } = hexToRgb(blob.color);
        const grad = ctx.createRadialGradient(bx, by, 0, bx, by, Math.max(rx, ry));
        grad.addColorStop(0, `rgba(${r},${g},${b},${blob.opacity * 1.5})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);

        ctx.save();
        ctx.translate(bx, by);
        ctx.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry));
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(rx, ry), 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      });

      // Shimmer lines
      for (let s = 0; s < 4; s++) {
        const offset = ((t * 18 + s * (w / 4)) % (w * 1.5)) - w * 0.25;
        const alpha = 0.04 + Math.sin(t * 0.5 + s) * 0.02;
        ctx.save();
        ctx.strokeStyle = `rgba(89, 180, 199, ${alpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(offset, 0);
        ctx.lineTo(offset + h * 0.6, h);
        ctx.stroke();
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      className={className}
      style={{
        position: "relative",
        minHeight,
        overflow: "hidden",
        background: `linear-gradient(135deg, #f0fafb 0%, #f5f0fb 50%, #f8fce8 100%)`,
        borderRadius: "16px",
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}