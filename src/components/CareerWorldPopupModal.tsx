import React from 'react';
import { PendingCareerTransformPopup } from '../game/mylife';
import { CharacterAppearance, Gender } from '../game/types';
import { EventCardModal, type EventCardTheme } from './shared/EventCardModal';

interface CareerWorldPopupModalProps {
  popup: PendingCareerTransformPopup;
  appearance: CharacterAppearance;
  age: number;
  gender: Gender;
  happiness: number;
  onDismiss: () => void;
}

export const CareerWorldPopupModal: React.FC<CareerWorldPopupModalProps> = ({
  popup,
  onDismiss,
}) => {
  const theme: EventCardTheme =
    popup.worldId === 'crime'
      ? 'danger'
      : popup.worldId === 'president'
      ? 'money'
      : popup.worldId === 'music'
      ? 'music'
      : 'work';

  return (
    <EventCardModal
      emoji={popup.avatarEmoji || '💼'}
      category={`CAREER · ${popup.lifestyleLabel.toUpperCase()}`}
      title={popup.headline}
      story={popup.summary}
      theme={theme}
      choices={[{ id: '__go__', label: 'Step Into Your New World' }]}
      onChoose={onDismiss}
    />
  );
};
