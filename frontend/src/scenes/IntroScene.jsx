
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import "../styles/IntroScene.css";
function IntroScene({ onNext }) {
    return (
        <motion.section
            className="scene intro-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
        >
            <motion.span
                className="scene-label"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
            >
                THE END OF A CHAPTER
            </motion.span>

            <motion.h1
                className="year-title"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
            >
                2026
            </motion.h1>

            <motion.h2
                className="scene-heading"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
            >
                Every ending is a new beginning.
            </motion.h2>

            <motion.p
                className="scene-description"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
            >
                Some moments became memories.
                <br />
                Some dreams are still waiting to come true.
            </motion.p>

            <motion.button
                className="primary-button"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
            >
                Turn the page
                <ArrowRight size={18} />
            </motion.button>
        </motion.section>
    );
}

export default IntroScene;
