
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
    Sparkles,
    ArrowRight,
    LoaderCircle,
    RefreshCw
} from "lucide-react";

import { getWishes } from "../services/wishService";
import "../styles/WishSky.css";

function WishSky({ letterData, onNext }) {
    const [wishes, setWishes] = useState([]);
    const [selectedWish, setSelectedWish] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        let active = true;

        async function loadWishes() {
            setLoading(true);
            setError("");

            try {
                const data = await getWishes();

                if (active) {
                    setWishes(data);

                    const myWish = data.find(
                        (wish) => wish.id === letterData?.id
                    );

                    setSelectedWish(myWish || null);
                }

            } catch (err) {
                if (active) {
                    setError("Couldn't load the sky of wishes.");
                }

                console.error(err);

            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadWishes();

        return () => {
            active = false;
        };

    }, [letterData?.id, retry]);

    return (
        <motion.section
            className="scene wish-sky-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            <span className="scene-label">
                A UNIVERSE OF WISHES
            </span>

            <h1 className="wish-sky-title">
                Every star holds a dream.
            </h1>

            <p className="scene-description">
                Together, we light up the future.
            </p>

            {!loading && !error && (
                <div className="wish-count">
                    <Sparkles size={17} />

                    {wishes.length} wishes sent to 2027
                </div>
            )}

            <div className="wish-sky">

                {loading && (
                    <div className="sky-status">
                        <LoaderCircle
                            size={30}
                            className="sky-spinner"
                        />

                        <p>Gathering the stars...</p>
                    </div>
                )}

                {error && (
                    <div className="sky-status">
                        <p role="alert">{error}</p>

                        <button
                            className="primary-button"
                            onClick={() => setRetry(
                                (previous) => previous + 1
                            )}
                        >
                            <RefreshCw size={16} />
                            Try again
                        </button>
                    </div>
                )}

                {!loading && !error && wishes.map(
                    (wish, index) => {
                        const isMine =
                            wish.id === letterData?.id;

                        const isSelected =
                            wish.id === selectedWish?.id;

                        return (
                            <motion.button
                                key={wish.id}
                                type="button"
                                className={
                                    `wish-star
                                    ${isMine ? "my-star" : ""}
                                    ${isSelected ? "selected-star" : ""}`
                                }
                                style={{
                                    left: `${wish.star_x}%`,
                                    top: `${wish.star_y}%`,
                                    "--star-color": wish.star_color
                                }}
                                initial={{
                                    opacity: 0,
                                    scale: 0
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1
                                }}
                                transition={{
                                    delay: Math.min(index * 0.05, 1),
                                    duration: 0.5
                                }}
                                whileHover={{ scale: 1.3 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setSelectedWish(wish)}
                                aria-label={
                                    isMine
                                        ? "Your wish"
                                        : `Wish ${wish.id}`
                                }
                                aria-pressed={isSelected}
                            >
                                <span className="wish-star-symbol">
                                    ✦
                                </span>

                                {isMine && (
                                    <span className="my-star-label">
                                        YOUR WISH
                                    </span>
                                )}
                            </motion.button>
                        );
                    }
                )}

                {!loading && !error && wishes.length === 0 && (
                    <div className="sky-status">
                        <p>The sky is waiting for its first wish.</p>
                    </div>
                )}

            </div>

            <div className="wish-details-container">
                {selectedWish && !loading && !error && (
                    <motion.div
                        key={selectedWish.id}
                        className="wish-details"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Sparkles size={22} />

                        <h3>
                            {selectedWish.id === letterData?.id
                                ? "Your little piece of the universe"
                                : `Wish #${selectedWish.id}`}
                        </h3>

                        <p>
                            {selectedWish.id === letterData?.id
                                ? "Your dream is now part of something bigger."
                                : "Someone, somewhere, is dreaming of a beautiful 2027."}
                        </p>
                    </motion.div>
                )}
            </div>

            <motion.button
                className="primary-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
            >
                One last thing
                <ArrowRight size={18} />
            </motion.button>

        </motion.section>
    );
}

export default WishSky;
