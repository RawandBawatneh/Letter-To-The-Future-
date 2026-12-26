
import { motion } from "motion/react";
import "../styles/Fireworks.css";

const fireworks = [
    { x: 15, y: 20, color: "#e8c477", delay: 0 },
    { x: 82, y: 15, color: "#b69cff", delay: 1 },
    { x: 75, y: 65, color: "#f9a8d4", delay: 2 },
    { x: 20, y: 70, color: "#93c5fd", delay: 1.5 },
    { x: 50, y: 12, color: "#f8f5ff", delay: 2.5 }
];

function Fireworks() {
    return (
        <div className="fireworks-container" aria-hidden="true">

            {fireworks.map((firework, index) => (
                <div
                    key={index}
                    className="firework"
                    style={{
                        left: `${firework.x}%`,
                        top: `${firework.y}%`
                    }}
                >
                    {Array.from({ length: 24 }, (_, i) => {
                        const angle = (i / 24) * Math.PI * 2;
                        const distance = 65 + (i % 3) * 20;

                        return (
                            <motion.span
                                key={i}
                                className="firework-particle"
                                style={{
                                    background: firework.color,
                                    boxShadow:
                                        `0 0 10px ${firework.color}`
                                }}
                                initial={{
                                    x: 0,
                                    y: 0,
                                    opacity: 0,
                                    scale: 0
                                }}
                                animate={{
                                    x: [
                                        0,
                                        Math.cos(angle) * distance
                                    ],
                                    y: [
                                        0,
                                        Math.sin(angle) * distance
                                    ],
                                    opacity: [0, 1, 0],
                                    scale: [0, 1, 0.2]
                                }}
                                transition={{
                                    duration: 2,
                                    delay: firework.delay,
                                    repeat: Infinity,
                                    repeatDelay: 3,
                                    ease: "easeOut"
                                }}
                            />
                        );
                    })}
                </div>
            ))}

        </div>
    );
}

export default Fireworks;
