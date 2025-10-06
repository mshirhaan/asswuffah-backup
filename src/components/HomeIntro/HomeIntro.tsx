import React, { useEffect, useRef } from "react";
import styles from "./HomeIntro.module.css";

interface Bubble {
  x: number;
  y: number;
  radius: number;
  velocityX: number; // Horizontal velocity
  velocityY: number; // Vertical velocity
  opacity: number;
  color: string;
}

const HomeIntro: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bubbles: Bubble[] = [];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 0.6;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const createBubble = (x: number, y: number) => {
      const radius = Math.random() * 5;
      const color = getRandomColor();
      const angle = Math.random() * Math.PI * 2; // Random angle in radians
      const speed = Math.random() * 1 + 0.2; // Random speed

      const velocityX = Math.cos(angle) * speed;
      const velocityY = Math.sin(angle) * speed;

      bubbles.push({
        x,
        y,
        radius,
        velocityX: velocityX,
        velocityY: velocityY,
        opacity: 0.1,
        color,
      });
    };

    const getRandomColor = () => {
      const colors = ["#536b6d", "#bbb17d"];
      let color = colors[Math.round(Math.random() * 2)];

      return color;
    };

    const animate = () => {
      requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      bubbles.forEach((bubble, index) => {
        bubble.x += bubble.velocityX;
        bubble.y += bubble.velocityY;
        bubble.opacity -= 0.0001;

        if (bubble.opacity <= 0) {
          bubbles.splice(index, 1);
        }

        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${bubble.opacity})`;
        ctx.fillStyle = bubble.color;
        ctx.fill();
      });

      if (Math.random() < 0.1) {
        createBubble(Math.random() * canvas.width, canvas.height);
      }
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className={styles.container}>
      <canvas ref={canvasRef}></canvas>
      <div className={styles.textContent}>
        <h1>Shaping Tomorrow's Leaders</h1>
        <p>
          Asswuffah Foundation envisions a future where education transforms
          lives. We are a community of scholars, thinkers, and learners, united
          in the pursuit of knowledge. Beyond being a physical institution,
          Asswuffah Foundation represents a philosophy of diversity and growth.
        </p>
      </div>
    </div>
  );
};

export default HomeIntro;
