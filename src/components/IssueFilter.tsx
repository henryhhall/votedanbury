import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';

export interface IssueSummary {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  category: 'local' | 'state';
  statusBadge: string;
  directAnswer: string;
  keyTakeaways: string[];
  primaryStat?: {
    value: string;
    label: string;
  };
  dateModified: string;
}

interface IssueFilterProps {
  issues: IssueSummary[];
}

type CategoryFilter = 'all' | 'local' | 'state';

const FILTER_OPTIONS: Array<{ value: CategoryFilter; label: string }> = [
  { value: 'all', label: 'All Dossiers' },
  { value: 'local', label: 'Local Danbury' },
  { value: 'state', label: 'Connecticut State' },
];

export default function IssueFilter({ issues }: IssueFilterProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');

  const filteredIssues = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return issues.filter((issue) => {
      const matchesCategory = category === 'all' || issue.category === category;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      const haystack = [
        issue.title,
        issue.shortTitle,
        issue.description,
        issue.statusBadge,
        issue.directAnswer,
        ...issue.keyTakeaways,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [issues, category, query]);

  const hasActiveFilters = category !== 'all' || query.trim().length > 0;

  const resetFilters = () => {
    setCategory('all');
    setQuery('');
  };

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div
        data-nosnippet
        className="bg-white border border-[#E2E8F0] rounded-md p-5 sm:p-6 flex flex-col lg:flex-row lg:items-end justify-between gap-5"
      >
        <div className="space-y-2">
          <span className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
            Filter by Jurisdiction
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter issues by jurisdiction">
            {FILTER_OPTIONS.map((option) => {
              const active = category === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setCategory(option.value)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-sm font-medium rounded-md border transition-all active:scale-[0.98] ${
                    active
                      ? 'bg-[#1E4E8C] text-white border-[#1E4E8C]'
                      : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1] hover:border-[#1E4E8C] hover:text-[#1E4E8C]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full lg:max-w-sm space-y-2">
          <label
            htmlFor="issue-keyword-search"
            className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]"
          >
            Search Topics or Keywords
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id="issue-keyword-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search I-84, 8-30g, charter, electric..."
              className="w-full pl-9 pr-3 py-2 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-md placeholder:text-[#94A3B8] focus:bg-white focus:border-[#1E4E8C] focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#64748B]">
          Showing {filteredIssues.length} of {issues.length} policy dossiers
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E4E8C] hover:text-[#163A6B] transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            Reset filters
          </button>
        )}
      </div>

      {/* Results Grid or Empty State */}
      {filteredIssues.length === 0 ? (
        <div className="bg-white border border-[#E2E8F0] rounded-md p-10 text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#64748B]">
            No matching dossiers
          </p>
          <p className="text-base font-semibold text-[#0F172A]">
            No Danbury or Connecticut issue dossiers matched "{query}".
          </p>
          <p className="text-sm text-[#475569] max-w-md mx-auto">
            Try searching for a bill number (HB 8002, SB 4, HB 5001), a corridor (I-84, Route 7), or clear the active filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1E4E8C] hover:bg-[#163A6B] rounded-md active:scale-[0.98] transition-all"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            Show all dossiers
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredIssues.map((issue, index) => {
            const isFeaturedLead = !hasActiveFilters && index === 0;
            return (
              <article
                key={issue.id}
                className={`bg-white border border-[#E2E8F0] border-t-2 border-t-[#1E4E8C] rounded-md p-6 flex flex-col justify-between gap-5 hover:border-[#94A3B8] transition-colors ${
                  isFeaturedLead ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:gap-8' : ''
                }`}
              >
                <div className={isFeaturedLead ? 'lg:col-span-8 flex flex-col justify-between gap-4' : 'space-y-4'}>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 rounded bg-[#EFF5FC] text-[#1E4E8C]">
                        {issue.category === 'local' ? 'Local Danbury' : 'Connecticut State'}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                        {issue.statusBadge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-[#0F172A]">
                      <a
                        href={`/issues/${issue.id}`}
                        className="hover:text-[#1E4E8C] transition-colors"
                      >
                        {issue.title}
                      </a>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                      {issue.description}
                    </p>
                  </div>

                  {issue.keyTakeaways.length > 0 && (
                    <ul className="space-y-1.5 pt-3 border-t border-[#F1F5F9] text-sm text-[#475569]">
                      {issue.keyTakeaways.slice(0, 2).map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E4E8C]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div
                  className={
                    isFeaturedLead
                      ? 'lg:col-span-4 lg:border-l lg:border-[#E2E8F0] lg:pl-6 flex flex-col justify-between gap-5'
                      : 'pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4'
                  }
                >
                  {issue.primaryStat && (
                    <div className={isFeaturedLead ? 'bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-4' : ''}>
                      <p className="font-mono text-xl font-semibold text-[#0F172A]">
                        {issue.primaryStat.value}
                      </p>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        {issue.primaryStat.label}
                      </p>
                    </div>
                  )}

                  <a
                    href={`/issues/${issue.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4E8C] hover:text-[#163A6B] transition-colors shrink-0"
                  >
                    Read dossier
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
