import React from 'react';
import Hero from './components/Hero';
import TeacherSpotlight from './components/TeacherSpotlight';
import EventInfo from './components/EventInfo';
import RSVP from './components/RSVP';

function App() {
  return (
    <div className="min-h-screen bg-deep-sea text-white font-sans selection:bg-neon-purple selection:text-white overflow-x-hidden">
      <Hero />
      <TeacherSpotlight />
      <EventInfo />
      <RSVP />

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/5 relative z-10">
        <p>© {new Date().getFullYear()} Пән апталығы. Барлық құқықтар қорғалған.</p>
      </footer>
    </div>
  );
}

export default App;
