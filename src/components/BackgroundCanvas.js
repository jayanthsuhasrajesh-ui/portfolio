import { useEffect, useRef } from "react";

export default function BackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animId;
    let time = 0;
    let traces = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      traces = buildTraces();
    };

    const buildTraces = () => {
      const list = [];
      const rows = 6;
      for (let i = 0; i < rows; i++) {
        const y = (canvas.height / rows) * i + 60 + Math.random() * 40;
        const path = [{ x: -50, y }];
        let x = -50;
        while (x < canvas.width + 50) {
          x += 120 + Math.random() * 140;
          const ny = y + (Math.random() > 0.5 ? Math.random() * 60 - 30 : 0);
          path.push({ x, y: ny });
        }
        list.push({ path, speed: 0.0025 + Math.random() * 0.003, offset: Math.random() });
      }
      return list;
    };

    const pointOnPath = (path, t) => {
      const segLen = [];
      let total = 0;
      for (let i = 0; i < path.length - 1; i++) {
        const d = Math.hypot(path[i + 1].x - path[i].x, path[i + 1].y - path[i].y);
        segLen.push(d);
        total += d;
      }
      let target = t * total;
      for (let i = 0; i < segLen.length; i++) {
        if (target <= segLen[i]) {
          const f = segLen[i] === 0 ? 0 : target / segLen[i];
          return {
            x: path[i].x + (path[i + 1].x - path[i].x) * f,
            y: path[i].y + (path[i + 1].y - path[i].y) * f,
          };
        }
        target -= segLen[i];
      }
      return path[path.length - 1];
    };

    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 1;
      for (const tr of traces) {
        ctx.beginPath();
        ctx.moveTo(tr.path[0].x, tr.path[0].y);
        for (let i = 1; i < tr.path.length; i++) {
          ctx.lineTo(tr.path[i].x, tr.path[i].y);
        }
        ctx.strokeStyle = "rgba(255, 184, 77, 0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();

        for (let i = 0; i < tr.path.length - 1; i++) {
          ctx.beginPath();
          ctx.arc(tr.path[i].x, tr.path[i].y, 2, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 184, 77, 0.25)";
          ctx.fill();
        }

        const t = (time * tr.speed + tr.offset) % 1;
        const p = pointOnPath(tr.path, t);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 14);
        grad.addColorStop(0, "rgba(255, 220, 150, 0.9)");
        grad.addColorStop(1, "rgba(255, 184, 77, 0)");
        ctx.beginPath();
        ctx.arc(p.x, p.y, 14, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#FFE3AE";
        ctx.fill();
      }
      animId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} id="bg-canvas" />;
}
