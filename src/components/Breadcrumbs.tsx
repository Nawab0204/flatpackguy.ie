import { ChevronRight } from 'lucide-react';
import { RoutePath } from '../utils/router';

interface BreadcrumbsProps {
  currentLabel: string;
  onNavigate: (path: RoutePath) => void;
  parent?: { label: string; path: RoutePath };
}

export function Breadcrumbs({ currentLabel, onNavigate, parent }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#242424]/65">
        <li>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#244B3B] transition-colors"
          >
            Home
          </a>
        </li>
        {parent && (
          <>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-[#242424]/40" />
            </li>
            <li>
              <a
                href={parent.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(parent.path);
                }}
                className="hover:text-[#244B3B] transition-colors"
              >
                {parent.label}
              </a>
            </li>
          </>
        )}
        <li aria-hidden="true">
          <ChevronRight className="w-3.5 h-3.5 text-[#242424]/40" />
        </li>
        <li aria-current="page" className="text-[#242424] font-semibold">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
