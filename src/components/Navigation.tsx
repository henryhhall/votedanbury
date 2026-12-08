import { useEffect, useRef, useState } from 'react';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { PRIMARY_NAV, ISSUE_NAV, cn } from '../lib/utils';

interface NavigationProps {
  currentPath: string;
}

export default function Navigation({ currentPath }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [issuesPinned, setIssuesPinned] = useState(false);
  const [issuesHovered, setIssuesHovered] = useState(false);
  const issuesRef = useRef<HTMLDivElement | null>(null);

  const issuesOpen = issuesPinned || issuesHovered;

  const normalizedPath = currentPath === '/' ? '/' : currentPath.replace(/\/+$/, '');

  const isActive = (href: string) => {
    if (href === '/') return normalizedPath === '/';
    return normalizedPath === href || normalizedPath.startsWith(`${href}/`);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setIssuesPinned(false);
        setIssuesHovered(false);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (issuesRef.current && !issuesRef.current.contains(event.target as Node)) {
        setIssuesPinned(false);
        setIssuesHovered(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Masthead */}
          <a
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E4E8C] rounded-sm"
            aria-label="VoteDanbury Home"
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#1E4E8C] text-white transition-colors group-hover:bg-[#163A6B]"
              aria-hidden="true"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="2.5"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M7.5 12.25L10.5 15.25L16.5 9"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-tight text-[#0F172A]">
                VoteDanbury
              </span>
              <span className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
                Danbury, CT Voter Guide
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.href);
              if (item.href === '/issues') {
                return (
                  <div
                    key={item.href}
                    ref={issuesRef}
                    className="relative"
                    onMouseEnter={() => setIssuesHovered(true)}
                    onMouseLeave={() => setIssuesHovered(false)}
                  >
                    <div className="flex items-center">
                      <a
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors',
                          active
                            ? 'text-[#1E4E8C] bg-[#EFF5FC]'
                            : 'text-[#334155] hover:text-[#0F172A] hover:bg-[#F1F5F9]'
                        )}
                      >
                        {item.label}
                      </a>
                      <button
                        type="button"
                        onClick={() => setIssuesPinned((prev) => !prev)}
                        aria-expanded={issuesOpen}
                        aria-label="Toggle issue dossiers menu"
                        className="p-1.5 -ml-1 text-[#64748B] hover:text-[#0F172A] rounded-md transition-colors"
                      >
                        <ChevronDown
                          size={15}
                          strokeWidth={1.75}
                          className={cn(
                            'transition-transform duration-150',
                            issuesOpen && 'rotate-180'
                          )}
                        />
                      </button>
                    </div>

                    {issuesOpen && (
                      <div
                        className="absolute left-0 top-full pt-1.5 w-80 z-50"
                        role="menu"
                        aria-label="Policy Dossiers"
                      >
                        <div className="rounded-lg border border-[#E2E8F0] bg-white p-2 shadow-lg shadow-slate-900/5">
                          <a
                            href="/issues"
                            role="menuitem"
                            className="flex items-center justify-between rounded-md px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#1E4E8C] hover:bg-[#EFF5FC] transition-colors"
                          >
                            <span>All Policy Dossiers</span>
                            <ArrowRight size={14} strokeWidth={1.75} />
                          </a>
                          <div className="my-1 border-t border-[#E2E8F0]" />
                          {ISSUE_NAV.map((issue) => (
                            <a
                              key={issue.href}
                              href={issue.href}
                              role="menuitem"
                              className={cn(
                                'block rounded-md px-3 py-2 transition-colors',
                                normalizedPath === issue.href
                                  ? 'bg-[#EFF5FC] text-[#1E4E8C]'
                                  : 'hover:bg-[#F8FAFC]'
                              )}
                            >
                              <div className="text-sm font-medium text-[#0F172A]">
                                {issue.label}
                              </div>
                              {issue.description && (
                                <div className="mt-0.5 text-xs text-[#64748B] leading-snug">
                                  {issue.description}
                                </div>
                              )}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'px-3 py-2 text-sm font-medium rounded-md transition-colors',
                    active
                      ? 'text-[#1E4E8C] bg-[#EFF5FC]'
                      : 'text-[#334155] hover:text-[#0F172A] hover:bg-[#F1F5F9]'
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action Link */}
          <div className="hidden md:flex items-center">
            <a
              href="/vote"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1E4E8C] px-3.5 py-2 text-sm font-medium text-white transition-all hover:bg-[#163A6B] active:scale-[0.98]"
            >
              Voter Checklist
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-[#E2E8F0] bg-white p-2 text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
          >
            {mobileOpen ? (
              <X size={20} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-[#E2E8F0] bg-white"
        >
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 space-y-1"
          >
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'block rounded-md px-3 py-2.5 text-base font-medium transition-colors',
                    active
                      ? 'bg-[#EFF5FC] text-[#1E4E8C]'
                      : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                  )}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="pt-3 mt-3 border-t border-[#E2E8F0]">
              <p className="px-3 pb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Policy Dossiers
              </p>
              <div className="space-y-1">
                {ISSUE_NAV.map((issue) => (
                  <a
                    key={issue.href}
                    href={issue.href}
                    aria-current={normalizedPath === issue.href ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'block rounded-md px-3 py-2 text-sm transition-colors',
                      normalizedPath === issue.href
                        ? 'bg-[#EFF5FC] text-[#1E4E8C] font-medium'
                        : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                    )}
                  >
                    {issue.label}
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
