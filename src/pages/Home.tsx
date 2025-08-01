import React from 'react';
import { useNavigate } from 'react-router-dom';
import data from '../Home.json';
import Navbar from '../components/Navbar';

const Home: React.FC = () => {
  const navigate = useNavigate(); 

  const handlePromptClick = (title: string) => {
    navigate(`/journal-form?title=${encodeURIComponent(title)}`);
  };

  return (
    <div className="min-h-screen bg-yellow-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-4xl font-extrabold mb-10 text-center text-green-700">
          Welcome to Smart Journal
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-10">
          {data.map((categoryItem) => (
            <section
              key={categoryItem.category}
              className="bg-white rounded-xl p-6 shadow-md border border-yellow-300"
            >
              <h3 className="text-2xl font-semibold mb-4 text-green-700 border-b-2 border-yellow-400 pb-2">
                {categoryItem.category}
              </h3>

              <ul className="space-y-3">
                {categoryItem.prompts.map((prompt) => (
                  <li
                    key={prompt.id}
                    onClick={() => handlePromptClick(prompt.text)}
                    className="cursor-pointer p-3 rounded-md hover:bg-yellow-100 hover:border-green-500 transition border border-yellow-200 text-gray-800"
                  >
                    {prompt.text}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
