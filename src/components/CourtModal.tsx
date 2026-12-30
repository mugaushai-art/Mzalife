import React from 'react';
import { CourtLawyerTier, formatRand, SimState } from '../game/mylife';
import { EventCardModal } from './shared/EventCardModal';

interface CourtModalProps {
  sim: SimState;
  onSelectLawyer: (tier: CourtLawyerTier) => void;
  onAnswerQuestion: (answerId: 'calm_deny' | 'remorse' | 'defend' | 'arrogant') => void;
  onFinishVerdict: () => void;
}

const COURT_QUESTIONS: {
  prompt: string;
  options: { id: 'calm_deny' | 'remorse' | 'defend' | 'arrogant'; label: string }[];
}[] = [
  {
    prompt: '"Did you commit this offence before the Court today?"',
    options: [
      { id: 'calm_deny', label: '"Not guilty, Your Honour — facts are misunderstood."' },
      { id: 'remorse', label: '"I made a terrible mistake, I take responsibility."' },
      { id: 'defend', label: '"I was provoked and acted in self-defence."' },
      { id: 'arrogant', label: '"This whole court is wasting my time!"' },
    ],
  },
  {
    prompt: '"Why did the situation escalate to SAPS arresting you?"',
    options: [
      { id: 'defend', label: '"Circumstances forced my hand, Your Honour."' },
      { id: 'remorse', label: '"Bad company and anger got the best of me."' },
      { id: 'calm_deny', label: '"Witnesses misidentified me in the chaos."' },
      { id: 'arrogant', label: '"Mind your business, Magistrate!"' },
    ],
  },
  {
    prompt: '"Final question: Do you regret what happened and respect the law?"',
    options: [
      { id: 'remorse', label: '"Deeply, Your Honour. I just want a second chance."' },
      { id: 'calm_deny', label: '"I respect the Court and ask for acquittal."' },
      { id: 'defend', label: '"I regret anyone got hurt, but I had no choice."' },
      { id: 'arrogant', label: '"No regrets! Do what you want!"' },
    ],
  },
];

export const CourtModal: React.FC<CourtModalProps> = ({
  sim,
  onSelectLawyer,
  onAnswerQuestion,
  onFinishVerdict,
}) => {
  const court = sim.activeCourtCase;
  if (!court) return null;

  const currentQuestion = COURT_QUESTIONS[Math.min(2, court.questionIndex)];
  const currentOdds = Math.max(5, Math.min(88, court.baseWinChance + court.scoreAdjust));
  const sentenceDisplay = court.isLifeSentence ? 'Life' : `${court.sentenceYears ?? 5} Years`;

  if (court.verdict) {
    const won = court.verdict === 'not_guilty';
    return (
      <EventCardModal
        emoji={won ? '⚖️' : '🔒'}
        category={`COURT · VERDICT`}
        title={won ? 'Not Guilty' : 'Guilty'}
        story={`${court.verdictText} ${
          won
            ? 'The clerk removes your handcuffs and stamps your release.'
            : `Correctional guards are escorting you to serve ${sentenceDisplay} behind bars.`
        }`}
        theme={won ? 'family' : 'danger'}
        choices={[
          {
            id: '__done__',
            label: won ? 'Walk Free from Court' : 'Go to Prison',
          },
        ]}
        onChoose={onFinishVerdict}
      />
    );
  }

  if (!court.lawyerTier) {
    return (
      <EventCardModal
        emoji="⚖️"
        category="COURT · TRIAL"
        title={court.charge}
        story={`You stand before ${court.judgeName} in handcuffs. Cash: ${formatRand(sim.money)}. Enter your plea.`}
        theme="money"
        stepCurrent={1}
        stepTotal={4}
        choices={[
          {
            id: 'guilty',
            label: 'Plead Guilty',
            subtitle: 'Accept plea deal for a shorter prison sentence',
          },
          {
            id: 'none',
            label: 'Plead Not Guilty (Self-Defence)',
            subtitle: 'Risk longer sentence if found guilty',
          },
          {
            id: 'cheap',
            label: 'Hire Lawyer (R5,000)',
            subtitle: sim.money < 5000 ? 'Need R5,000 cash' : 'Stronger defence & lower sentence risk',
            disabled: sim.money < 5000,
          },
        ]}
        onChoose={(id) => onSelectLawyer(id as CourtLawyerTier)}
      />
    );
  }

  return (
    <EventCardModal
      emoji="👩‍⚖️"
      category="COURT · HEARING"
      title={court.judgeName}
      story={`${currentQuestion.prompt} (Current win odds: ${currentOdds}%)`}
      theme="money"
      stepCurrent={Math.min(4, court.questionIndex + 2)}
      stepTotal={4}
      choices={currentQuestion.options.map((opt) => ({
        id: opt.id,
        label: opt.label,
      }))}
      onChoose={(id) => onAnswerQuestion(id as 'calm_deny' | 'remorse' | 'defend' | 'arrogant')}
    />
  );
};
