import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MaterialVisualizer from '@/components/MaterialVisualizer';
import LayersCutaway from '@/components/LayersCutaway';
import RecentWork from '@/components/RecentWork';
import ReviewsAndScheduler from '@/components/ReviewsAndScheduler';

function Footer() {
  return (
    <footer className="bg-slate-900 text-alabaster/60 py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <span className="font-serif text-base font-semibold tracking-[0.14em] text-alabaster">
          CRESTLINE ROOFING &amp; EXTERIORS
        </span>
        <span>Dallas – Fort Worth, TX &nbsp;•&nbsp; (214) 555-0163</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-alabaster">
      <Navbar />
      <main>
        <Hero />
        <MaterialVisualizer />
        <LayersCutaway />
        <RecentWork />
        <ReviewsAndScheduler />
      </main>
      <Footer />
    </div>
  );
}
