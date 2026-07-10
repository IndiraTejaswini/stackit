import { useRef } from 'react'; // 1. Put imports at the very top

// 2. Place your GlareHover component right here
const GlareHover = ({
  width = '500px',
  height = '500px',
  background = '#000',
  borderRadius = '10px',
  borderColor = '#333',
  children,
  glareColor = '#ffffff',
  glareOpacity = 0.5,
  glareAngle = -45,
  glareSize = 250,
  transitionDuration = 650,
  playOnce = false,
  className = '',
  style = {}
}) => {
  const hex = glareColor.replace('#', '');
  let rgba = glareColor;
  if (/^[\dA-Fa-f]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    rgba = `rgba(${r}, ${g}, ${b}, ${glareOpacity})`;
  } else if (/^[\dA-Fa-f]{3}$/.test(hex)) {
    const r = parseInt(hex[0] + hex[0], 16);
    const g = parseInt(hex[1] + hex[1], 16);
    const b = parseInt(hex[2] + hex[2], 16);
    rgba = `rgba(${r}, ${g}, ${b}, ${glareOpacity})`;
  }

  const overlayRef = useRef(null);

  const animateIn = () => {
    const el = overlayRef.current;
    if (!el) return;
    el.style.transition = 'none';
    el.style.backgroundPosition = '-100% -100%, 0 0';
    el.style.transition = `${transitionDuration}ms ease`;
    el.style.backgroundPosition = '100% 100%, 0 0';
  };

  const animateOut = () => {
    const el = overlayRef.current;
    if (!el) return;
    if (playOnce) {
      el.style.transition = 'none';
      el.style.backgroundPosition = '-100% -100%, 0 0';
    } else {
      el.style.transition = `${transitionDuration}ms ease`;
      el.style.backgroundPosition = '-100% -100%, 0 0';
    }
  };

  const overlayStyle = {
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(${glareAngle}deg, hsla(0,0%,0%,0) 60%, ${rgba} 70%, hsla(0,0%,0%,0) 100%)`,
    backgroundSize: `${glareSize}% ${glareSize}%, 100% 100%`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: '-100% -100%, 0 0',
    pointerEvents: 'none'
  };

  return (
    <div
      className={`relative grid place-items-center overflow-hidden border cursor-pointer ${className}`}
      style={{ width, height, background, borderRadius, borderColor, ...style }}
      onMouseEnter={animateIn}
      onMouseLeave={animateOut}
    >
      <div ref={overlayRef} style={overlayStyle} />
      {children}
    </div>
  );
};


// 3. Simple SVG Icons helper
const ThumbsUpIcon = () => (
  <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.757c1.27 0 2.222 1.135 1.848 2.348l-1.903 6.09A2.002 2.002 0 0116.804 20H8v-8c0-.734.238-1.412.645-1.962L12 4v0a2 2 0 012 2v4zM8 20H4a2 2 0 01-2-2v-6a2 2 0 012-2h4" />
  </svg>
);

const ChatIcon = () => (
  <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);


// 4. Your main QuestionCard component which uses GlareHover below it
const QuestionCard = ({ 
  title = "Difference between JOIN and UNION in SQL",
  tags = ["SQL"],
  description = "Can someone explain the difference between JOIN and UNION with examples?",
  votes = 20,
  answers = 5,
  author = "David"
}) => {
  return (
    <GlareHover
      width="100%"
      height="auto"
      background="rgba(255, 255, 255, 0.45)" 
      borderRadius="1rem"
      borderColor="rgba(255, 255, 255, 0.25)"
      glareColor="#ffffff"
      glareOpacity={0.35}
      glareSize={180}
      className="shadow-[0_8px_32px_0_rgba(31,38,135,0.04)] backdrop-blur-[10px] mb-4 p-6"
    >
      <div className="w-full flex items-start gap-6 text-left">
        
        {/* Left Stats Section */}
        <div className="flex flex-col gap-3 min-w-[76px] text-center">
          <div className="flex flex-col items-center justify-center border border-neutral-300 dark:border-neutral-700 rounded-xl p-2.5 bg-white/30 backdrop-blur-sm min-h-[70px]">
            <ThumbsUpIcon />
            <span className="font-bold text-neutral-800 dark:text-neutral-100 text-base mt-1">{votes}</span>
            <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider">Votes</span>
          </div>

          <div className="flex flex-col items-center justify-center border border-neutral-300 dark:border-neutral-700 rounded-xl p-2.5 bg-white/30 backdrop-blur-sm min-h-[70px]">
            <ChatIcon />
            <span className="font-bold text-neutral-800 dark:text-neutral-100 text-base mt-1">{answers}</span>
            <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider">Answers</span>
          </div>
        </div>

        {/* Right Info Section */}
        <div className="flex-1 flex flex-col justify-between self-stretch">
          <div>
            <h2 className="text-xl font-bold text-blue-600 dark:text-blue-500 hover:underline cursor-pointer transition-colors duration-200">
              {title}
            </h2>

            <div className="flex flex-wrap gap-2 mt-2">
              {tags.map((tag, idx) => (
                <span 
                  key={idx} 
                  className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 border border-blue-200/50"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-3 line-clamp-2">
              {description}
            </p>
          </div>

          <div className="text-right mt-4">
            <span className="text-xs text-neutral-500">
              Posted by <span className="font-semibold text-neutral-700 dark:text-neutral-200">{author}</span>
            </span>
          </div>
        </div>

      </div>
    </GlareHover>
  );
};

export default QuestionCard;