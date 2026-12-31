import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { birthdayContent } from './config/birthdayContent';
import { soundEngine } from './utils/soundEngine';
import { LoadingScreen } from './components/LoadingScreen';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { MusicToggle } from './components/MusicToggle';
import { SceneNav } from './components/SceneNav';
import { OpeningGiftScene } from './components/scenes/OpeningGiftScene';
import { HeroScene } from './components/scenes/HeroScene';
import { SpecialPersonScene } from './components/scenes/SpecialPersonScene';
import { LittleThingsScene } from './components/scenes/LittleThingsScene';
import { LetterScene } from './components/scenes/LetterScene';
import { CakeWishScene } from './components/scenes/CakeWishScene';
import { FinalSurpriseScene } from './components/scenes/FinalSurpriseScene';

const TOTAL_SCENES = 7; // 0: Gift, 1: Hero, 2: Special, 3: Keepsakes, 4: Letter, 5: Cake, 6: Final
const LIGHT_SCENES = new Set([2, 4]);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(12);
  const [currentScene, setCurrentScene] = useState(0);
  const [maxUnlockedScene, setMaxUnlockedScene] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isGrandCelebration, setIsGrandCelebration] = useState(false);

  // Smoothly preload the 4 curated artworks so every scene opens instantly
  useEffect(() => {
    const urls = Object.values(birthdayContent.assets);
    let loaded = 0;
    const minWaitDone = { value: false };
    let assetsDone = false;

    const tryFinish = () => {
      if (minWaitDone.value && assetsDone) {
        setLoadProgress(100);
        window.setTimeout(() => setIsLoading(false), 320);
      }
    };

    const timer = window.setTimeout(() => {
      minWaitDone.value = true;
      tryFinish();
    }, 1500);

    urls.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        loaded += 1;
        setLoadProgress(Math.round(15 + (loaded / urls.length) * 80));
        if (loaded >= urls.length) {
          assetsDone = true;
          tryFinish();
        }
      };
      img.src = src;
    });

    return () => {
      window.clearTimeout(timer);
      soundEngine.stopMusic();
    };
  }, []);

  const goToScene = (index) => {
    setCurrentScene(index);
    setMaxUnlockedScene((prev) => Math.max(prev, index));
    if (index < TOTAL_SCENES - 1) {
      setIsGrandCelebration(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGiftInteract = () => {
    soundEngine.startMusic();
    setIsMusicPlaying(true);
  };

  const handleToggleMusic = () => {
    const playing = soundEngine.toggle();
    setIsMusicPlaying(playing);
  };

  const handleReplay = () => {
    soundEngine.playChime();
    setIsGrandCelebration(false);
    setCurrentScene(0);
    setMaxUnlockedScene(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentTone = LIGHT_SCENES.has(currentScene) ? 'light' : 'dark';

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <AnimatePresence>
        {isLoading && <LoadingScreen progress={loadProgress} />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <AmbientBackdrop tone={currentTone} celebration={isGrandCelebration} />

          <MusicToggle
            isPlaying={isMusicPlaying}
            onToggle={handleToggleMusic}
            tone={currentTone}
          />

          <main className="relative z-10 min-h-screen w-full">
            <AnimatePresence mode="wait">
              {currentScene === 0 && (
                <OpeningGiftScene
                  onComplete={() => goToScene(1)}
                  onFirstInteract={handleGiftInteract}
                />
              )}
              {currentScene === 1 && <HeroScene onNext={() => goToScene(2)} />}
              {currentScene === 2 && <SpecialPersonScene onNext={() => goToScene(3)} />}
              {currentScene === 3 && <LittleThingsScene onNext={() => goToScene(4)} />}
              {currentScene === 4 && <LetterScene onNext={() => goToScene(5)} />}
              {currentScene === 5 && <CakeWishScene onNext={() => goToScene(6)} />}
              {currentScene === 6 && (
                <FinalSurpriseScene
                  onReplay={handleReplay}
                  onCelebrationChange={setIsGrandCelebration}
                />
              )}
            </AnimatePresence>
          </main>

          <SceneNav
            currentScene={currentScene}
            totalScenes={TOTAL_SCENES}
            maxUnlockedScene={maxUnlockedScene}
            onSelectScene={goToScene}
            tone={currentTone}
          />
        </>
      )}
    </div>
  );
}
