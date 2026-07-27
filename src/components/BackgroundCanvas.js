import { useEffect, useRef } from "react";

export default function BackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouse = { x: width / 2, y: height / 2, active: false };
    let targetScroll = 0;
    let currentScroll = 0;

    // Create 60 professional floating particles
    const particleCount = 60;
    const particles = [];

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2 + 1,
          color: Math.random() > 0.3 ? "rgba(255, 184, 77, " : "rgba(125, 211, 252, ",
          alpha: Math.random() * 0.5 + 0.3,
        });
      }
    };

    // Create circuit trace paths
    const traces = [];
    const buildTraces = () => {
      traces.length = 0;
      const rows = 6;
      for (let i = 0; i < rows; i++) {
        const y = (height / rows) * i + 60;
        const path = [{ x: -40, y }];
        let x = -40;
        while (x < width + 40) {
          x += 120 + Math.random() * 100;
          const ny = y + (Math.random() > 0.5 ? Math.random() * 40 - 20 : 0);
          path.push({ x, y: ny });
        }
        traces.push({
          path,
          speed: 0.0015 + Math.random() * 0.002,
          offset: Math.random(),
        });
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
      buildTraces();
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    initParticles();
    buildTraces();

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    let time = 0;

    const animate = () => {
      time += 1;
      currentScroll += (targetScroll - currentScroll) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // 1. Ambient Mouse Spotlight Glow
      const glowX = mouse.active ? mouse.x : width / 2;
      const glowY = mouse.active ? mouse.y : height * 0.3;
      const radialGlow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, 450);
      radialGlow.addColorStop(0, "rgba(255, 184, 77, 0.07)");
      radialGlow.addColorStop(0.5, "rgba(56, 189, 248, 0.03)");
      radialGlow.addColorStop(1, "rgba(8, 14, 24, 0)");
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Render Circuit Trace Conduits
      traces.forEach((tr, idx) => {
        const scrollParallax = (idx % 2 === 0 ? 1 : -1) * currentScroll * 100;
        ctx.beginPath();
        ctx.moveTo(tr.path[0].x, tr.path[0].y + scrollParallax);
        for (let i = 1; i < tr.path.length; i++) {
          ctx.lineTo(tr.path[i].x, tr.path[i].y + scrollParallax);
        }
        ctx.strokeStyle = `rgba(255, 184, 77, ${0.07 + currentScroll * 0.05})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Node points
        for (let i = 0; i < tr.path.length - 1; i++) {
          ctx.beginPath();
          ctx.arc(tr.path[i].x, tr.path[i].y + scrollParallax, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 184, 77, 0.2)";
          ctx.fill();
        }

        // Energy Pulse along circuit path
        const progress = (time * tr.speed + tr.offset) % 1;
        const totalLen = tr.path.length - 1;
        const segIndex = Math.floor(progress * totalLen);
        const segFrac = (progress * totalLen) % 1;

        if (tr.path[segIndex] && tr.path[segIndex + 1]) {
          const px = tr.path[segIndex].x + (tr.path[segIndex + 1].x - tr.path[segIndex].x) * segFrac;
          const py = tr.path[segIndex].y + (tr.path[segIndex + 1].y - tr.path[segIndex].y) * segFrac + scrollParallax;

          const pGrad = ctx.createRadialGradient(px, py, 0, px, py, 12);
          pGrad.addColorStop(0, "rgba(255, 220, 150, 0.9)");
          pGrad.addColorStop(1, "rgba(255, 184, 77, 0)");

          ctx.beginPath();
          ctx.arc(px, py, 12, 0, Math.PI * 2);
          ctx.fillStyle = pGrad;
          ctx.fill();
        }
      });

      // 3. Render Floating Constellation Particles
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        // Screen wrap
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();

        // Connect nearby particles with subtle network lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255, 184, 77, ${(1 - dist / 110) * 0.12})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect to mouse position if active
        if (mouse.active) {
          const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (mDist < 140) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(125, 211, 252, ${(1 - mDist / 140) * 0.25})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} id="bg-canvas" />;
}
