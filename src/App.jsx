import Profile from './components/Profile';
import CareerObjective from './components/CareerObjective';
import Skills from './components/Skills';
import PortfolioGrid from './components/PortfolioGrid';
import Contact from './components/Contact';

function App() {
  return (
    <main className="min-h-screen w-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-x-hidden">
      <Profile />
      <CareerObjective />
      <Skills />
      <PortfolioGrid />
      <Contact />
    </main>
  );
}

export default App;
