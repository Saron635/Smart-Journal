import React, { useState } from 'react';

const Settings: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState('medium');

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <h2 className="text-2xl font-bold">Settings</h2>

      <div className="space-y-3">
        <label className="flex justify-between items-center">
          <span>Dark Mode</span>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            className="toggle toggle-purple-600"
          />
        </label>

        <label className="flex justify-between items-center">
          <span>Font Size</span>
          <select
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
            className="border rounded p-1"
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </label>
      </div>
    </div>
  );
};

export default Settings;
