import React, { useState } from 'react';
import './App.css';

const customDictionary = {
  teh: 'the',
  wrok: 'work',
  fot: 'for',
  exampl: 'example',
};

const App = () => {
  const [inputText, setInputText] = useState('');
  const [suggestedText, setSuggestedText] = useState('');

  const handleInputChange = (e) => {
    const text = e.target.value;
    setInputText(text);

    if (text.trim().length === 0) {
      setSuggestedText('');
      return;
    }

    const words = text.split(' ');

    const correctedWords = words.map((word) => {
      const correction = customDictionary[word.toLowerCase()];
      return correction || word;
    });

    const firstCorrection = correctedWords.find(
      (correctedWord, index) => correctedWord !== words[index]
    );

    setSuggestedText(firstCorrection || '');
  };

  return (
    <div>
      <h1>Spell Check and Auto-Correction</h1>

      <textarea
        value={inputText}
        onChange={handleInputChange}
        placeholder="Enter text..."
        rows={5}
        cols={40}
      />

      {suggestedText && (
        <p>
          Did you mean: <strong>{suggestedText}</strong>?
        </p>
      )}
    </div>
  );
};

export default App;
