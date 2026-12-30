import React from 'react';
import type { PendingUniversalScene } from '../game/universalActionEngine';
import { EventCardModal } from './shared/EventCardModal';

interface UniversalSceneModalProps {
  scene: PendingUniversalScene;
  onChoose: (choiceId: string) => void;
}

export const UniversalSceneModal: React.FC<UniversalSceneModalProps> = ({
  scene,
  onChoose,
}) => {
  const story = scene.memoryContext
    ? `${scene.promptText} (${scene.memoryContext})`
    : scene.promptText;

  return (
    <EventCardModal
      emoji={scene.emoji}
      category={scene.moodLabel ? `LIFE · ${scene.moodLabel.toUpperCase()}` : 'LIFE · SCENE'}
      title={scene.title}
      story={story}
      theme="romance"
      choices={scene.choices.slice(0, 4).map((ch) => ({
        id: ch.id,
        label: ch.label,
      }))}
      onChoose={onChoose}
    />
  );
};
