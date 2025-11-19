import { ImageWithFallback } from "./figma/ImageWithFallback";
import logo from "figma:asset/fc1744d99b067813086f9af29d5d2a15c2819e5e.png";
import heroImage from "figma:asset/2eb4e5c43b2cd6c25f95d4e4dae3a62e3adeea08.png";

export function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Hero Image/Video Background Container */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={heroImage}
          alt="Hero background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Logo */}
      <div className="absolute top-8 left-8 z-10">
        <ImageWithFallback src={logo} alt="Fresh Aesthetics" className="w-16 h-16 md:w-20 md:h-20" />
      </div>

      {/* Contact Button */}
      <div className="absolute top-8 right-8 z-20">
        <button
          onClick={() => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
              contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }}
          className="px-6 py-3 bg-zinc-900 text-white hover:bg-zinc-800 transition-colors duration-300 rounded-none cursor-pointer"
        >
          Contact
        </button>
      </div>

      {/* Hero Content - Left aligned */}
      <div className="relative z-10 h-full flex items-center px-6 md:px-12 lg:px-16">
        <div className="max-w-3xl">
          <p className="text-sm md:text-base lg:text-lg uppercase tracking-widest text-zinc-700 mb-4">
            Digital Strategy & Build
          </p>
          <h1 className="text-6xl md:text-7xl lg:text-8xl mb-6 tracking-tight font-serif text-zinc-900" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            Your Website Looks Like Everyone Else's
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-zinc-800 max-w-2xl">
            And your best customers are choosing your competitors instead.
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-zinc-800 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-zinc-800 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}