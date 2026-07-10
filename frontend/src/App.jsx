import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AskQuestions from './pages/AskQuestions';
import QuestionDetails from './pages/QuestionDetails'; // 👈 Import new page

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ask" element={<AskQuestions />} />
        <Route path="/question/:id" element={<QuestionDetails />} /> {/* 👈 Add route mapping */}
      </Routes>
    </BrowserRouter>
  );
}