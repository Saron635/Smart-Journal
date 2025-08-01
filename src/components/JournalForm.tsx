import React, { useState, useEffect, KeyboardEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from './Navbar';

const JournalForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const promptTitle = searchParams.get('title') || '';
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [dateTime, setDateTime] = useState('');

  useEffect(() => {
    setTitle(promptTitle);
  }, [promptTitle]);

  // Update dateTime every second
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setDateTime(now.toLocaleString(undefined, options));
    };
    updateDateTime(); // initial call
    const timer = setInterval(updateDateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const wordCount = content.trim() === '' ? 0 : content.trim().split(/\s+/).length;
  const charCount = content.length;

  // Add tag on Enter or comma
  const handleTagKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const newTag = tagInput.trim();
      if (newTag && !tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setTagInput('');
    }
  };

  // Remove tag when clicked
  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-yellow-50 p-6">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md border border-yellow-300">
          <h2 className="text-3xl font-extrabold text-green-700 mb-2 text-center">📝 Journal Entry</h2>

          {/* Date and time display */}
          <p className="text-center text-gray-600 italic mb-6 select-none">{dateTime}</p>

          <form className="space-y-6">
            <div>
              <label className="block text-green-800 font-semibold mb-1">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3 rounded-md border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-green-800 font-semibold mb-1">Your Thoughts</label>
              <textarea
                className="w-full p-4 rounded-md border border-yellow-300 h-48 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="Start writing your thoughts..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <div className="text-right mt-1 text-sm text-gray-500">
                📝 {wordCount} words · {charCount} characters
              </div>
            </div>

            {/* Tags and Gratitude side by side */}
            <div>
              <div className="flex gap-6">
                {/* Tags input and tags list */}
                <div className="flex-1">
                  <label className="block text-green-800 font-semibold mb-2">Tags / Categories</label>
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    placeholder="Type tag and press Enter or comma"
                    className="w-full p-3 rounded-md border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <div className="flex flex-wrap mt-3 gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        onClick={() => removeTag(tag)}
                        className="cursor-pointer bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm hover:bg-green-400 transition"
                        title="Click to remove"
                      >
                        #{tag} &times;
                      </span>
                    ))}
                  </div>
                </div>

                {/* Gratitude textarea */}
                <div className="flex-1">
                  <label className="block text-green-800 font-semibold mb-1">Gratitude / Positive Affirmation</label>
                  <textarea
                    className="w-full p-3 rounded-md border border-yellow-300 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    placeholder="Write a quick gratitude note or positive affirmation..."
                    value={gratitude}
                    onChange={(e) => setGratitude(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full shadow transition duration-200"
              >
                💾 Save Entry
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default JournalForm;
