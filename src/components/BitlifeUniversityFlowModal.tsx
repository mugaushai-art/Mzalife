import React, { useState } from 'react';
import { formatRand, SimState } from '../game/mylife';
import { getBursaryById, isBursaryCompatibleWithMajor } from '../game/academicBursaryAndSrc';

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
    const yes = Math.random() < 0.5;
    if (yes) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="University"
      className="fixed inset-0 z-[10000] bg-black/75 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-[365px] rounded-[20px] bg-[#FAF9F6] border-[3px] border-[#8E9298] text-[#4A0A0E] overflow-hidden shadow-2xl">
        {/* Top BitLife-style Banner */}
        <div className="bitlife-banner px-4 py-2 text-right font-black italic text-[17px] tracking-wide text-white flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-white/90 hover:text-white text-sm font-black not-italic px-1"
          >
            ✕
          </button>
          <span>University</span>
        </div>

        <div className="px-5 py-5 text-center space-y-4">
          {step === 'APPLY' && (
            <>
              <div className="text-4xl leading-none">🏛️</div>
              <h3 className="text-[22px] font-extrabold leading-tight text-[#4A0A0E]">
                University - Apply to university today!
              </h3>

              <div className="text-left space-y-1.5">
                <label
                  htmlFor="bitlife-uni-major"
                  className="block text-[14px] font-bold text-[#4A0A0E]"
                >
                  Pick your major:
                </label>
                <select
                  id="bitlife-uni-major"
                  value={selectedMajorName}
                  onChange={(e) => setSelectedMajorName(e.target.value)}
                  className="w-full rounded-[10px] border-2 border-[#8E9298] bg-white px-3 py-2.5 text-[15px] font-bold text-[#111827] focus:outline-none focus:border-[#1e7ac8]"
                >
                  {SA_UNIVERSITY_MAJORS_BITLIFE.map((m) => (
                    <option key={m.name} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>
                <p className="text-[12px] font-semibold text-[#5c2b2e] pt-1">
                  Annual Tuition: {formatRand(selectedMajor.annualTuition)} | Years:{' '}
                  {selectedMajor.years} | Total Cost: {formatRand(totalCost)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setStep('PAY')}
                className="bitlife-choice-btn w-full py-3.5 px-4 text-[16px] font-extrabold text-white"
              >
                Apply to university
              </button>

              {onOpenCatalog100 && (
                <button
                  type="button"
                  onClick={onOpenCatalog100}
                  className="text-[12.5px] font-bold text-[#1e7ac8] underline underline-offset-2"
                >
                  Browse 100 SA Qualifications &amp; Jobs
                </button>
              )}
            </>
          )}

          {step === 'PAY' && (
            <>
              <div className="text-4xl leading-none">🎓</div>
              <h3 className="text-[20px] font-extrabold leading-tight text-[#4A0A0E]">
                How will you pay for your university program?
              </h3>
              <div className="rounded-[12px] bg-white border border-[#d6d3d1] px-3 py-2.5 text-[13px] font-bold text-[#4A0A0E] space-y-1">
                <div className="text-[15px] font-black">{selectedMajor.name}</div>
                <div className="text-[12px] text-[#5c2b2e]">
                  Annual Tuition: {formatRand(selectedMajor.annualTuition)} | Years:{' '}
                  {selectedMajor.years} | Total Cost: {formatRand(totalCost)}
                </div>
              </div>

              <div className="space-y-2.5">
                {awardedBursary && bursaryMatchesMajor && (
                  <button
                    type="button"
                    onClick={handleUseBursary}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-[14.5px] font-extrabold text-white shadow"
                  >
                    Use Bursary: {awardedBursary.shortCode} (Tuition +{' '}
                    {formatRand(awardedBursary.annualStipend)}/yr)
                  </button>
                )}
                {!parentsRefused && (
                  <button
                    type="button"
                    onClick={handleParentsPay}
                    className="bitlife-choice-btn w-full py-3 px-4 text-[15px] font-extrabold text-white"
                  >
                    Ask my parents to pay
                  </button>
                )}
                {!scholarshipDenied && (
                  <button
                    type="button"
                    onClick={handleScholarship}
                    className="bitlife-choice-btn w-full py-3 px-4 text-[15px] font-extrabold text-white"
                  >
                    Apply for scholarship
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNsfasLoan}
                  className="bitlife-choice-btn w-full py-3 px-4 text-[15px] font-extrabold text-white"
                >
                  Apply for NSFAS / Student Loan
                </button>
                {onOpenBursaries && !awardedBursary && (
                  <button
                    type="button"
                    onClick={() => onOpenBursaries(selectedMajor.name)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#0f2040] hover:bg-[#1e3a8a] text-[13.5px] font-extrabold text-white"
                  >
                    Apply for Bursary (6 incl. KTB)
                  </button>
                )}
                {awardedBursary && !bursaryMatchesMajor && (
                  <div className="text-[11.5px] font-bold text-amber-800 bg-amber-100 border border-amber-300 rounded-lg px-3 py-1.5">
                    Note: Your {awardedBursary.shortCode} bursary only covers {awardedBursary.fieldLabel}.
                  </div>
                )}
              </div>
            </>
          )}

          {step === 'PARENTS_DENIED' && (
            <>
              <div className="text-4xl leading-none">💔</div>
              <h3 className="text-[22px] font-extrabold text-[#4A0A0E]">Unconditional love</h3>
              <p className="text-[15.5px] leading-snug text-[#4A0A0E]">
                Your parents refused to pay your university tuition.
              </p>
              <button
                type="button"
                onClick={() => setStep('PAY')}
                className="bitlife-choice-btn w-full py-3 px-4 text-[15px] font-extrabold text-white"
              >
                OK
              </button>
            </>
          )}

          {step === 'SCHOLARSHIP_DENIED' && (
            <>
              <div className="text-4xl leading-none">📉</div>
              <h3 className="text-[22px] font-extrabold text-[#4A0A0E]">Scholarship Denied</h3>
              <p className="text-[15.5px] leading-snug text-[#4A0A0E]">
                Your scholarship application was denied. You need Smarts above 80 (yours:{' '}
                {Math.round(sim.stats.smarts)}).
              </p>
              <button
                type="button"
                onClick={() => setStep('PAY')}
                className="bitlife-choice-btn w-full py-3 px-4 text-[15px] font-extrabold text-white"
              >
                OK
              </button>
            </>
          )}

          {step === 'NSFAS_APPROVED' && (
            <>
              <div className="text-4xl leading-none">✅</div>
              <h3 className="text-[22px] font-extrabold text-[#4A0A0E]">Approved</h3>
              <p className="text-[15.5px] leading-snug text-[#4A0A0E]">
                You took out a student loan / NSFAS to pay for your university tuition. Debt +
                {formatRand(totalCost)}
              </p>
              <button
                type="button"
                onClick={() => setStep('SCHOLAR')}
                className="bitlife-choice-btn w-full py-3 px-4 text-[15px] font-extrabold text-white"
              >
                OK
              </button>
            </>
          )}

          {step === 'SCHOLAR' && (
            <>
              <div className="text-4xl leading-none">🎓</div>
              <h3 className="text-[24px] font-extrabold text-[#4A0A0E]">Scholar</h3>
              <p className="text-[16px] leading-snug text-[#4A0A0E]">
                You are now enrolled in university
              </p>
              <div className="rounded-[12px] bg-white border border-[#d6d3d1] px-3 py-2 text-[12.5px] font-bold text-[#5c2b2e]">
                {selectedMajor.name} · Year 1 of {selectedMajor.years}
                <br />
                Paid by:{' '}
                {chosenPayment === 'bursary' && awardedBursary
                  ? `${awardedBursary.name} (${awardedBursary.shortCode}) · +${formatRand(awardedBursary.annualStipend)}/yr${awardedBursary.includesLaptop ? ' + Laptop' : ''}`
                  : chosenPayment === 'parents'
                  ? 'Parents'
                  : chosenPayment === 'scholarship'
                  ? 'Scholarship'
                  : `NSFAS / Student Loan (+${formatRand(totalCost)} Debt)`}
              </div>
              <button
                type="button"
                onClick={handleFinishEnroll}
                className="bitlife-choice-btn w-full py-3.5 px-4 text-[16px] font-extrabold text-white"
              >
                OK
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
