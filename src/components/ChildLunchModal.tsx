import React from 'react';
import {
  ChildLunchChoiceId,
  ChildLunchPromptState,
  formatRand,
} from '../game/mylife';
import { EventCardModal } from './shared/EventCardModal';

interface ChildLunchModalProps {
  prompt: ChildLunchPromptState;
  currentMoney: number;
  onChoose: (choiceId: ChildLunchChoiceId) => void;
}

export const ChildLunchModal: React.FC<ChildLunchModalProps> = ({
  prompt,
  currentMoney,
  onChoose,
}) => {
  const amt = formatRand(prompt.lunchAmount);

  return (
    <EventCardModal
      emoji="🍞"
      category="SCHOOL · LUNCH MONEY"
      theme="work"
      title={`Lunch Money: ${amt}`}
      story={`Saved Cash: ${formatRand(currentMoney)} · ${prompt.classLabel}`}
      choices={[
        {
          id: 'spend_lunch',
          label: '🥪 Spend on Lunch',
          subtitle: `Health +5 · Spend ${amt}`,
        },
        {
          id: 'save_it',
          label: '🐷 Save It',
          subtitle: `+${amt} saved · Health -2`,
        },
        {
          id: 'buy_sweets',
          label: '🍬 Buy Sweets & Chips',
          subtitle: 'Happiness +10 · Health -3',
        },
        {
          id: 'share_friend',
          label: '🤝 Share With Friend',
          subtitle: `Relationship +10 · Spend ${amt}`,
        },
      ]}
      onChoose={(id) => onChoose(id as ChildLunchChoiceId)}
    />
  );
};
