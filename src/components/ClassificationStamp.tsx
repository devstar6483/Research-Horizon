import React from 'react';
import {
  Atom,
  Bot,
  Cpu,
  Dna,
  Flame,
  Layers,
  Radio,
  Satellite,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { ClassificationLevel, DomainId } from '../data/researchData';

export const CLASSIFICATION_STYLES: Record<
  ClassificationLevel,
  {
    solid: string;
    subtle: string;
    pinBg: string;
    pinBorder: string;
    pinHex: string;
    shortLabel: string;
  }
> = {
  OFFICIAL: {
    solid: 'bg-slate-700 text-white',
    subtle: 'bg-slate-100 text-slate-800 border border-slate-300',
    pinBg: 'bg-slate-600 text-white',
    pinBorder: 'border-slate-200',
    pinHex: '#64748b',
    shortLabel: 'OFFICIAL',
  },
  'OFFICIAL-SENSITIVE': {
    solid: 'bg-blue-700 text-white',
    subtle: 'bg-blue-50 text-blue-900 border border-blue-300',
    pinBg: 'bg-blue-600 text-white',
    pinBorder: 'border-blue-200',
    pinHex: '#2563eb',
    shortLabel: 'OFF-SENS',
  },
  'S-EXERCISE': {
    solid: 'bg-amber-700 text-white',
    subtle: 'bg-amber-50 text-amber-950 border border-amber-400',
    pinBg: 'bg-amber-600 text-white',
    pinBorder: 'border-amber-200',
    pinHex: '#d97706',
    shortLabel: 'S-EX',
  },
  'TS-EXERCISE': {
    solid: 'bg-red-700 text-white',
    subtle: 'bg-red-50 text-red-950 border border-red-400',
    pinBg: 'bg-red-600 text-white',
    pinBorder: 'border-red-200',
    pinHex: '#dc2626',
    shortLabel: 'TS-EX',
  },
};

interface ClassificationStampProps {
  level: ClassificationLevel;
  variant?: 'solid' | 'subtle';
  size?: 'sm' | 'md';
}

export const ClassificationStamp: React.FC<ClassificationStampProps> = ({
  level,
  variant = 'solid',
  size = 'sm',
}) => {
  const styles = CLASSIFICATION_STYLES[level][variant];
  const sizeClasses =
    size === 'md'
      ? 'px-2.5 py-1 text-xs tracking-wider'
      : 'px-2 py-0.5 text-[11px] tracking-wider';

  return (
    <span
      className={`inline-flex items-center font-mono font-semibold rounded-sm whitespace-nowrap shrink-0 ${styles} ${sizeClasses}`}
    >
      {level}
    </span>
  );
};

interface DomainIconProps {
  domainId: DomainId;
  className?: string;
}

export const DomainIcon: React.FC<DomainIconProps> = ({
  domainId,
  className = 'w-4 h-4',
}) => {
  switch (domainId) {
    case '6g-comms':
      return <Radio className={className} aria-hidden="true" />;
    case 'space-pnt':
      return <Satellite className={className} aria-hidden="true" />;
    case 'advanced-materials':
      return <Layers className={className} aria-hidden="true" />;
    case 'frontier-ai':
      return <Cpu className={className} aria-hidden="true" />;
    case 'swarm-robotics':
      return <Bot className={className} aria-hidden="true" />;
    case 'quantum':
      return <Atom className={className} aria-hidden="true" />;
    case 'directed-energy':
      return <Zap className={className} aria-hidden="true" />;
    case 'cyber-ew':
      return <ShieldAlert className={className} aria-hidden="true" />;
    case 'synthetic-biology':
      return <Dna className={className} aria-hidden="true" />;
    case 'nuclear-hypersonics':
      return <Flame className={className} aria-hidden="true" />;
  }
};
