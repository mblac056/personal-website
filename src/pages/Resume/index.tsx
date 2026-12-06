import { useDeferredValue, useMemo, useState } from 'react';
import MultiRangeSlider, { ChangeResult } from 'multi-range-slider-react';
import './slider.css';
import ContactLink from '../../components/ContactLink';
import ResumeSection from './ResumeSection';
import { resumeItems, type ResumeItemType } from '../../data/resume';
import { selectResumeEntries } from '../../lib/resume';
import PhoneIcon from '../../images/phone.svg';
import EmailIcon from '../../images/email.svg';
import HomeIcon from '../../images/home.svg';
import CaretDownIcon from '../../images/caret-down.svg';
import CaretUpIcon from '../../images/caret-up.svg';

const MIN_YEAR = 2000;

const AREAS_OF_FOCUS = [
  'Project Management',
  'Web Development',
  'Agriculture',
  'Board Governance',
  'Leadership',
  'Barbershop',
  'Just for Fun',
  'Other',
];

const SECTIONS: { title: string; type: ResumeItemType }[] = [
  { title: 'Education', type: 'Education' },
  { title: 'Work Experience', type: 'Work Experience' },
  { title: 'Volunteering', type: 'Volunteering' },
  { title: 'Certifications', type: 'Certification' },
  { title: 'Projects', type: 'Project' },
  { title: 'Other', type: 'Other' },
  { title: 'Recognitions', type: 'Recognition' },
];

const ResumePage = () => {
  const currentYear = new Date().getFullYear();
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [yearRange, setYearRange] = useState<[number, number]>([MIN_YEAR, currentYear]);
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);

  // The slider fires on every step while dragging. Deferring lets the thumb and
  // label stay responsive while the (animated) entry list catches up.
  const deferredYearRange = useDeferredValue(yearRange);
  const sections = useMemo(
    () =>
      SECTIONS.map((section) => ({
        ...section,
        entries: selectResumeEntries(resumeItems, section.type, {
          selectedAreas,
          yearRange: deferredYearRange,
          currentYear,
        }),
      })),
    [selectedAreas, deferredYearRange, currentYear],
  );

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) => (prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]));
  };

  return (
    <div className="animate-fade-in">
      <section className="mb-16 max-w-4xl mx-auto lg:grid lg:grid-cols-[250px_1fr] lg:gap-8">
        <div className="mb-4 lg:mb-0 lg:sticky lg:top-4 lg:self-start">
          <h1 className="text-4xl font-bold mb-4 dark:text-white">Resume</h1>
          <div className="flex flex-row gap-1">
            <h2 className="text-lg font-bold mb-2 dark:text-white">Filters</h2>
            <button
              onClick={() => setIsFiltersExpanded((expanded) => !expanded)}
              className="lg:hidden -mt-2 dark:text-white"
              aria-expanded={isFiltersExpanded}
              aria-controls="filters"
              aria-label={isFiltersExpanded ? 'Hide filters' : 'Show filters'}
            >
              {isFiltersExpanded ? <CaretUpIcon /> : <CaretDownIcon />}
            </button>
          </div>
          <div id="filters" className={`flex flex-col gap-2 ${isFiltersExpanded ? 'block' : 'hidden'} lg:block`}>
            <div className="flex flex-wrap gap-2">
              {AREAS_OF_FOCUS.map((area) => (
                <button
                  key={area}
                  onClick={() => toggleArea(area)}
                  aria-pressed={selectedAreas.includes(area)}
                  className={`px-3 py-1 text-sm rounded-full transition-colors ${
                    selectedAreas.includes(area)
                      ? 'bg-[--primary-color] text-white'
                      : 'bg-gray-300 text-gray-900 hover:bg-gray-400'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <span className="text-base font-bold text-gray-700 dark:text-white">
                Year range:{' '}
                <span className="font-normal">
                  {yearRange[0]} to {yearRange[1]}
                </span>
              </span>
              <MultiRangeSlider
                min={MIN_YEAR}
                max={currentYear}
                step={1}
                minValue={yearRange[0]}
                maxValue={yearRange[1]}
                onChange={(e: ChangeResult) => setYearRange([e.minValue, e.maxValue])}
                label={false}
                ruler={false}
                canMinMaxValueSame={true}
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-700 dark:text-white p-4 shadow-md px-6 py-8 text-xs sm:px-12 sm:py-12">
          <h2 className="text-3xl font-bold mb-2 text-center">
            <span className="font-thin">Michael</span> Black
          </h2>
          <div className="flex justify-between flex-col gap-1 items-center sm:flex-row sm:gap-6 text-xs">
            <div className="flex items-center gap-2 flex-row">
              <PhoneIcon />
              <ContactLink type="phone" placeholder="Show phone number" revealOnClick />
            </div>
            <div className="flex items-center gap-2 flex-row">
              <EmailIcon />
              <ContactLink type="email" placeholder="Email" />
            </div>
            <div className="flex items-center gap-2 flex-row">
              <HomeIcon />
              Fergus, Ontario
            </div>
          </div>
          <hr className="border-t border-gray-300 mt-2 mb-4" />
          {sections.map((section) => (
            <ResumeSection key={section.type} title={section.title} entries={section.entries} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ResumePage;
