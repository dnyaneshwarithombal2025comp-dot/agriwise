import { useState } from 'react';

export default function VoiceInput({ onResult }) {
  const [listening, setListening] = useState(false);

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Your browser doesn't support voice input. Please use Chrome or Edge.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN'; // supports English numbers
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      // Extract a number (supports decimals like "two point five")
      const match = spoken.match(/\d+(\.\d+)?/);
      if (match) {
        onResult(parseFloat(match[0]));
      } else {
        alert("Could not detect a number. Please say something like '2 point 5 acres'.");
      }
    };
    recognition.start();
  };

  return (
    <button
      type="button"
      onClick={startListening}
      className={`ml-2 px-3 py-2 rounded ${listening ? 'bg-red-500 animate-pulse' : 'bg-blue-500'} text-white`}
      title="Speak acres"
    >
      🎤
    </button>
  );
}