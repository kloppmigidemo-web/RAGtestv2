import React from 'react';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  return (
    <div className="h-[100dvh] bg-slate-100 flex flex-col overflow-hidden">
      {/* Main Chat Area - Full width */}
      <div className="flex-1 h-full relative shadow-xl z-0">
        <ChatInterface />
      </div>
    </div>
  );
};

export default App;