import React from 'react';
import type {
  PendingDomesticEvent,
  PendingIndoorSmokingIntercept,
} from '../game/familyTypes';
import type { IndoorSmokingChoiceId } from '../game/familyEngine';
import { EventCardModal, type EventCardTheme } from './shared/EventCardModal';

interface DomesticEventModalProps {
  event: PendingDomesticEvent;
  onChoose: (choiceId: string) => void;
}

export const DomesticEventModal: React.FC<DomesticEventModalProps> = ({
  event,
  onChoose,
}) => {
  const isEmergency =
    event.category === 'emergencies' ||
    event.category === 'separation' ||
    event.category === 'substance_use';
  const theme: EventCardTheme = isEmergency
    ? 'emergency'
    : event.category === 'finances'
    ? 'money'
    : 'family';

  return (
    <EventCardModal
      emoji={event.emoji}
      category={`FAMILY LIFE · ${event.category.replace(/_/g, ' ').toUpperCase()}`}
      title={event.title}
      story={event.story}
      theme={theme}
      choices={event.choices.map((c) => ({
        id: c.id,
        label: c.label,
        subtitle: c.sublabel,
      }))}
      onChoose={onChoose}
    />
  );
};

interface IndoorSmokingInterceptModalProps {
  intercept: PendingIndoorSmokingIntercept;
  onChoose: (choiceId: IndoorSmokingChoiceId) => void;
}

const SMOKING_OPTIONS: { id: IndoorSmokingChoiceId; label: string; sub: string }[] = [
  {
    id: 'smoke_outside',
    label: 'Smoke outside, away from children',
    sub: 'Respects agreed boundary · Normal effects, minimal odour',
  },
  {
    id: 'smoke_inside',
    label: 'Ignore the boundary and smoke inside',
    sub: 'Violates household rule · Odour spikes, trust drops, child risk',
  },
  {
    id: 'dont_smoke',
    label: 'Decide not to smoke',
    sub: 'Saves substance · Willpower +4, Partner Trust +5',
  },
  {
    id: 'conceal',
    label: 'Attempt to conceal the behaviour',
    sub: 'Dishonesty recorded · Risk of getting caught & losing trust',
  },
  {
    id: 'discuss_rule',
    label: 'Discuss the household rule',
    sub: 'Pause calmly · Respect +6, Tension -8',
  },
  {
    id: 'seek_help',
    label: 'Seek assistance with quitting',
    sub: 'Willpower +7, Trust +10, Affection +8',
  },
];

export const IndoorSmokingInterceptModal: React.FC<IndoorSmokingInterceptModalProps> = ({
  intercept,
  onChoose,
}) => {
  return (
    <EventCardModal
      emoji="🚭"
      category="FAMILY LIFE · HOUSEHOLD RULE"
      title={intercept.promptText}
      story={`Choose how you handle this ${intercept.substance === 'weed' ? 'joint' : 'cigarette'} before lighting up.`}
      theme="emergency"
      choices={SMOKING_OPTIONS.map((o) => ({
        id: o.id,
        label: o.label,
        subtitle: o.sub,
      }))}
      onChoose={(cid) => onChoose(cid as IndoorSmokingChoiceId)}
    />
  );
};
