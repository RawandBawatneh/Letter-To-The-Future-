
import { useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";

import StarBackground from "./components/StarBackground";

import IntroScene from "./scenes/IntroScene";
import WelcomeScene from "./scenes/WelcomeScene";
import LetterScene from "./scenes/LetterScene";
import StarScene from "./scenes/StarScene";
import WishSky from "./scenes/WishSky";
import GreetingScene from "./scenes/GreetingScene";

import "./styles/App.css";

function App() {
    const [currentScene, setCurrentScene] = useState(0);
    const [letterData, setLetterData] = useState(null);

    function handleLetterSubmit(data) {
        setLetterData(data);
        setCurrentScene(3);
    }

    function handleRestart() {
        setLetterData(null);
        setCurrentScene(0);
    }

    return (
        <MotionConfig reducedMotion="user">
            <main className="app">

                <StarBackground />

                <div className="scene-indicators">
                    {[0, 1, 2, 3, 4, 5].map((scene) => (
                        <span
                            key={scene}
                            className={
                                currentScene === scene
                                    ? "scene-dot active"
                                    : "scene-dot"
                            }
                        />
                    ))}
                </div>

                <AnimatePresence mode="wait">

                    {currentScene === 0 && (
                        <IntroScene
                            key="intro"
                            onNext={() => setCurrentScene(1)}
                        />
                    )}

                    {currentScene === 1 && (
                        <WelcomeScene
                            key="welcome"
                            onNext={() => setCurrentScene(2)}
                        />
                    )}

                    {currentScene === 2 && (
                        <LetterScene
                            key="letter"
                            onNext={handleLetterSubmit}
                        />
                    )}

                    {currentScene === 3 && (
                        <StarScene
                            key="star"
                            letterData={letterData}
                            onNext={() => setCurrentScene(4)}
                        />
                    )}

                    {currentScene === 4 && (
                        <WishSky
                            key="wish-sky"
                            letterData={letterData}
                            onNext={() => setCurrentScene(5)}
                        />
                    )}

                    {currentScene === 5 && (
                        <GreetingScene
                            key="greeting"
                            letterData={letterData}
                            onRestart={handleRestart}
                        />
                    )}

                </AnimatePresence>

                <footer className="app-footer">
                    A LETTER TO THE FUTURE
                </footer>

            </main>
        </MotionConfig>
    );
}

export default App;
