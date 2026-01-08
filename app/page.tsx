import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { BrandSection } from '@/components/BrandSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen font-sans selection:bg-blue-200">
      <Navbar />
      <Hero />
      <BrandSection />
      <About />

      {/* Careers / CTA Section */}
      <section id="careers" className="py-24 bg-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Join the Movement</h2>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Be part of a team that inspires change. Discover your potential with ParagonCorp.
          </p>
          <button className="px-8 py-4 bg-white text-blue-900 font-bold rounded-full hover:bg-gray-100 transition-transform hover:scale-105 shadow-xl">
            Explore Careers
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
