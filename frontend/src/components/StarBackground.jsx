
import { useEffect, useRef } from "react";
import "../styles/StarBackground.css";
function StarBackground() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        let stars = [];
        let animationId;
        let width;
        let height;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        function createStars() {
            stars = [];

            for (let i = 0; i < 180; i++) {
                stars.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius: Math.random() * 1.5 + 0.3,
                    opacity: Math.random(),
                    speed: Math.random() * 0.5 + 0.2,
                    phase: Math.random() * Math.PI * 2,
                    color: Math.random() > 0.8
                        ? "#e8c477"
                        : "#f8f5ff"
                });
            }
        }

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;

            const dpr = Math.min(
                window.devicePixelRatio || 1, 2
            );

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            createStars();

            if (reducedMotion) drawStars(0);
        }

        function drawStars(time) {
            ctx.clearRect(0, 0, width, height);

            stars.forEach((star) => {
                const twinkle =
                    0.5 + 0.5 * Math.sin(
                        time * 0.001 * star.speed + star.phase
                    );

                ctx.globalAlpha =
                    star.opacity * (0.3 + twinkle * 0.7);

                ctx.beginPath();

                ctx.arc(
                    star.x,
                    star.y,
                    star.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = star.color;
                ctx.fill();
            });

            ctx.globalAlpha = 1;
        }

        function animate(time) {
            drawStars(time);
            animationId = requestAnimationFrame(animate);
        }

        resizeCanvas();

        if (!reducedMotion) {
            animationId = requestAnimationFrame(animate);
        }

        window.addEventListener("resize", resizeCanvas);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", resizeCanvas);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="star-background"
            aria-hidden="true"
        />
    );
}

export default StarBackground;
