import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { birthdayContent } from '../config/birthdayContent';

export function SceneNav({
  currentScene,
  totalScenes,
  maxUnlockedScene,
  onSelectScene,
  tone = 'dark',
}) {
  if (currentScene === 0) return null;

  const isLight = tone === 'light';
  const canGoBack = currentScene > 1;
  const canGoNext = currentScene < maxUnlockedScene && currentScene < totalScenes - 1;

  return (
    <nav
      aria-label="Birthday journey navigation"
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-2.5 py-1.5 transition-all duration-300 sm:bottom-5 sm:gap-2 sm:px-3.5 sm:py-2"
      style={{
        background: isLight
          ? 'rgba(255, 250, 246, 0.82)'
          : 'rgba(34, 11, 25, 0.72)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: isLight
          ? '1px solid rgba(190, 134, 100, 0.28)'
          : '1px solid rgba(244, 189, 206, 0.22)',
        boxShadow: isLight
          ? '0 10px 30px rgba(75,27,50,0.12)'
          : '0 12px 32px rgba(8,2,6,0.45)',
      }}
    >
      <button
        type="button"
        disabled={!canGoBack}
        onClick={() => onSelectScene(currentScene - 1)}
        aria-label="Previous scene"
        className={`flex h-7 w-7 items-center justify-center rounded-full transition disabled:opacity-25 ${
          isLight
            ? 'text-[#4b1b32] hover:bg-rose-100/70'
            : 'text-rose-100 hover:bg-white/10'
        }`}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-1.5 px-1">
        {Array.from({ length: totalScenes - 1 }, (_, i) => {
          const sceneIndex = i + 1;
          const isActive = sceneIndex === currentScene;
          const isUnlocked = sceneIndex <= maxUnlockedScene;
          return (
            <button
              key={sceneIndex}
              type="button"
              disabled={!isUnlocked}
              onClick={() => onSelectScene(sceneIndex)}
              aria-label={`Go to ${birthdayContent.sceneLabels[sceneIndex] || `Scene ${sceneIndex}`}`}
              title={birthdayContent.sceneLabels[sceneIndex]}
              className={`h-2 rounded-full transition-all duration-300 ${
                isActive
                  ? isLight
                    ? 'w-6 bg-gradient-to-r from-[#8f385d] to-[#c58f65]'
                    : 'w-6 bg-gradient-to-r from-[#f7b7c8] to-[#e8c2aa]'
                  : isUnlocked
                  ? isLight
                    ? 'w-2 bg-[#8f385d]/35 hover:bg-[#8f385d]/65'
                    : 'w-2 bg-rose-200/35 hover:bg-rose-200/75'
                  : 'w-1.5 bg-current opacity-15'
              }`}
            />
          );
        })}
      </div>

      <button
        type="button"
        disabled={!canGoNext}
        onClick={() => onSelectScene(currentScene + 1)}
        aria-label="Next scene"
        className={`flex h-7 w-7 items-center justify-center rounded-full transition disabled:opacity-25 ${
          isLight
            ? 'text-[#4b1b32] hover:bg-rose-100/70'
            : 'text-rose-100 hover:bg-white/10'
        }`}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
