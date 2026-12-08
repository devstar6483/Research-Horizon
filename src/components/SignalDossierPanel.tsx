import React from 'react';
import { Lock, MapPin, ShieldCheck, TrendingUp } from 'lucide-react';
import {
  ClassificationLevel,
  RESEARCH_DOMAINS,
  ResearchItem,
} from '../data/researchData';
import { getVisibleTearLines } from '../utils/clearance';
import { ClassificationStamp, DomainIcon } from './ClassificationStamp';

interface SignalDossierPanelProps {
  item: ResearchItem | null;
  userClearance: ClassificationLevel;
  onFilterCountry: (country: string) => void;
}

const domainById = Object.fromEntries(RESEARCH_DOMAINS.map((d) => [d.id, d]));

export const SignalDossierPanel: React.FC<SignalDossierPanelProps> = ({
  item,
  userClearance,
  onFilterCountry,
}) => {
  if (!item) {
    return (
      <aside
        aria-label="Selected Research Dossier"
        className="bg-white rounded-lg border border-slate-200 p-6 flex flex-col justify-center items-start gap-2 h-full"
      >
        <h2 className="text-base font-semibold text-slate-900">
          No Research Signal Selected
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Select any marker on the global map or any summary card below to inspect
          key findings, dual-use implications, and clearance-gated tear-line
          assessments.
        </p>
      </aside>
    );
  }

  const domain = domainById[item.domainId];
  const tearLines = getVisibleTearLines(item, userClearance);

  return (
    <aside
      aria-label="Selected Research Dossier"
      className="bg-white rounded-lg border border-slate-200 flex flex-col overflow-hidden h-full"
      data-testid="selected-dossier"
    >
      {/* Prominent Classification Header Strip */}
      <div className="flex items-center justify-between gap-3 px-5 py-3 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-2 min-w-0">
          <DomainIcon
            domainId={item.domainId}
            className="w-4 h-4 text-slate-700 shrink-0"
          />
          <span className="text-xs font-semibold text-slate-700 truncate">
            {domain?.name}
          </span>
        </div>
        <ClassificationStamp level={item.classification} size="md" />
      </div>

      {/* Scrollable Dossier Body */}
      <div className="p-5 flex flex-col gap-4 overflow-y-auto flex-1">
        <div>
          <h3 className="text-base font-semibold text-slate-900 leading-snug">
            {item.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
            <button
              type="button"
              onClick={() => onFilterCountry(item.country)}
              className="inline-flex items-center gap-1 font-medium text-slate-900 hover:text-blue-700 underline decoration-slate-300 underline-offset-2 cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              {item.city}, {item.country}
            </button>
            <span aria-hidden="true">·</span>
            <span>{item.institution}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{item.publishedDate}</span>
          </div>
        </div>

        {/* Key Analytical Metadata Row */}
        <div className="grid grid-cols-3 gap-3 py-3 border-y border-slate-200/80 text-xs">
          <div>
            <div className="text-slate-500">Readiness</div>
            <div className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
              TRL {item.trl} / 9
            </div>
          </div>
          <div>
            <div className="text-slate-500">Horizon</div>
            <div className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
              {item.horizonWindow}
            </div>
          </div>
          <div>
            <div className="text-slate-500">PHIA Rating</div>
            <div className="mt-0.5 font-semibold text-slate-900">
              {item.phiaLikelihood}
            </div>
          </div>
        </div>

        {/* Open-Source Research Summary */}
        <div>
          <h4 className="text-xs font-semibold text-slate-900 mb-1.5">
            Research Summary
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">{item.summary}</p>
        </div>

        {/* Key Indicators */}
        <div>
          <h4 className="text-xs font-semibold text-slate-900 mb-1.5">
            Key Findings & Patent Signal
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed list-disc pl-4">
            {item.keyFindings.map((finding, idx) => (
              <li key={idx}>{finding}</li>
            ))}
          </ul>
          <p className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-600 font-mono">
            <TrendingUp className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
            <span>{item.patentVelocity}</span>
          </p>
        </div>

        {/* Dual-Use Indicator */}
        <div className="pt-3 border-t border-slate-200/80">
          <h4 className="text-xs font-semibold text-slate-900 mb-1">
            Dual-Use Horizon Indicator
          </h4>
          <p className="text-xs text-slate-700 leading-relaxed">
            {item.dualUseIndicator}
          </p>
        </div>

        {/* Dynamic Tear-Line Assessments (Unlocks by Clearance) */}
        {(item.tearLineAssessments.secretExercise ||
          item.tearLineAssessments.topSecretExercise) && (
          <div className="pt-3 border-t border-dashed border-slate-300 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-900 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-700" aria-hidden="true" />
                Tear-Line Threat Overlays
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                Viewer: {userClearance}
              </span>
            </div>

            {item.tearLineAssessments.secretExercise &&
              (tearLines.secretExercise ? (
                <div className="p-3 rounded-md bg-amber-50/70 border border-amber-300/80 text-xs text-amber-950 leading-relaxed">
                  <div className="mb-1">
                    <ClassificationStamp level="S-EXERCISE" variant="solid" />
                  </div>
                  <p>{tearLines.secretExercise}</p>
                </div>
              ) : (
                <div className="p-3 rounded-md bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                  <span>
                    Additional dual-use overlay redacted — requires{' '}
                    <strong className="font-mono text-slate-800">S-EXERCISE</strong>{' '}
                    clearance.
                  </span>
                </div>
              ))}

            {item.tearLineAssessments.topSecretExercise &&
              (tearLines.topSecretExercise ? (
                <div className="p-3 rounded-md bg-red-50/70 border border-red-300/80 text-xs text-red-950 leading-relaxed">
                  <div className="mb-1">
                    <ClassificationStamp level="TS-EXERCISE" variant="solid" />
                  </div>
                  <p>{tearLines.topSecretExercise}</p>
                </div>
              ) : (
                <div className="p-3 rounded-md bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                  <span>
                    UK countermeasure assessment redacted — requires{' '}
                    <strong className="font-mono text-slate-800">TS-EXERCISE</strong>{' '}
                    clearance.
                  </span>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Source Reference Footer */}
      <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-200 text-[11px] font-mono text-slate-500 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span>{item.sourceType}</span>
        <span className="text-slate-700">{item.sourceRef}</span>
      </div>
    </aside>
  );
};
