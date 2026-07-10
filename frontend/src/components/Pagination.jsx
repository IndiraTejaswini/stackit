import { useMemo } from 'react';

const gradientMapping = {
  blue: 'linear-gradient(hsl(223, 90%, 50%), hsl(208, 90%, 50%))',
  purple: 'linear-gradient(hsl(283, 90%, 50%), hsl(268, 90%, 50%))',
  red: 'linear-gradient(hsl(3, 90%, 50%), hsl(348, 90%, 50%))',
  indigo: 'linear-gradient(hsl(253, 90%, 50%), hsl(238, 90%, 50%))',
  orange: 'linear-gradient(hsl(43, 90%, 50%), hsl(28, 90%, 50%))',
  green: 'linear-gradient(hsl(123, 90%, 40%), hsl(108, 90%, 40%))'
};

const Pagination = ({ 
  totalPages = 7, 
  currentPage = 1, 
  onPageChange, 
  themeColor = 'blue' 
}) => {
  
  const getBackgroundStyle = (color) => {
    if (gradientMapping[color]) {
      return { background: gradientMapping[color] };
    }
    return { background: color };
  };

  const handlePageClick = (page) => {
    if (page >= 1 && page <= totalPages && onPageChange) {
      onPageChange(page);
    }
  };

  // Memoize pages array for performance optimization
  const pages = useMemo(() => Array.from({ length: totalPages }, (_, i) => i + 1), [totalPages]);

  const buttonBaseClass = `
    relative bg-transparent outline-none border-none cursor-pointer 
    w-[3rem] h-[3rem] [perspective:24em] [transform-style:preserve-3d] 
    [-webkit-tap-highlight-color:transparent] group select-none
  `;

  return (
    <div className="flex items-center justify-center gap-3 p-2 overflow-visible">
      
      {/* ─── PREVIOUS BUTTON ─── */}
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => handlePageClick(currentPage - 1)}
        className={`${buttonBaseClass} ${currentPage === 1 ? 'opacity-30 cursor-not-allowed' : ''}`}
        aria-label="Previous page"
      >
        <span
          className="absolute top-0 left-0 w-full h-full rounded-[0.95em] bg-white/10 border border-neutral-300 dark:border-neutral-700 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] flex backdrop-blur-[0.75em] [-webkit-backdrop-filter:blur(0.75em)] group-hover:not-disabled:[transform:translate3d(0,0,0.4em)]"
          style={{ boxShadow: '0 0 0 0.05em hsla(0, 0%, 100%, 0.2) inset' }}
        >
          <span className="m-auto font-medium text-neutral-800 dark:text-neutral-200">&lt;</span>
        </span>
      </button>

      {/* ─── NUMBER BUTTONS ─── */}
      {pages.map((page) => {
        const isActive = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => handlePageClick(page)}
            className={buttonBaseClass}
            aria-label={`Page ${page}`}
          >
            {/* Background 3D Colorful Shift Layer */}
            <span
              className={`absolute top-0 left-0 w-full h-full rounded-[0.95em] block transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] origin-[100%_100%] [will-change:transform] 
                ${isActive ? 'rotate-[10deg] scale-100 opacity-100 group-hover:rotate-[14deg]' : 'scale-75 opacity-0 group-hover:opacity-30 group-hover:rotate-[8deg] group-hover:scale-95'}
              `}
              style={{
                ...getBackgroundStyle(themeColor),
                boxShadow: '0.3em -0.3em 0.6em hsla(223, 15%, 10%, 0.15)'
              }}
            ></span>

            {/* Front Panel Text Layer */}
            <span
              className={`absolute top-0 left-0 w-full h-full rounded-[0.95em] transition-[opacity,transform,background-color] duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] origin-[80%_50%] flex backdrop-blur-[0.75em] [-webkit-backdrop-filter:blur(0.75em)] [will-change:transform]
                ${isActive 
                  ? 'text-white border border-transparent [transform:translate3d(0,0,0.6em)]' 
                  : 'bg-white/15 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-700 group-hover:[transform:translate3d(0,0,0.4em)]'
                }
              `}
              style={{
                ...(isActive ? getBackgroundStyle(themeColor) : {}),
                boxShadow: isActive ? 'none' : '0 0 0 0.05em hsla(0, 0%, 100%, 0.2) inset'
              }}
            >
              <span className="m-auto font-bold text-sm">
                {page}
              </span>
            </span>
          </button>
        );
      })}

      {/* ─── NEXT BUTTON ─── */}
      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => handlePageClick(currentPage + 1)}
        className={`${buttonBaseClass} ${currentPage === totalPages ? 'opacity-30 cursor-not-allowed' : ''}`}
        aria-label="Next page"
      >
        <span
          className="absolute top-0 left-0 w-full h-full rounded-[0.95em] bg-white/10 border border-neutral-300 dark:border-neutral-700 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] flex backdrop-blur-[0.75em] [-webkit-backdrop-filter:blur(0.75em)] group-hover:not-disabled:[transform:translate3d(0,0,0.4em)]"
          style={{ boxShadow: '0 0 0 0.05em hsla(0, 0%, 100%, 0.2) inset' }}
        >
          <span className="m-auto font-medium text-neutral-800 dark:text-neutral-200">&gt;</span>
        </span>
      </button>

    </div>
  );
};

export default Pagination;