import React from 'react';
import { AddictionStoryEvent } from '../game/traitsAndAddiction';
import { EventCardModal } from './shared/EventCardModal';

interface AddictionStoryModalProps {
  event: AddictionStoryEvent;
  onChoose: (choiceId: string) => void;
}

export const AddictionStoryModal: React.FC<AddictionStoryModalProps> = ({
  event,
  onChoose,
}) => {
  const isDanger =
    event.category === 'anger_addiction' ||
    event.category === 'relapse' ||
    event.id.includes('80') ||
    event.id.includes('90') ||
    event.id.includes('95');

  return (
    <EventCardModal
      emoji={event.icon}
      category={event.thresholdLabel ? `HEALTH · ${event.thresholdLabel.toUpperCase()}` : 'HEALTH · CHECK-IN'}
      title={event.title}
      story={event.story}
      theme={isDanger ? 'danger' : 'money'}
      choices={event.choices.map((c) => ({
        id: c.id,
        label: c.label,
        subtitle: c.sublabel,
      }))}
      onChoose={onChoose}
    />
  );
};
