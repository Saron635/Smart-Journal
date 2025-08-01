import React from 'react';

type Props = {
  mood: 'positive' | 'neutral' | 'negative';
};

const SentimentBox: React.FC<Props> = ({ mood }) => {
  const moodStyles = {
    positive: 'border-green-500 text-green-700 bg-green-100',
    neutral: 'border-gray-400 text-gray-700 bg-gray-100',
    negative: 'border-red-500 text-red-700 bg-red-100',
  };

  return (
    <div className={`border-l-4 p-4 my-6 rounded ${moodStyles[mood]}`}>
      <p className="font-semibold">Sentiment: {mood.toUpperCase()}</p>
    </div>
  );
};

export default SentimentBox;
