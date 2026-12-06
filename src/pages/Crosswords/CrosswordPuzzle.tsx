// The PuzzleMe (amuselabs) puzzle set all of these crosswords belong to.
const PUZZLE_SET = '5a46f42ef134628d1cea2a0458a51cd2d788720b2010eb08bdcecc65ee0ccdf4';
const PUZZLE_HEIGHT_PX = 700;

interface CrosswordPuzzleProps {
  title: string;
  description?: string;
  puzzleId: string;
}

const CrosswordPuzzle = ({ title, description, puzzleId }: CrosswordPuzzleProps) => {
  const iframeSrc = `https://puzzleme.amuselabs.com/pmm/crossword?id=${puzzleId}&set=${PUZZLE_SET}&embed=1`;

  return (
    <div className="animate-fade-in space-y-6">
      {description && (
        <div className="max-w-4xl mx-auto">
          <div
            className="dark:text-white [&_p]:mb-2 [&_a]:font-bold custom-link"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        </div>
      )}

      <iframe
        title={`${title} crossword`}
        height={PUZZLE_HEIGHT_PX}
        width="100%"
        allow="web-share; fullscreen"
        className="block w-full m-0 border-none"
        src={iframeSrc}
      />
    </div>
  );
};

export default CrosswordPuzzle;
