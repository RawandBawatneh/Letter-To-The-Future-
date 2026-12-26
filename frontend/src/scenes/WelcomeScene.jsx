
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import "../styles/WelcomeScene.css";
function WelcomeScene({ onNext }) {
    return (
        <motion.section
            className="scene welcome-scene"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
        >
            <motion.span
                className="scene-label"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                A NEW CHAPTER BEGINS
            </motion.span>

            <motion.h1
                className="year-title"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
            >
                2027
            </motion.h1>

            <motion.h2
                className="scene-heading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
            >
                Your future is written in the stars.
            </motion.h2>

            <motion.p
                className="scene-description"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
            >
                A new year. A universe of possibilities.
                <br />
                What will you wish for?
            </motion.p>

            <motion.button
                className="primary-button"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
            >
                <Sparkles size={18} />
                Make a wish
            </motion.button>
        </motion.section>
    );
}

export default WelcomeScene;
