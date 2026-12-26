
import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Sparkles, LoaderCircle } from "lucide-react";

import { createWish } from "../services/wishService";
import "../styles/LetterScene.css";

function LetterScene({ onNext }) {
    const [name, setName] = useState("");
    const [letter, setLetter] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        if (loading || !name.trim() || !letter.trim()) {
            return;
        }

        setLoading(true);
        setError("");

        try {
            const data = {
                name: name.trim(),
                letter: letter.trim()
            };

            const savedWish = await createWish(data);

            onNext({
                name: data.name,
                ...savedWish
            });

        } catch (err) {
            setError(
                "Couldn't save your letter. Please try again."
            );

            console.error(err);

        } finally {
            setLoading(false);
        }
    }

    return (
        <motion.section
            className="scene letter-scene"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
        >
            <span className="scene-label">
                A MESSAGE ACROSS TIME
            </span>

            <h1 className="letter-title">
                Dear Future Me...
            </h1>

            <p className="letter-subtitle">
                Leave a little piece of today for tomorrow.
            </p>

            <motion.form
                className="letter-paper"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
            >
                <div className="letter-header">
                    <span>
                        <Mail size={16} />
                        TO: MY FUTURE SELF
                    </span>

                    <span>2027</span>
                </div>

                <label htmlFor="sender-name">
                    From
                </label>

                <input
                    id="sender-name"
                    type="text"
                    placeholder="Your name..."
                    value={name}
                    onChange={(event) =>
                        setName(event.target.value)
                    }
                    maxLength={40}
                    disabled={loading}
                    required
                />

                <label htmlFor="future-letter">
                    My letter to the future
                </label>

                <textarea
                    id="future-letter"
                    placeholder="In 2027, I hope to..."
                    value={letter}
                    onChange={(event) =>
                        setLetter(event.target.value)
                    }
                    maxLength={500}
                    disabled={loading}
                    required
                />

                <div className="letter-counter">
                    {letter.length} / 500
                </div>

                {error && (
                    <p className="letter-error" role="alert">
                        {error}
                    </p>
                )}

                <motion.button
                    type="submit"
                    className="seal-button"
                    disabled={
                        loading ||
                        !name.trim() ||
                        !letter.trim()
                    }
                    whileHover={{ scale: loading ? 1 : 1.05 }}
                    whileTap={{ scale: loading ? 1 : 0.95 }}
                >
                    {loading ? (
                        <>
                            <LoaderCircle
                                size={17}
                                className="loading-spinner"
                            />
                            Sealing your letter...
                        </>
                    ) : (
                        <>
                            <Sparkles size={17} />
                            Seal my letter
                        </>
                    )}
                </motion.button>

            </motion.form>
        </motion.section>
    );
}

export default LetterScene;
