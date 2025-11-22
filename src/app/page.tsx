import { Header } from '@/components/layout/Header';
import { Cursor } from '@/components/ui/Cursor';
import { HeroSection } from '@/components/hero/HeroSection';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Cursor />
      <Header />
      <HeroSection />
      
      {/* Placeholder sections */}
      <section id="projects" className="min-h-screen bg-black py-32">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-light mb-16 text-center">
            Projects
          </h2>
          <p className="text-gray-400 text-center">
            Gallery coming soon...
          </p>
        </div>
      </section>

      <section id="about" className="min-h-screen bg-gray-900 py-32">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-light mb-16 text-center">
            About
          </h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto">
            About section coming soon...
          </p>
        </div>
      </section>

      <section id="contact" className="min-h-screen bg-black py-32">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-light mb-16 text-center">
            Contact
          </h2>
          <p className="text-gray-400 text-center">
            Contact form coming soon...
          </p>
        </div>
      </section>
    </main>
  );
}
