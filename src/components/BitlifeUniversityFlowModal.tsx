import React, { useState } from 'react';
import { formatRand, SimState } from '../game/mylife';
import { getBursaryById, isBursaryCompatibleWithMajor } from '../game/academicBursaryAndSrc';
import { EventCardModal, type EventCardChoice } from './shared/EventCardModal';

export interface SaUniversityMajorDef {
  name: string;
  annualTuition: number;
  years: number;
}

export const SA_UNIVERSITY_MAJORS_BITLIFE: SaUniversityMajorDef[] = [
  { name: 'BA Psychology', annualTuition: 52000, years: 4 },
  { name: 'BA History', annualTuition: 46000, years: 4 },
  { name: 'BA English', annualTuition: 46000, years: 4 },
  { name: 'BA Law', annualTuition: 55000, years: 4 },
  { name: 'BCom Accounting', annualTuition: 55000, years: 4 },
  { name: 'BCom Finance', annualTuition: 58000, years: 4 },
  { name: 'BCom Marketing', annualTuition: 52000, years: 4 },
  { name: 'BSc Computer Science', annualTuition: 62000, years: 4 },
  { name: 'BSc IT', annualTuition: 58000, years: 4 },
  { name: 'BSc Maths', annualTuition: 54000, years: 4 },
  { name: 'MBChB Medicine', annualTuition: 78000, years: 6 },
  { name: 'BPharm Pharmacy', annualTuition: 68000, years: 4 },
  { name: 'BNurs Nursing', annualTuition: 50000, years: 4 },
  { name: 'BEng Civil', annualTuition: 66000, years: 4 },
  { name: 'BEng Mechanical', annualTuition: 66000, years: 4 },
  { name: 'BEng Electrical', annualTuition: 68000, years: 4 },
  { name: 'LLB Law', annualTuition: 60000, years: 4 },
  { name: 'BEd Teaching', annualTuition: 45000, years: 4 },
  { name: 'BArch Architecture', annualTuition: 65000, years: 4 },
  { name: 'BA Media Studies', annualTuition: 48000, years: 4 },
  { name: 'BA Sociology', annualTuition: 46000, years: 4 },
];

export type UniversityPaymentMethod = 'parents' | 'scholarship' | 'nsfas_loan' | 'bursary';

export interface BitlifeUniversityFlowModalProps {
  sim: SimState;
  onConfirmEnroll: (payload: {
    major: string;
    annualTuition: number;
    years: number;
    totalCost: number;
    paymentMethod: UniversityPaymentMethod;
  }) => void;
  onOpenCatalog100?: () => void;
  onOpenBursaries?: (majorName: string) => void;
  onClose: () => void;
}

type FlowStep =
  | 'APPLY'
  | 'PAY'
  | 'PARENTS_DENIED'
  | 'SCHOLARSHIP_DENIED'
  | 'NSFAS_APPROVED'
  | 'SCHOLAR';

export const BitlifeUniversityFlowModal: React.FC<BitlifeUniversityFlowModalProps> = ({
  sim,
  onConfirmEnroll,
  onOpenCatalog100,
  onOpenBursaries,
  onClose,
}) => {
  const [step, setStep] = useState<FlowStep>('APPLY');
  const [selectedMajorName, setSelectedMajorName] = useState<string>(
    SA_UNIVERSITY_MAJORS_BITLIFE[0].name
  );
  const [parentsRefused, setParentsRefused] = useState(false);
  const [scholarshipDenied, setScholarshipDenied] = useState(false);
  const [chosenPayment, setChosenPayment] = useState<UniversityPaymentMethod | null>(null);

  const selectedMajor =
    SA_UNIVERSITY_MAJORS_BITLIFE.find((m) => m.name === selectedMajorName) ??
    SA_UNIVERSITY_MAJORS_BITLIFE[0];
  const totalCost = selectedMajor.annualTuition * selectedMajor.years;
  const awardedBursary = sim.awardedBursary ?? null;
  const awardedDef = awardedBursary ? getBursaryById(awardedBursary.id) : undefined;
  const bursaryMatchesMajor =
    Boolean(awardedBursary) &&
    (!awardedDef || isBursaryCompatibleWithMajor(awardedDef, selectedMajor.name));

  const handleUseBursary = () => {
    if (!bursaryMatchesMajor) return;
    setChosenPayment('bursary');
    setStep('SCHOLAR');
  };

  const handleParentsPay = () => {
    if (Math.random() < 0.5) {
      setChosenPayment('parents');
      setStep('SCHOLAR');
    } else {
      setParentsRefused(true);
      setStep('PARENTS_DENIED');
    }
  };

  const handleScholarship = () => {
    if (sim.stats.smarts > 80) {
      setChosenPayment('scholarship');
      setStep('SCHOLAR');
    } else {
      setScholarshipDenied(true);
      setStep('SCHOLARSHIP_DENIED');
    }
  };

  const handleNsfasLoan = () => {
    setChosenPayment('nsfas_loan');
    setStep('NSFAS_APPROVED');
  };

  const handleFinishEnroll = () => {
    if (!chosenPayment) return;
    onConfirmEnroll({
      major: selectedMajor.name,
      annualTuition: selectedMajor.annualTuition,
      years: selectedMajor.years,
      totalCost,
      paymentMethod: chosenPayment,
    });
  };

  if (step === 'APPLY') {
    return (
      <EventCardModal
        emoji="🏛️"
        category="UNIVERSITY · APPLICATION"
        theme="work"
        title="Apply to University"
        story={`Annual Tuition: ${formatRand(selectedMajor.annualTuition)} · ${selectedMajor.years} years · Total: ${formatRand(totalCost)}`}
        onClose={onClose}
        choices={[
          {
            id: 'apply',
            label: 'Apply to University',
            subtitle: `Continue with ${selectedMajor.name}`,
          },
          ...(onOpenCatalog100
            ? [
                {
                  id: 'catalog',
                  label: 'Browse 100 SA Qualifications & Jobs',
                  subtitle: 'Higher Certificates, Diplomas & Degrees',
                },
              ]
            : []),
        ]}
        onChoose={(id) => {
          if (id === 'apply') setStep('PAY');
          else if (id === 'catalog' && onOpenCatalog100) onOpenCatalog100();
        }}
      >
        <div className="text-left space-y-1.5">
          <label
            htmlFor="bitlife-uni-major"
            className="block text-[12px] font-bold uppercase tracking-wider text-cyan-300"
          >
            Pick your major
          </label>
          <select
            id="bitlife-uni-major"
            value={selectedMajorName}
            onChange={(e) => setSelectedMajorName(e.target.value)}
            className="w-full rounded-xl border border-[#2A3142] bg-[#161B26] px-3 py-3 text-[14px] font-bold text-white focus:outline-none focus:border-cyan-400"
          >
            {SA_UNIVERSITY_MAJORS_BITLIFE.map((m) => (
              <option key={m.name} value={m.name} className="bg-[#161B26] text-white">
                {m.name}
              </option>
            ))}
          </select>
        </div>
      </EventCardModal>
    );
  }

  if (step === 'PAY') {
    const choices: EventCardChoice[] = [
      ...(awardedBursary && bursaryMatchesMajor
        ? [
            {
              id: 'bursary',
              label: `🎓 Use Bursary: ${awardedBursary.shortCode}`,
              subtitle: `Tuition + ${formatRand(awardedBursary.annualStipend)}/yr`,
            },
          ]
        : []),
      ...(!parentsRefused
        ? [
            {
              id: 'parents',
              label: '👨‍👩‍👧 Ask My Parents to Pay',
              subtitle: '50% chance they cover full tuition',
            },
          ]
        : []),
      ...(!scholarshipDenied
        ? [
            {
              id: 'scholarship',
              label: '🏅 Apply for Scholarship',
              subtitle: 'Requires Smarts above 80',
            },
          ]
        : []),
      {
        id: 'nsfas',
        label: '📄 Apply for NSFAS / Student Loan',
        subtitle: `Student loan debt +${formatRand(totalCost)}`,
      },
      ...(onOpenBursaries && !awardedBursary
        ? [
            {
              id: 'open_bursaries',
              label: '💸 Apply for Bursary (6 incl. KTB)',
              subtitle: 'Check bursary funding before taking a loan',
            },
          ]
        : []),
    ];

    return (
      <EventCardModal
        emoji="🎓"
        category="UNIVERSITY · TUITION"
        theme="money"
        title="How Will You Pay?"
        story={`${selectedMajor.name} · ${formatRand(selectedMajor.annualTuition)}/yr · Total: ${formatRand(totalCost)}`}
        onClose={onClose}
        choices={choices}
        onChoose={(id) => {
          if (id === 'bursary') handleUseBursary();
          else if (id === 'parents') handleParentsPay();
          else if (id === 'scholarship') handleScholarship();
          else if (id === 'nsfas') handleNsfasLoan();
          else if (id === 'open_bursaries' && onOpenBursaries) onOpenBursaries(selectedMajor.name);
        }}
      >
        {awardedBursary && !bursaryMatchesMajor && (
          <div className="rounded-xl bg-amber-950/80 border border-amber-500/40 px-3 py-2 text-[12px] font-semibold text-amber-300 text-center">
            Your {awardedBursary.shortCode} bursary only covers {awardedBursary.fieldLabel}.
          </div>
        )}
      </EventCardModal>
    );
  }

  if (step === 'PARENTS_DENIED') {
    return (
      <EventCardModal
        emoji="💔"
        category="UNIVERSITY · FAMILY"
        theme="danger"
        title="Parents Refused"
        story="Your parents refused to pay your university tuition."
        choices={[{ id: 'ok', label: 'Choose Another Option' }]}
        onChoose={() => setStep('PAY')}
      />
    );
  }

  if (step === 'SCHOLARSHIP_DENIED') {
    return (
      <EventCardModal
        emoji="📉"
        category="UNIVERSITY · SCHOLARSHIP"
        theme="danger"
        title="Scholarship Denied"
        story={`Your scholarship application was denied. You need Smarts above 80 (yours: ${Math.round(sim.stats.smarts)}).`}
        choices={[{ id: 'ok', label: 'Choose Another Option' }]}
        onChoose={() => setStep('PAY')}
      />
    );
  }

  if (step === 'NSFAS_APPROVED') {
    return (
      <EventCardModal
        emoji="✅"
        category="UNIVERSITY · NSFAS"
        theme="work"
        title="Loan Approved"
        story={`You took out a student loan / NSFAS to pay your tuition. Debt +${formatRand(totalCost)}.`}
        choices={[{ id: 'ok', label: 'Continue' }]}
        onChoose={() => setStep('SCHOLAR')}
      />
    );
  }

  const paidByText =
    chosenPayment === 'bursary' && awardedBursary
      ? `${awardedBursary.name} (${awardedBursary.shortCode}) · +${formatRand(awardedBursary.annualStipend)}/yr${awardedBursary.includesLaptop ? ' + Laptop' : ''}`
      : chosenPayment === 'parents'
      ? 'Parents'
      : chosenPayment === 'scholarship'
      ? 'Scholarship'
      : `NSFAS / Student Loan (+${formatRand(totalCost)} Debt)`;

  return (
    <EventCardModal
      emoji="🎓"
      category="UNIVERSITY · ENROLLED"
      theme="family"
      title="Welcome, Scholar!"
      story={`You are now enrolled in ${selectedMajor.name} (Year 1 of ${selectedMajor.years}).`}
      choices={[{ id: 'ok', label: 'Continue' }]}
      onChoose={handleFinishEnroll}
    >
      <div className="rounded-2xl bg-[#1A1D24] border border-[#2A2E38] px-3.5 py-2.5 text-[12.5px] text-center text-[#C7CDD6]">
        Paid by: <strong className="text-white">{paidByText}</strong>
      </div>
    </EventCardModal>
  );
};
