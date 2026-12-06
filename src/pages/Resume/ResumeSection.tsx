import { Fragment, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatDateRange, type ResumeEntry as ResumeEntryData } from '../../lib/resume';
import CaretDownIcon from '../../images/caret-down.svg';
import CaretUpIcon from '../../images/caret-up.svg';

// Quartet and chorus entries are grouped under these umbrella "organizations",
// whose names shouldn't be repeated after each title.
const UMBRELLA_ORGANIZATIONS = ['Quartets', 'Choruses'];
const isBarbershopGroupEntry = (areas: string[]) => areas.includes('Quartet') || areas.includes('Chorus');

const ExpandButton = ({ isExpanded, onClick }: { isExpanded: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    aria-expanded={isExpanded}
    aria-label={isExpanded ? 'Hide details' : 'Show details'}
    className="pl-1 inline-flex items-center text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
  >
    {isExpanded ? <CaretUpIcon /> : <CaretDownIcon />}
  </button>
);

const OrganizationLink = ({ href, children }: { href?: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

interface ResumeEntryProps {
  entry: ResumeEntryData;
  isExpanded: boolean;
  onToggle: () => void;
}

const ResumeEntry = ({ entry: { item, isGrouped, isLastInGroup }, isExpanded, onToggle }: ResumeEntryProps) => {
  const expandButton = item.description && <ExpandButton isExpanded={isExpanded} onClick={onToggle} />;
  const showOrganizationSuffix = !isGrouped && !UMBRELLA_ORGANIZATIONS.includes(item.organization);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      layout
      className={`relative ${isGrouped ? 'pl-6' : ''}`}
    >
      {isGrouped && (
        <>
          {/* Timeline line connecting entries of the same organization */}
          {!isLastInGroup && (
            <div className="absolute left-[0.25rem] top-[0.5rem] bottom-[-1rem] w-0.5 bg-[--primary-color] opacity-25" />
          )}
          <div className="absolute left-0 top-[0.3rem] w-2.5 h-2.5 rounded-full bg-[--primary-color]" />
        </>
      )}

      <div className="pb-2">
        <div className="flex justify-between items-start gap-2">
          <div className="flex-grow">
            {isBarbershopGroupEntry(item.areaOfFocus) ? (
              <p className="font-bold">
                {item.title} {showOrganizationSuffix && `- ${item.organization}`}
                {expandButton}
              </p>
            ) : (
              <>
                <p className="font-bold">
                  {item.title}
                  {expandButton}
                </p>
                {!isGrouped && (
                  // Flex wrapper keeps the link's clickable area to the text's width.
                  <div className="flex items-center gap-2">
                    <OrganizationLink href={item.organizationLink}>
                      <p className="font-medium text-gray-700 dark:text-gray-300">{item.organization}</p>
                    </OrganizationLink>
                  </div>
                )}
              </>
            )}
          </div>
          <p className="text-right font-medium">{formatDateRange(item)}</p>
        </div>

        {item.description && (
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-2 ml-4 [&_li]:list-disc [&_li]:ml-4 [&_a]:underline [&_p]:mb-2"
              >
                <div dangerouslySetInnerHTML={{ __html: item.description }} />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
};

interface ResumeSectionProps {
  title: string;
  entries: ResumeEntryData[];
}

const ResumeSection = ({ title, entries }: ResumeSectionProps) => {
  const [expandedIds, setExpandedIds] = useState<ReadonlySet<number>>(new Set());

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  };

  if (entries.length === 0) {
    return null;
  }

  return (
    <div className="mb-6">
      <h3 className="text-base font-semibold mb-4">
        <span className="inline-block bg-[--primary-color] px-4 py-2 text-white uppercase rounded-sm">{title}</span>
      </h3>
      <div className="space-y-2">
        {/* initial={false}: entries are visible in the pre-rendered HTML; only filter changes animate */}
        <AnimatePresence mode="popLayout" initial={false}>
          {entries.map((entry) => (
            <Fragment key={entry.item.id}>
              {entry.isGrouped && entry.isFirstInGroup && (
                <div className="font-semibold text-sm mb-2">
                  <OrganizationLink href={entry.item.organizationLink}>{entry.item.organization}</OrganizationLink>
                </div>
              )}
              <ResumeEntry
                entry={entry}
                isExpanded={expandedIds.has(entry.item.id)}
                onToggle={() => toggleExpand(entry.item.id)}
              />
            </Fragment>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ResumeSection;
