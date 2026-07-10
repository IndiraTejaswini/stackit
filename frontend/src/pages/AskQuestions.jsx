import { useState } from 'react';
import styled from 'styled-components';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Essential base toast styling rules

import Navbar from '../components/Navbar'; 
import RichTextEditor from '../components/RichTextEditor';
import Grainient from '../effects/Grainient';

export default function AskQuestions() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState(['SQL', 'Database']); 

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim() !== '') {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (indexToRemove) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ title, description, tags });
    
    // Upgraded: Premium Toast Emitter instead of native window alert popup!
    toast.success('Question submitted successfully!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });

    // Optional: Clear form inputs following successful submission pipeline
    setTitle('');
    setDescription('');
    setTags([]);
  };

  return (
    <div className="min-h-screen relative font-sans antialiased text-[#2D3142]">
      
      {/* 1. Fullscreen WebGL Dynamic Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Grainient 
          timeSpeed={0.15}
          zoom={0.85}
          warpStrength={1.2}
          warpFrequency={4.5}
          warpSpeed={1.8}
          warpAmplitude={40.0}
          contrast={1.4}
          color1="#e3d2e2"
          color2="#9e93ca"
          color3="#c7bfcf"  
          grainAmount={0.03} 
          grainAnimated={true}
        />
      </div>

      {/* 2. Interactive Application Interface Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        {/* Main Content Area Container */}
        <main className="max-w-4xl w-full mx-auto px-4 py-12 flex-1 flex items-center justify-center">
          
          {/* Glassmorphic Form Card Background Container */}
          <div className="w-full bg-white/70 backdrop-blur-md p-8 rounded-2xl border border-white/60 
                          shadow-xl shadow-blue-900/5 transition-all duration-500 ease-out
                          hover:scale-[1.005] hover:border-white/80
                          hover:shadow-2xl hover:shadow-indigo-500/15">
            
            <h1 className="text-2xl font-bold tracking-tight text-[#1E2238] mb-6">
              Ask a New Question
            </h1>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Title Input Block */}
              <div>
                <label className="block text-sm font-semibold tracking-wide text-[#4A5073] mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Be specific and imagine you're asking a question to another person"
                  className="w-full px-4 py-3 bg-white border border-[#D5D8FC] rounded-xl text-sm placeholder-gray-400 outline-none transition-all duration-300 font-sans tracking-normal
                             hover:shadow-md hover:shadow-indigo-500/5 
                             focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500"
                  required
                />
              </div>

              {/* Description / Rich Text Editor Container Block */}
              <div>
                <label className="block text-sm font-semibold tracking-wide text-[#4A5073] mb-2">
                  Body / Description
                </label>
                <div className="transition-all duration-300 hover:shadow-md hover:shadow-indigo-500/5 rounded-xl font-sans">
                  <RichTextEditor 
                    value={description} 
                    onChange={setDescription} 
                    placeholder="Include all the information someone would need to answer your question..."
                  />
                </div>
              </div>

              {/* Tags Token Field Container Block */}
              <div>
                <label className="block text-sm font-semibold tracking-wide text-[#4A5073] mb-2">
                  Tags
                </label>
                <div className="w-full px-3 py-2.5 bg-white border border-[#D5D8FC] rounded-xl flex flex-wrap gap-2 items-center transition-all duration-300 font-sans
                             hover:shadow-md hover:shadow-indigo-500/5
                             focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:border-indigo-500">
                  {tags.map((tag, index) => (
                    <span key={index} className="inline-flex items-center gap-1.5 bg-[#E8EAFF] text-[#0066FF] text-xs font-bold px-2.5 py-1 rounded-md border border-[#C2C7FF] tracking-wide">
                      {tag}
                      <button type="button" onClick={() => handleRemoveTag(index)} className="hover:text-red-500 font-normal focus:outline-none text-[10px]">✕</button>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleAddTag}
                    placeholder={tags.length === 0 ? "e.g. javascript, react (Press Enter)" : "Add more..."}
                    className="flex-1 min-w-[150px] outline-none text-sm placeholder-gray-400 bg-transparent tracking-normal"
                  />
                </div>
              </div>

              {/* Centered 3D Styled-Components Button Layer */}
              <div className="flex justify-center pt-4">
                <StyledButtonWrapper>
                  <button type="submit" className="button">
                    <span className="shadow" />
                    <span className="edge" />
                    <div className="front">
                      <span>Submit Question</span>
                    </div>
                  </button>
                </StyledButtonWrapper>
              </div>

            </form>
          </div>
        </main>
      </div>

      {/* 3. Centralized Toast Notifications Event Mount Container */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </div>
  );
}

/* 3D Isometric Button Theme CSS Wrapper styled specifically for StackIt */
const StyledButtonWrapper = styled.div`
  .button {
    position: relative;
    border: none;
    background: transparent;
    padding: 0;
    outline: none;
    cursor: pointer;
    font-family: inherit;
  }

  .button .shadow {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 102, 255, 0.2);
    border-radius: 12px;
    transform: translateY(2px);
    transition: transform 600ms cubic-bezier(0.3, 0.7, 0.4, 1);
  }

  .button .edge {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 12px;
    background: linear-gradient(
      to left,
      hsl(217, 100%, 35%) 0%,
      hsl(217, 100%, 45%) 8%,
      hsl(217, 100%, 45%) 92%,
      hsl(217, 100%, 35%) 100%
    );
  }

  .button .front {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 36px;
    font-size: 0.875rem;
    font-weight: 700;
    letter-spacing: 0.025em;
    color: white;
    background: #0066FF;
    border-radius: 12px;
    transform: translateY(-4px);
    transition: transform 600ms cubic-bezier(0.3, 0.7, 0.4, 1);
  }

  .button:hover .shadow {
    transform: translateY(4px);
    transition: transform 250ms cubic-bezier(0.3, 0.7, 0.4, 1.5);
  }

  .button:hover .front {
    background: #0052CC;
    transform: translateY(-6px);
    transition: transform 250ms cubic-bezier(0.3, 0.7, 0.4, 1.5);
  }

  .button:active .shadow {
    transform: translateY(1px);
    transition: transform 34ms;
  }

  .button:active .front {
    transform: translateY(-2px);
    transition: transform 34ms;
  }

  .button .front span {
    user-select: none;
  }
`;