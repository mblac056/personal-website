import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useSearchParams, useParams, useNavigate } from 'react-router';
import CrosswordPuzzle from './CrosswordPuzzle';
import { crosswords, Crossword } from '../../data/crosswords';

const AVAILABLE_TAGS = [
  { name: 'Barbershop', emoji: '💈' },
  { name: 'NYT Rejects', emoji: '📰' }
] as const;

const getTagEmoji = (tagName: string) => {
  return AVAILABLE_TAGS.find(tag => tag.name === tagName)?.emoji || '';
};

const Crosswords = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { puzzleId } = useParams();
  const navigate = useNavigate();
  // Derived from the URL (not an effect) so pre-rendered puzzle pages
  // contain the puzzle itself rather than the list.
  const selectedPuzzle = puzzleId ? crosswords.find(p => p.id === puzzleId) ?? null : null;
  const isSolving = selectedPuzzle !== null;

  // Unknown puzzle IDs go back to the list
  useEffect(() => {
    if (puzzleId && !selectedPuzzle) {
      navigate('/crosswords', { replace: true });
    }
  }, [puzzleId, selectedPuzzle, navigate]);

  // The tag filter lives in the URL (?tag=...). The pre-rendered HTML is the
  // unfiltered list, so only apply the filter once hydrated to keep them in sync.
  const [isHydrated, setIsHydrated] = useState(false);
  useEffect(() => setIsHydrated(true), []);
  const selectedTag = isHydrated ? searchParams.get('tag') : null;

  const sortedCrosswords = [...crosswords].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const filteredCrosswords = selectedTag
    ? sortedCrosswords.filter(puzzle => puzzle.tags.includes(selectedTag))
    : sortedCrosswords;

  const handleTagClick = (tag: string) => {
    setSearchParams(selectedTag === tag ? {} : { tag }, { replace: true });
  };

  const handlePuzzleSelect = (puzzle: Crossword) => {
    navigate(`/crosswords/${puzzle.id}`);
  };

  const handleBackToList = () => {
    navigate('/crosswords');
  };

  return (
    <div className="animate-fade-in">


      {!isSolving ? (
        <>
              <section className="mb-8 max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold mb-4 dark:text-white">Crossword Puzzles</h1>
              <p className="text-lg text-gray-600 mb-6 dark:text-white">
                A collection of crossword puzzles I've constructed.
              </p>
      
              {/* Tag filters */}
              <div className="flex flex-wrap gap-2 mb-8">
                {AVAILABLE_TAGS.map(tag => (
                  <button
                    key={tag.name}
                    onClick={() => handleTagClick(tag.name)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                      selectedTag === tag.name
                        ? 'bg-[--primary-color] text-white'
                        : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                    }`}
                  >
                    <span>{tag.emoji}</span>
                    <span>{tag.name}</span>
                  </button>
                ))}
              </div>
            </section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {filteredCrosswords.map((puzzle) => (
            <motion.div
              key={puzzle.id}
              className="bg-white dark:bg-gray-700 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              whileHover={{ y: -4 }}
            >
              <div className="p-6">
                <h2 className="text-xl font-bold mb-2 dark:text-white">{puzzle.title}</h2>
                <div className="flex flex-wrap gap-2 mb-3">
                  {puzzle.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full flex items-center gap-1"
                    >
                      <span>{getTagEmoji(tag)}</span>
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mb-2 dark:text-white">{puzzle.date}</p>
                {puzzle.description && (
                  <div className="text-gray-600 mb-4 text-sm [&_p]:mb-2 [&_a]:font-bold [&_a]:text-gray-700 [&_a]:hover:text-gray-900 dark:text-white dark:[&_a]:hover:text-gray-100 dark:[&_a]:text-gray-300">
                    <div dangerouslySetInnerHTML={{ __html: puzzle.description }} />
                  </div>
                )}
                <button
                  onClick={() => handlePuzzleSelect(puzzle)}
                  className="w-full bg-[--primary-color] text-white py-2 px-4 rounded-md hover:bg-[--primary-color] transition-colors"
                >
                  Solve Puzzle
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        </>
      ) : (
        <div className="bg-base-200 rounded-lg p-6 max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold dark:text-white">{selectedPuzzle?.title}</h2>
            <button
              className="btn btn-ghost dark:text-white"
              onClick={handleBackToList}
            >
              Back to List
            </button>
          </div>
          
          {selectedPuzzle && (
            <CrosswordPuzzle
              description={selectedPuzzle.description}
              puzzleId={selectedPuzzle.puzzleId}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Crosswords; 