
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight } from "lucide-react";

import "../styles/StarScene.css";

function StarScene({ letterData, onNext }) {
    const [released, setReleased] = useState(false);
    const [finished, setFinished] = useState(false);

    return (
        <motion.section
            className="scene star-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            <span className="scene-label">
                A WISH FOR THE FUTURE
            </span>

            <div className="transformation-stage">

                <AnimatePresence>
                    {!released && (
                        <motion.div
                            className="envelope"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{
                                scale: 0,
                                rotate: 15,
                                opacity: 0
                            }}
                            transition={{ duration: 0.8 }}
                        >
                        <motion.div
                        className="envelope-paper"
                        initial={{ y: -100 }}
                        animate={{ y: 10, scale: 0.9 }}
                        transition={{
                            delay: 0.8,
                            duration: 1.5
                        }}
                    >
                                <h3>Dear Future Me...</h3>

                                <div className="paper-line" />
                                <div className="paper-line" />
                                <div className="paper-line" />

                                <span>2027</span>
                            </motion.div>

                            <div className="envelope-front" />

                            <motion.div
                                className="envelope-flap"
                                initial={{ rotateX: 180 }}
                                animate={{ rotateX: 0 }}
                                transition={{
                                    delay: 2.3,
                                    duration: 0.8
                                }}
                            />

                            <motion.div
                                className="wax-seal"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{
                                    delay: 3.1,
                                    duration: 0.5
                                }}
                            >
                                ✦
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {released && (
                    <motion.div
                        className="magic-star"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                            scale: [0, 1.3, 1, 0.1],
                            opacity: [0, 1, 1, 1],
                            y: [0, 0, 0, -220],
                            x: [0, 0, 0, 100],
                            rotate: [0, 90, 180, 360]
                        }}
                        transition={{
                            duration: 3.5,
                            delay: 0.8,
                            times: [0, 0.3, 0.6, 1]
                        }}
                        onAnimationComplete={() =>
                            setFinished(true)
                        }
                    >
                        ✦
                    </motion.div>
                )}

            </div>

            <motion.h2
                className="scene-heading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                {finished
                    ? "Your wish is now among the stars."
                    : "Every wish deserves a place in the sky."
                }
            </motion.h2>

            <p className="scene-description">
                {finished
                    ? `May 2027 bring your dreams closer, ${letterData?.name}.`
                    : "A little piece of hope, sealed for the future."
                }
            </p>

            {!released && (
                <motion.button
                    className="primary-button"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setReleased(true)}
                >
                    <Sparkles size={18} />
                    Release my wish
                </motion.button>
            )}

            {finished && (
                <motion.button
                    className="primary-button"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={onNext}
                >
                    Continue
                    <ArrowRight size={18} />
                </motion.button>
            )}

        </motion.section>
    );
}

export default StarScene;
