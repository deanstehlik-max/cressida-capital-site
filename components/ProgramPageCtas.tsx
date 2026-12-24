import SubmitLoanAppLink from '@/components/SubmitLoanAppLink';

export default function ProgramPageCtas({
  note = 'Borrowers and referral partners can submit a deal on mobile or web.',
  submitLabel = 'Submit a Loan',
}: {
  note?: string;
  submitLabel?: string;
}) {
  return (
    <div>
      <div className="flex gap-3 flex-wrap items-center">
        <a
          href="/start-a-loan-request"
          className="inline-block px-6 py-3 text-sm font-medium bg-brass text-white"
        >
          Start a Loan Request
        </a>
        <SubmitLoanAppLink variant="secondaryOnLight">{submitLabel}</SubmitLoanAppLink>
      </div>
      <p className="mt-3 text-sm text-slate max-w-[52ch]">{note}</p>
    </div>
  );
}
