import { useState } from "react";
import { Link } from 'react-router-dom';
import { Plus, ChevronDown } from "lucide-react";

import Layout from "../components/Layout";
import QuestionCard from "../components/QuestionCard";
import Pagination from "../components/Pagination";
import { questions } from "../data/questions";

function Home() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <Layout>
      {/* Top Controls Container */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        
        {/* Fixed: Wrapped the button with dynamic routing Link container */}
        <Link to="/ask" className="flex items-center gap-2 bg-[#0066FF] text-white px-5 py-3 rounded-xl font-semibold shadow-md shadow-blue-500/10 hover:bg-blue-700 transition-all">
          <Plus size={18} />
          Ask New Question
        </Link>

        <div className="flex gap-3">
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
            Newest
          </button>
          <button className="bg-white px-5 py-2 rounded-lg border hover:bg-gray-100">
            Unanswered
          </button>
          <button className="flex items-center gap-2 bg-white px-5 py-2 rounded-lg border hover:bg-gray-100">
            More
            <ChevronDown size={18} />
          </button>
        </div>
      </div>

      {/* Question List Area */}
      <div className="space-y-6">
        {questions.map((question) => (
          <QuestionCard
            key={question.id}
            question={question}
          />
        ))}
      </div>

      {/* Pagination component */}
      <Pagination
        currentPage={currentPage}
        totalPages={7}
        onPageChange={setCurrentPage}
      />
    </Layout>
  );
}

export default Home;