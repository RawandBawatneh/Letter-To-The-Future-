
import { useState } from "react";
import { motion } from "motion/react";
import {
    Sparkles,
    Share2,
    RotateCcw,
    Check
} from "lucide-react";

import Fireworks from "../components/Fireworks";
import "../styles/GreetingScene.css";

function GreetingScene({ letterData, onRestart }) {
    const [shared, setShared] = useState(false);
    const [shareError, setShareError] = useState("");

    async function handleShare() {
        setShareError("");

        const shareData = {
            title: "A Letter to the Future",
            text: "Send your wish to 2027!",
            url: window.location.origin
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(
                    shareData.url
                );

                setShared(true);
            }

        } catch (error) {
            if (error.name !== "AbortError") {
                setShareError("Couldn't share the link.");
            }
        }
    }

    return (
        <motion.section
            className="scene greeting-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
        >
            <Fireworks />

            <div className="greeting-content">

                <motion.span
                    className="scene-label"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    HERE'S TO NEW BEGINNINGS
                </motion.span>

                <motion.h2
                    className="happy-new-year"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    Happy New Year
                </motion.h2>

                <motion.h1
                    className="year-title greeting-year"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                        delay: 1,
                        duration: 1.2
                    }}
                >
                    2027
                </motion.h1>

                <motion.div
                    className="personal-greeting"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2 }}
                >
                    <Sparkles size={24} />

                    <h2>
                        Dear {letterData?.name || "Dreamer"},
                    </h2>

                    <p>
                        May this year bring you closer
                        to your dreams.
                    </p>

                    <p>
                        May your days be filled with courage,
                        kindness, and beautiful beginnings.
                    </p>

                    <p className="final-message">
                        Your story is just beginning.
                    </p>
                </motion.div>

                <motion.div
                    className="greeting-actions"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3 }}
                >
                    <motion.button
                        className="primary-button"
                        onClick={handleShare}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {shared ? (
                            <>
                                <Check size={18} />
                                Link copied!
                            </>
                        ) : (
                            <>
                                <Share2 size={18} />
                                Share the magic
                            </>
                        )}
                    </motion.button>

                    <motion.button
                        className="restart-button"
                        onClick={onRestart}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <RotateCcw size={17} />
                        Start again
                    </motion.button>

                </motion.div>

                {shareError && (
                    <p className="share-error" role="alert">
                        {shareError}
                    </p>
                )}

            </div>

        </motion.section>
    );
}

export default GreetingScene;
