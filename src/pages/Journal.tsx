import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

interface JournalEntry {
  id: number;
  title: string;
  date: string;
  tags: string[];
}

const sampleJournals: JournalEntry[] = [
  { id: 1, title: 'Gratitude for Today', date: '2025-07-31', tags: ['gratitude', 'positive'] },
  { id: 2, title: 'Weekly Reflection', date: '2025-07-25', tags: ['reflection'] },
  { id: 3, title: 'Goals for August', date: '2025-07-30', tags: ['goals', 'planning'] },
];

const JournalPage: React.FC = () => {
  const [journals, setJournals] = useState<JournalEntry[]>(sampleJournals);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState<'title' | 'tag'>('title');
  const [sortKey, setSortKey] = useState<'date' | 'title'>('date');
  const navigate = useNavigate();

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this journal?');
    if (confirmDelete) {
      setJournals(journals.filter(j => j.id !== id));
    }
  };

  const sortedJournals = [...journals].sort((a, b) => {
    return sortKey === 'date'
      ? new Date(b.date).getTime() - new Date(a.date).getTime()
      : a.title.localeCompare(b.title);
  });

  const filteredJournals = sortedJournals.filter(journal => {
    const query = searchTerm.toLowerCase();
    if (searchType === 'title') {
      return journal.title.toLowerCase().includes(query);
    } else {
      return journal.tags.some(tag => tag.toLowerCase().includes(query));
    }
  });

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-yellow-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Controls bar */}
          <div className="flex flex-row md:flex-row justify-between items-center mb-6 gap-4 bg-white p-4 rounded shadow">
            {/* Left: Sort */}
            <div>
              <label htmlFor="sort" className="mr-2 font-semibold text-green-700">Sort By:</label>
              <select
                id="sort"
                value={sortKey}
                onChange={(e) => setSortKey(e.target.value as 'date' | 'title')}
                className="border border-green-400 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="date">Date (Newest)</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
        
            {/* Right: Search + Add */}
            <div>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value as 'title' | 'tag')}
                className="border border-green-400 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="title">Search by Title</option>
                <option value="tag">Search by Tag</option>
              </select>

              <input
                type="text"
                placeholder={`Search by ${searchType}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border border-green-400 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <button
                onClick={() => navigate('/journal-form')}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow transition"
              >
                + Add New Journal
              </button>
            </div>
          </div>
          </div>

          {/* Journals table */}
          <div className="overflow-x-auto bg-white rounded shadow border border-yellow-300">
            <table className="min-w-full table-auto border-collapse">
              <thead className="bg-green-100 text-green-700">
                <tr>
                  <th className="border border-green-200 px-4 py-2 text-left">Title</th>
                  <th className="border border-green-200 px-4 py-2 text-left">Date</th>
                  <th className="border border-green-200 px-4 py-2 text-left">Tags</th>
                  <th className="border border-green-200 px-4 py-2 text-left">Sentimental Analysis</th>
                  <th className="border border-green-200 px-4 py-2 text-left">Actions</th>
                  
                </tr>
              </thead>
              <tbody>
                {filteredJournals.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-6 text-gray-500">
                      No journals found.
                    </td>
                  </tr>
                ) : (
                  filteredJournals.map((journal) => (
                    <tr key={journal.id} className="hover:bg-yellow-100">
                      <td
                        onClick={() => navigate(`/journal-form?title=${encodeURIComponent(journal.title)}&id=${journal.id}`)}
                        className="border border-green-200 px-4 py-2 cursor-pointer"
                      >
                        {journal.title}
                      </td>
                      <td className="border border-green-200 px-4 py-2">{journal.date}</td>
                      <td className="border border-green-200 px-4 py-2">
                        {journal.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-block bg-green-200 text-green-800 px-2 py-0.5 mr-2 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </td>
                      <td></td>
                      <td className="border border-green-200 px-4 py-2 space-x-2 text-center">
                        <button
                          onClick={() => navigate(`/journal-form?title=${encodeURIComponent(journal.title)}&id=${journal.id}`)}
                          className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-semibold px-3 py-1 rounded transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(journal.id)}
                          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-3 py-1 rounded transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalPage;
