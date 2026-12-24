import type { ReactNode } from 'react';
import { brand } from '@/lib/brand';

const variants = {
  primary:
    'inline-block px-5 py-[11px] text-[13.5px] font-medium bg-brass border border-brass text-white hover:bg-transparent hover:text-brass transition-colors',
  primaryOnDark:
    'inline-block px-5 py-[11px] text-[13.5px] font-medium bg-brass border border-brass text-white hover:bg-transparent hover:text-brass-light transition-colors',
  secondaryOnDark:
    'inline-block px-5 py-[11px] text-[13.5px] font-medium border border-brass-light text-brass-light hover:bg-brass-light hover:text-forest-dark transition-colors',
  secondaryOnLight:
    'inline-block px-6 py-3 text-sm font-medium border border-brass text-brass hover:bg-brass hover:text-white transition-colors',
  programPrimary:
    'inline-block px-6 py-3 text-sm font-medium bg-brass text-white',
} as const;

export default function SubmitLoanAppLink({
  children = 'Submit a Loan',
  variant = 'secondaryOnDark',
  className,
}: {
  children?: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <a
      href={brand.submitLoanAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className ?? variants[variant]}
    >
      {children}
    </a>
  );
}
