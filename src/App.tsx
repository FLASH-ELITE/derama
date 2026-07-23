import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Treatments from '@/components/Treatments';
import BeforeAfter from '@/components/BeforeAfter';
import Journey from '@/components/Journey';
import Footer from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';

function App() {
  useReveal();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-sand-200">
      <Navbar />
      <main>
        <Hero />
        <Treatments />
        <BeforeAfter />
        <Journey />
      </main>
      <Footer />
    </div>
  );
}

export default App;
