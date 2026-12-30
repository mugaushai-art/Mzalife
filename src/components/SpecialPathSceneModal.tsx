import React, { useState } from 'react';
import { EventCardModal } from './shared/EventCardModal';
import {
  MUSIC_DISCIPLINE_OPTIONS,
  type MusicDiscipline,
  type SceneChoiceDef,
  type SpecialPathScenario,
} from '../game/specialPathScenes';

export type SpecialPathModalState =
  | { mode: 'music_pick' }
  | { mode: 'scenario'; scenario: SpecialPathScenario; action?: 'volunteer' | 'lead_youth' | 'grow_church' }
  | {
      mode: 'result';
      emoji: string;
      category: string;
      title: string;
      outcomeText: string;
      quality: 'great' | 'mixed' | 'bad';
      chips: string[];
      theme: SpecialPathScenario['theme'];
      afterCloseAction?: 'open_soccer_hub';
    };

interface SpecialPathSceneModalProps {
  modalState: SpecialPathModalState;
  onPickMusicDiscipline: (discipline: MusicDiscipline) => void;
  onChooseScenarioOption: (
    scenario: SpecialPathScenario,
    choice: SceneChoiceDef,
    action?: 'volunteer' | 'lead_youth' | 'grow_church'
  ) => void;
  onClose: (afterCloseAction?: 'open_soccer_hub') => void;
}

export const SpecialPathSceneModal: React.FC<SpecialPathSceneModalProps> = ({
  modalState,
  onPickMusicDiscipline,
  onChooseScenarioOption,
  onClose,
}) => {
  const [memoryHiddenForId, setMemoryHiddenForId] = useState<string | null>(null);

  if (modalState.mode === 'music_pick') {
    return (
      <EventCardModal
        emoji="🎵"
        category="MUSIC · PRACTICE SESSION"
        theme="music"
        title="What are you practicing today?"
        story="Pick one skill to train this turn. Once you finish, Practice locks until next + Age."
        onClose={() => onClose()}
        choices={MUSIC_DISCIPLINE_OPTIONS.map((d) => ({
          id: d.id,
          label: `${d.emoji} ${d.label}`,
          subtitle: d.subtitle,
        }))}
        onChoose={(id) => onPickMusicDiscipline(id as MusicDiscipline)}
      />
    );
  }

  if (modalState.mode === 'result') {
    const badgeColor =
      modalState.quality === 'great'
        ? 'bg-emerald-500/20 border-emerald-400/45 text-emerald-200'
        : modalState.quality === 'bad'
        ? 'bg-rose-500/20 border-rose-400/45 text-rose-200'
        : 'bg-amber-500/20 border-amber-400/45 text-amber-200';
    return (
      <EventCardModal
        emoji={modalState.emoji}
        category={modalState.category}
        theme={modalState.quality === 'bad' ? 'danger' : modalState.theme}
        title={modalState.title}
        story={modalState.outcomeText}
        choices={[
          {
            id: 'done',
            label: modalState.afterCloseAction === 'open_soccer_hub' ? 'Open Soccer Hub' : 'Continue',
            subtitle: 'Cooldown active until next + Age',
          },
        ]}
        onChoose={() => onClose(modalState.afterCloseAction)}
      >
        {modalState.chips.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            {modalState.chips.map((chip) => (
              <span
                key={chip}
                className={`px-3 py-1 rounded-full border text-[12px] font-bold ${badgeColor}`}
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </EventCardModal>
    );
  }

  const { scenario, action } = modalState;
  const needsMemoryReveal =
    Boolean(scenario.memoryPrompt) && memoryHiddenForId !== scenario.id;

  if (needsMemoryReveal && scenario.memoryPrompt) {
    return (
      <EventCardModal
        emoji={scenario.emoji}
        category={scenario.category}
        theme={scenario.theme}
        title={scenario.title}
        story={scenario.story}
        stepCurrent={1}
        stepTotal={2}
        choices={[
          {
            id: 'hide',
            label: 'Ready — Hide Sequence',
            subtitle: 'Now lock in the exact order!',
          },
        ]}
        onChoose={() => setMemoryHiddenForId(scenario.id)}
      >
        <div className="rounded-2xl bg-[#0F131C] border border-cyan-400/35 px-4 py-4 text-center space-y-1.5">
          <div className="text-[10.5px] font-bold uppercase tracking-wider text-cyan-300">
            {scenario.memoryPrompt.label}
          </div>
          <div className="text-[16px] font-black tracking-wide text-white leading-relaxed">
            {scenario.memoryPrompt.tokens}
          </div>
        </div>
      </EventCardModal>
    );
  }

  return (
    <EventCardModal
      emoji={scenario.emoji}
      category={scenario.category}
      theme={scenario.theme}
      title={scenario.title}
      story={
        scenario.memoryPrompt
          ? 'Sequence hidden! Pick the exact matching order.'
          : scenario.story
      }
      stepCurrent={scenario.memoryPrompt ? 2 : undefined}
      stepTotal={scenario.memoryPrompt ? 2 : undefined}
      choices={scenario.choices.map((c) => ({
        id: c.id,
        label: c.label,
        subtitle: c.subtitle,
      }))}
      onChoose={(choiceId) => {
        const picked =
          scenario.choices.find((c) => c.id === choiceId) ?? scenario.choices[0];
        onChooseScenarioOption(scenario, picked, action);
      }}
    />
  );
};
