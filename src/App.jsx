import React from 'react';
import Hero from './components/Hero';
import ThemeToggle from './components/ThemeToggle';

import Details from './components/Details';
import Reviews from './components/Reviews';

function App() {
  return (
    <main className="relative bg-cream dark:bg-jungle-green transition-colors duration-500">
      <ThemeToggle />
      <Hero />
      <Details />
      <Reviews />
    </main>
  );
}

export default App;
