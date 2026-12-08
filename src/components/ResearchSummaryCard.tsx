import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { RESEARCH_DOMAINS, ResearchItem } from '../data/researchData';
import { ClassificationStamp, DomainIcon } from './ClassificationStamp';

interface ResearchSummaryCardProps {
  item: ResearchItem;
  isSelected: boolean;
  onSelect: (item: ResearchItem) => void;
  onFilterCountry: (country: string) => void;
}

const domainById = Object.fromEntries(RESEARCH_DOMAINS.map((d) => [d.id, d]));

export const ResearchSummaryCard: React.FC<ResearchSummaryCardProps> = ({
  item,
  isSelected,
  onSelect,
  onFilterCountry,
}) => {
  const domain = domainById[item.domainId];

  return (
    <article
      className={`bg-white rounded-lg border transition-colors flex flex-col overflow-hidden ${
        isSelected
          ? 'border-blue-600 ring-1 ring-blue-600/20'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Prominent Classification Header Bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-50/90 border-b border-slate-200/90">
        <div className="flex items-center gap-2 min-w-0">
          <DomainIcon
            domainId={item.domainId}
            className="w-4 h-4 text-slate-600 shrink-0"
          />
          <span className="text-xs font-medium text-slate-700 truncate">
            {domain?.name}
          </span>
        </div>
        <ClassificationStamp level={item.classification} variant="solid" />
      </div>

      {/* Main Summary Body */}
      <div className="p-4 flex flex-col gap-2.5 flex-1">
        <h3 className="text-[15px] font-semibold text-slate-900 leading-snug">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="text-left hover:text-blue-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            {item.title}
          </button>
        </h3>

        {/* Clean Unboxed Metadata Line */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
          <button
            type="button"
            onClick={() => onFilterCountry(item.country)}
            className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-blue-700 cursor-pointer"
          >
            <MapPin className="w-3 h-3 text-slate-400" aria-hidden="true" />
            {item.country}
          </button>
          <span aria-hidden="true">·</span>
          <span className="truncate max-w-[200px]">{item.institution}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{item.publishedDate}</span>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed line-clamp-3">
          {item.summary}
        </p>

        {/* Bottom Analytical Line & Action */}
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500 font-mono tabular-nums truncate">
            <span>TRL {item.trl}</span>
            <span aria-hidden="true">·</span>
            <span>{item.horizonWindow}</span>
            <span aria-hidden="true">·</span>
            <span className="font-sans text-slate-600">{item.phiaLikelihood}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(item)}
            aria-label={`Inspect dossier for ${item.title}`}
            className={`inline-flex items-center gap-1 font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              isSelected
                ? 'text-blue-700'
                : 'text-slate-700 hover:text-blue-700'
            }`}
          >
            {isSelected ? 'Selected' : 'Inspect'}
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
